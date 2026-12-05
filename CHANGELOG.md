# Changelog — unitedbeats

## 1.3.4 - 2026-12-05 (demo kit complete; docs governance; Node-24 verify-gate fix)

- **Demo kit complete**: DEMO_STORY/RUNBOOK/PLAYBOOK + prewarm GO/NO-GO tool + canonical fallback deck (15-contact reset, story-consistent — Greg Patterson lands live at 4:00:28, so he is purged from the seed), all five beats verified through real UI and API.
- **Docs governance**: README (dead shiftbeat submodule command, stale version header), DEPLOY.md production realities (basePath contract, DB seeding, build races), STRUCTURE diagram completed (hyperbeat/dance added), MEMORY/HANDOFF session records, STATUS portfolio sweep, IDEAS post-demo set.
- **AngelAgent verify gate**: Node 22 -> 24 changed the non-TTY test reporter format (TAP # -> spec U+2139) and the parser blind-failed on 70/70-passing suites; fixed format-agnostically (AngelAgent b1ae1e2). verify-all ALL GREEN.
- **Branch reconciliation (Executive Protocol)**: all feature branches fully absorbed; no unique progress exists outside main anywhere in the portfolio.

## 1.3.3 - 2026-12-03 (aicrm TypeScript debt 58 -> 0; workflow engine migrated)

- **Schema-drift sweep app-wide**: 58 tsc errors -> **0** across 14 files. Highlights: CSV export silently exported nothing (tenantId filtered by session.brokerageId), leads/[id] cross-tenant guard was a dead include, assistant matchProperties had a dangling `tid`, CSV import wrote a pre-split contact shape. All on the current schema now.
- **Workflow engine migrated to the split trigger/action schema** (WorkflowTrigger.config = condition JSON, WorkflowAction rows = flat fields packed as config) — engine + all 3 routes on the new contract, wire format unchanged for the UI. E2E validated in an isolated checkout: workflow create -> 201, inbound SMS -> trigger matched -> follow-up task created.
- **Ops finding**: concurrent builds in the shared aicrm checkout race webpack's cache and corrupt `.next` (missing route chunks, phantom 500s, `__webpack_modules__` crashes) — isolated-copy testing proved the code sound; runbook gained the contingency + "build once on a quiet machine".
- Demo path re-verified after every change (login/summarize/list/tasks/UI all green).

## 1.3.2 - 2026-12-03 (demo rehearsal: prod-path bug chain killed)

- **aicrm demo rehearsal in production mode** found and fixed a stacked bug chain that would have broken the Dec-4 demo live: basePath fetch 404 (all 20+ client call sites, FetchBasePathShim), API shape mismatch, React key crash on object tags, join-object tags rendering JSON, **Prisma schema drift in the NL executors** (tenant scoping + removed isLead field — summarize/list commands 500d in prod), and a **MOCK_TENANT_ID split universe** (UI vs engine disagreed on the same data; contacts route now session-scoped, verified UI 15 == engine 15).
- **Prod-mode verification**: all demo commands 200 in 24–69ms (vs 3.6s dev); fallback deck recaptured from the production build (docs/demo-fallback/).
- **Ops lesson recorded**: backgrounded `npx` servers orphan on kill-by-pid — kill by PORT before trusting a build reload (a stale orphan served old code and masqueraded as an unfixed bug).
- Demo seeder (aicrm/scripts/seed-demo.mjs) idempotent + junk-purge: 15 believable contacts, 22 pending tasks, 5 properties.

## 1.3.1 - 2026-12-02 (tenant-isolation proof pack; owner rulings)

- **Owner rulings 2026-12-02**: Dan Kennedy demo Dec 4 **CONFIRMED** (Robert attending) · $5,000 pilot order form **APPROVED and ready** (50/50 signature/acceptance; no money-back term exists — keep it out of personalized forms) · Google sign-in approved (Gemini CLI v0.43.0 awaits its one-time interactive browser auth) · Lum brokerage names **PENDING** (only open owner item).
- **Tenant-isolation negative-test proof pack** (CONSENSUS_2026-12-02 build (b), the "only existential engineering item"): `docs/TENANT-BOUNDARY-MATRIX.md` (resource × actor matrix, 4 named gaps) + `AngelAgent/backend/test/tenant-isolation.test.js` (8 adversarial tests vs the real server — auth wall, unknown-tenant rejection, notifyEmployees governance gate, per-tenant rule/workspace/meter/export separation). AngelAgent 70/70. GAP-5 found: `/api/workspace/manifest` 500s on unknown tenants (fix rides the lane that owns server.js's in-flight edits).
- **Pin chain bumped** (AngelAgent `c33ec8d` → unitedcore `84a7d6a` → workspace + umbrella; check-pins green on both pairs).
- **Product accountability cards** (`docs/ACCOUNTABILITY.md`): customer/buyer/problem/price/measurable objective per component; Tier-1 = AngelAgent pilot + RealEstateCRM demo asset; games feature-frozen.
- **muse dispatcher rebuilt** (`tools/muse-cdp.mjs`): the old muse-call.mjs was uncommitted tooling swept in the workspace extension rename, and the product moved freebuff.com/chat → muse.ai/thread.

## 1.3.0 - 2026-12-01 (IronBeat -> AngelAgent rename completed; no-cross-domain-forwards)

- **Structural rename completed across the chain** (sibling lane `chore!` commits + pin refresh): the platform repo `robertpelloni/ironbeat` is now `UnitedBeatsLLC/AngelAgent` — direct + nested pins equal at `e2316d6b7`; `tools/check-pins.mjs` green on both pairs (AngelAgent, HyperNexus).
- `unitedbeats_site` pin bumped: no-cross-domain-forwards guard deployed (a United Beats domain never 301s to another one; `unitedbeats.net` stopped forwarding to `unitedbeats.org`) + domain serving matrix documented in `DEPLOY.md`.
- Release tags unblocked and created: `v1.2.1`, `v1.3.0`.

## 1.2.1 - 2026-11-30 (Control Center honesty + release process)

- Dashboard `Coordination` card now **probes Edge CDP 9222 live** (`/json/version`) — no more false green; council lane list updated (ChatGPT, FreeLLM/NVIDIA; Gemini retired).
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
