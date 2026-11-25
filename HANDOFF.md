# Handoff — United Beats LLC umbrella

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
