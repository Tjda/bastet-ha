"""Power controls that mirror explicitly mapped, controllable sources."""
from homeassistant.components.media_player import MediaPlayerEntityFeature
from homeassistant.components.switch import SwitchDeviceClass, SwitchEntity
from homeassistant.core import callback
from homeassistant.exceptions import HomeAssistantError
from homeassistant.helpers import entity_registry as er
from homeassistant.helpers.device_registry import DeviceInfo
from homeassistant.helpers.event import async_track_state_change_event
from homeassistant.util import slugify

from .mapping import compatible
from .templates import DOMAIN, PROPERTIES, instances, instance_name

POWER = MediaPlayerEntityFeature.TURN_ON | MediaPlayerEntityFeature.TURN_OFF


def supports_power(hass, kind, source):
    """A network tracker or binary sensor must never become a power switch."""
    state = hass.states.get(source)
    if not state or not compatible(hass, PROPERTIES[kind], source):
        return False
    if state.domain == "media_player":
        return (state.attributes.get("supported_features", 0) & POWER) == POWER
    return state.domain in ("light", "switch", "remote")


async def async_setup_entry(hass, entry, async_add_entities):
    bindings = {}
    for key, kind in instances(entry).items():
        if kind not in ("light", "switch", "tv"):
            continue
        name = instance_name(entry, key) or kind
        if sources := entry.options.get(key):
            bindings[key] = (kind, sources[0], name)
        if kind == "light" and (wall := entry.options.get("instances", {}).get(key, {}).get("switch")):
            bindings[f"wall_{key}"] = ("switch", wall, name)

    registry = er.async_get(hass)
    prefix = f"{entry.entry_id}_control_"
    for item in er.async_entries_for_config_entry(registry, entry.entry_id):
        if item.domain == "switch" and item.unique_id.startswith(prefix):
            key = item.unique_id[len(prefix):]
            if key not in bindings or bindings[key][1].partition(".")[0] not in (
                "media_player", "light", "switch", "remote"
            ):
                registry.async_remove(item.entity_id)

    pending = dict(bindings)

    @callback
    def discover(event=None):
        # Some integrations publish their first state after Bastet starts.
        for key, (kind, source, name) in list(pending.items()):
            if event and event.data["entity_id"] != source:
                continue
            if supports_power(hass, kind, source):
                del pending[key]
                async_add_entities([RoomPower(entry, key, kind, source, name, hass.config.language)])

    discover()
    if pending:
        entry.async_on_unload(async_track_state_change_event(
            hass, {source for _, source, _ in pending.values()}, discover
        ))


class RoomPower(SwitchEntity):
    """Read from the source and delegate only explicit on/off requests."""

    _attr_should_poll = False
    _attr_has_entity_name = True

    def __init__(self, entry, key, kind, source, name, language):
        self._kind = kind
        self._source = source
        wall = key.startswith("wall_")
        label = ("Interruptor" if wall else "Controlo") if language.startswith("pt") else (
            "Wall switch" if wall else "Power")
        self._attr_name = f"{label} · {name}"
        self._attr_unique_id = f"{entry.entry_id}_control_{key}"
        self.entity_id = f"switch.bastet_{'wall_' if wall else ''}{slugify(name) or kind}_{slugify(entry.title)}"
        self._attr_device_info = DeviceInfo(identifiers={(DOMAIN, entry.entry_id)})
        self._attr_extra_state_attributes = {
            "source_entity": source, "room_id": entry.entry_id, "control_key": key,
        }
        if kind == "switch" and not wall:
            self._attr_device_class = SwitchDeviceClass.OUTLET

    async def async_added_to_hass(self):
        await super().async_added_to_hass()
        self.async_on_remove(async_track_state_change_event(self.hass, [self._source], self._changed))
        self._refresh()

    @callback
    def _changed(self, event):
        self._refresh()
        self.async_write_ha_state()

    def _refresh(self):
        state = self.hass.states.get(self._source)
        self._attr_available = bool(state and state.state not in ("unavailable", "unknown")
                                    and supports_power(self.hass, self._kind, self._source))
        self._attr_is_on = state.state not in ("off", "standby") if self._attr_available else None

    async def _command(self, service):
        self._refresh()
        if not self.available:
            raise HomeAssistantError(self._source)
        await self.hass.services.async_call(
            self._source.partition(".")[0], service, {"entity_id": self._source},
            blocking=True, context=self._context,
        )

    async def async_turn_on(self, **kwargs):
        await self._command("turn_on")

    async def async_turn_off(self, **kwargs):
        await self._command("turn_off")
