"""Property catalog and additive room templates, schema v1."""
from dataclasses import dataclass

DOMAIN = "bastet_rooms"
VERSION = 1


@dataclass(frozen=True)
class Property:
    device_class: str
    unit: str | None = None
    alternatives: tuple[str, ...] = ()

    @property
    def platform(self):
        return "sensor" if self.unit else "binary_sensor"

    @property
    def classes(self):
        return [self.device_class, *self.alternatives]


PROPERTIES = {
    "temperature": Property("temperature", "°C"),
    "humidity": Property("humidity", "%"),
    "illuminance": Property("illuminance", "lx"),
    "co2": Property("carbon_dioxide", "ppm"),
    "presence": Property("presence", alternatives=("occupancy",)),
    "motion": Property("motion"),
    "occupancy": Property("occupancy", alternatives=("presence", "motion")),
    "window": Property("window", alternatives=("opening", "door")),
    "door": Property("door", alternatives=("opening", "window")),
    "power": Property("power", "W"),
}
TEMPLATES = {"base": (None, tuple(PROPERTIES))}
TEMPLATES.update(dict.fromkeys(
    ("living_room", "bedroom", "kitchen", "bathroom", "office", "garage"),
    ("base", ()),
))


def keys(room_type):
    parent, additions = TEMPLATES[room_type]
    return (*keys(parent), *additions) if parent else additions
