"""Admin-only sidebar and local room management API."""
from pathlib import Path
from math import isfinite
from uuid import uuid4

import voluptuous as vol

from homeassistant.components import frontend, panel_custom, websocket_api as ws
from homeassistant.components.http import StaticPathConfig
from homeassistant.helpers import area_registry as ar, entity_registry as er
from homeassistant.util import slugify

from .mapping import compatible, console_sources
from .energy import ids as usage_ids
from .templates import DOMAIN, MULTIPLE, PROPERTIES, TEMPLATES, instance_name, instances, paired_blinds

PATH = "bastet-homes"
URL = "/bastet-homes-assets/panel.js"


async def register(hass):
    await hass.http.async_register_static_paths([
        StaticPathConfig(URL, str(Path(__file__).with_name("panel.js")), False)
    ])
    for command in (list_rooms, create_room, map_source, edit_instance, room_area, save_living):
        ws.async_register_command(hass, command)


async def show_panel(hass):
    await panel_custom.async_register_panel(
        hass, PATH, "bastet-homes-panel", sidebar_title="Bastet Homes",
        sidebar_icon="mdi:home-floor-0", module_url=URL + "?v=0.2.9", require_admin=True,
    )


def hide_panel(hass):
    frontend.async_remove_panel(hass, PATH)


def snapshot(hass):
    registry = er.async_get(hass)
    areas = ar.async_get(hass)
    rooms = []
    for entry in hass.config_entries.async_entries(DOMAIN):
        if entry.data.get("panel"):
            continue
        area = areas.async_get_area(entry.data["area_id"])
        rooms.append({
            "id": entry.entry_id, "name": area.name if area else entry.title,
            "area": entry.data["area_id"], "kind": entry.data["room_type"],
            "helper_room": slugify(entry.title),
            "openings": entry.data.get("openings", []),
            "floor_area": entry.data.get("floor_area"),
            "usage": usage_ids(registry, entry, "room"),
            "properties": [{
                "key": key, "kind": kind, "name": instance_name(entry, key),
                "source_device": getattr(registry.async_get(entry.options[key][0]), "device_id", None)
                if kind in ("switch", "energy", "power") and entry.options.get(key) else None,
                "platform": PROPERTIES[kind].platform,
                "direction": entry.options.get("instances", {}).get(key, {}).get("direction", ""),
                "window": entry.options.get("instances", {}).get(key, {}).get("window"),
                "blind_entity": registry.async_get_entity_id(
                    "sensor", DOMAIN, f"{entry.entry_id}_blind_{key}"
                ) if kind == "window" else None,
                "cover_control": registry.async_get_entity_id(
                    "cover", DOMAIN, f"{entry.entry_id}_{'blind_' if kind == 'window' else ''}{key}"
                ) if kind in ("window", "blind") else None,
                "priority": entry.options.get("instances", {}).get(key, {}).get("priority", "low"),
                "include": entry.options.get("instances", {}).get(key, {}).get("include", True),
                "usage": usage_ids(registry, entry, key) if kind in ("energy", "power") else None,
                "switch": entry.options.get("instances", {}).get(key, {}).get("switch", ""),
                "control": registry.async_get_entity_id(
                    "switch", DOMAIN, f"{entry.entry_id}_control_{key}"
                ) if kind in ("light", "switch", "tv") else None,
                "wall_control": registry.async_get_entity_id(
                    "switch", DOMAIN, f"{entry.entry_id}_control_wall_{key}"
                ) if kind == "light" else None,
                "multiple": kind in MULTIPLE, "domain": PROPERTIES[kind].domain,
                "classes": PROPERTIES[kind].classes,
                "source": next(iter(entry.options.get(key, [])), ""),
                "entity": registry.async_get_entity_id(
                    PROPERTIES[kind].platform, DOMAIN, f"{entry.entry_id}_{key}"
                ),
            } for key, kind in instances(entry).items()],
        })
    return {"rooms": rooms, "consoles": console_sources(hass), "excluded": [
        item.entity_id for item in registry.entities.values() if item.platform == DOMAIN
    ]}


@ws.websocket_command({vol.Required("type"): "bastet_rooms/list"})
@ws.require_admin
@ws.async_response
async def list_rooms(hass, connection, msg):
    connection.send_result(msg["id"], snapshot(hass))


DIRECTION = vol.In(("", "N", "NE", "E", "SE", "S", "SW", "W", "NW"))
WINDOW = vol.Schema({
    vol.Optional("blind"): str,
    vol.Optional("u_value"): vol.Any(None, vol.All(vol.Coerce(float), vol.Range(min=0))),
    vol.Required("direction"): DIRECTION,
    vol.Required("glazing"): vol.Any(None, vol.All(vol.Coerce(float), vol.Range(min=0))),
})


