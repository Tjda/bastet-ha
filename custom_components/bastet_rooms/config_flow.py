"""Enroll areas explicitly and map one property at a time."""
import voluptuous as vol

from homeassistant import config_entries
from homeassistant.core import callback
from homeassistant.helpers import area_registry as ar, device_registry as dr
from homeassistant.helpers import entity_registry as er, floor_registry as fr
from homeassistant.helpers import selector as sel

from .mapping import compatible, console_sources, resolve
from .templates import DOMAIN, PROPERTIES, TEMPLATES, VERSION, instance_name, instances


def choices(values, key):
    return sel.SelectSelector({"options": list(values), "translation_key": key,
                               "mode": "dropdown"})


class RoomFlow(config_entries.ConfigFlow, domain=DOMAIN):
    VERSION = VERSION

    @staticmethod
    @callback
    def async_get_options_flow(config_entry):
        return MappingFlow()

    async def async_step_user(self, user_input=None):
        await self.async_set_unique_id("bastet:panel")
        self._abort_if_unique_id_configured()
        if user_input is None:
            return self.async_show_form(step_id="user", data_schema=vol.Schema({}))
        return self.async_create_entry(title="Bastet Homes", data={"panel": True})

    async def async_step_import(self, user_input):
        if user_input.get("room_type") not in tuple(TEMPLATES)[1:]:
            return self.async_abort(reason="invalid_room")
        if not user_input.get("name", "").strip():
            return self.async_abort(reason="invalid_room")
        return await self.async_step_room(user_input)

    async def async_step_room(self, user_input=None):
        errors = {}
        if user_input:
            areas = ar.async_get(self.hass)
            name = user_input["name"].strip()
            area_id = user_input.get("area")
            floor = user_input.get("floor")
            area = areas.async_get_area(area_id) if area_id else None
            if not name or (area_id and not area):
                errors["base"] = "invalid_room"
            elif not area and areas.async_get_area_by_name(name):
                errors["base"] = "select_area"
            elif floor and (area or not fr.async_get(self.hass).async_get_floor(floor)):
                errors["base"] = "floor"
            else:
                if not area:
                    area = areas.async_create(name, floor_id=floor, icon=user_input.get("icon"))
                await self.async_set_unique_id(area.id)
                self._abort_if_unique_id_configured()
                return self.async_create_entry(title=name, data={
                    "area_id": area.id, "room_type": user_input["room_type"],
                    "icon": user_input.get("icon"),
                })
        schema = vol.Schema({
            vol.Required("name"): str,
            vol.Required("room_type"): choices(tuple(TEMPLATES)[1:], "room_type"),
            vol.Optional("area"): sel.AreaSelector(),
            vol.Optional("floor"): sel.FloorSelector(),
            vol.Optional("icon"): sel.IconSelector(),
        })
        return self.async_show_form(step_id="room", errors=errors,
            data_schema=self.add_suggested_values_to_schema(schema, user_input))


class MappingFlow(config_entries.OptionsFlowWithReload):
    async def async_step_init(self, user_input=None):
        if self.config_entry.data.get("panel"):
            return self.async_abort(reason="open_panel")
        if user_input:
            self.key = user_input["property"]
            return await self.async_step_source()
        return self.async_show_form(step_id="init", data_schema=vol.Schema({
            vol.Required("property"): choices([
                {"value": key, "label": instance_name(self.config_entry, key)}
                if instance_name(self.config_entry, key) else {"value": key, "label": kind}
                for key, kind in instances(self.config_entry).items()
            ], "property")
        }))

    async def async_step_source(self, user_input=None):
        entry = self.config_entry
        kind = instances(entry)[self.key]
        spec = PROPERTIES[kind]
        options = dict(entry.options)
        current = options.get(self.key, [])
        errors = {}
        if user_input is not None:
            source = user_input.get("source")
            if source and not compatible(self.hass, spec, source):
                errors["base"] = "invalid_source"
            else:
                options[self.key] = [source] if source else []
                return self.async_create_entry(title="", data=options)
        excluded, nearby = [], []
        devices = dr.async_get(self.hass)
        for item in er.async_get(self.hass).entities.values():
            if item.platform == DOMAIN:
                excluded.append(item.entity_id)
                continue
            device = devices.async_get(item.device_id) if item.device_id else None
            if (item.area_id or (device and device.area_id)) == entry.data["area_id"]:
                if compatible(self.hass, spec, item.entity_id):
                    nearby.append(item.entity_id)
        media = kind == "tv"
        selector = sel.EntitySelector({**({"include_entities": sorted(
            set(self.hass.states.async_entity_ids("media_player")) | set(console_sources(self.hass))
        )} if media else {"domain": spec.domain}),
            **({"device_class": spec.classes} if spec.classes else {}),
            "exclude_entities": excluded})
        field = vol.Optional("source", description={"suggested_value": current[0]}
                             if current else {})
        value, status = resolve(self.hass, spec, current)
        # HA translates the step in the requesting user's browser.
        if spec.states and status == "available":
            status = value
        elif isinstance(value, bool):
            if kind in ("door", "window"):
                status = "open" if value else "closed"
            else:
                status = "on" if value else "off"
        return self.async_show_form(step_id=f"source_{status}", errors=errors,
            data_schema=vol.Schema({field: selector}), description_placeholders={
                "current": current[0] if current else "—",
                "nearby": ", ".join(nearby) or "—",
                **({"value": f"{value} {spec.unit}"} if status == "available" else {}),
            })

    async_step_source_available = async_step_source
    async_step_source_unconfigured = async_step_source
    async_step_source_unknown = async_step_source
    async_step_source_unavailable = async_step_source
    async_step_source_degraded = async_step_source
    async_step_source_on = async_step_source
    async_step_source_off = async_step_source
    async_step_source_open = async_step_source
    async_step_source_closed = async_step_source
    async_step_source_opening = async_step_source
    async_step_source_closing = async_step_source
    async_step_source_standby = async_step_source
    async_step_source_idle = async_step_source
    async_step_source_playing = async_step_source
    async_step_source_paused = async_step_source
    async_step_source_buffering = async_step_source
    async_step_source_online = async_step_source
    async_step_source_offline = async_step_source
