# United Beats LLC — The Business (Authoritative) v1.0.0

**Canonical version:** 1.0.0 · 2026-11-24 · Supersedes the working-draft framing of `docs/sources/UNITED_BEATS_BUSINESS_PLAN_2026-11-23.md` for structure; that file remains the detailed source (pricing tables, reviewer reconciliation, open decisions) and is preserved verbatim in `docs/sources/`.
**Entity:** United Beats LLC, Michigan Entity #900307241 (filed 2026-11-10). Managing Members: Robert Matthew Pelloni & Lumbros Kourlos. Revenue to date: $0 collected, zero paying customers (Bobbi-verified 2026-11-23) — this plan's job is first paid pilots, not scale.

## The idea in one paragraph

United Beats LLC sells **governed AI operations**: we put a business on an *agentic hierarchy* — scoped AI agents arranged like an org chart, under human approval, with shared memory across phone, office PCs, and contractor lanes — and we keep it running. One shared engine (HyperNexus) and one whitelabel platform (AngelAgent) power every offer; the client-facing service that installs and operates the hierarchy is ShiftBeat. Around that core sit vertical products (RealEstateCRM first), a public website/media funnel, and a games/music brand arm that feeds audience, not the B2B deck.

## The hierarchy (product structure)

```
United Beats LLC
├── ShiftBeat            SERVICE — installs & operates agentic hierarchies for clients ("live in 14 days")
│   └── AngelAgent         PLATFORM — whitelabel, model-agnostic agentic platform each hierarchy runs on
│       └── HyperNexus   ENGINE — cross-device router, shared L2 memory, role-scoped MCP gateway
│                            (open-core: MDMAtk/TormentNexus, AGPL-3.0)
├── RealEstateCRM        VERTICAL — lead/CRM stack; supervised pilot READY (Excel Legacy, gated on signature)
├── unitedbeats_site     WEB — unitedbeats.org/.net/.site, the company hub
└── Media/games arm      BRAND — content + rhythm-game projects; hygiene only until playable demos
```

Each level is a git submodule of the level above, and each is *also* a direct submodule of this repo and of `robertpelloni/workspace` — one authoritative pin per level, cross-referenced for easy access. See [STRUCTURE.md](STRUCTURE.md).

## Offers on record

| Offer | What the buyer gets | Pricing status |
|---|---|---|
| ShiftBeat | A live agentic hierarchy for their SMB in 14 days, run on AngelAgent under their brand | **Robert-approved 2026-11-22:** $150 consult; $500/$950/$1,900 setup; $59/$99 seat/mo. Executive tier + one $5,000-figure form = **UNAPPROVED, off the ready list** pending a fresh Robert ruling (coordinator fact-check 2026-12-02: no $5k/money-back term exists in any Robert decision; canon stays $150 consult, $500/$950/$1,900 setups, $59/$99 seat/mo, Founding Pilot $500+$500/mo) |
| HyperNexus Managed Operations Hub | Phone→PC→scoped-contractor command, turnkey rollout for 10–100-person firms | Robert-confirm: $1,500 setup + $500/mo (flagship tier; two higher/lower tiers in source plan) |
| HyperNexus self-serve | Router + memory + multi-harness plugins for dev teams | Robert-confirm: $1.99 mo-1 then $5/seat/mo — hypernexus.site |
| AngelAgent | The platform itself, whitelabeled per tenant | No separate price — it is what ShiftBeat runs on |

Guardrail for every offer: sell the outcome and the platform, never a third-party model name; "Scoped Contractor & Partner Lanes", never "minions", in public copy.

## Go-to-market (current window)

30-day B2B push (2026-11-14 → 12-14, full plan in the `unitedbeats_hypernexus_gtm` submodule): 1–3 paid pilots as the goal, outbound DMs as the revenue driver (Lumbros → brokers/property/field-ops; Robert → agency owners/fractional CTOs, LinkedIn primary), one uncut split-screen proof demo per week. External reviewers (Gemini: lead with RealEstateCRM + ShiftBeat cash, HyperNexus as engine; ChatGPT: sell one narrow scoped outcome, measure cash collected) converge on *narrow spearhead, engine underneath, cash as the scoreboard* — recorded in detail in the source business plan, **nothing adopted without Robert**.

## Open decisions — Robert only

First-pilot signature; Robert's $1 test charge (settlement timing proof; Mercury rail itself live since Nov 29 — pricing was confirmed Nov 22–25, Lum's tiers hold final say by Robert's delegation); launch-order/authorization flags; disposition of the duplicate direct submodule pins in `workspace` (see `HANDOFF.md`). All are logged, none are agent-decidable.

## Product accountability cards (adopted 2026-12-02, consensus decision #6)

Rule (ChatGPT leg, adopted): every component states **customer · buyer · problem · price · measurable objective**. A component that cannot fill all five does not receive significant development resources this month.

| Component | Customer | Buyer | Problem it solves | Price | Measurable objective (December) |
|---|---|---|---|---|---|
| ShiftBeat (service) | 10–100-person SMB (first: a brokerage) | Owner / managing broker | Key-person operations overload; leads and follow-ups fall through | Canon: $150 consult; $500/$950/$1,900 setup; $59/$99 seat/mo; Founding Pilot $500+$500/mo | 1 signed pilot + first collected dollar |
| AngelAgent (platform) | The client's team (via ShiftBeat) | Same buyer, indirectly | Need a governed, model-agnostic agent hierarchy under their brand | Included in ShiftBeat; standalone pricing = Robert-gated | Dec 4 demo runs on the real system (no masked faults); tenant-zero dry run passes end-to-end |
| HyperNexus (engine) | Internal (ShiftBeat delivery) | — (open-core, not sold directly this month) | Cross-device routing + shared memory + scoped MCP gateway | Robert-confirm: $1,500 setup + $500/mo managed tier (flagship, unconfirmed) | Serves AngelAgent's needs only; no independent feature work |
| RealEstateCRM (vertical) | Brokers / agents (live: Excel Legacy Realty Group) | Broker-owner | Lead flow, campaigns, contracts, compliance (8 sectors / 16 langs) | $500 setup + $500/mo pilot (owner-approved Nov 16, unsigned) | Serve as the live brokerage demo asset; dry run 29/29 stays green |
| unitedbeats_site (web) | Prospects entering the funnel | — | Credibility + one clear door offer | — | Conversion-critical fixes only; no redesign |
| Media/games arm (MasterBeat/HyperBeat/DANCE) | Players (audience, not B2B) | — | Brand/audience feed | — | Keep-green only (32/27/17); zero feature work |
