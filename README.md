# United Beats LLC

Umbrella repository for United Beats LLC — consolidating the company's projects in one place.

## Projects (git submodules)

| Project | Path | Repo | Description |
|---|---|---|---|
| UnitedBeats Site | `unitedbeats_site/` | [UnitedBeatsLLC/unitedbeats_site](https://github.com/UnitedBeatsLLC/unitedbeats_site) | Official portal at unitedbeats.org / .net / .site — celestial visual engine, Operations Hub, soul registry |
| HyperNexus GTM | `unitedbeats_hypernexus_gtm/` | [robertpelloni/unitedbeats_hypernexus_gtm](https://github.com/robertpelloni/unitedbeats_hypernexus_gtm) | 30-day B2B marketing & go-to-market plan for HyperNexus |
| IronBeat | `ironbeat/` | [robertpelloni/ironbeat](https://github.com/robertpelloni/ironbeat) | Whitelabel agentic platform owned by United Beats LLC |

## Getting started

Clone with all submodules:

```bash
git clone --recurse-submodules https://github.com/UnitedBeatsLLC/unitedbeats.git
cd unitedbeats
```

If you already cloned without `--recurse-submodules`:

```bash
git submodule update --init --recursive
```

## Working with submodules

Update all submodules to their latest remote commits:

```bash
git submodule update --remote --merge
git add -A
git commit -m "chore: bump submodules"
git push
```

Edit a project in its own directory (e.g. `ironbeat/`), commit and push there first, then commit the updated submodule pointer in this repo.

## Related (not in this repo)

- **HyperNexus** — governance/control-plane engine under IronBeat; kept in its own repo.
- **RealEstateCRM** — product under the United Beats LLC technology umbrella; kept in its own repo.

This repo is also included as a submodule (`unitedbeats/`) in the [robertpelloni/workspace](https://github.com/robertpelloni/workspace) monorepo.
