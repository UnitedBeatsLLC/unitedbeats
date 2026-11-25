# Handoff — United Beats LLC umbrella

## 2026-11-24 — Repo consolidation (Muse / muse-wonder-1.0)

Created this umbrella repo at Robert's direction to keep United Beats LLC work in one place.

- **GitHub:** https://github.com/UnitedBeatsLLC/unitedbeats (private, org: UnitedBeatsLLC)
- **Submodules:** `unitedbeats_site` @588084a, `unitedbeats_hypernexus_gtm` @e7109f6, `ironbeat` @bbd6f97
- **Parent:** added as submodule `unitedbeats/` in robertpelloni/workspace
- **Scope (Robert's choice):** core only. HyperNexus and RealEstateCRM stay independent repos — unanimously endorsed by muse.ai (Bobbi), Gemini, and ChatGPT lanes coordinated via Edge CDP 9222 (2026-11-24).

## Open items (Robert's decisions)

1. **Duplicate pins:** workspace also holds the same 3 projects as direct submodules. Prune only after grepping scripts/agents/deploy paths for direct-path consumers. Note: workspace's direct `unitedbeats_site` pin (d3d0120) is already 3 commits stale vs this repo's 588084a — stale ancestor, not a divergence.
2. **GitHub App access:** this private repo returns 404 to Bobbi's Muse GitHub App lane until an org admin adds it to the App's selected repositories.
3. Pricing, spearhead, Mercury, app decisions, warm-names: unchanged, Robert's call.
4. ChatGPT lane (HyperNexus Status Update thread) has a preserved unsent composer draft ("Closing the loop on the business plan review...") — restored untouched after coordination messages; sending it is Robert's/that lane's call.

## Next agent

Read `README.md` for layout and submodule workflow. Do not nest HyperNexus/RealEstateCRM here without Robert reversing the scope decision.
