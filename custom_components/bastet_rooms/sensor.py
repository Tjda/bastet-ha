"""Measurements."""
from homeassistant.components.sensor import SensorEntity, SensorStateClass

from .entity import RoomProperty, generate
from .energy import setup_usage


async def async_setup_entry(hass, entry, async_add_entities):
    async_add_entities(generate(entry, "sensor", Measurement, language=hass.config.language))
    await setup_usage(hass, entry, async_add_entities)


class Measurement(RoomProperty, SensorEntity):
    def __init__(self, entry, key, kind, *, paired=None):
        super().__init__(entry, key, kind, paired=paired)
        if self.spec.states:
            self._attr_options = list(self.spec.states)
            self._attr_translation_key = kind
        elif kind == "energy":
            self._attr_state_class = SensorStateClass.TOTAL
        else:
            self._attr_state_class = SensorStateClass.MEASUREMENT

    @property
    def native_unit_of_measurement(self):
        return self.spec.unit

    @property
    def native_value(self):
        return self._value
