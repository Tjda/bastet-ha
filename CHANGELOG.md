# 0.2.9

- Open any room in Overview to see temperature, CO₂, humidity, illuminance and occupancy. Select occupancy for zone details.
- Use vertical Home Assistant tiles for lights, media and blinds. Supported devices also expose native switch and cover controls.
- Compare outlet readings and room totals for current power, today, this month and this year. Expand monthly consumption and select a year to review all twelve months.
- Pair outlets and meters by Home Assistant device where unambiguous. Choose which meters count toward the room total.
- Configure door orientation, find consoles in media searches and check source connectivity without operating devices from Configuration.

**Upgrade note** — Restart Home Assistant after updating. Refresh the browser to load the new panel. Consumption tracking starts with the first reading. Earlier readings are not imported. Energy calculated from power is an estimate.

# 0.2.8

- Use the same editor for living rooms, bedrooms, kitchens, bathrooms, offices and garages.
- Configure window and blind pairs, light and switch links, named meters and independent status lines in every room.
- Review existing standalone switches and blinds under **Structures → Previous standalone links**. Earlier window measurements remain available to copy.

**Upgrade note** — Changes now stay in the editor until you select **Save**. Save before leaving the room. Restart Home Assistant after updating and refresh the browser.

# 0.2.7

- Show separate status lines and communication warnings for windows and their blinds, including blind position when available.
- Pair switches with lights and blinds with windows in the living room editor. Select power and energy sensors from one meter group.
- Preview helper IDs while editing names. New IDs follow `domain.bastet_name_room`.
- Add a disposable Docker preview with simulated devices for local testing.

**Upgrade note** — Named helpers with automatically generated IDs may be renamed.
Check automations, templates and dashboards that reference those IDs directly.
Registry unique IDs stay unchanged.

# 0.2.6

Use the full panel width for living rooms. Keep related fields inline, link
switches to lights, and save edits together with one contextual Save action.

# 0.2.5

Living room groups start collapsed. Show live readings and communication warnings,
link a cover to each window, and store glazing U-values and meter priorities.

# 0.2.4
Rename Devices to Structures and record room area in m². Move orientation and glazed area into each window. Support multiple named media players in a separate Media section.
Move named and mapped Presence entries to Occupancy. Align name and source fields on desktop and group both fields above the reading on mobile.

# 0.2.3
Group room settings into Environment, Movement, Devices, Energy and Orientation.
Restore Presence, add named energy meters and track exterior openings,
compass directions and glazed area per room.
Repeatable properties now show a blank row after the last assignment.
Name each zone inline. Switches have a separate section. Light, switch,
media player and cover pickers identify their respective domains.

# 0.2.2
Track named lights and blinds plus one TV per room. Display blind position
when reported by the cover.
Add named motion, occupancy, window, door and power entities per room.
Mapped presence entities migrate to occupancy while retaining their IDs.
Unmapped presence entities are removed.

# 0.2.1
The sidebar follows each user's Home Assistant language, with European
Portuguese translations and English fallback. The options flow now displays
localized source states instead of internal status codes.

Rooms are grouped by Home Assistant floor, with unassigned rooms last.
Search compatible sensors by name or entity ID. Select a result to save.

# 0.2.0
Bastet Homes adds a local admin sidebar, empty setup, native area creation,
room cards and direct source selection. The domain remains bastet_rooms.
# 0.1.0
Initial local MVP with ten semantic properties, six room types and English
and European Portuguese configuration flows.
