# Bastet Homes

[Release 0.2.9](https://github.com/Tjda/bastet-ha/releases/tag/0.2.9) · [Upgrade notes](#helper-ids-and-upgrades) · [Docker preview](tests/preview/README.md)

Bastet Homes is a local Home Assistant integration that gives each room a stable set of sensors. You can set up your home before you own any devices, then connect physical sensors as you install them.

Suppose your bedroom fan turns on when the temperature rises above 25 °C. Point the automation at `sensor.bastet_temperature_main_bedroom`. If the thermometer breaks, select its replacement in Bastet Homes. The automation and any dashboards using that room entity keep working without edits.

## How it works

The **Bastet Homes** sidebar starts empty on a fresh installation. When you create a room, Bastet creates a native Home Assistant area or links an existing one. It adds a virtual device to that area and creates fourteen initial entities. You choose which entity supplies each reading.

| Room entity | Example source | What happens when you change the source |
| --- | --- | --- |
| `sensor.bastet_temperature_main_bedroom` | `sensor.bedside_temperature` | The same room entity starts reporting the new thermometer's readings. |
| `binary_sensor.bastet_window_main_bedroom` | `binary_sensor.left_window_contact` | The room entity follows the newly selected contact sensor. |

Bastet listens for state changes and saves your choices in Home Assistant. It requires no YAML, external database, or cloud account for everyday operation.

The sidebar follows each user's Home Assistant language. Portuguese locales use European Portuguese. Other languages fall back to English. Changing the display language preserves room names, entity IDs, sensor mappings, and diagnostic codes.

## Installation

The project targets Home Assistant **2026.12.2**. You need an administrator account to use the sidebar.

### HACS

1. In HACS, open **Custom repositories** and add `https://github.com/Tjda/bastet-ha` as **Integration**.
2. Find **Bastet Homes**, download the release and restart Home Assistant.
3. For updates, review the [changelog](CHANGELOG.md), install the new version and restart. Hard-refresh the browser if the previous panel is still visible.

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
5. Expand **Ambient**. Under **Temperature**, type part of a thermometer's name or entity ID. Compatible sensors in the same area appear first. Select a result or press Enter when only one match remains, then select **Save**.
6. Open **Developer Tools → States** and search for `_main_bedroom`. Use the actual entity IDs shown there in your automations. Home Assistant may add a suffix if an ID is already taken.

The sidebar groups rooms by Home Assistant floor, lowest level first. Rooms without an assigned floor appear under **No floor**. To move a room, change its area's floor in Home Assistant.

Search ignores capitalization and accents. You can enter words in any order, use the arrow keys to highlight a match, and press Enter to select it. Press Escape to cancel. To replace a source, select another one in the same row. Saving a change briefly reloads that room.

## Overview and configuration

Open an existing room to see **Overview**. Only configured groups appear.
The top row shows temperature, CO₂, humidity, illuminance and occupancy. Select a
reading to open its Home Assistant details. Vertical tiles group lights,
media and blinds together. Use the available power or blind controls on
each tile. Select the occupancy tile to inspect individual zones. Energy has its own table.

New rooms open in **Configuration**. Switch between views in the header.
Overview shows saved settings while edits remain in memory. Save before
returning to the room list or refreshing the browser.

## Room editor

All six room types use the same editor. All five groups start collapsed. Expand individual groups or use the header menu. Select **Add another** for an additional named row. Use **×** to clear a source. The single **Save** button appears when you make changes. Save before leaving the room.

| Group | What to configure |
| --- | --- |
| Ambient | Temperature, humidity, illuminance and CO₂. These labels are fixed. |
| Structures | Floor area in m², windows, doors and lights. Each light can also have a separate wall switch. |
| Energy | Outlets and a separate meter list for power (W) and energy (kWh). Give each meter a name and a low, medium or high priority. Priority is metadata. Readings are independent. |
| Media | TVs, speakers and consoles. Search by entity name, ID, model or console family. |
| Movement and occupancy | Separate named occupancy and motion sources, such as PC zone and Sofa zone. |

### Room and meter consumption

Open **Overview → Energy** to see current power in W and consumption in kWh for today, this month and this year. The read-only table shows one row per outlet. Readings are paired by Home Assistant device when unambiguous. Other included meters contribute to the room total without creating separate rows. **Monthly room consumption** shows all twelve months for the selected year. The average includes zero readings and skips missing months. The first month starts when you connect the meter. No earlier readings are imported.

- Use a cumulative energy source for measured consumption. Its first reading sets the baseline. A counter reset starts a new cycle. Use consumption counters only, since bidirectional and rolling totals can decrease.
- For a power source, Bastet estimates energy using the last valid wattage until the next reading. It skips unavailable intervals and time while Home Assistant is stopped. A kWh counter alone cannot provide live watts.
- The room counts identical sources once and prefers a kWh counter over a W estimate from the same registered device. Watts still contribute to current demand. For overlapping circuits, clear **Include in room total** on the redundant meter. This affects future totals and leaves the individual meter visible.
- Midnight follows the Home Assistant time zone. Only today's daily bucket and the calendar month totals are retained by Bastet. Home Assistant Recorder has its own retention policy.

### Game consoles

Connect the console to Home Assistant first. Open **Media**, search for Xbox, Nintendo or PlayStation (PS4 and PS5 also work), choose a source and save. Prefer a media player for playback state. Bastet can also recognize named console remotes, power switches, binary sensors, device trackers and status sensors. If a tracker has a generic name, give it a recognizable name such as **Nintendo Switch** in Home Assistant and reopen the panel.

Network presence reports **Online** or **Offline**. It cannot establish whether a game is running or turn the console on.

### Power controls

Save a light, outlet, wall switch or controllable media source to add a native switch to the room device. Use its toggle in Bastet Homes, on a dashboard or in an automation. For a TV named **Cinema** in **Living Room**, the expected control is `switch.bastet_cinema_living_room`. The existing sensor still provides detailed playback state.

Choose a media player that supports both power commands, a console remote or a power switch. The control follows the actual source state. Sensors and trackers remain read-only. A paired wall switch operates independently of the light. Commands take effect immediately, separate from saving configuration changes.

### Window and blind example

1. In **Structures**, name a window **Patio** and select its contact sensor. Optionally enter the glazed area in m², U-value in W/(m²·K) and compass direction.
2. Select **+** beside the window to reveal the blind selector. Choose a `cover` entity and save.
3. Read the two lines below the fields. The first reports the contact state. The second reports the blind state and its position when supplied. Each has its own communication warning.
4. In **Overview**, use the open, stop and close buttons supported by the blind. Select its name to open the native Home Assistant cover dialog for position and tilt adjustments where supported. Commands take effect immediately.
5. **−** hides the selector. To disconnect the blind, clear its selection with **×** and save. This removes the paired sensor and cover control and leaves the window intact.

### Existing configurations

Previously configured standalone switches appear under **Outlets**. Expand **Previous standalone links** in **Structures** to review older standalone blinds. The legacy opening picker lets you copy earlier window measurements.

## Helper IDs and upgrades

New IDs follow `domain.bastet_name_room`. For **Patio** in **Living Room**, the expected IDs are `binary_sensor.bastet_patio_living_room` and `sensor.bastet_blind_patio_living_room`. The editor previews IDs while you type. Use the registered IDs shown after saving, since collisions can add a suffix.

**When upgrading to 0.2.7 or renaming an entry**, check automations, templates and dashboards that use literal entity IDs. Generated IDs for named helpers can change. Their internal registry unique IDs stay stable. Replacing a source without renaming the helper keeps its identity. Existing unnamed helpers may retain older IDs.

## Supported rooms and properties

All six room types share fourteen base properties. Each helper reads one compatible source. The selector checks its domain and, where applicable, device class.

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
| Media | `media_player.*` or a recognized console status source | On, off, standby, idle, playing, paused, buffering, online or offline |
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

For manual testing before publishing, follow the [local Docker preview guide](tests/preview/README.md). The preview serves your working copy on port 8124 and uses simulated devices.

Run the integration test from the repository root in PowerShell with Docker Desktop set to Linux containers.

```powershell
docker run --rm --network none --mount "type=bind,source=$($PWD.Path),target=/work,readonly" -w /work --entrypoint sh ghcr.io/home-assistant/home-assistant:2026.12.2 tests/run.sh
```

The test runs Home Assistant Core twice in a disposable container with simulated sensors. It checks room creation, source replacement, an automation, persistence across restarts, and removal. The [browser test](tests/panel.html) uses simulated Home Assistant data. These tests do not cover a full Marketplace installation, Home Assistant OS, or physical hardware.

See the [architecture](ARCHITECTURE.md), [property definitions](custom_components/bastet_rooms/templates.py), [roadmap](ROADMAP.md), and [changelog](CHANGELOG.md). Report bugs in [GitHub Issues](https://github.com/Tjda/bastet-ha/issues).

Released under the [MIT License](LICENSE).
