# United Beats — TODO.md (granular, immediate)

Short-term tasks across the umbrella. Structural milestones: `ROADMAP.md`. Per-project detail: each submodule's `TODO.md`.

## P0 — this week (corrected map: Hank is off the table; Dan Kennedy demo + Lum's names are the gates)

- [x] Robert: **Dan Kennedy demo (Fri Dec 4) — debrief RECEIVED 2026-12-07 (MIXED)** — the wall was AI fear ("don't understand AI", "scared of it", "do I need this?") + a timing objection; price never surfaced. Kit updated with the beat-0 fear-rebuttal rule + offer gating. **NEW GATE: the Dan & Sherry follow-up — drafted and HELD for Robert's word (and channel: email vs text).**
- [ ] Lum: **brokerage names** — the replacement pipeline (zero names = zero prospects)
- [ ] Robert/Lum: pricing = confirm Lum's Nov 24 tiers against the docs (not a fresh ruling) → price book in `unitedcore/docs/`
- [ ] Robert: **$1 test charge on a funded card** (the only open rail item — Stripe→Mercury payout link completed Nov 29, payouts work automatically; per coordinator fact-check 2026-12-02)
- [x] Owner queue as ONE doc (docs/ACCOUNTABILITY.md + docs/CONSENSUS_2026-12-02.md hold the decisions; demo checklist = DEPLOY.md + onboarding runbook) (demo readiness + names + T1 keys + ContentPlanner decision + pricing confirmation)

## P1 — pilot delivery readiness (demo done Dec 4; follow-up wave gated on Robert's word) (code-shaped, unblocked)

- [ ] **Tenant-zero dry run** (IN FLIGHT; preflight RE-RUN 2026-12-20: 6/7 healthy — HyperNexus kernel+MCP, AngelAgent backend, Edge CDP, MCP transport, dashboard entry OK; **1 BROKEN: aicrm console :3007 not listening**). deploy/tenant-zero.mjs + preflight harness in unitedcore v1.12.11 — timed, written breakage list (consensus #1: first-yes-survivable work). *Demo-surface probe done 2026-12-02 (unitedbeats.net): root 200 (1.18s cold), `/api/health` 200 (v0.35.0 — deployed is ahead of the v0.34.0 checkout), `/api/auth/status` = gateway-token required; `/login` `/health` `/app` `/console` `/dashboard` all 404 — there is no web entry a demo guest can find (the console is the from-disk `dashboard/index.html`). Breakage list items: (a) no discoverable login/demo entry → the demo-magic-link item below is the fix; (b) root 1.18s cold start — pre-warm before the demo; (c) CORS echo in `server.js:61` **RESOLVED 2026-12-02 with evidence** (`tools/cors-probe.mjs` vs deployed surface): foreign-origin echo correct, Vary: Origin present, dashboard (Origin: null) preflight 204 — no CORS fault exists on the deployed surface; the masked-fault claim is disproven.*
- [x] Tenant-isolation negative-test proof pack (boundary matrix + adversarial suite: docs/TENANT-BOUNDARY-MATRIX.md) — all GAPs 1–5 closed by the AngelAgent lane and pinned by tests (90/90). Remaining for the parity phase: Postgres RLS + separate pgvector collections + audit export demo
- [ ] **Memory backend (consensus Dec 6, 2–1 with dissent conditions adopted):** swap the embedder, not the database — MiniLM-class ONNX behind `embedText`, hash embedder as fallback, per-fact model/version metadata, idempotent background re-embed (never mix FNV and model vectors in one search). Build+baseline off-production NOW; production cutover gated on (1) tenant-zero soak closing Dec 10 and (2) hard disk margin on the Hetzner box. Rejected unanimously: Postgres/pgvector now, kernel-side vectors, sqlite-vec (deferred). Sleeper: single-blob JSON store write-amplification → schema normalization triggers at first paying tenant / ~2–5 MB blob / measured write stalls. Full record: Muse sandbox MEMORY-BACKEND-CONSENSUS-2026-12-06.md; consolidated E2E record: docs/QA/E2E-AUDIT-2026-12-06.md
- [x] **aicrm schema-drift debt: 58 tsc errors -> 0** (2026-12-03) + workflow engine migrated to the split trigger/action schema (e2e validated: create -> trigger -> task; builder mock-parse -> trigger/action rows; prod path green)
- [ ] Hetzner customer-tenant provisioning script (one repeatable path; dev VM stack is WSL2-side)
- [ ] Demo "magic link" (read-only live workflow walkthrough for closing calls) — small and disposable, not a product surface
- [ ] Pilot workspace checklist wired to the onboarding runbook's exit checks

## P1 — estate consolidation (absorption arc, 2026-12-07→09)

- [ ] **Absorption batches 1–4** (games/ apps/ websites/ media/) — GATED on the rename-lane settle
      trigger (lane announces completion OR 24h quiet on its gitlink state; no self-authorization
      on partial quiet). Intake rules + Live-Lane guardrail bind every step; batches pin batch-time
      tips (11/14 targets advanced within a day — those repos host active autonomous lanes).
- [ ] Workspace pin bump — QUEUED on a quiet window (workspace-tooling lane mid-flight in the
      superproject: `RESET_WORKSPACE.*`, `full_sync.sh`, `SUBMODULES.md`, `tools/`). Then
      pathspec-limited `git commit unitedbeats` + push + check-pins re-verify.
- [ ] `realestatecrm` disposition: root (business chain) vs `websites/` — decide on intake (the
      aicrm donor/upstream).
- [ ] Three uninitialized `HyperNexus2old-rewritten` vendor checkouts — archive or register
      (never delete).
- [ ] Standing rule (2026-12-08 loss incident): every archive wave ends with a recorded
      `ls-remote` verification — a job's "pushed" report is a hypothesis.

## P2 — housekeeping & process

- [x] **Local E2E deep-exercise wave (2026-12-10 loop `22dfe70f`) — DONE.** Omnifeed tool
      sweep + Core Console Automate/Admin deep + health-panel re-verify all closed on live
      surfaces. Living report: `docs/AUDIT-E2E-2026-12-09.md`. Remaining open P2s from that
      sweep are listed there (fwber `/login` stale-credentials 401, geolocation error-log
      level after `577d746f` deploy, HyperNexus CLI-detector fail-fast, `/dashboard/billing`
      307, fwber register-page payment banner, Omnifeed Feeds `⚠️` source naming). Owner-gated
      items below stay with Robert.
- [ ] Pins CI secret `UB_SUBMODULE_TOKEN` (Robert) → pins workflow stops skipping private submodules
- [ ] AngelAgent GitHub Actions allocation (account-level `startup_failure`, Robert)
- [ ] Muse GitHub App access for Bobbi's lane (private org repos 404 lane-side)
- [ ] Print the physical binder (Pavement Binder v5 is imported in `unitedcore/docs/assets/`)
- [ ] beatoraja binary timing diff for MasterBeat (needs a Java toolchain session)
- [ ] `.net` content decision (real page vs park/redirect — one-primary-domain debate)

## Standing hygiene (every session)

- [ ] Run `node tools/verify-all.mjs` before any umbrella tag; keep `docs/STATUS.md` counts fresh
- [ ] Keep pins equal (nested == direct); bump one commit per parent after every source change
- [ ] Path-limited commits whenever `git status` shows another lane's staged work
- [ ] Update `HANDOFF.md` per session; `CHANGELOG.md` newest-first with the `VERSION.md` string
- [ ] Never a false green (or false red) in any status UI; tooltips on non-obvious elements
