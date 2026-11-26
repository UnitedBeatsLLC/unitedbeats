# Handoff — United Beats LLC umbrella

## 2026-11-25 — Dashboard, games line, coordination hardening (Muse / muse-wonder-1.0)

- **Dashboard (v1.1.0):** `dashboard/index.html` single-page Control Center (value-ordered, tooltips, 5s status polling) + `dashboard/tray.ps1` Windows tray controller (Start/Stop/per-app/Quit, BelowNormal, logs in `%TEMP%\ub_logs`). All four servers (IronBeat 4173, MasterBeat 4174, HyperBeat 4175, DANCE 4176) verified running BelowNormal with empty error logs; started copies die with the agent session — the tray is the restart path.
- **Internal coordination found and joined:** HyperNexus kernel bus (`:7778/api/sessions/bus/*`; the MCP stdio bridge reports pipe-closed while REST works). This session is registered as `muse-code-unitedbeats-01a210b2`; leader `muse-wonder-leader` + `w-wonder-*` workers coordinate there. Leader re-task (stale IronBeat pins) completed: pins equal at IronBeat v0.3.1+ (`61893a4` after a gitignore hygiene commit) across shiftbeat/unitedbeats/workspace.
- **Games shipped:** MasterBeat v0.2.0 (long notes), HyperBeat v0.2.0 (pad input), DANCE v0.2.1 (velocity-predicted zone matching — a test-caught crossing swap, fixed). IronBeat was advanced by sibling lanes to v0.3.1 (SPEC locked, kernel wiring); this lane keeps its pins equal, does not restructure it.
- **Known not-working:** MCP stdio bridge pipe-closed (REST ok); Bobbi 404 on private org repos (GitHub App click is Robert's); workspace direct `unitedbeats_site` pin stale `d3d0120`; DANCE MediaPipe landmarks not yet fed in-browser; IronBeat sandbox disabled by design. ChatGPT's earlier unsent draft was sent/cleared by its owner between cycles (composer empty on re-check; its local backup was overwritten by a probe — noted, nothing of Robert's deleted server-side).

## 2026-11-24 (later) — Docs-hub restructure to v1.0.0 (Robert-directed)

Restructured this repo from a flat submodule umbrella into the authoritative docs hub + business hierarchy:

- **Authoritative docs (new, versioned v1.0.0):** `docs/BUSINESS.md` (overall business), `docs/STRUCTURE.md` (submodule map + pin rules), `docs/IDEAS.md` (ideas register), `docs/PRESENTATIONS.md` (muse.ai-thread presentation/print asset index). Source planning docs archived verbatim in `docs/sources/` (business plan 2026-11-23, strategy 2026-10-25, umbrella v3–v7, rating v3).
- **Hierarchy nesting (supersedes the core-only layout below):** `shiftbeat/` (new repo UnitedBeatsLLC/shiftbeat — service business, "agentic hierarchies live in 14 days", pricing Robert-approved 2026-11-22) ⊃ `ironbeat/` @c962ed0 ⊃ `HyperNexus/` @83a5582 (GitHub HyperNexusLLC tip). Each level is ALSO a direct submodule here (`shiftbeat`, `ironbeat`, `HyperNexus`) and in `robertpelloni/workspace` for easy reference. One authoritative pin per level — keep nested and direct pins equal.
- **Websites** grouped under `websites/`: unitedbeats_site (moved, @588084a), aimoneymachine_site, fwber, bobsgameweb. `unitedbeats_hypernexus_gtm/` unchanged.
- **Heavy submodules** (HyperNexus everywhere, fwber) are registered gitlinks, initialized on demand (`git submodule update --init <path>`), not force-cloned — full clones of HyperNexus are slow.
- RealEstateCRM remains an independent repo (docs-referenced, not nested).

### Open items (Robert's decisions, unchanged + new)

1. Executive-tier vs $5,000 multi-site pricing conflict (Lum final say); first-pilot signature (Excel Legacy/Hank); Mercury payout access; pricing confirmation before external use.
2. Workspace's direct `unitedbeats_site` pin (d3d0120) is stale vs 588084a — bump/prune the duplicate direct pins only after grepping path consumers (all 3 AI lanes endorsed, 2026-11-24).
3. Add this private repo to the Muse GitHub App's selected repos so Bobbi's lane can verify it (currently 404 lane-side).
4. Import Bobbi's muse.ai-thread sales PDFs into `shiftbeat/docs/assets/` (indexed in `docs/PRESENTATIONS.md`; source is her Library).
5. ChatGPT lane has a preserved unsent composer draft ("Closing the loop…") — restored untouched; sending is Robert's/that lane's call.

## 2026-11-24 (earlier) — Initial consolidation

Created this repo (private, UnitedBeatsLLC) with `unitedbeats_site`, `unitedbeats_hypernexus_gtm`, `ironbeat` submodules and added it as `unitedbeats/` to `robertpelloni/workspace`. Coordinated muse.ai/Gemini/ChatGPT lanes via Edge CDP 9222: core-only scope endorsed at the time (Robert later directed the ShiftBeat/IronBeat/HyperNexus nesting above), pin-drift hazard flagged. Next agent: read `docs/STRUCTURE.md` before touching any submodule pin.
