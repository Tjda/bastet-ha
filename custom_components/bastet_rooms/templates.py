"""Property catalog and additive room templates, schema v4."""
from dataclasses import dataclass

DOMAIN = "bastet_rooms"
VERSION = 4
MULTIPLE = ("motion", "occupancy", "window", "door", "power",
            "energy", "light", "blind", "switch", "tv")


@dataclass(frozen=True)
class Property:
    device_class: str | None
    unit: str | None = None
    alternatives: tuple[str, ...] = ()
    source_domain: str | None = None
    states: tuple[str, ...] = ()

    @property
    def platform(self):
        return "sensor" if self.unit or self.states else "binary_sensor"

    @property
    def domain(self):
        return self.source_domain or self.platform

    @property
    def classes(self):
        return [] if self.source_domain else [self.device_class, *self.alternatives]


PROPERTIES = {
    "temperature": Property("temperature", "°C"),
    "humidity": Property("humidity", "%"),
    "illuminance": Property("illuminance", "lx"),
    "co2": Property("carbon_dioxide", "ppm"),
    "occupancy": Property("occupancy", alternatives=("presence", "motion")),
    "motion": Property("motion"),
    "window": Property("window", alternatives=("opening", "door")),
    "door": Property("door", alternatives=("opening", "window")),
    "light": Property("light", source_domain="light"),
    "switch": Property(None, source_domain="switch"),
    "tv": Property("enum", source_domain="media_player",
                      states=("off", "on", "standby", "idle", "playing", "paused", "buffering", "online", "offline")),
    "blind": Property("enum", source_domain="cover",
                      states=("open", "closed", "opening", "closing")),
    "power": Property("power", "W"),
    "energy": Property("energy", "kWh"),
}
TEMPLATES = {"base": (None, tuple(PROPERTIES))}
TEMPLATES.update(dict.fromkeys(
    ("living_room", "bedroom", "kitchen", "bathroom", "office", "garage"),
    ("base", ()),
))


def keys(room_type):
    parent, additions = TEMPLATES[room_type]
    return (*keys(parent), *additions) if parent else additions


def instances(entry):
    """Map persistent instance keys to their semantic type, grouped by type."""
    result = {}
    for kind in keys(entry.data["room_type"]):
        result[kind] = kind
        if kind in MULTIPLE:
            for key, item in entry.options.get("instances", {}).items():
                if key != kind and item["kind"] == kind:
                    result[key] = kind
    return result


def instance_name(entry, key):
    return entry.options.get("instances", {}).get(key, {}).get("name")


def paired_blinds(options):
    """Derive stable child keys without adding standalone rows to the editor."""
    return {
        f"blind_{key}": {"kind": "blind", "name": item["name"], "cover": cover}
        for key, item in options.get("instances", {}).items()
        if item["kind"] == "window" and (cover := item.get("window", {}).get("blind"))
    }
