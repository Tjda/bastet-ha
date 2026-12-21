"""Calendar consumption derived from mapped meters. Never persist watt samples."""
from datetime import datetime, timedelta

from homeassistant.components.sensor import SensorDeviceClass, SensorEntity
from homeassistant.core import callback
from homeassistant.helpers import entity_registry as er
from homeassistant.helpers.device_registry import DeviceInfo
from homeassistant.helpers.event import async_track_state_change_event, async_track_time_change
from homeassistant.helpers.storage import Store
from homeassistant.util import dt as dt_util, slugify

from .mapping import resolve
from .templates import DOMAIN, PROPERTIES, instance_name, instances

PERIODS = ("day", "month", "year")
ROOM = "room"


def storage(hass, entry):
    return Store(hass, 1, f"{DOMAIN}.energy.{entry.entry_id}", atomic_writes=True)


def meters(entry):
    return {key: (kind, entry.options[key][0]) for key, kind in instances(entry).items()
            if kind in ("power", "energy") and entry.options.get(key)}


def ids(registry, entry, key):
    periods = (*PERIODS, "now") if key == ROOM else PERIODS
    return {period: registry.async_get_entity_id(
        "sensor", DOMAIN, f"{entry.entry_id}_usage_{key}_{period}") for period in periods}


def roll(bucket, now):
    day = now.date().isoformat()
    if bucket.get("date") != day:
        bucket.update(date=day, day=0.0)
    bucket.setdefault("months", {}).setdefault(day[:7], 0.0)


def credit(bucket, start, end, amount):
    """Split an interval by elapsed seconds at local midnight, including DST."""
    roll(bucket, end)
    cursor, finish = start.timestamp(), end.timestamp()
    duration = finish - cursor
    if duration <= 0 or amount <= 0:
        return
    while cursor < finish:
        local = datetime.fromtimestamp(cursor, end.tzinfo)
        midnight = datetime.combine(local.date() + timedelta(days=1), datetime.min.time(), end.tzinfo)
        stop = min(finish, midnight.timestamp())
        part = amount * (stop - cursor) / duration
        day = local.date().isoformat()
        if day == bucket["date"]:
            bucket["day"] += part
        month = day[:7]
        bucket["months"][month] = bucket["months"].get(month, 0.0) + part
        cursor = stop


def period_value(bucket, period):
    if period == "day":
        return bucket["day"]
    if period == "month":
        return bucket["months"][bucket["date"][:7]]
    return sum(value for month, value in bucket["months"].items()
               if month.startswith(bucket["date"][:4]))


class EnergyLedger:
    def __init__(self, hass, entry, store, data):
        self.hass = hass
        self.entry = entry
        self.store = store
        self.data = data
        self.bindings = meters(entry)
        self.watts = {}
        self.entities = []
        self.pending = False
        self.power = None
        self.partial = False
        self.included = set()
        self.live = set()
        registry = er.async_get(hass)
        # A detached meter must not charge the room for its time away.
        for key in data.keys() - self.bindings.keys() - {ROOM}:
            data[key].pop("baseline", None)
            data[key].pop("source", None)
        devices = {}
        for key, (kind, source) in self.bindings.items():
            item = registry.async_get(source)
            devices[key] = item.device_id if item else None
            bucket = data.setdefault(key, {})
            if bucket.get("source") != source:
                bucket.pop("baseline", None)
                bucket["source"] = source
        data.setdefault(ROOM, {})
        seen, measured = set(), set()
        for key in sorted(self.bindings, key=lambda k: self.bindings[k][0] != "energy"):
            kind, source = self.bindings[key]
            config = entry.options.get("instances", {}).get(key, {})
            if not config.get("include", True) or source in seen:
                continue
            seen.add(source)
            if kind == "energy" and devices[key]:
                measured.add(devices[key])
            if kind == "power":
                self.live.add(key)
                if devices[key] in measured:
                    continue
            self.included.add(key)

    @callback
    def sample(self, event=None):
        now = dt_util.now()
        roll(self.data[ROOM], now)
        self.partial = False
        live = []
        for key, (kind, source) in self.bindings.items():
            bucket = self.data[key]
            roll(bucket, now)
            value, status = resolve(self.hass, PROPERTIES[kind], [source])
            if status != "available" or value < 0:
                value = None
                if key in self.included or key in self.live:
                    self.partial = True
            amount = 0
            if kind == "power":
                start, previous = self.watts.get(key, (now, None))
                if previous is not None:
                    amount = previous * (now.timestamp() - start.timestamp()) / 3600000
                self.watts[key] = (now, value)
                if key in self.live and value is not None:
                    live.append(value)
            else:
                if value is None:
                    continue
                stamp, previous = bucket.get("baseline", (now.timestamp(), value))
                start = datetime.fromtimestamp(stamp, now.tzinfo)
                # The initial counter is a baseline. A drop starts a new cycle.
                amount = value - previous if value >= previous else value
                bucket["baseline"] = (now.timestamp(), value)
            credit(bucket, start, now, amount)
            if key in self.included:
                credit(self.data[ROOM], start, now, amount)
        self.power = round(sum(live), 3) if live else None
        for entity in self.entities:
            if entity.hass:
                entity.async_write_ha_state()
        if not self.pending:
            self.pending = True
            self.store.async_delay_save(self.snapshot, 30)

    @callback
    def snapshot(self):
        self.pending = False
        return self.data


