"""Exclude names, timestamps, IDs and readings."""
from homeassistant.helpers import entity_registry as er

from .mapping import resolve
from .templates import PROPERTIES, instances


async def async_get_config_entry_diagnostics(hass, entry):
    if entry.data.get("panel"):
        return {"panel": True}
    registry = er.async_get(hass)
    result = {}
    for key, kind in instances(entry).items():
        spec = PROPERTIES[kind]
        uid = f"{entry.entry_id}_{key}"
        eid = registry.async_get_entity_id(spec.platform, entry.domain, uid)
        result[key] = ("disabled" if eid and registry.async_get(eid).disabled
                       else resolve(hass, spec, entry.options.get(key, []))[1])
    return {"room_type": entry.data["room_type"], "properties": result}
