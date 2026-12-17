# Bastet Homes 0.2
One panel entry registers the admin sidebar. Each enrolled native area has a separate entry. The local WebSocket handlers validate admin access and sources. The panel submits room creation through an import flow. The area ID prevents duplicate enrollment.
The immutable entry ID identifies the device. Entity unique IDs append a stable
property key. HA owns entity IDs and user customizations after registration.
An existing area's name, floor and icon stay under HA control. A live area
selector discovers additions on the next flow. No background enrollment.
Device area assignment is inherited by entities unless the user overrides it.

## Schema v4
Entry data holds area_id, room_type and optional icon. Options map property
keys to ordered lists of source entity IDs (zero or one per instance).
The panel displays a trailing blank row for repeatable properties. It reuses
the initial unnamed slot when available and sends name and source together
when creating an additional entity. Blank rows are never persisted.
The instances map stores kind and name by stable key. Default slots retain
their original keys. Extra slots use UUIDs. A mapped v1 presence slot keeps
its key and source. In v4, named or linked presence entries become occupancy entries.
Room data stores floor_area in square metres. Each named window stores its own direction and nullable glazing in options. Legacy openings remain available for explicit copying. Media entries retain the tv key for compatibility. Names never determine unique IDs.
Template v4 extends base with additive property keys. Each definition specifies
platform, semantic class, allowed source classes, canonical unit and optional
measurement state class. Never reuse retired keys. Migrate stored entries
before changing semantics. Use HA's entity registry to disable properties.

## Data path
Validate selectors again on submit and reject all Bastet sources. External
templates can hide indirect dependencies that HA cannot inspect. Only map
independent providers. Subscribe before reading current state. Options reload
one room and HA disposes its listeners. Missing source means unavailable,
unmapped or unknown means unknown, invalid units or values mean degraded.
Last valid time is scoped to the current subscription. No durable history
outside HA. Removal leaves native areas, floors and providers intact.

## Verification
Run isolated Core with temporary configuration, no network and synthetic
states. Exercise real flows, registries, changes, restart and removal.
Separately check browser selectors, localization, OS and catalog installation
before release. See README for the reproducible command.
References: https://contributors.home-assistant.io/marketplace/
and https://contributors.home-assistant.io/core/integrations/options-flow/
