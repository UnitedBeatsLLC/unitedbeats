You are acting as an independent strategic reviewer for United Beats LLC. Below is a condensed, factual snapshot of the project. Give me a direct, opinionated, high-signal analysis: (1) the single most important thing to fix/do next, (2) a prioritized roadmap (top 10), (3) a concrete TODO backlog, (4) the top 3 risks or gaps you see, and (5) any "undocumented but implied" surface that needs polish. Be specific and name files/subprojects. Do not hedge.

PROJECT SNAPSHOT — United Beats LLC (Michigan #900307241, Robert Pelloni + Lumbros Kourlos). Umbrella repo `UnitedBeatsLLC/unitedbeats` (docs hub + submodules). Revenue: $0, zero paying customers.

Hierarchy (core business = "governed AI operations" / agentic hierarchies as a service):
- ShiftBeat (service): install & operate agentic hierarchies for SMBs, "live in 14 days". Pricing Robert-approved: $150 consult; $500/$950/$1900 setup; $59/$99 seat/mo. Pilot READY, gated on first signature (Excel Legacy / Hank).
- IronBeat (platform): whitelabel, model-agnostic muse.ai-class agentic platform. Workspace direct copy is at v0.9.0 (real Node backend + PWA frontend + 37 tests, TormentNexus kernel wiring on :7778, LiteLLM sidecar :4000, tool-calling loop with approval gates + checkpoint resume, objective workers, hybrid vector memory, sandbox workspace driver). BUT the `unitedbeats/ironbeat` SUBMODULE PIN is stale at v0.1.0 (seed docs only).
- HyperNexus (engine): Go kernel v1.0.84 running on :7778 (router, shared L2 memory 357 items, scoped MCP gateway). Open-core MDMAtk/TormentNexus, AGPL-3.0.
- RealEstateCRM: independent repo, pilot-ready vertical (gated on signature).
- Websites: unitedbeats_site (v1.8.0 "celestial" portal, 3 domains org/.net/.site), aimoneymachine_site, fwber (dating SaaS, closest-to-launch consumer), bobsgameweb (bobsgame.com).
- Games (brand arm, "hygiene until playable demos"): MasterBeat (IIDX piano BMS, v0.1.0 web core), HyperBeat (fitness dance, simfile generation, v0.1.0), DANCE (Kinect-style TV multiplayer, v0.1.0).
- Dashboard: `dashboard/index.html` Control Center + `dashboard/tray.ps1` (starts/stops IronBeat:4173, MasterBeat:4174, HyperBeat:4175, DANCE:4176 at BelowNormal, logs to TEMP\ub_logs).
- GTM: 30-day B2B push (Nov 14–Dec 14 2026), 1–3 paid pilots goal, LinkedIn outbound, 4 YouTube uncut split-screen demos.

Known open items / gaps (from HANDOFF + docs):
1. Executive-tier vs $5,000 multi-site pricing conflict (Robert/Lum).
2. First-pilot signature (Excel Legacy/Hank) — the binary gate for the whole revenue line.
3. Submodule pin drift: workspace direct repos are FAR ahead of the unitedbeats submodule pins (ironbeat v0.9.0 vs pinned v0.1.0; masterbeat/dance/hyperbeat bumped to v0.4/v0.3 in git log but submodules checked out at v0.1.0).
4. Muse GitHub App doesn't include this private repo → Bobbi lane 404s.
5. Sales PDFs still only in muse.ai thread Library, not imported into shiftbeat/docs/assets/.
6. Mercury payout access blocks Stripe payouts.
7. MCP stdio bridge has been seen down (REST on :7778 is up).
8. Dashboard "Coordination" card references Edge CDP 9222, which is currently NOT running (msedge is up without --remote-debugging-port).

Deliver your analysis now. Be concise but complete.