@ws.websocket_command({
    vol.Required("type"): "bastet_rooms/room_area",
    vol.Required("room"): str,
    vol.Required("floor_area"): vol.Any(None, vol.All(vol.Coerce(float), vol.Range(min=0, min_included=False))),
})
@ws.require_admin
@ws.async_response
async def room_area(hass, connection, msg):
    entry = hass.config_entries.async_get_entry(msg["room"])
    if not entry or entry.domain != DOMAIN or entry.data.get("panel"):
        connection.send_error(msg["id"], "invalid_room", "Unknown room")
        return
    area = msg["floor_area"]
    if area is not None and (not isfinite(area) or area <= 0):
        connection.send_error(msg["id"], "invalid_area", "Invalid floor area")
        return
    hass.config_entries.async_update_entry(entry, data={**entry.data, "floor_area": area})
    connection.send_result(msg["id"], snapshot(hass))


@ws.websocket_command({
    vol.Required("type"): "bastet_rooms/create",
    vol.Required("name"): vol.All(str, vol.Length(min=1, max=100)),
    vol.Required("room_type"): vol.In(tuple(TEMPLATES)[1:]),
    vol.Optional("area"): str, vol.Optional("floor"): str,
})
@ws.require_admin
@ws.async_response
async def create_room(hass, connection, msg):
    data = {k: msg[k] for k in ("name", "room_type", "area", "floor") if k in msg}
    result = await hass.config_entries.flow.async_init(
        DOMAIN, context={"source": "import"}, data=data
    )
    if result["type"] != "create_entry":
        if result.get("flow_id") and result["type"] == "form":
            hass.config_entries.flow.async_abort(result["flow_id"])
        connection.send_error(msg["id"], "invalid_room", "Check area and room name")
        return
    connection.send_result(msg["id"], result["result"].entry_id)


@ws.websocket_command({
    vol.Required("type"): "bastet_rooms/map",
    vol.Required("room"): str, vol.Required("key"): str,
    vol.Required("source"): str,
})
@ws.require_admin
@ws.async_response
async def map_source(hass, connection, msg):
    entries = hass.config_entries
    entry = entries.async_get_entry(msg["room"])
    key, source = msg["key"], msg["source"]
    if (not entry or entry.domain != DOMAIN or entry.data.get("panel")
            or key not in instances(entry)
            or (source and not compatible(hass, PROPERTIES[instances(entry)[key]], source))):
        connection.send_error(msg["id"], "invalid_source", "Check room and source")
        return
    options = {**entry.options, key: [source] if source else []}
    await save(hass, connection, msg, entry, options)


@ws.websocket_command({
    vol.Required("type"): "bastet_rooms/instance",
    vol.Required("room"): str, vol.Required("key"): str,
    vol.Required("action"): vol.In(("add", "rename", "remove")),
    vol.Optional("name"): vol.All(str, vol.Length(max=80)),
    vol.Optional("source"): vol.All(str, vol.Length(min=1)),
    vol.Optional("direction"): DIRECTION,
    vol.Optional("window"): WINDOW,
    vol.Optional("priority"): vol.In(("low", "medium", "high")),
})
@ws.require_admin
@ws.async_response
async def edit_instance(hass, connection, msg):
    entry = hass.config_entries.async_get_entry(msg["room"])
    key, action = msg["key"], msg["action"]
    if not entry or entry.domain != DOMAIN or entry.data.get("panel"):
        connection.send_error(msg["id"], "invalid_room", "Unknown room")
        return
    kind = instances(entry).get(key)
    if kind not in MULTIPLE or (action == "remove" and key == kind):
        connection.send_error(msg["id"], "invalid_property", "Invalid property")
        return
    options = dict(entry.options)
    named = dict(options.get("instances", {}))
    removed = None
    if action == "remove":
        named.pop(key)
        options.pop(key, None)
        removed = er.async_get(hass).async_get_entity_id(
            PROPERTIES[kind].platform, DOMAIN, f"{entry.entry_id}_{key}"
        )
    else:
        name = msg.get("name", "").strip()
        source = msg.get("source")
        if source and not compatible(hass, PROPERTIES[kind], source):
            connection.send_error(msg["id"], "invalid_source", "Check source")
            return
        if action == "add":
            key = uuid4().hex
        if not name or any(
            k != key and v["kind"] == kind and v["name"].casefold() == name.casefold()
            for k, v in named.items()
        ):
            connection.send_error(msg["id"], "invalid_name", "Enter a unique name")
            return
        item = {**named.get(key, {}), "kind": kind, "name": name}
        if "priority" in msg:
            if kind not in ("energy", "power"):
                connection.send_error(msg["id"], "invalid_property", "Invalid meter")
                return
            item["priority"] = msg["priority"]
        if "direction" in msg:
            if kind != "door":
                connection.send_error(msg["id"], "invalid_property", "Invalid door direction")
                return
            item["direction"] = msg["direction"]
        if "window" in msg:
            blind = msg["window"].get("blind")
            if (blind and blind != item.get("window", {}).get("blind")
                    and not compatible(hass, PROPERTIES["blind"], blind)):
                connection.send_error(msg["id"], "invalid_source", "Invalid cover")
                return
            u_value = msg["window"].get("u_value")
            if u_value is not None and (not isfinite(u_value) or u_value < 0):
                connection.send_error(msg["id"], "invalid_area", "Invalid U-value")
                return
            area = msg["window"]["glazing"]
            if kind != "window" or (area is not None and (not isfinite(area) or area < 0)):
                connection.send_error(msg["id"], "invalid_area", "Invalid glazing")
                return
            item["window"] = {**item.get("window", {}), **msg["window"]}
        named[key] = item
        if source:
            options[key] = [source]
    options["instances"] = named
    await save(hass, connection, msg, entry, options, removed)


