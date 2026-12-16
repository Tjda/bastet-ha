"""Room properties subscribe to their own providers."""
from homeassistant.core import callback
from homeassistant.helpers.device_registry import DeviceInfo
from homeassistant.helpers.entity import Entity
from homeassistant.helpers.event import async_track_state_change_event
from homeassistant.util import slugify

from .mapping import resolve
from .templates import DOMAIN, PROPERTIES, keys


def generate(entry, platform, cls):
    for key in keys(entry.data["room_type"]):
        if PROPERTIES[key].platform == platform:
            yield cls(entry, key)


class RoomProperty(Entity):
    _attr_should_poll = False
    _attr_has_entity_name = True
    _value = None
    _last_valid = None

    def __init__(self, entry, key):
        self.spec = PROPERTIES[key]
        self.sources = entry.options.get(key, [])
        self._attr_translation_key = key
        self._attr_unique_id = f"{entry.entry_id}_{key}"
        self.entity_id = f"{self.spec.platform}.bastet_{slugify(entry.title)}_{key}"
        self._attr_device_info = DeviceInfo(identifiers={(DOMAIN, entry.entry_id)})
        self._attr_device_class = self.spec.device_class
        self.metadata = {
            "room_id": entry.entry_id,
            "room_type": entry.data["room_type"],
            "property_id": key,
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
        if status == "available":
            self._last_valid = self.hass.states.get(self.sources[0]).last_updated.isoformat()
        self._attr_extra_state_attributes = {
            **self.metadata, "source_status": status, "last_valid_update": self._last_valid
        }
