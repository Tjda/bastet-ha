"""Native room devices and entry lifecycle."""
from homeassistant.helpers import area_registry as ar, device_registry as dr
from homeassistant.helpers import entity_registry as er

from .templates import DOMAIN, VERSION
from .panel import register, show_panel, hide_panel

PLATFORMS = ("sensor", "binary_sensor")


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
    await hass.config_entries.async_forward_entry_setups(entry, PLATFORMS)
    return True


async def async_unload_entry(hass, entry):
    if entry.data.get("panel"):
        hide_panel(hass)
        return True
    return await hass.config_entries.async_unload_platforms(entry, PLATFORMS)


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
