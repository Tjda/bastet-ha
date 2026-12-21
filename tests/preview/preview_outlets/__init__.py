"""Disposable Docker preview only. Seed the original simulated Living Room once."""
import logging

from homeassistant.const import EVENT_HOMEASSISTANT_STARTED
from homeassistant.helpers import device_registry as dr, entity_registry as er
from homeassistant.util import dt as dt_util

LOG = logging.getLogger(__name__)
NAMES = ["Tomada dos media", "Tomada da secretária", "Tomada da consola",
         "Tomada do router", "Tomada do candeeiro"]


async def async_setup(hass, config):
    async def seed(event):
        if hass.config.location_name != "Bastet Preview":
            return
        entries = hass.config_entries
        LOG.info("Preview outlet fixture started for %s", [r.title for r in entries.async_entries("bastet_rooms")])
        for room in entries.async_entries("bastet_rooms"):
            if room.title != "Living Room":
                continue
            opts = dict(room.options)
            original = (opts.get("power") == ["sensor.potencia_sala"]
                    and opts.get("energy") == ["sensor.consumo_sala"]
                    and opts.get("switch", []) in ([], ["switch.tomada_de_teste"]))
            if original or opts.get("demo_power_5") == ["sensor.preview_socket_5"]:
                named = dict(opts.get("instances", {}))
                registry = er.async_get(hass)
                opts["energy"] = []
                for i, name in enumerate(NAMES, 1):
                    device = dr.async_get(hass).async_get_or_create(
                        config_entry_id=room.entry_id, name=name,
                        identifiers={("preview_outlets", str(i))})
                    for kind, domain in (("switch","switch"), ("power","sensor")):
                        key = kind if i == 1 else f"demo_{kind}_{i}"
                        source = f"{domain}.preview_socket_{i}"
                        if registry.async_get(source).device_id != device.id:
                            registry.async_update_entity(source, device_id=device.id)
                        named[key] = {"kind":kind, "name":name}
                        opts[key] = [source]
                if original:
                    entries.async_update_entry(room, options={**opts,"instances":named})
                    await entries.async_reload(room.entry_id)
            ledger = hass.data.get("bastet_rooms_energy", {}).get(room.entry_id)
            if not ledger or room.options.get("demo_power_5") != ["sensor.preview_socket_5"]:
                LOG.warning("No matching demo mappings for %s", room.title)
                continue
            total = ledger.data["room"]
            if not total.get("demo_seeded"):
                today = dt_util.now().date()
                for i, daily in enumerate([0.36,0.84,0.12,0.22,0.04], 1):
                    bucket = ledger.data["power" if i == 1 else f"demo_power_{i}"]
                    for record in (bucket,total):
                        record["day"] += daily
                        for offset in range(12 + today.month):
                            year, month = today.year - 1 + offset // 12, 1 + offset % 12
                            key = f"{year}-{month:02}"
                            days = today.day if key == today.isoformat()[:7] else 28
                            amount = daily + round(daily*(days-1)*(0.65+((offset*7+i*3)%11)/14),2)
                            record["months"][key] = record["months"].get(key,0) + amount
                total["demo_seeded"] = True
                ledger.sample()
                await ledger.store.async_save(ledger.data)
            from custom_components.bastet_rooms.panel import snapshot
            data = next(r for r in snapshot(hass)["rooms"] if r["id"] == room.entry_id)
            sources = [p for p in data["properties"] if p["kind"] in ("power","switch") and p["source"]]
            pairs = {p["source_device"] for p in sources if p["kind"]=="switch"} & {
                p["source_device"] for p in sources if p["kind"]=="power"}
            LOG.info("Preview outlet readings: %s W, %s pairs, %s months, %s",
                     ledger.power, len(pairs - {None}),
                     len(total["months"]), [(p["name"], hass.states.get(p["entity"]).state)
                                           for p in sources if p["kind"]=="power"])

    hass.bus.async_listen_once(EVENT_HOMEASSISTANT_STARTED, seed)
    return True
