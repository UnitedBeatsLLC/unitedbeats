# Changelog — unitedbeats

## 1.0.0 — 2026-11-24 (docs-hub restructure, Robert-directed)

- Became the authoritative docs hub: `docs/BUSINESS.md` (the overall business), `docs/STRUCTURE.md` (submodule map), `docs/IDEAS.md` (ideas register), `docs/PRESENTATIONS.md` (muse.ai-thread print/sales asset index); historical planning docs archived verbatim in `docs/sources/` (business plan 2026-11-23, strategy 2026-10-25, umbrella v3–v7, rating v3).
- New hierarchy nesting: `shiftbeat` (new repo, service business) ⊃ `ironbeat` ⊃ `HyperNexus`; each level also a direct submodule here and in `robertpelloni/workspace`.
- Websites grouped under `websites/`: unitedbeats_site (moved), aimoneymachine_site, fwber, bobsgameweb.
- Supersedes the same-day core-only layout: HyperNexus now nests via IronBeat (Robert's explicit restructure); RealEstateCRM remains an independent repo, referenced from the docs.

## 0.1.0 — 2026-11-24 (initial umbrella)

- Repo created (private, UnitedBeatsLLC) with README; `unitedbeats_site`, `unitedbeats_hypernexus_gtm`, `ironbeat` added as submodules; added as `unitedbeats/` submodule to `robertpelloni/workspace`. Coordinated with muse.ai/Gemini/ChatGPT lanes via Edge CDP 9222 — core-only scope endorsed, pin-drift hazard flagged (workspace's direct unitedbeats_site pin already stale).

## 1.1.0 - 2026-11-25 (dashboard + games line)

- Added `dashboard/`: single-page Control Center (value-ordered cards, tooltips, live status polling) + `tray.ps1` Windows tray controller (start/stop/quit, BelowNormal, file logs).
- Subprojects added since 1.0.0: masterbeat (v0.2.0 long notes), hyperbeat (v0.2.0 pad input), dance (v0.2.1 zone splitting).

## 1.2.0 - 2026-11-30 (UnitedCore rename absorbed)

- Docs updated for the shiftbeat -> UnitedCore repo rename (service brand ShiftBeat unchanged); STRUCTURE.md records the rename with date/source.
- Added tools/check-pins.mjs + pins CI (private-submodule auth via UB_SUBMODULE_TOKEN pending Robert).
- Fixed IronBeat pin drift the checker caught (direct pin to c3655a2, UnitedCore 22eb81c).
