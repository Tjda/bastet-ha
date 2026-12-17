"""Room properties subscribe to their own providers."""
from homeassistant.core import callback
from homeassistant.helpers.device_registry import DeviceInfo
from homeassistant.helpers.entity import Entity
from homeassistant.helpers.event import async_track_state_change_event
from homeassistant.util import slugify

from .mapping import resolve
from .templates import DOMAIN, PROPERTIES, instance_name, instances


def generate(entry, platform, cls):
    for key, kind in instances(entry).items():
        if PROPERTIES[kind].platform == platform:
            yield cls(entry, key, kind)


class RoomProperty(Entity):
    _attr_should_poll = False
    _attr_has_entity_name = True
    _value = None
    _last_valid = None

    def __init__(self, entry, key, kind):
        self.spec = PROPERTIES[kind]
        self.sources = entry.options.get(key, [])
        name = instance_name(entry, key)
        if name:
            self._attr_name = name
        else:
            self._attr_translation_key = kind
        self._attr_unique_id = f"{entry.entry_id}_{key}"
        suffix = kind if key == kind else f"{kind}_{slugify(name) or key}"
        self.entity_id = f"{self.spec.platform}.bastet_{slugify(entry.title)}_{suffix}"
        self._attr_device_info = DeviceInfo(identifiers={(DOMAIN, entry.entry_id)})
        self._attr_device_class = self.spec.device_class
        self.metadata = {
            "room_id": entry.entry_id,
            "room_type": entry.data["room_type"],
            "property_id": kind,
            "instance_id": key,
            "source_entity": self.sources[0] if self.sources else None,
            "mapping_status": "mapped" if self.sources else "unconfigured",
            "aggregation_method": "single",
        }

    async def async_added_to_hass(self):
        await super().async_added_to_hass()
        if self.sources:
            self.async_on_remove(async_track_state_change_event(
                self.hass, self.sources, self._changed
            ))
        self._refresh()

    @callback
    def _changed(self, event):
        self._refresh()
        self.async_write_ha_state()

    def _refresh(self):
        self._value, status = resolve(self.hass, self.spec, self.sources)
        self._attr_available = status != "unavailable"
        details = {}
        if status == "available":
            source = self.hass.states.get(self.sources[0])
            self._last_valid = source.last_updated.isoformat()
            if self.spec.domain == "cover":
                position = source.attributes.get("current_position")
                if type(position) in (float, int) and 0 <= position <= 100:
                    details["current_position"] = position
        self._attr_extra_state_attributes = {
            **self.metadata, **details, "source_status": status, "last_valid_update": self._last_valid
        }
