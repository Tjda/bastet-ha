# Bastet Homes

Bastet Homes is a local Home Assistant integration that gives each room a stable set of sensors. You can set up your home before you own any devices, then connect physical sensors as you install them.

Suppose your bedroom fan turns on when the temperature rises above 25 °C. Point the automation at `sensor.bastet_main_bedroom_temperature`. If the thermometer breaks, select its replacement in Bastet Homes. The automation and any dashboards using that room entity keep working without edits.

## How it works

The **Bastet Homes** sidebar starts empty on a fresh installation. When you create a room, Bastet creates a native Home Assistant area or links an existing one. It adds a virtual device to that area and creates fourteen initial entities. You choose which entity supplies each reading.

| Room entity | Example source | What happens when you change the source |
| --- | --- | --- |
| `sensor.bastet_main_bedroom_temperature` | `sensor.bedside_temperature` | The same room entity starts reporting the new thermometer's readings. |
| `binary_sensor.bastet_main_bedroom_window` | `binary_sensor.left_window_contact` | The room entity follows the newly selected contact sensor. |

Bastet listens for state changes and saves your choices in Home Assistant. It requires no YAML, external database, or cloud account for everyday operation.

The sidebar follows each user's Home Assistant language. Portuguese locales use European Portuguese. Other languages fall back to English. Changing the display language preserves room names, entity IDs, sensor mappings, and diagnostic codes.

## Installation

The project targets Home Assistant **2026.12.2**. You need an administrator account to use the sidebar.

### Marketplace

1. Open **Settings → Marketplace** and select **Add from link**.
2. Enter `https://github.com/Tjda/bastet-ha`. Connect GitHub if prompted.
3. Choose **Integration** if asked for the repository type.
4. Install **Bastet Homes** and restart Home Assistant.