class Usage(SensorEntity):
    _attr_has_entity_name = True
    _attr_should_poll = False

    def __init__(self, ledger, key, period):
        self.ledger, self.key, self.period = ledger, key, period
        entry = ledger.entry
        pt = ledger.hass.config.language.startswith("pt")
        labels = ({"day":"Hoje", "month":"Este mês", "year":"Este ano", "now":"Agora"}
                  if pt else {"day":"Today", "month":"This month", "year":"This year", "now":"Now"})
        name = ("Divisão" if pt else "Room") if key == ROOM else instance_name(entry, key) or key
        self._attr_name = f"{name} · {labels[period]}"
        self._attr_unique_id = f"{entry.entry_id}_usage_{key}_{period}"
        prefix = ROOM if key == ROOM else slugify(name)
        self.entity_id = f"sensor.bastet_{prefix}_{period}_{slugify(entry.title)}"
        self._attr_device_info = DeviceInfo(identifiers={(DOMAIN, entry.entry_id)})
        self._attr_device_class = SensorDeviceClass.POWER if period == "now" else SensorDeviceClass.ENERGY
        self._attr_native_unit_of_measurement = "W" if period == "now" else "kWh"
        self._attr_suggested_display_precision = 1 if period == "now" else 3

    @property
    def native_value(self):
        if self.period == "now":
            return self.ledger.power
        return round(period_value(self.ledger.data[self.key], self.period), 6)

    @property
    def extra_state_attributes(self):
        if self.period != "month":
            return {}
        bucket = self.ledger.data[self.key]
        attrs = {"months": {k: round(v, 6) for k, v in bucket["months"].items()}}
        if self.key == ROOM:
            attrs["partial"] = self.ledger.partial
        else:
            attrs["included"] = self.key in self.ledger.included
            attrs["estimated"] = self.ledger.bindings[self.key][0] == "power"
        return attrs


async def setup_usage(hass, entry, add):
    store = storage(hass, entry)
    data = await store.async_load() or {}
    ledger = EnergyLedger(hass, entry, store, data)
    if ledger.bindings:
        ledger.sample()
        ledger.entities = [Usage(ledger, key, period)
                           for key in [ROOM, *ledger.bindings] for period in PERIODS]
        ledger.entities.append(Usage(ledger, ROOM, "now"))
        entry.async_on_unload(async_track_state_change_event(
            hass, {s for _, s in ledger.bindings.values()}, ledger.sample))
        entry.async_on_unload(async_track_time_change(hass, ledger.sample, second=0))
        hass.data.setdefault(DOMAIN + "_energy", {})[entry.entry_id] = ledger
    elif data.keys() - {ROOM}:
        await store.async_save(data)
    registry = er.async_get(hass)
    active = {entity.unique_id for entity in ledger.entities}
    for item in er.async_entries_for_config_entry(registry, entry.entry_id):
        if item.unique_id.startswith(f"{entry.entry_id}_usage_") and item.unique_id not in active:
            registry.async_remove(item.entity_id)
    add(ledger.entities)
