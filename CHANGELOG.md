# Changelog — unitedbeats

## 1.3.0 - 2026-12-01 (IronBeat -> AngelAgent rename completed; no-cross-domain-forwards)

- **Structural rename completed across the chain** (sibling lane `chore!` commits + pin refresh): the platform repo `robertpelloni/ironbeat` is now `UnitedBeatsLLC/AngelAgent` — direct + nested pins equal at `e2316d6b7`; `tools/check-pins.mjs` green on both pairs (AngelAgent, HyperNexus).
- `unitedbeats_site` pin bumped: no-cross-domain-forwards guard deployed (a United Beats domain never 301s to another one; `unitedbeats.net` stopped forwarding to `unitedbeats.org`) + domain serving matrix documented in `DEPLOY.md`.
- Release tags unblocked and created: `v1.2.1`, `v1.3.0`.

## 1.2.1 - 2026-11-30 (Control Center honesty + release process)

- Dashboard `Coordination` card now **probes Edge CDP 9222 live** (`/json/version`) — no more false green; council lane list updated (ChatGPT, DeepSeek + FreeLLM/NVIDIA; Gemini retired).
- HyperNexus card now distinguishes **REST health vs the MCP stdio bridge** (`/api/mcp/status`): shows "bridge down - kernel-local inventory" honestly when the stdio bridge is pipe-closed, plus live tool/server counts and an MCP status link.
- Tooltips refreshed to current reality (kernel version read at poll time; IronBeat VM sandbox noted).
- Added **RELEASE.md** (version source, release gate with `tools/check-pins.mjs`, pin discipline, tagging, CI notes) — the umbrella release process the cross-model council flagged as missing.
- CHANGELOG re-ordered newest-first.

## 1.2.0 - 2026-11-30 (UnitedCore rename absorbed)

- Docs updated for the shiftbeat -> UnitedCore repo rename (service brand ShiftBeat unchanged); STRUCTURE.md records the rename with date/source.
- Added tools/check-pins.mjs + pins CI (private-submodule auth via UB_SUBMODULE_TOKEN pending Robert).
- Fixed IronBeat pin drift the checker caught (direct pin to c3655a2, UnitedCore 22eb81c).

## 1.1.0 - 2026-11-25 (dashboard + games line)

- Added `dashboard/`: single-page Control Center (value-ordered cards, tooltips, live status polling) + `tray.ps1` Windows tray controller (start/stop/quit, BelowNormal, file logs).
- Subprojects added since 1.0.0: masterbeat (v0.2.0 long notes), hyperbeat (v0.2.0 pad input), dance (v0.2.1 zone splitting).

## 1.0.0 — 2026-11-24 (docs-hub restructure, Robert-directed)

- Became the authoritative docs hub: `docs/BUSINESS.md` (the overall business), `docs/STRUCTURE.md` (submodule map), `docs/IDEAS.md` (idea register), `docs/PRESENTATIONS.md` (muse.ai sales assets index); historical planning docs archived verbatim in `docs/sources/` (business plan 2026-11-23, strategy 2026-10-25, umbrella v3–v7, rating v3).
- New hierarchy nesting: `shiftbeat` (new repo, service business) ⊃ `ironbeat` ⊃ `HyperNexus`; each level also a direct submodule here and in `robertpelloni/workspace`.
- Websites grouped under `websites/`: unitedbeats_site (moved), aimoneymachine_site, fwber, bobsgameweb.
- Supersedes the same-day core-only layout: HyperNexus now nests via IronBeat (Robert's explicit restructure); RealEstateCRM remains an independent repo, referenced from the docs.

## 0.1.0 — 2026-11-24 (initial umbrella)

- Repo created (private, UnitedBeatsLLC) with README; `unitedbeats_site`, `unitedbeats_hypernexus_gtm`, `ironbeat` added as submodules; added as `unitedbeats/` submodule to `robertpelloni/workspace`. Coordinated with muse.ai/Gemini/ChatGPT lanes via Edge CDP 9222 — core-only scope endorsed, pin-drift hazard flagged (workspace's direct unitedbeats_site pin already stale).
