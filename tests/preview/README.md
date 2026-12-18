# Local Bastet preview

This disposable Home Assistant instance runs at http://127.0.0.1:8124/bastet-homes.
It uses simulated devices and a dedicated Docker volume. Never point it at a
production configuration. Run these commands from the repository root.

| Action | PowerShell |
| --- | --- |
| Start or resume | `docker compose -f tests/preview/compose.yaml up -d` |
| Reload Python changes | `docker compose -f tests/preview/compose.yaml restart ha` |
| Inspect logs | `docker compose -f tests/preview/compose.yaml logs --tail 60 ha` |
| Stop and keep the preview data | `docker compose -f tests/preview/compose.yaml stop` |

The container reads the working copy of `custom_components/bastet_rooms`
directly through a read-only mount. Hard-refresh the browser after editing
`panel.js`. No release, HACS update or Git commit is needed.

The volume stores the preview account, rooms and mappings. For a new empty
volume, complete Home Assistant onboarding, add Bastet Homes under Devices
and services, then create a living room. The simulated entities are defined
in `configuration.yaml`. Toggle the preview input booleans to change the
simulated device states.
