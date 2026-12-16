# Bastet Homes · 0.2.0

## Instalação e utilização

Extraia o ZIP na pasta de configuração do Home Assistant. Confirme que existe
`/config/custom_components/bastet_rooms/manifest.json`. Se já usa a versão
anterior, atualize a mesma pasta e mantenha as entradas existentes. Reinicie.
Em Definições → Dispositivos e serviços → Adicionar integração, escolha
Bastet Homes e confirme uma vez. Abra Bastet Homes na barra lateral como
administrador. Se necessário, atualize a página.

Escolha Criar divisão, escreva Quarto S, selecione Quarto e confirme.
Em alternativa, selecione uma área existente. A divisão abre com dez
propriedades. Selecione sensores para guardar automaticamente. Para remover
uma ligação, escolha Sem sensor. Utilize as entidades da divisão nas automações.

## Manual installation

Extract the ZIP into the HA configuration directory. Keep the existing
custom_components/bastet_rooms path and entries when upgrading. Restart HA.
Under Settings → Devices & services → Add integration, activate Bastet Homes
once. As an administrator, open Bastet Homes in the sidebar. Create a room
or link an existing area. Choose providers in the room view. Changes save
immediately. Choose No sensor to unlink. Removing the panel entry leaves
rooms intact. Remove individual room entries in HA settings.

## Scope and limits

Living room, bedroom, kitchen, bathroom, office and garage share temperature,
humidity, illuminance, CO₂, presence, motion, occupancy, window, door and power.
All start unknown. One external source per property. Compatible sources require
a matching device class. Temperature and power are converted to °C and W before
HA display conversion. Other units must match exactly. Contact sensors may use
opening, door or window. Occupancy accepts motion or presence as direct signals
without inference. See [schema](custom_components/bastet_rooms/templates.py).

Inspect source_status in Developer Tools or download entry diagnostics.
Unknown is distinct from off. Missing mapped entities are unavailable.
Malformed readings are degraded and show unknown. Disabled properties appear
in diagnostics. Mappings use entity IDs, so relink a renamed provider. Avoid
external templates that depend on the room itself. Saving options reloads
the room and can briefly interrupt states. Do not rely on these signals for
safety-critical control.

## Reproduce the integration test

From the repository root in PowerShell with Docker Desktop running Linux containers:

```powershell
docker run --rm --network none --mount "type=bind,source=$($PWD.Path),target=/work,readonly" -w /work --entrypoint sh ghcr.io/home-assistant/home-assistant:2026.12.2 tests/run.sh
```

The mount is read-only. Two Core processes share only disposable container
storage. The test substitutes a DNS resolver because multicast is absent.
It exercises real flows and an automation with synthetic sensor states.
For a release, also check both languages in the frontend, verify same-area
suggestions, test with hardware and HA OS, and validate catalog installation.
Marketplace installation requires a public repository. Once published, use
Add from link with `Tjda/bastet-ha`. See [Marketplace](https://contributors.home-assistant.io/marketplace/)
and [HACS](https://www.hacs.xyz/docs/publish/integration/).

[Architecture](ARCHITECTURE.md) · [Roadmap](ROADMAP.md)
