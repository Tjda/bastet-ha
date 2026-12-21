"""Native controls for mapped blinds, alongside the existing status sensors."""
from homeassistant.components.cover import CoverDeviceClass, CoverEntity, CoverEntityFeature as Feature
from homeassistant.exceptions import HomeAssistantError
from homeassistant.helpers import entity_registry as er

from .entity import RoomProperty
from .mapping import compatible
from .templates import DOMAIN, instances, paired_blinds

COMMANDS = {
    "open_cover": Feature.OPEN, "close_cover": Feature.CLOSE, "stop_cover": Feature.STOP,
    "set_cover_position": Feature.SET_POSITION, "open_cover_tilt": Feature.OPEN_TILT,
    "close_cover_tilt": Feature.CLOSE_TILT, "stop_cover_tilt": Feature.STOP_TILT,
    "set_cover_tilt_position": Feature.SET_TILT_POSITION,
}


async def async_setup_entry(hass, entry, async_add_entities):
    blinds = {key: None for key, kind in instances(entry).items()
              if kind == "blind" and entry.options.get(key)}
    label = "Persiana" if hass.config.language.startswith("pt") else "Blind"
    blinds.update({key: {**item, "label": label}
                   for key, item in paired_blinds(entry.options).items()})
    registry = er.async_get(hass)
    active = {f"{entry.entry_id}_{key}" for key in blinds}
    for item in er.async_entries_for_config_entry(registry, entry.entry_id):
        if item.domain == "cover" and item.platform == DOMAIN and item.unique_id not in active:
            registry.async_remove(item.entity_id)
    async_add_entities(RoomBlind(entry, key, paired, label) for key, paired in blinds.items())


class RoomBlind(RoomProperty, CoverEntity):
    _attr_supported_features = Feature(0)

    def __init__(self, entry, key, paired, label):
        super().__init__(entry, key, "blind", paired=paired)
        self.entity_id = self.entity_id.replace("sensor.", "cover.", 1)
        self._attr_device_class = CoverDeviceClass.BLIND
        self._attr_translation_key = None
        if not getattr(self, "_attr_name", None):
            self._attr_name = label

    def _refresh(self):
        super()._refresh()
        state = self.hass.states.get(self.sources[0])
        self._attr_available = bool(state and state.state not in ("unknown", "unavailable")
                                    and compatible(self.hass, self.spec, self.sources[0]))
        attrs = state.attributes if self._attr_available else {}
        self._attr_supported_features = Feature(attrs.get("supported_features", 0)) & sum(COMMANDS.values())
        self._attr_current_cover_position = self._attr_extra_state_attributes.get("current_position")
        self._attr_current_cover_tilt_position = attrs.get("current_tilt_position")
        self._attr_is_closed = self._value == "closed"
        self._attr_is_opening = self._value == "opening"
        self._attr_is_closing = self._value == "closing"

    async def _send(self, action, **data):
        self._refresh()
        if not self.available or not self.supported_features & COMMANDS[action]:
            raise HomeAssistantError(self.sources[0])
        await self.hass.services.async_call(
            "cover", action, {"entity_id": self.sources[0], **data},
            blocking=True, context=self._context,
        )

    async def async_open_cover(self, **kwargs):
        await self._send("open_cover")

    async def async_close_cover(self, **kwargs):
        await self._send("close_cover")

    async def async_stop_cover(self, **kwargs):
        await self._send("stop_cover")

    async def async_set_cover_position(self, **kwargs):
        await self._send("set_cover_position", position=kwargs["position"])

    async def async_open_cover_tilt(self, **kwargs):
        await self._send("open_cover_tilt")

    async def async_close_cover_tilt(self, **kwargs):
        await self._send("close_cover_tilt")

    async def async_stop_cover_tilt(self, **kwargs):
        await self._send("stop_cover_tilt")

    async def async_set_cover_tilt_position(self, **kwargs):
        await self._send("set_cover_tilt_position", tilt_position=kwargs["tilt_position"])
