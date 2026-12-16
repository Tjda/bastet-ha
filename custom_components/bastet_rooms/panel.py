"""Admin-only sidebar and local room management API."""
from pathlib import Path

import voluptuous as vol

from homeassistant.components import frontend, panel_custom, websocket_api as ws
from homeassistant.components.http import StaticPathConfig
from homeassistant.helpers import area_registry as ar, entity_registry as er

from .mapping import compatible
from .templates import DOMAIN, PROPERTIES, TEMPLATES, keys

PATH = "bastet-homes"
URL = "/bastet-homes-assets/panel.js"


async def register(hass):
    await hass.http.async_register_static_paths([
        StaticPathConfig(URL, str(Path(__file__).with_name("panel.js")), False)
    ])
    for command in (list_rooms, create_room, map_source):
        ws.async_register_command(hass, command)


async def show_panel(hass):
    await panel_custom.async_register_panel(
        hass, PATH, "bastet-homes-panel", sidebar_title="Bastet Homes",
        sidebar_icon="mdi:home-floor-0", module_url=URL + "?v=0.2.0", require_admin=True,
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
            "properties": [{
                "key": key, "domain": PROPERTIES[key].platform,
                "classes": PROPERTIES[key].classes,
                "source": next(iter(entry.options.get(key, [])), ""),
                "entity": registry.async_get_entity_id(
                    PROPERTIES[key].platform, DOMAIN, f"{entry.entry_id}_{key}"
                ),
            } for key in keys(entry.data["room_type"])],
        })
    return {"rooms": rooms, "excluded": [
        item.entity_id for item in registry.entities.values() if item.platform == DOMAIN
    ]}


@ws.websocket_command({vol.Required("type"): "bastet_rooms/list"})
@ws.require_admin
@ws.async_response
async def list_rooms(hass, connection, msg):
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
    vol.Required("room"): str, vol.Required("key"): vol.In(PROPERTIES),
    vol.Required("source"): str,
})
@ws.require_admin
@ws.async_response
async def map_source(hass, connection, msg):
    entries = hass.config_entries
    entry = entries.async_get_entry(msg["room"])
    key, source = msg["key"], msg["source"]
    if (not entry or entry.domain != DOMAIN or entry.data.get("panel")
            or key not in keys(entry.data["room_type"])
            or (source and not compatible(hass, PROPERTIES[key], source))):
        connection.send_error(msg["id"], "invalid_source", "Check room and source")
        return
    options = {**entry.options, key: [source] if source else []}
    if entries.async_update_entry(entry, options=options):
        if not await entries.async_reload(entry.entry_id):
            connection.send_error(msg["id"], "reload_failed", "Reload failed")
            return
    connection.send_result(msg["id"], snapshot(hass))
