"""Binary observations."""
from homeassistant.components.binary_sensor import BinarySensorEntity

from .entity import RoomProperty, generate


async def async_setup_entry(hass, entry, async_add_entities):
    async_add_entities(generate(entry, "binary_sensor", Observation))


class Observation(RoomProperty, BinarySensorEntity):
    @property
    def is_on(self):
        return self._value
