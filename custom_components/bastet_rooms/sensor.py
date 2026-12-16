"""Measurements."""
from homeassistant.components.sensor import SensorEntity, SensorStateClass

from .entity import RoomProperty, generate


async def async_setup_entry(hass, entry, async_add_entities):
    async_add_entities(generate(entry, "sensor", Measurement))


class Measurement(RoomProperty, SensorEntity):
    _attr_state_class = SensorStateClass.MEASUREMENT

    @property
    def native_unit_of_measurement(self):
        return self.spec.unit

    @property
    def native_value(self):
        return self._value
