"""Run twice in separate processes against a disposable directory."""
import asyncio
from pathlib import Path
import sys
import logging
from homeassistant import bootstrap
from homeassistant.core import HomeAssistant
from homeassistant.helpers import area_registry as ar, entity_registry as er

DOMAIN = "bastet_rooms"
TARGET = "sensor.bastet_sala_temperature"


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

    if sys.argv[1] == "create":
        flow = await entries.flow.async_init(DOMAIN, context={"source": "user"})
        result = await entries.flow.async_configure(flow["flow_id"], {})
        await hass.async_block_till_done()
        from custom_components.bastet_rooms.panel import snapshot
        from homeassistant.components import frontend
        assert not snapshot(hass)["rooms"]
        assert "bastet-homes" in hass.data[frontend.DATA_PANELS]
        from custom_components.bastet_rooms.panel import create_room, map_source
        from unittest.mock import Mock
        import inspect
        connection = Mock()
        await inspect.unwrap(create_room)(hass, connection, {
            "id": 1, "name": "Quarto S", "room_type": "bedroom"})
        await hass.async_block_till_done()
        bedroom, = snapshot(hass)["rooms"]
        assert ar.async_get(hass).async_get_area(bedroom["area"]).name == "Quarto S"
        assert len(bedroom["properties"]) == 12
        await publish("sensor.probe", "19")
        for source in ("sensor.probe", ""):
            await inspect.unwrap(map_source)(hass, connection, {
                "id": 2, "room": bedroom["id"], "key": "temperature", "source": source})
            await hass.async_block_till_done()
            reading = states.get("sensor.bastet_quarto_s_temperature").state
            assert (float(reading) == 19 if source else reading == "unknown")
        connection.send_error.assert_not_called()
        await entries.async_remove(bedroom["id"])
        room = await create("Sala", "living_room")
        items = er.async_entries_for_config_entry(registry, room.entry_id)
        assert len(items) == 12, items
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
        assert legacy.version == 2
        assert states.is_state("binary_sensor.bastet_legacy_presence", "on")
        assert states.is_state("binary_sensor.bastet_legacy_occupancy", "unavailable")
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
        assert states.is_state("binary_sensor.bastet_sala_window", "off")
        states.async_set("binary_sensor.contact", "on", {"device_class": "opening"})
        await hass.async_block_till_done()
        assert states.is_state("binary_sensor.bastet_sala_window", "on")
        assert registry.async_get(TARGET).unique_id == uid
        from custom_components.bastet_rooms.panel import edit_instance
        async def edit(action, key, name=""):
            await inspect.unwrap(edit_instance)(hass, connection, {
                "id": 3, "room": room.entry_id, "action": action, "key": key, "name": name})
            await hass.async_block_till_done()
            return snapshot(hass)["rooms"][0]["properties"]

        states.async_set("media_player.screen", "playing")
        await link(room, "media_player.screen", "tv")
        assert states.is_state("sensor.bastet_sala_tv", "playing")
        states.async_set("media_player.screen", "paused")
        await hass.async_block_till_done()
        assert states.is_state("sensor.bastet_sala_tv", "paused")
        for kind in ("motion", "window", "door", "power", "light", "blind", "occupancy"):
            props = await edit("add", kind, "Sofa")
            extra, = [p for p in props if p["kind"] == kind and p["key"] != kind]
            assert states.is_state(extra["entity"], "unknown")
            if kind in ("light", "blind"):
                domain = "light" if kind == "light" else "cover"
                first, second = ("on", "off") if kind == "light" else ("open", "closing")
                states.async_set(domain + ".first", first)
                states.async_set(domain + ".second", second, {"current_position": 35})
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
        await edit("rename", extra["key"], "Large sofa")
        assert states.is_state(extra["entity"], "on")
        assert states.is_state("binary_sensor.bastet_sala_occupancy", "unknown")
        assert "Large sofa" in states.get(extra["entity"]).name
        connection.send_error.assert_not_called()
        Path("/tmp/uid").write_text(uid)
    else:
        await hass.async_block_till_done()
        room, = [e for e in entries.async_entries(DOMAIN) if not e.data.get("panel")]
        assert registry.async_get(TARGET).unique_id == Path("/tmp/uid").read_text()
        assert states.is_state("binary_sensor.bastet_sala_occupancy_sofa", "unavailable")
        assert states.is_state(TARGET, "unavailable")
        await publish("sensor.other", "22")
        area = ar.async_get(hass).async_create("Office")
        second = await create("Office", "office", area=area.id)
        assert states.is_state("sensor.bastet_office_temperature", "unknown")
        assert float(states.get(TARGET).state) == 22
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
