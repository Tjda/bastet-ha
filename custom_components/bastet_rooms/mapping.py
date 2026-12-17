"""Provider validation and single-source normalization."""
from math import isfinite

from homeassistant.helpers import entity_registry as er
from homeassistant.util.unit_conversion import EnergyConverter, PowerConverter, TemperatureConverter

from .templates import DOMAIN


def compatible(hass, spec, entity_id):
    registered = er.async_get(hass).async_get(entity_id)
    state = hass.states.get(entity_id)
    return (
        entity_id.startswith(spec.domain + ".")
        and not (registered and registered.platform == DOMAIN)
        and state is not None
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
