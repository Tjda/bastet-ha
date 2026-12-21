"""Native room devices and entry lifecycle."""
from homeassistant.helpers import area_registry as ar, device_registry as dr
from homeassistant.helpers import entity_registry as er
from homeassistant.util import slugify

from .templates import DOMAIN, PROPERTIES, VERSION, paired_blinds
from .panel import register, show_panel, hide_panel
from .energy import storage

PLATFORMS = ("sensor", "binary_sensor", "switch", "cover")


def _sync_named_ids(hass, entry):
    """Rename generated IDs while platforms are unloaded. Keep manual IDs intact."""
    registry = er.async_get(hass)
    room = slugify(entry.title)
    named = {**entry.options.get("instances", {}), **paired_blinds(entry.options)}
    for key, item in list(named.items()):
        if item["kind"] in ("light", "switch", "tv"):
            named[f"control_{key}"] = {**item, "control": True}
        if item.get("switch"):
            named[f"control_wall_{key}"] = {**item, "control": True, "wall": True}
    targets = [(key, item, "switch" if item.get("control") else PROPERTIES[item["kind"]].platform)
               for key, item in named.items()]
    targets.extend((key, item, "cover") for key, item in named.items() if item["kind"] == "blind")
    for key, item, platform in targets:
        kind = item["kind"]
        current = registry.async_get_entity_id(platform, DOMAIN, f"{entry.entry_id}_{key}")
        if not current:
            continue
        prefix = f"{platform}.bastet_"
        if "cover" in item:
            prefix += "blind_"
        if item.get("wall"):
            prefix += "wall_"
        desired = f"{prefix}{slugify(item['name']) or kind}_{room}"
        if current == desired:
            continue
        original = registry.async_get(current).original_name or ""
        previous = slugify(original.partition(" · ")[2] if "cover" in item or item.get("control") else original)
        generated = {f"{prefix}{previous}_{room}", f"{prefix}{room}_{kind}_{previous}"}
        if key == kind:
            generated.update((f"{prefix}{kind}_{room}", f"{prefix}{room}_{kind}"))
        base, _, suffix = current.rpartition("_")
        if current not in generated and not (suffix.isdigit() and base in generated):
            continue
        candidate = desired
        index = 2
        while candidate != current and (registry.async_get(candidate) or hass.states.get(candidate)):
            candidate = f"{desired}_{index}"
            index += 1
        if candidate != current:
            registry.async_update_entity(current, new_entity_id=candidate)


async def async_setup(hass, config):
    await register(hass)
    return True


async def async_setup_entry(hass, entry):
    if entry.data.get("panel"):
        await show_panel(hass)
        return True
    area = ar.async_get(hass).async_get_area(entry.data["area_id"])
    registry = dr.async_get(hass)
    device = registry.async_get_or_create(
        config_entry_id=entry.entry_id,
        identifiers={(DOMAIN, entry.entry_id)},
        name=entry.title,
        manufacturer="Bastet",
        model="Bastet Homes",
        entry_type=dr.DeviceEntryType.SERVICE,
    )
    if area and not device.area_id:
        registry.async_update_device(device.id, area_id=area.id)
    _sync_named_ids(hass, entry)
    await hass.config_entries.async_forward_entry_setups(entry, PLATFORMS)
    return True


async def async_unload_entry(hass, entry):
    if entry.data.get("panel"):
        hide_panel(hass)
        return True
    if not await hass.config_entries.async_unload_platforms(entry, PLATFORMS):
        return False
    ledger = hass.data.get(DOMAIN + "_energy", {}).pop(entry.entry_id, None)
    if ledger:
        ledger.entities.clear()
        ledger.sample()
        await ledger.store.async_save(ledger.data)
    return True


async def async_remove_entry(hass, entry):
    if not entry.data.get("panel"):
        await storage(hass, entry).async_remove()


async def async_migrate_entry(hass, entry):
    if entry.version in (1, 2, 3):
        options = dict(entry.options)
        # Preserve stable keys for mapped and explicitly named slots.
        named = {k: dict(v) for k, v in options.get("instances", {}).items()}
        if options.get("presence") and "presence" not in named:
            label = "Ocupação" if hass.config.language.startswith("pt") else "Occupancy"
            named["presence"] = {"kind": "presence", "name": label + " 2"}
        elif "presence" not in named and not entry.data.get("panel"):
            options.pop("presence", None)
            registry = er.async_get(hass)
            eid = registry.async_get_entity_id("binary_sensor", DOMAIN, f"{entry.entry_id}_presence")
            if eid:
                registry.async_remove(eid)
        used = {v["name"].casefold() for v in named.values() if v["kind"] == "occupancy"}
        for item in named.values():
            if item["kind"] != "presence":
                continue
            name = item["name"]
            n = 2
            while item["name"].casefold() in used:
                item["name"] = f"{name} ({n})"
                n += 1
            used.add(item["name"].casefold())
            item["kind"] = "occupancy"
        if named:
            options["instances"] = named
        hass.config_entries.async_update_entry(entry, version=VERSION, options=options)
    return entry.version == VERSION
