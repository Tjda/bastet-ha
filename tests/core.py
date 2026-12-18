"""Run twice in separate processes against a disposable directory."""
import asyncio
from pathlib import Path
import sys
import logging
from homeassistant import bootstrap
from homeassistant.core import HomeAssistant
from homeassistant.helpers import area_registry as ar, entity_registry as er

DOMAIN = "bastet_rooms"
TARGET = "sensor.bastet_temperature_sala"


async def main():
    hass = HomeAssistant("/tmp/bastet")
    from homeassistant import loader
    loader.async_setup(hass)
    # Docker --network none has no multicast interface for HA's mDNS resolver.
    from homeassistant.helpers import aiohttp_client
    from aiohttp import ThreadedResolver
    class OfflineResolver(ThreadedResolver):
        real_close = ThreadedResolver.close

    aiohttp_client._async_make_resolver = lambda hass: OfflineResolver()
    events = []
    hass.bus.async_listen("room_hot", events.append)
    await bootstrap.async_from_config_dict({
        "homeassistant": {"unit_system": "metric"},
        "automation": [{
            "alias": "Room threshold",
            "triggers": [{"trigger": "state", "entity_id": TARGET}],
            "conditions": [{"condition": "numeric_state", "entity_id": TARGET, "above": 23}],
            "actions": [{"event": "room_hot"}],
        }],
    }, hass)
    await hass.async_start()
    entries = hass.config_entries
    states = hass.states
    registry = er.async_get(hass)

    async def create(name, kind, **extra):
        result = await entries.flow.async_init(DOMAIN, context={"source": "import"}, data={
            "name": name, "room_type": kind, **extra})
        await hass.async_block_till_done()
        assert result["type"] == "create_entry", result
        return result["result"]

    async def link(entry, source, key="temperature"):
        flow = entries.options
        result = await flow.async_init(entry.entry_id)
        result = await flow.async_configure(result["flow_id"], {"property": key})
        assert result["step_id"].startswith("source_")
        assert "status" not in result["description_placeholders"]
        result = await flow.async_configure(result["flow_id"], {"source": source} if source else {})
        await hass.async_block_till_done()
        assert result["type"] == "create_entry", result

    async def publish(source, value, unit="°C"):
        states.async_set(source, value, {"device_class": "temperature", "unit_of_measurement": unit})
        await hass.async_block_till_done()

    from unittest.mock import Mock
    import inspect
    connection = Mock()
    if sys.argv[1] == "create":
        flow = await entries.flow.async_init(DOMAIN, context={"source": "user"})
        result = await entries.flow.async_configure(flow["flow_id"], {})
        await hass.async_block_till_done()
        from custom_components.bastet_rooms.panel import snapshot
        from homeassistant.components import frontend
        assert not snapshot(hass)["rooms"]
        assert "bastet-homes" in hass.data[frontend.DATA_PANELS]
        from custom_components.bastet_rooms.panel import create_room, map_source
        await inspect.unwrap(create_room)(hass, connection, {
            "id": 1, "name": "Quarto S", "room_type": "bedroom"})
        await hass.async_block_till_done()
        bedroom, = snapshot(hass)["rooms"]
        assert ar.async_get(hass).async_get_area(bedroom["area"]).name == "Quarto S"
        assert len(bedroom["properties"]) == 14
        for kind, domain in {"light":"light", "switch":"switch", "tv":"media_player", "blind":"cover"}.items():
            item = next(p for p in bedroom["properties"] if p["kind"] == kind)
            assert item["domain"] == domain and not item["classes"]
        await publish("sensor.probe", "19")
        for source in ("sensor.probe", ""):
            await inspect.unwrap(map_source)(hass, connection, {
                "id": 2, "room": bedroom["id"], "key": "temperature", "source": source})
            await hass.async_block_till_done()
            reading = states.get("sensor.bastet_temperature_quarto_s").state
            assert (float(reading) == 19 if source else reading == "unknown")
        connection.send_error.assert_not_called()
        await entries.async_remove(bedroom["id"])
        room = await create("Sala", "living_room")
        items = er.async_entries_for_config_entry(registry, room.entry_id)
        assert len(items) == 14, items
        assert not states.get("binary_sensor.bastet_sala_presence")
        legacy = await create("Legacy", "office")
        states.async_set("binary_sensor.legacy", "on", {"device_class": "presence"})
        await entries.async_unload(legacy.entry_id)
        entries.async_update_entry(legacy, version=1, options={
            "presence": ["binary_sensor.legacy"], "occupancy": ["binary_sensor.other"]})
        registry.async_get_or_create("binary_sensor", DOMAIN, f"{legacy.entry_id}_presence",
            suggested_object_id="bastet_legacy_presence", config_entry=legacy)
        assert await entries.async_setup(legacy.entry_id)
        await hass.async_block_till_done()
        assert legacy.version == 4
        assert states.is_state("binary_sensor.bastet_legacy_presence", "on")
        assert states.is_state("binary_sensor.bastet_occupancy_legacy", "unavailable")
        await entries.async_unload(legacy.entry_id)
        entries.async_update_entry(legacy, version=2, options={**legacy.options,
            "instances": {"presence": {"kind":"occupancy", "name":"Desk"}}})
        assert await entries.async_setup(legacy.entry_id)
        assert states.is_state("binary_sensor.bastet_legacy_presence", "on")
        assert legacy.options["instances"]["presence"]["kind"] == "occupancy"
        await entries.async_unload(legacy.entry_id)
        entries.async_update_entry(legacy, version=3, options={**legacy.options,
            "extra": ["binary_sensor.legacy"], "instances": {
                "presence": {"kind":"presence","name":"Desk"},
                "occupancy": {"kind":"occupancy","name":"Desk"},
                "extra": {"kind":"presence","name":"Sofa"}}})
        assert await entries.async_setup(legacy.entry_id)
        assert states.is_state("binary_sensor.bastet_legacy_presence","on")
        assert legacy.options["instances"]["presence"]["name"] == "Desk (2)"
        assert legacy.options["instances"]["extra"] == {"kind":"occupancy","name":"Sofa"}
        await entries.async_remove(legacy.entry_id)
        assert len({i.device_id for i in items}) == 1 and items[0].device_id
        assert all(states.is_state(i.entity_id, "unknown") for i in items)
        uid = registry.async_get(TARGET).unique_id
        await publish("sensor.aqara", "20")
        await link(room, "sensor.aqara")
        assert float(states.get(TARGET).state) == 20
        await publish("sensor.aqara", "24")
        assert events
        events.clear()
        for value in ("unknown", "unavailable", "broken"):
            await publish("sensor.aqara", value)
            assert states.is_state(TARGET, "unavailable" if value == "unavailable" else "unknown")
        await publish("sensor.other", "77", "°F")
        await link(room, "sensor.other")
        await publish("sensor.aqara", "42")
        assert float(states.get(TARGET).state) == 25
        events.clear()
        await publish("sensor.other", "26")
        assert events
        states.async_set("binary_sensor.contact", "off", {"device_class": "opening"})
        await link(room, "binary_sensor.contact", "window")
        assert states.is_state("binary_sensor.bastet_window_sala", "off")
        states.async_set("binary_sensor.contact", "on", {"device_class": "opening"})
        await hass.async_block_till_done()
        assert states.is_state("binary_sensor.bastet_window_sala", "on")
        assert registry.async_get(TARGET).unique_id == uid
        from custom_components.bastet_rooms.panel import edit_instance
        async def edit(action, key, name="", **extra):
            await inspect.unwrap(edit_instance)(hass, connection, {
                "id": 3, "room": room.entry_id, "action": action, "key": key, "name": name, **extra})
            await hass.async_block_till_done()
            return snapshot(hass)["rooms"][0]["properties"]

        from custom_components.bastet_rooms.panel import room_area, WINDOW
        await inspect.unwrap(room_area)(hass, connection, {
            "id":4, "room":room.entry_id, "floor_area":21.5})
        states.async_set("cover.patio", "open", {})
        await edit("rename","window","Patio",window=WINDOW({
            "direction":"SW","glazing":2.4,"blind":"cover.patio","u_value":1.3}))
        await edit("rename","energy","Meter",priority="high")
        window_uid = registry.async_get("binary_sensor.bastet_patio_sala").unique_id
        blind_uid = registry.async_get("sensor.bastet_blind_patio_sala").unique_id
        await edit("rename","window","Garden")
        assert registry.async_get("binary_sensor.bastet_garden_sala").unique_id == window_uid
        blind_id = "sensor.bastet_blind_garden_sala"
        assert registry.async_get(blind_id).unique_id == blind_uid
        states.async_set("cover.patio", "closed", {"current_position": 0})
        await hass.async_block_till_done()
        assert states.is_state(blind_id, "closed")
        assert states.get(blind_id).attributes["current_position"] == 0
        assert states.is_state("binary_sensor.bastet_garden_sala", "on")
        assert room.options["instances"]["window"]["window"]["glazing"] == 2.4
        states.async_set("sensor.meter", "1500", {"device_class":"energy","unit_of_measurement":"Wh"})
        states.async_set("sensor.oven", "3", {"device_class":"energy","unit_of_measurement":"kWh"})
        await edit("rename","energy","Main",source="sensor.meter")
        props = await edit("add","energy","Oven",source="sensor.oven")
        meters = [p for p in props if p["kind"]=="energy"]
        assert [float(states.get(p["entity"]).state) for p in meters] == [1.5,3]
        states.async_set("binary_sensor.pc", "off", {"device_class": "presence"})
        states.async_set("binary_sensor.couch", "on", {"device_class": "occupancy"})
        await edit("rename", "occupancy", "Zona de PC", source="binary_sensor.pc")
        props = await edit("add", "occupancy", "Zona de sofá", source="binary_sensor.couch")
        pc, couch = [p for p in props if p["kind"] == "occupancy"]
        assert pc["name"] == "Zona de PC" and states.is_state(pc["entity"], "off")
        assert couch["name"] == "Zona de sofá" and states.is_state(couch["entity"], "on")
        assert pc["entity"] != couch["entity"]
        await edit("remove", couch["key"])
        await link(room, None, "occupancy")
        states.async_set("media_player.screen", "playing")
        await link(room, "media_player.screen", "tv")
        assert states.is_state("sensor.bastet_tv_sala", "playing")
        states.async_set("media_player.screen", "paused")
        await hass.async_block_till_done()
        assert states.is_state("sensor.bastet_tv_sala", "paused")
        states.async_set("media_player.console","playing")
        props = await edit("add","tv","Console",source="media_player.console")
        console = next(p for p in props if p["name"] == "Console")
        assert console["entity"] == "sensor.bastet_console_sala"
        assert states.is_state(console["entity"],"playing")
        assert states.is_state("sensor.bastet_tv_sala", "paused")
        for kind in ("motion", "window", "door", "power", "light", "switch", "blind", "occupancy"):
            props = await edit("add", kind, "Sofa")
            extra, = [p for p in props if p["kind"] == kind and p["key"] != kind]
            assert states.is_state(extra["entity"], "unknown")
            if kind in ("light", "switch", "blind"):
                domain = "cover" if kind == "blind" else kind
                first, second = ("open", "closing") if kind == "blind" else ("on", "off")
                states.async_set(domain + ".first", first)
                states.async_set(domain + ".second", second, {"current_position": 35})
                from custom_components.bastet_rooms.mapping import compatible
                from custom_components.bastet_rooms.templates import PROPERTIES
                for other in ("light", "switch", "tv", "blind", "temperature"):
                    assert compatible(hass, PROPERTIES[other], domain + ".first") == (kind == other)
                await link(room, domain + ".first", kind)
                await link(room, domain + ".second", extra["key"])
                base = next(p for p in props if p["key"] == kind)
                assert states.is_state(base["entity"], first)
                assert states.is_state(extra["entity"], second)
                assert "Sofa" in states.get(extra["entity"]).name
                if kind == "blind":
                    assert states.get(extra["entity"]).attributes["current_position"] == 35
                states.async_set(domain + ".second", "unavailable")
                await hass.async_block_till_done()
                assert states.is_state(extra["entity"], "unavailable")
                assert states.is_state(base["entity"], first)
            if kind != "occupancy":
                await edit("remove", extra["key"])
                assert not registry.async_get(extra["entity"])
        states.async_set("binary_sensor.sofa", "on", {"device_class": "occupancy"})
        await link(room, "binary_sensor.sofa", extra["key"])
        old_id = extra["entity"]
        props = await edit("rename", extra["key"], "Large sofa")
        extra = next(p for p in props if p["key"] == extra["key"])
        assert extra["entity"] == "binary_sensor.bastet_large_sofa_sala"
        assert not registry.async_get(old_id)
        assert states.is_state(extra["entity"], "on")
        assert states.is_state("binary_sensor.bastet_zona_de_pc_sala", "unknown")
        assert "Large sofa" in states.get(extra["entity"]).name
        from custom_components.bastet_rooms.panel import save_living
        states.async_set("switch.wall", "on", {})
        await inspect.unwrap(save_living)(hass, connection, {
            "id": 5, "room": room.entry_id, "floor_area": 25,
            "changes": [{"key":"light","name":"Ceiling","switch":"switch.wall"},
                        {"key":"energy","priority":"medium"},
                        {"key":"window","source":""},
                        {"key":"window","create":True,"name":"Principal","source":"binary_sensor.contact"}]})
        await hass.async_block_till_done()
        assert not room.options["window"]
        assert states.is_state("binary_sensor.bastet_principal_sala", "on")
        connection.send_error.assert_not_called()
        Path("/tmp/uid").write_text(uid)
        Path("/tmp/sofa_id").write_text(extra["entity"])
    else:
        await hass.async_block_till_done()
        room, = [e for e in entries.async_entries(DOMAIN) if not e.data.get("panel")]
        assert registry.async_get(TARGET).unique_id == Path("/tmp/uid").read_text()
        assert room.data["floor_area"] == 25
        assert states.get("binary_sensor.bastet_principal_sala")
        assert states.get("binary_sensor.bastet_garden_sala")
        assert states.is_state("sensor.bastet_blind_garden_sala", "unavailable")
        assert room.options["instances"]["light"]["switch"] == "switch.wall"
        assert room.options["instances"]["window"]["window"] == {
            "direction":"SW","glazing":2.4,"blind":"cover.patio","u_value":1.3}
        assert room.options["instances"]["energy"]["priority"] == "medium"
        assert states.get("sensor.bastet_console_sala")
        from custom_components.bastet_rooms.panel import save_living
        await inspect.unwrap(save_living)(hass, connection, {
            "id":6, "room":room.entry_id, "changes":[{"key":"window",
                "window":{"direction":"SW","glazing":2.4,"blind":""}}]})
        await hass.async_block_till_done()
        assert not registry.async_get("sensor.bastet_blind_garden_sala")
        assert states.get("binary_sensor.bastet_garden_sala")
        assert room.options["energy"] == ["sensor.meter"]
        assert states.is_state(Path("/tmp/sofa_id").read_text(), "unavailable")
        assert states.is_state(TARGET, "unavailable")
        await publish("sensor.other", "22")
        area = ar.async_get(hass).async_create("Office")
        second = await create("Office", "office", area=area.id)
        assert states.is_state("sensor.bastet_temperature_office", "unknown")
        assert float(states.get(TARGET).state) == 22
        states.async_set("cover.test_room", "open", {"current_position": 60})
        for kind in ("bedroom", "kitchen", "bathroom", "office", "garage"):
            test_room = second if kind == "office" else await create("Test " + kind, kind)
            await inspect.unwrap(save_living)(hass, connection, {
                "id":7, "room":test_room.entry_id, "floor_area":12,
                "changes":[{"key":"window","name":"East",
                            "window":{"direction":"E","glazing":1.5,"blind":"cover.test_room"}},
                           {"key":"power","name":"Desk","priority":"high"}]})
            await hass.async_block_till_done()
            assert test_room.data["floor_area"] == 12
            assert test_room.options["instances"]["power"]["priority"] == "high"
            child = registry.async_get_entity_id("sensor", DOMAIN, f"{test_room.entry_id}_blind_window")
            assert states.is_state(child, "open")
            if test_room != second:
                await entries.async_remove(test_room.entry_id)
        connection.send_error.assert_not_called()
        await link(room, None)
        assert states.is_state(TARGET, "unknown")
        await entries.async_remove(second.entry_id)
        await entries.async_remove(room.entry_id)
        await hass.async_block_till_done()
        assert ar.async_get(hass).async_get_area(area.id)
        assert states.get("sensor.other") and not states.get(TARGET)
    await hass.async_stop()
    print("PASS", sys.argv[1])


logging.basicConfig(level=logging.ERROR)
asyncio.run(main())
