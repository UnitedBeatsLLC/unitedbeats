# United Beats LLC — Umbrella & Authoritative Docs Hub

**Version:** [1.3.3](VERSION.md) · **Entity:** United Beats LLC (Michigan #900307241) · **Repo:** `UnitedBeatsLLC/unitedbeats` (private)

This repo is the one place for United Beats LLC: the overall business, every project, our ideas, and the presentation/sales assets — as nicely written, versioned, authoritative documents, with the code repos nested as submodules in the same hierarchy the business uses.

## Start here — the authoritative documents (`docs/`, all v1.0.0)

| Document | What it settles |
|---|---|
| [docs/BUSINESS.md](docs/BUSINESS.md) | The overall business: idea, hierarchy, offers on record, GTM, Robert-only decisions |
| [docs/STRUCTURE.md](docs/STRUCTURE.md) | How the repos nest and cross-reference; pin-bump rules |
| [docs/IDEAS.md](docs/IDEAS.md) | Every idea with a status and a decider, incl. reviewer proposals |
| [docs/PRESENTATIONS.md](docs/PRESENTATIONS.md) | Index of muse.ai-thread presentation/print assets + in-repo decks |
| [docs/sources/](docs/sources/) | Historical planning docs, archived verbatim (business plan, strategy, umbrella v3–v7, rating) |

## The hierarchy (submodules)

```
unitedcore/        SERVICE — UnitedBeatsLLC/unitedcore: getting clients onto agentic hierarchies
└── AngelAgent/       PLATFORM — UnitedBeatsLLC/AngelAgent: our own agentic hierarchy, whitelabel & model-agnostic
    └── HyperNexus/   ENGINE — HyperNexusLLC/HyperNexus: router, shared memory, scoped MCP gateway
AngelAgent/           direct reference (same repo, for easy access)
HyperNexus/         direct reference (same repo)
unitedbeats_hypernexus_gtm/   30-day B2B go-to-market plan + scripts
websites/
├── unitedbeats_site/     unitedbeats.org/.net/.site
├── aimoneymachine_site/  aimoneymachine.site funnel
├── fwber/                fwber.online
└── bobsgameweb/          bobsgame.com
```

RealEstateCRM stays an independent repo (pilot-ready vertical) — referenced in the docs, deliberately not nested. Every project above is also a direct submodule of `robertpelloni/workspace`, where this repo itself sits as `unitedbeats/`.

## Working here

```bash
git clone --recurse-submodules https://github.com/UnitedBeatsLLC/unitedbeats.git
# or, lighter: git clone <url> && git submodule update --init unitedcore   # only what you need
```

Edit a project in its own repo and push, then bump its pin upward (project → parent → here → workspace) in the same session. Docs in `docs/` are versioned: bump the doc version + this repo's [VERSION.md](VERSION.md)/[CHANGELOG.md](CHANGELOG.md) together. Session handoffs go in [HANDOFF.md](HANDOFF.md).

