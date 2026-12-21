"""Provider validation and single-source normalization."""
from math import isfinite
import re

from homeassistant.helpers import device_registry as dr, entity_registry as er
from homeassistant.util.unit_conversion import EnergyConverter, PowerConverter, TemperatureConverter

from .templates import DOMAIN

CONSOLE_DOMAINS = ("media_player", "remote", "binary_sensor", "device_tracker", "switch", "sensor")
BRANDS = (
    (re.compile(r"\bx[ -]?box(?:360|one|series[ xs]*)?\b"), "Xbox"),
    (re.compile(r"\b(?:play\s*station|ps)\s*[345]?(?:pro|slim)?\b"), "PlayStation"),
    (re.compile(r"\bnintendo(?:switch[2]?)?\b"), "Nintendo"),
)


def console_brand(hass, state):
    """Recognize console status providers, excluding accessory and account data."""
    attrs = state.attributes
    category = attrs.get("device_class")
    if state.domain not in CONSOLE_DOMAINS:
        return None
    if state.domain == "sensor" and (attrs.get("unit_of_measurement") or category not in (None, "enum")):
        return None
    if state.domain == "binary_sensor" and category not in (None, "connectivity", "power", "running", "plug"):
        return None
    item = er.async_get(hass).async_get(state.entity_id)
    if item and (item.platform == DOMAIN or item.entity_category):
        return None
    device = dr.async_get(hass).async_get(item.device_id) if item and item.device_id else None
    label = " ".join(filter(None, (state.object_id, attrs.get("friendly_name"),
                                    item.original_name if item else None))).lower()
    label = re.sub(r"[_-]+", " ", label)
    if state.domain != "media_player" and re.search(
        r"\b(battery|bateria|controller|comando|gamepad|friend|profile|achievement|storage|update|last seen|gamertag|headset|avatar|parental)\b", label
    ):
        return None
    if state.domain == "sensor" and not re.search(r"\b(status|state|estado|power|online|connectivity)\b", label):
        return None
    if device:
        label += " " + " ".join(filter(None, (device.name, device.name_by_user,
                                                device.model, device.manufacturer))).lower()
    for pattern, brand in BRANDS:
        if pattern.search(label):
            return brand
    return None


def console_sources(hass):
    return {state.entity_id: brand for state in hass.states.async_all(CONSOLE_DOMAINS)
            if (brand := console_brand(hass, state))}


def compatible(hass, spec, entity_id):
    registered = er.async_get(hass).async_get(entity_id)
    state = hass.states.get(entity_id)
    return (
        not (registered and registered.platform == DOMAIN)
        and state is not None
        and (state.domain == spec.domain or
             (spec.domain == "media_player" and console_brand(hass, state) is not None))
        and (not spec.classes or state.attributes.get("device_class") in spec.classes)
    )


def resolve(hass, spec, sources):
    if not sources:
        return None, "unconfigured"
    source = sources[0]
    state = hass.states.get(source)
    if not state or state.state == "unavailable":
        return None, "unavailable"
    if state.state == "unknown":
        return None, "unknown"
    if not compatible(hass, spec, source):
        return None, "degraded"
    if spec.states:
        if spec.domain == "media_player" and state.domain != spec.domain:
            value = state.state.strip().lower()
            if state.domain == "device_tracker" or state.attributes.get("device_class") == "connectivity":
                value = {"home":"online", "not_home":"offline", "on":"online", "off":"offline"}.get(value, value)
            elif state.domain == "sensor":
                value = {"rest mode":"standby", "rest_mode":"standby", "sleep":"standby",
                         "active":"on", "connected":"online", "disconnected":"offline"}.get(value, value)
            return (value, "available") if value in spec.states else (None, "degraded")
        return (state.state, "available") if state.state in spec.states else (None, "degraded")
    if not spec.unit:
        if state.state in ("on", "off"):
            return state.state == "on", "available"
        return None, "degraded"
    try:
        value = float(state.state)
        unit = state.attributes.get("unit_of_measurement")
        if unit != spec.unit:
            converter = {"temperature": TemperatureConverter,
                         "energy": EnergyConverter,
                         "power": PowerConverter}.get(spec.device_class)
            if not converter or unit not in converter.VALID_UNITS:
                return None, "degraded"
            value = converter.convert(value, unit, spec.unit)
        if isfinite(value):
            return value, "available"
    except (ValueError, TypeError, OverflowError):
        pass
    return None, "degraded"