@ws.websocket_command({
    vol.Required("type"): "bastet_rooms/save_living",
    vol.Required("room"): str,
    vol.Optional("floor_area"): vol.Any(None, vol.Coerce(float)),
    vol.Required("changes"): [{
        vol.Required("key"): str,
        vol.Optional("create"): bool,
        vol.Optional("include"): bool,
        vol.Optional("source"): str,
        vol.Optional("name"): vol.All(str, vol.Length(max=80)),
        vol.Optional("direction"): DIRECTION,
        vol.Optional("window"): WINDOW,
        vol.Optional("priority"): vol.In(("low", "medium", "high")),
        vol.Optional("switch"): str,
    }],
})
@ws.require_admin
@ws.async_response
async def save_living(hass, connection, msg):
    """Keep the original WebSocket name for cached panels of every room type."""
    entry = hass.config_entries.async_get_entry(msg["room"])
    if (not entry or entry.domain != DOMAIN or entry.data.get("panel")
            or entry.data.get("room_type") not in tuple(TEMPLATES)[1:]):
        connection.send_error(msg["id"], "invalid_room", "Unknown room")
        return
    data = dict(entry.data)
    options = dict(entry.options)
    named = dict(options.get("instances", {}))
    kinds = instances(entry)
    if "floor_area" in msg:
        area = msg["floor_area"]
        if area is not None and (not isfinite(area) or area <= 0):
            connection.send_error(msg["id"], "invalid_area", "Invalid room size")
            return
        data["floor_area"] = area
    for change in msg["changes"]:
        key = change["key"]
        kind = kinds.get(key)
        if not kind or (change.get("create") and (kind not in MULTIPLE or key != kind)):
            connection.send_error(msg["id"], "invalid_property", "Invalid property")
            return
        if change.get("create"):
            key = uuid4().hex
        if "source" in change:
            source = change["source"]
            if source and not compatible(hass, PROPERTIES[kind], source):
                connection.send_error(msg["id"], "invalid_source", "Invalid source")
                return
            options[key] = [source] if source else []
        if kind not in MULTIPLE:
            continue
        item = {**named.get(key, {}), "kind": kind}
        name = change.get("name", item.get("name", "")).strip()
        if not name:
            connection.send_error(msg["id"], "invalid_name", "Missing name")
            return
        item["name"] = name
        if "include" in change:
            if kind not in ("energy", "power"):
                connection.send_error(msg["id"], "invalid_property", "Invalid meter")
                return
            item["include"] = change["include"]
        if "direction" in change:
            if kind != "door":
                connection.send_error(msg["id"], "invalid_property", "Invalid door direction")
                return
            item["direction"] = change["direction"]
        if "window" in change:
            window = change["window"]
            blind = window.get("blind")
            if (kind != "window" or any(v is not None and (not isfinite(v) or v < 0)
                    for v in (window["glazing"], window.get("u_value")))):
                connection.send_error(msg["id"], "invalid_area", "Invalid window")
                return
            if (blind and blind != item.get("window", {}).get("blind")
                    and not compatible(hass, PROPERTIES["blind"], blind)):
                connection.send_error(msg["id"], "invalid_source", "Invalid cover")
                return
            item["window"] = window
        if "switch" in change:
            switch = change["switch"]
            if kind != "light" or (switch and not compatible(hass, PROPERTIES["switch"], switch)):
                connection.send_error(msg["id"], "invalid_source", "Invalid switch")
                return
            item["switch"] = switch
        if "priority" in change:
            if kind not in ("energy", "power"):
                connection.send_error(msg["id"], "invalid_property", "Invalid meter")
                return
            item["priority"] = change["priority"]
        named[key] = item
    if len({(v["kind"], v["name"].casefold()) for v in named.values()}) != len(named):
        connection.send_error(msg["id"], "invalid_name", "Duplicate names")
        return
    options["instances"] = named
    await save(hass, connection, msg, entry, options, data=data)


async def save(hass, connection, msg, entry, options, removed=None, *, data=None):
    entries = hass.config_entries
    detached = paired_blinds(entry.options).keys() - paired_blinds(options).keys()
    if entries.async_update_entry(entry, options=options, data=entry.data if data is None else data):
        if not await entries.async_reload(entry.entry_id):
            connection.send_error(msg["id"], "reload_failed", "Reload failed")
            return
    registry = er.async_get(hass)
    for key in detached:
        entity_id = registry.async_get_entity_id("sensor", DOMAIN, f"{entry.entry_id}_{key}")
        if entity_id:
            registry.async_remove(entity_id)
    if removed and er.async_get(hass).async_get(removed):
        er.async_get(hass).async_remove(removed)
    connection.send_result(msg["id"], snapshot(hass))
