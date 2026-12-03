# Product Accountability Cards — December 2026

*Consensus decision #6 (`docs/CONSENSUS_2026-12-02.md`, ChatGPT's rule adopted): every
component states **customer / buyer / problem / price / measurable objective** — components
that can't don't get significant resources this month. Truth discipline applies: version and
test counts are not traction.*

**December objective (single):** get one customer to purchase, onboard, and successfully use
the platform. **Effort split:** ~60% AngelAgent pilot path · 20% RealEstateCRM upkeep ·
10% UnitedCore/shared as the pilot demands · 10% everything else keep-green.

**Price book of record** (Robert-confirmed Nov 22–25; Lum's tiers hold final say):
$150 consult · $500 / $950 / $1,900 one-time setups · $59 / $99 per seat/mo ·
Founding Pilot: $500 setup + $500/mo. *The $5,000 pilot order form is **APPROVED** (Robert, 2026-12-02): fixed fee $5,000 — 50% on signature, 50% on acceptance-test pass; no recurring fees, no auto-renewal. No money-back term exists in any Robert decision — keep it out of any personalized form.*

## Tier 1 — gets the 60 (pilot path)

### AngelAgent (platform)

| Field | Statement |
|---|---|
| Customer | Owner-operators running AI-workforce businesses (brokerages first) |
| Buyer | Robert / Dan Kennedy-channel principals |
| Problem | They want AI agents doing real work without hiring an ops team |
| Price | Founding Pilot $500 + $500/mo (canon) |
| Measurable objective | **Dec 4:** one demo that shows a customer problem solved end-to-end. **December:** one paying pilot (purchase + onboard + use) |
| December verdict | **Resources: majority.** Demo reliability + tenant-zero dry run + isolation proof pack (negative tests landed: `backend/test/tenant-isolation.test.js`, matrix `docs/TENANT-BOUNDARY-MATRIX.md`) |

### RealEstateCRM (UnitedCore)

| Field | Statement |
|---|---|
| Customer | New Jersey real-estate brokerages (Lum's list) |
| Buyer | Broker/owner |
| Problem | Agent follow-up, listing data, and pipeline leak |
| Price | $59 / $99 per seat/mo (canon) |
| Measurable objective | Demo-ready as the live brokerage asset for Dan Kennedy (Dec 4); 3 named brokerages approached via Lum |
| December verdict | **Resources: 20% — upkeep + demo readiness only.** No rewrites |

## Tier 2 — as the pilot demands (10%)

### UnitedCore shared / orchestration

| Field | Statement |
|---|---|
| Customer | Internal: the pilot path |
| Buyer | — (internal) |
| Problem | Coordination, deal desk, revenue pipeline visibility |
| Price | — (internal; backs the $150 consult funnel) |
| Measurable objective | Owner queue + pipeline records stay current; supports consult → MSA → signature |
| December verdict | **Resources: only tasks a named pilot step requires.** |

### HyperNexus kernel (control plane)

| Field | Statement |
|---|---|
| Customer | Internal: lanes + platform runtime |
| Buyer | — (internal) |
| Problem | Shared memory, tool routing, envelope trust for multi-lane work |
| Price | — (internal) |
| Measurable objective | Keeps suites green; **masked demo faults fixed before Dec 4** (MCP stdio pipe-closed message, CORS) so the demo runs on the real system |
| December verdict | **Resources: demo-fault fixes + keep-green only.** |

## Tier 3 — keep-green only (maintenance, no feature work)

| Component | Customer | Problem | Price | Measurable objective | Verdict |
|---|---|---|---|---|---|
| **MasterBeat** (DAW) | Producers (long-term product) | Mobile-first music production | not yet priced | suite green (32) | keep-green |
| **HyperBeat** (playback) | Producers | Fast playback/indexing for DAW assets | not yet priced | suite green (27) | keep-green |
| **DANCE** (AI video) | Content creators | AI video pipeline (43 entry points) | not yet priced | suite green (17) | keep-green |
| **CapitalBeat** (Exchange MLO) | Future: traders | Exchange + matching engine | not yet priced | runs, no regressions | keep-green |
| **PaperBeat** (autonomous trading) | Future: internal alpha | Paper-trading/validation | not yet priced | runs, no regressions | keep-green |
| **BeatcoinCap** | Future: exchange media arm | Editorial + AI newsroom | not yet priced | RSS generator runs | keep-green |
| **fwber / fwbm / fwbw** | Internal (model ledger + web) | Free-LLM landscape + freebeat site | not yet priced | board/data current | keep-green |
| **aimoneymachine.com / PWOSC** | Marketing surfaces | Lead capture | lead-gen | uptime | keep-green |
| **Games** (bobsgameweb, bg6, SpaceshipFighter2) | Fun / portfolio | Entertainment | none | compile | **feature freeze — do not build** |

## Components with NO card (honest gaps)

Ideabeat (ideation repo), repro-mp3, community tools: no customer named yet — **no significant
resources this month** per the rule. Revisit in January.

## Review cadence

Cards reviewed at the next consensus (post–Dan Kennedy, Dec 4+): a card whose measurable
objective misses its date loses its resources to the components hitting theirs.
