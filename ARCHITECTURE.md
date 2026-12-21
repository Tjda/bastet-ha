# Bastet Homes 0.2.9
One panel entry registers the admin sidebar. Each enrolled native area has a separate entry. The local WebSocket handlers validate admin access and sources. The panel submits room creation through an import flow. The area ID prevents duplicate enrollment.
The immutable entry ID identifies the device. Entity unique IDs append a stable
property key. The entity registry tracks public IDs separately from unique IDs.
An existing area's name, floor and icon stay under HA control. A live area
selector discovers additions on the next flow. No background enrollment.
Device area assignment is inherited by entities unless the user overrides it.

## Schema v4
Entry data holds area_id, room_type and optional icon. Options map property
keys to ordered lists of source entity IDs (zero or one per instance).
The shared editor for all six room types stages changes locally. Its admin-only `bastet_rooms/save_living`
handler validates the batch before updating entry data and options and reloading
the room. The response is a fresh snapshot. Keep the original command name for compatibility. Older clients may still use `map`, `instance` and `room_area`.

The instances map stores kind and name by stable key. Default slots retain
their original keys. Extra slots use UUIDs. A mapped v1 presence slot keeps
its key and source. In v4, named or linked presence entries become occupancy entries.
Room data stores floor_area in square metres. Each named window stores its own direction and nullable glazing in options. Legacy openings remain available for explicit copying. Media entries retain the tv key for compatibility. Names never determine unique IDs.
Template v4 extends base with additive property keys. Each definition specifies
platform, semantic class, allowed source classes, canonical unit and optional
measurement state class. Never reuse retired keys. Migrate stored entries
before changing semantics. Use HA's entity registry to disable properties.

## Shared editor contracts

- `panel.js` merges power and energy into one meter list. New meters infer the source class. Existing keys retain their units. Priority is stored per instance.
- A light's `switch` is a reference. A window's `window` object stores `direction`, `glazing`, `u_value` and `blind`. The last field contains the cover source ID.
- `templates.paired_blinds` derives a child key `blind_<window_key>` for each linked cover. The sensor platform subscribes independently to the cover. The snapshot exposes `blind_entity` on the window. Clearing the link removes the paired registry entry after reload. Standalone blind and switch keys remain for compatibility.
- The unique ID is `<entry_id>_<key>`. Public IDs use `<platform>.bastet_<name>_<room>` and paired covers use `sensor.bastet_blind_<name>_<room>`. The room slug comes from the entry title. During setup, `_sync_named_ids` recognizes generated names and resolves collisions before platform setup. Preserve manual IDs and test renames across restarts.

## Data path

`energy.py` maintains one ledger per room through the Home Assistant Store API.
It keys monthly totals and the current day by stable meter key and records a
separate room series. Cumulative meter baselines survive restarts. Power samples
stay in memory. Intervals spanning midnight are apportioned by elapsed seconds
in the configured time zone. The monthly sensor exposes a `months` attribute
indexed by YYYY-MM. Removing a room deletes its ledger.

The cover platform adds a native cover alongside each mapped blind sensor.
The panel uses the registered `cover_control` ID. The cover mirrors the source
position and supported movement and tilt features and delegates commands with
the caller's context. Unlinking removes the corresponding control.

The switch platform adds power controls alongside the existing observation entities.
Control unique IDs use the room entry ID and a stable control key. The panel
receives registered IDs in `control` and `wall_control`. Commands forward the
caller context to the configured source. The switch mirrors state changes
without optimistic updates. The media player must advertise both power flags.
Network trackers and status sensors remain read-only.
Validate selectors again on submit and reject all Bastet sources. External
templates can hide indirect dependencies that HA cannot inspect. Only map
independent providers. Subscribe before reading current state. Options reload
one room and HA disposes its listeners. Missing source means unavailable,
unmapped or unknown means unknown, invalid units or values mean degraded.
Last valid time is scoped to the current subscription. No durable history
outside HA. Removal leaves native areas, floors and providers intact.

## Verification
For interactive work, use the [Docker preview](tests/preview/README.md). Never mount a production configuration or edit `.storage`.

Run isolated Core with temporary configuration, no network and synthetic
states. Exercise real flows, registries, changes, restart and removal.
Separately check browser selectors, localization, OS and catalog installation
before release. See README for the reproducible command.
References: https://contributors.home-assistant.io/marketplace/
and https://contributors.home-assistant.io/core/integrations/options-flow/