Future releases appear under **Settings → Updates**. Restart Home Assistant after installing an update. See the [Home Assistant Marketplace guide](https://www.home-assistant.io/integrations/marketplace/) for details.

### Manual installation

1. Download **Source code (zip)** from the [latest release](https://github.com/Tjda/bastet-ha/releases/latest) and extract it.
2. Inside the extracted repository, copy only `custom_components/bastet_rooms` into the `custom_components` folder in your Home Assistant configuration directory. Create that parent folder if needed.
3. Check that `/config/custom_components/bastet_rooms/manifest.json` exists. On Home Assistant Container, use the host directory mounted at `/config`.
4. Restart Home Assistant.

The internal domain is still `bastet_rooms`. If you are upgrading from Bastet Rooms, keep that folder name and your existing configuration entries.

## Create your first room

1. Go to **Settings → Devices & services → Add integration**. Search for **Bastet Homes** and confirm once to enable the sidebar.
2. Open **Bastet Homes → Create room**. If the sidebar item is missing, refresh the page.
3. Enter **Main Bedroom**, choose **Bedroom**, and optionally select a floor. If the area already exists, select it from the area list.
4. Select **Create room**. You can leave every property unassigned.
5. Under **Temperature**, type part of a thermometer's name or entity ID. Compatible sensors in the same area appear first. Select a result to save, or press Enter when only one match remains.
6. Open **Developer Tools → States** and search for `bastet_main_bedroom`. Use the actual entity IDs shown there in your automations. Home Assistant may add a suffix if an ID is already taken.

The sidebar groups rooms by Home Assistant floor, lowest level first. Rooms without an assigned floor appear under **No floor**. To move a room, change its area's floor in Home Assistant.

Search ignores capitalization and accents. You can enter words in any order, use the arrow keys to highlight a match, and press Enter to select it. Press Escape to cancel. To replace a source, select another one in the same row. To disconnect it, open the field and select **Unlink**. Both actions preserve the room entity. Saving a change briefly reloads that room.

## Room sections

- **Environment** shows temperature, humidity, illuminance in lux and CO₂.
- **Movement** groups occupancy and motion.
- **Structures** groups windows, doors, lights, switches and blinds. Enter the room's floor area in m² and select **Save**.
- **Media** supports multiple named TVs, game consoles, speakers and other devices exposed as Home Assistant media players.
- **Energy** shows instantaneous power (W) and cumulative energy readings (kWh). Give each meter its own name. Readings are independent, so overlapping meters are never added together.

### Window details

Each window in **Structures** has its own compass direction and glazed area in m². Enter the name and select **Save** to record a window without a contact sensor. Leave unknown dimensions blank. The summary shows a partial area when measurements are missing.

If you saved openings in 0.2.3, select **Copy a previous opening** on the matching window and save it. The original list remains available because it may include doors or openings without a matching window.

## Supported rooms and properties

Living rooms, bedrooms, kitchens, bathrooms, offices, and garages share fourteen property types. Each entity accepts one source. The selector checks the source's Home Assistant domain and, for sensors, its device class.

**Occupancy, motion, window, door, light, switch, blind, media, power and energy** each support multiple named entities. In Occupancy, type **PC zone** and select its presence sensor. A blank row appears underneath. Type **Sofa zone** there and select a second sensor. Each zone reports independently. A blank row creates no extra entity until you select a source. To rename a linked entry, edit its name and press Enter or select **Save**.

Choose a light for each lamp, a cover for each blind and a media player for each TV or console. These entities report state only. Use the original Home Assistant entities to control the devices. Blind position is shown only when the source reports it.

Renaming keeps the entity ID. Removing an extra entry deletes its virtual entity and mapping. The first entry can be renamed or unlinked. Mapped or named Presence entries move to Occupancy with their IDs and sources preserved. Unused default Presence entities are removed.

| Property | Accepted device classes or source domain | Unit or state |
| --- | --- | --- |
| Temperature | `temperature` | °C |
| Humidity | `humidity` | % |
| Illuminance | `illuminance` | lx |
| CO₂ | `carbon_dioxide` | ppm |
| Energy consumption | `energy` | kWh |
| Power | `power` | W |
| Light | `light.*` | On or off |
| Switch | `switch.*` | On or off |
| Media | `media_player.*` | On, off, standby, idle, playing, paused or buffering |
| Blind | `cover.*` | Open, closed, opening or closing, with optional position (%) |
| Motion | `motion` | On or off |
| Occupancy | `occupancy`, `presence`, `motion` | On or off |
| Window | `window`, `opening`, `door` | Open or closed |
| Door | `door`, `opening`, `window` | Open or closed |

Bastet converts supported temperature, power and energy units to °C, W and kWh before Home Assistant applies your display preferences. Other numeric units must match the table. Occupancy mirrors its selected source directly. If you choose a motion sensor, occupancy turns off when motion clears.

## Troubleshooting

An unassigned thermometer reports `unknown`. An unassigned occupancy sensor also reports `unknown`, so an automation can distinguish missing information from an empty room.

| What you see | What to check |
| --- | --- |
| No matching sensor | Check the source domain and device class in **Developer Tools → States**. Bastet entities are excluded to prevent loops. |
| `unknown` | Check whether a source is assigned and whether it has a valid reading. A `source_status` of `degraded` indicates an incompatible class, unit, or value. |
| `unavailable` | Check that the source is online. If its entity ID changed, select it again in the room. |
| A property is missing | Check whether the entity is disabled in Home Assistant. You can also download diagnostics from the room's integration entry. |

Avoid linking a template that reads from the same Bastet room entity. Do not rely on these readings for safety-critical control.

Removing the sidebar entry leaves room entries intact. To remove an individual room, delete its entry under **Settings → Devices & services**. The native area and physical devices remain. Recreating the room gives its entities new unique IDs.

## Development and testing

Run the integration test from the repository root in PowerShell with Docker Desktop set to Linux containers.

```powershell
docker run --rm --network none --mount "type=bind,source=$($PWD.Path),target=/work,readonly" -w /work --entrypoint sh ghcr.io/home-assistant/home-assistant:2026.12.2 tests/run.sh
```

The test runs Home Assistant Core twice in a disposable container with simulated sensors. It checks room creation, source replacement, an automation, persistence across restarts, and removal. The [browser test](tests/panel.html) uses simulated Home Assistant data. These tests do not cover a full Marketplace installation, Home Assistant OS, or physical hardware.

See the [architecture](ARCHITECTURE.md), [property definitions](custom_components/bastet_rooms/templates.py), [roadmap](ROADMAP.md), and [changelog](CHANGELOG.md). Report bugs in [GitHub Issues](https://github.com/Tjda/bastet-ha/issues).

Released under the [MIT License](LICENSE).
