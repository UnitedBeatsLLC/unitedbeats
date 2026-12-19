# Handoff — United Beats LLC umbrella

## 2026-12-13 (fleet cycle: implementable P2s closed T0)

- **fwber `/login` empty-credential login-on-load — FIXED (T0, uncommitted).**
  `fwber-frontend/lib/auth-context.tsx`: `login()` refuses empty email/password before any
  POST; `loginFailureMessage()` distinguishes 400 Zod validation from 401/422 "Invalid
  credentials" (the old path dressed schema failures as bad-password); in-flight ref +
  1.5s cooldown collapses the ×3 burst. `app/login/page.tsx` `handleSubmit` bails when
  `isAuthenticated` (skip POST when `/auth/me` is already 200) and when fields are empty.
- **Geolocation denial log + toast level — FIXED (T0, uncommitted).**
  `lib/logger.ts` `logLocation.geolocationFailed()` (code 1 → warn "Location permission
  denied", else error) across 8 call sites. UI: `SafeWalkTracker.tsx`, `app/safety/page.tsx`,
  `app/marketplace/page.tsx` treat denial as non-destructive "Location permission needed";
  marketplace also stops mislabeling API failures as "Location Error". **Needs deploy** to
  reach fwber.online (re-check after `577d746f`).
- **HyperNexus CLI-detector hang — FIXED (T0, uncommitted).** `detector.go` `WaitDelay=200ms`
  (tuned from 500ms) + 2s timeout + `commandCtx.Err()` timeout classify; `cmd/nexus/main.go`
  detector budget 2s. `go test ./internal/controlplane/` green.
- **Register-page payment install banner — FIXED (T0, uncommitted).** `PWAInstallPrompt.tsx`
  retitled "Install fwber", pre-auth route gate, softened copy, `preventDefault()`.
- **Remaining / blocked:** Omnifeed Feeds `⚠️ 1` source-naming gap (P3) — `C:\Users\hyper\workspace\newz`
  is outside the umbrella and its lane is dirty (no source edits). Geo log re-verify after
  deploy. Everything else on the audit P2 list is diagnosed/closed/owner-gated.
- **T1/T2 not attempted.** No push/deploy this cycle. PAUSED-T1/T2 absent.

## 2026-12-10 (loop 22dfe70f: fwber login 401 + billing 307 DIAGNOSED)

- **fwber `/login` "stale-credentials 401" — DIAGNOSED, and the old label is wrong.**
  `tools/audit-fwber-login401.mjs` (read-only) on `https://fwber.online/login`:
  `/api/auth/me` is **200** (session is valid) yet the client **POSTs `/api/auth/login`
  with empty body `{}` on load, three times**, each landing on the client's generic
  "Invalid credentials" string. The server actually returned **400 validation** (Zod:
  email/password expected strings), not 401. So it is a **spurious empty-credential login
  attempt**, not a stale-password restore. Fix direction for the fwber lane (no edit —
  `websites/fwber` dirty/active): don't POST login on load; skip when `/me` is 200;
  distinguish 400 from 401 in the error path; de-dupe the triple retry.
- **HyperNexus `/dashboard/billing` 307 — redirect target CONFIRMED and it is by design.**
  `Location: /dashboard?tab=page-a`. Source: `HyperNexus/apps/web/src/middleware.ts` maps
  the legacy subpath family (`/dashboard/billing|runtime|observability|…`) onto the
  consolidated dashboard tabs (CHANGELOG 1807 "Unified Dashboard Middleware Redirects").
  **Not a defect in the redirect map.** Residual = the live `:7779` build is stale
  (CDP snapshot of `?tab=page-a` shows Kernel Console / Memory / GraphRAG — **no billing
  section**), which HyperNexus `HANDOFF.md:182` already flags as owner-gated (PID 51940
  elevated, needs rebuild/restart; source vitest 160/160). Optional P3: preserve a
  `#governance-billing` fragment in the redirect.
- **New probe:** `tools/audit-fwber-login401.mjs`.
- **Open actionable P2s remaining (portfolio):**
  - fwber `/login` empty-credential login-on-load (diagnosed above; fwber lane owns the fix).
  - Geolocation denial error-log level (re-check after fwber `577d746f` deploy).
  - HyperNexus CLI-detector probe timeouts (`detector.go` — lane dirty, direction-only).
  - fwber register-page payment install banner review.
  - Omnifeed Feeds `⚠️` source-naming gap (P3; newz lane dirty — coordinate).
  - HyperNexus `:7779` stale dashboard rebuild (owner-gated; billing section missing there).
- **Next tick candidates:** (a) fwber register-page payment-banner scope (read-only);
  (b) HyperNexus CLI-detector fail-fast direction write-up (lane dirty — no edit);
  (c) geolocation error-log level re-check after `577d746f` deploy. Live-Lane guardrail
  still binds.

## 2026-12-10 (loop 22dfe70f: Omnifeed residual P2s closed/diagnosed + docs hygiene)


- **Omnifeed residual P2s re-verified live** (`http://127.0.0.1:3001/`, target
  `141D3E6C4C9D74CF52D24E1B38F0A6F8`) with the consolidated probe
  `tools/audit-omnifeed-residual.mjs` (newz lane is dirty — 3 layout files — so **no
  source edit**):
  - **Read Later view-switch — CLOSED.** It works. Prior "unconfirmed / Export-menu
    overlap" was a **click-target artifact**: the inner `SPAN` is not the control; the
    ancestor `BUTTON` carries `onclick`. BUTTON click flips active state
    (`text-slate-300` ↔ `bg-slate-800 text-white font-semibold`) and the main pane
    switches to `FILTER TAGS` + empty state *"No bookmarked topics found matching current
    filters (All). Bookmark topics to read offline anytime!"* (★ Bookmarks 0).
  - **Feeds `⚠️ 1` — DIAGNOSED, attribution gap remains (P3).** Badge `title` =
    **"1 feed(s) unreachable or degraded"**; Feeds button `title` =
    "Manage RSS/Atom feeds (7 active) - Uptime: 75%". **No per-source row is flagged** —
    the count is button-level and never names the feed. Two Reddit sources at 0 articles
    remain the leading suspects. Not a functional blocker.
- **CDP probe lessons encoded** (also in `MEMORY.md` Session 2026-12-10): click the control
  not its label; close full-viewport modals before nav hit-targets (the Feeds panel is
  `fixed inset-0 z-50` and covers the sidebar — that was the real "overlap"); instrument
  `window.fetch` instead of inferring mount behavior; `Emulation.setFocusEmulationEnabled`
  before reading possibly-occluded tabs.
- **Docs hygiene done:** `docs/AUDIT-E2E-2026-12-09.md` (coverage matrix + Prioritized Fix
  Plan + Omnifeed residual section updated), `TODO.md` P2 (E2E wave marked done + remaining
  open list), `MEMORY.md` (Session 2026-12-10 lessons + lane state). Umbrella `VERSION.md`
  stays **1.3.9** (audit/tooling does not bump it).
- **Open actionable P2s remaining (portfolio):**
  - fwber `/login` stale-credentials 401 on load.
  - Geolocation denial error-log level (re-check after fwber `577d746f` deploy).
  - HyperNexus CLI-detector probe timeouts (`detector.go` — lane dirty, direction-only).
  - `/dashboard/billing` 307 (confirm redirect target).
  - fwber register-page payment install banner review.
  - Omnifeed Feeds `⚠️` source-naming gap (P3; newz lane dirty — coordinate).
- **Next tick candidates:** (a) `/dashboard/billing` 307 read-only investigation;
  (b) HyperNexus CLI-detector fail-fast direction write-up (lane dirty — no edit);
  (c) fwber `/login` stale-credentials 401 repro (read-only) to scope the fix for the
  fwber lane. Live-Lane guardrail still binds.

## 2026-12-10 (loop 22dfe70f: Core Console health-panel P2 CLOSED on live v0.44.44)


- **Health-panel P2 is CLOSED.** Live re-verify against deployed `angelagent v0.44.44`
  (origin/main `dbd0f81`) with `tools/audit-coreconsole-healthpanel.mjs` on target
  `10AC60E106C17DE0DB738ACD24E97507`:
  - Full reload `?view=admin` → `#systemStatus` + `#aggregates` populated, `loadingCount=0`.
    `/api/health` reports `version: 0.44.44`.
  - In-app nav Console → Admin → both panels populated at 2.5s and 6.5s; `stillLoading=false`.
  - Fetch instrumentation across a wrapped Console→Admin nav proves `loadSystem()` **does**
    fire on the route change: `/api/health`, `/api/kernel`, `/api/kernel/tools`,
    `/api/sandbox`, `/api/prompt`, `/api/tools`, `/api/meter`, `/api/aggregates` (+ tenant
    brand/persona/roles/uiMode, workspace files, flow-rules, connectors). Zero failed network.
  - The earlier "boot-only fetch" hypothesis is **superseded**. The v0.44.42-era repro was
    a settle/race that the upstream "prefer `.nav[data-view].active` + bounded nav/panel
    agree poll" stamps address. **No source edit made** — AngelAgent is an active lane
    (local checkout still detached at `5d5dcc8`; origin is `dbd0f81` / v0.44.44).
- **Evidence:** `docs/AUDIT-E2E-2026-12-09.md` § "Health-panel P2 — CLOSED". Coverage
  matrix row updated; Prioritized Fix Plan item struck through.
- **Open actionable P2s remaining (portfolio):**
  - fwber `/login` stale-credentials 401 on load.
  - Geolocation denial error-log level (re-check after fwber `577d746f` deploy).
  - HyperNexus CLI-detector probe timeouts (`detector.go` — lane dirty, direction-only).
  - `/dashboard/billing` 307 (confirm redirect target).
  - fwber register-page payment install banner review.
  - Omnifeed Feeds `⚠️ 1` attribution + Read Later view-switch (newz lane has 3 dirty
    files — coordinate, don't edit if mid-lane).
- **Next tick candidates:** (a) Omnifeed residual P2s if newz lane is quiet; (b) docs hygiene
  on TODO/ROADMAP; (c) `/dashboard/billing` 307 read-only investigation; (d) HyperNexus
  CLI-detector fail-fast direction write-up (lane dirty — no edit). Live-Lane guardrail
  still binds.

## 2026-12-10 (loop 22dfe70f: Core Console Automate/Admin deep exercise DONE)


- **Loop rescheduled:** previous non-durable job was gone on this session; new job
  **`22dfe70f`** at `*/30 * * * *` (rounded 29m → 30m). Cancel with `/loops cancel 22dfe70f`.
- **Core Console Automate/Admin deep exercise is DONE** (last open local-CDP WARN besides
  Muse.ai). Target `https://unitedbeats.net/?tenant=demo`. All 6 nav sections navigate
  (`signup`/`console`/`automate`/`memory`/`admin`; Approvals is a panel inside Console).
  Automate: Sandbox & VMs, Tasks & scheduler, Spaces, Objectives — every control live.
  Admin: 13 modules (Interface mode Parity/**Show enhanced**, Backend stack, Owner
  aggregates, Audit log, Tenants, Whitelabel, Roles, Workspace config, Flow rules,
  Connectors, Data export/import, Push, Gateway token). Console CLEAN; every admin API 200.
- **Health identity (full reload):** `angelagent v0.44.42` ok, frontend bundle v0.44.42,
  TormentNexus `hypernexus-go v1.0.13` on `127.0.0.1:7778`, 42 kernel MCP tools, Sandbox VM
  available. `ui_mode.js` is **200** now (AngelAgent's earlier production 404 is closed).
- **New P2 (concrete, reproducible):** Admin **Backend stack** and **Owner aggregates** stay
  on "Loading..." after in-app nav (no failed network). Full `Page.navigate` to
  `?view=admin` populates both from the same 200 APIs (`/api/health`, `/api/aggregates`).
  Hypothesis: those loads run only in the boot path, not the Admin route-change handler.
  Fix direction = fire them on Admin mount. Tools: `tools/audit-coreconsole-{sections,admin,net}.mjs`.
- **Local E2E status:** Omnifeed deep tools DONE · Core Console Automate/Admin DONE ·
  Muse.ai cross-agent half still blocked on Robert's sign-in.
- **Next tick candidates:** (a) hunt/fix the Core Console health-panel mount bug in
  AngelAgent source if the lane is quiet; (b) Omnifeed residual P2s (Feeds ⚠️ attribution,
  Read Later); (c) HyperNexus CLI-detector fail-fast if that lane is open; (d) docs hygiene
  pass on TODO/ROADMAP. Live-Lane guardrail still binds — no pin bumps, no touch on dirty
  submodules (`HyperNexus`, `unitedcore`, `websites/*`).

## 2026-12-10 (loop tick: docs pushed + Omnifeed deeper tool sweep DONE)

- **Committed & pushed** `2bd1817` `docs(audit)`: local E2E sweep COMPLETE (P1 mangled-URL
  reclassified tooling artifact; CRM routes all PASS; fwber invitations-401 live-verified;
  HyperNexus CLI-detector bounded). Path-limited commit, origin/main clean at that ref.
- **Omnifeed deeper tool sweep is DONE** (was the last open local-CDP WARN besides Core
  Console). Real surface is **`http://127.0.0.1:3001/` + `127.0.0.1:8000`** (v1.0.39,
  219 topics / 386 articles). All tool panels exercised non-destructively: Feeds (7 sources,
  ⚠️ 1), Parity↔Advanced toggle **works**, Export menu (5 live actions), Keys help, Today,
  Cache offline-vault info (25/25/7/172.3 KB). Console CLEAN, 0 failed. Full table in
  `docs/AUDIT-E2E-2026-12-09.md` §"Omnifeed deeper tool sweep".
- **Port-identity finding (live, matches `newz` MEMORY.md class):** `localhost:8000` answers
  as **Go SuperTorrent** (`supertorrent.exe` bobmani/bobcoin); `127.0.0.1:8000` is Omnifeed
  uvicorn. `localhost:3000` is a **ghost** (stale PWA SW + 401s + ERR_FAILED scripts; hard
  reload = connection refused). SuperTorrent is another lane's process — **not killed**.
  Port ownership decision is Robert's.
- **New probe tools** (target-scoped, non-destructive): `tools/audit-omnifeed-tools.mjs`,
  `tools/audit-omnifeed-deep.mjs`, `tools/audit-omnifeed-feedwarn.mjs`.
- **Residual Omnifeed P2s:** Feeds `⚠️ 1` source not attributed (two Reddit sources at 0
  articles); Read Later view-switch not isolated (Export menu overlap) — P3 re-check.
- **Next slice:** Core Console unitedbeats.net Automate/Admin deep exercise (last open
  local-CDP WARN). Muse.ai cross-agent half stays blocked on Robert's sign-in.

## 2026-12-09 (later: local E2E sweep COMPLETE — P1 mangled-URL reclassified, CRM routes all PASS)

- **Local Edge CDP half of the dual-agent E2E audit is DONE.** Edge/CDP :9222 was back up
  (Edg 158). All five previously PENDING RealEstateCRM routes now PASS under
  `tools/audit-probe.mjs` (target-scoped): `/dashboard/deals` (pipeline stages),
  `/dashboard/campaigns` (Smart Plans), `/dashboard/contracts` (E-Signatures),
  `/dashboard/calculators` (House/Numbers/Records/MLS), `/dashboard/settings` (Unified
  Settings Console). Only benign AudioContext warnings. **Probe gotcha:** authed CRM routes
  need ≥8s settle — a 6s settle shows the sign-in wall and is a false red.
- **P1 mangled-URL RECLASSIFIED as a tooling artifact, not a CRM nav bug.** Target-scoped
  href-integrity dump across 8 live CRM surfaces found **0** app-authored mangled hrefs
  (all `/dashboard/...` clean). The `excellegacyrealtygroup.sitec/Program%20Files/Git/...`
  shape is exactly `origin + "C:\Program Files\Git\dashboard\settings"` — the MSYS/Git-Bash
  `/dashboard/settings` → `C:\Program Files\Git\...` conversion string-concatenated onto an
  origin (host parses as `…sitec` with empty port). Consistent with the shared-daemon tab
  race already documented in the same report. Closed unless a captured DOM href reappears.
- **fwber invitations-401 family FIXED and live-verified:** `/register` console is clean.
  `EventInvitationsList` is token-gated. Residual P2 on `/login` only: one
  `api/auth/login` 401 ("Invalid credentials") on load — stale-session restore, distinct
  family. fwber geolocation P1 is in source (`577d746f`) but still needs a deploy.
- **HyperNexus hung health-checks bounded:** they are the external-CLI detector
  (`go/internal/controlplane/detector.go` runs `interpreter --version` / `qwen --version` /
  `smithery --version`) against CLIs not installed here — probes hang instead of failing
  fast. Fix direction = exec timeout + "not installed". `/dashboard/billing` 307 still open.
- Full living report: `docs/AUDIT-E2E-2026-12-09.md`. Still open (not local-CDP): Omnifeed
  deeper tool sweep, Core Console Automate/Admin deep exercise, Muse.ai cross-agent half
  (blocked on Robert's sign-in).

## 2026-12-09 (verify-all: ALL GREEN with evidence; CDP audit paused — Edge closed)

- **`tools/verify-all-latest.log` COMPLETED: `RESULT: ALL GREEN`** — MasterBeat/HyperBeat/DANCE
  OK (exit 0), AngelAgent **94 pass / 0 fail**, pins gate all OK. The "green at 1.3.9" claim now
  has its full evidence pass. Pin notes from the log: `workspace/unitedbeats` pin lag known/queued;
  `workspace/unitedcore`, `coreconsole`, `aicrm` drift = pushed (bump-safe hypothesis, guardrail
  binds); `workspace/AngelAgent`/`hax`/`ios_transfer` LOCAL-ONLY checkouts (AngelAgent's was an
  ACTIVE lane's fresh work — shipped v0.44.2 minutes later; not at-risk).
- **Dual-agent E2E audit (Robert's request) — local half run, then PAUSED**: CDP :9222 verified
  up (Edge 158), 47 targets inventoried (Omnifeed :3000, Core Console unitedbeats.net,
  RealEstateCRM/OmniLead excellegacyrealtygroup.site, AngelAgent, bobfilez :3131, HyperNexus
  :7779). Findings: (P1) mangled-URL tab `excellegacyrealtygroup.sitec/Program%20Files/Git/...`
  — a Windows path leaking into href construction (root-cause in CRM nav code); (P2) HyperNexus
  health-checks for open-interpreter/pi/qwen-code/smithery return no status (hung); (P2)
  `/dashboard/billing` 307. Muse.ai tab is LOGGED OUT — cross-agent dispatch blocked on Robert's
  sign-in. Then Edge CLOSED between cycles (CDP down) — browser half resumes when Edge relaunches
  with `--remote-debugging-port=9222`. Also observed: AngelAgent's own new `ui-sweep.mjs` (CDP
  capture) caught production `ui_mode.js` 404 — real interface defect, their lane owns the fix.
- Standing waits: workspace tooling lane still mid-flight (pin bump queued); rename lane active.

## 2026-12-09 (verify-all launched detached — results pending in tools/verify-all-latest.log)

- **Full estate verification running detached** at below-normal priority (directive throttle
  rule): `node tools/verify-all.mjs` > `tools/verify-all-latest.log`. First COMPLETE run since
  the tool's existence — the "green at 1.3.9" claim gets its evidence pass. Future cycles:
  read the log (expect a table: pins + MasterBeat/HyperBeat/DANCE/AngelAgent/aicrm/pipeline
  suites + STATUS counts). Known-noise from the diagnostics arc: the 12 dangling editor pins
  (documented) and basilisk-iii's local ghost history will print SYNC/error lines — not new.
- Standing: workspace still a live-lane zone (6 dirty — tooling lane marathon); pin bump queued.
  Gate: rename lane shipping (`2881287` 06:52) — batches stay gated.

## 2026-12-09 (editor-reference checkpoint family repaired; 18 restored, 12 dangling pins documented)

- **The `LOCAL-ONLY - do not pin` family is understood**: ~30 editor-reference submodules under
  `MilkDrop3/bg/references/editors/` carry 1-2 `chore: auto checkpoint before sync` commits each
  — raw captures of mid-sync states by automation (tiled: +4,442 upstream lines mid-sync;
  piskel: workdir EMPTIED mid-sync, 707 files). Not work product; the good states live in the
  pins and upstream. Origins are upstream VENDOR repos (mapeditor/tiled etc.) — "push first"
  guidance is inapplicable; nothing is pushable there.
- **18 checkouts RESTORED to their pinned commits** (checkout = pin now holds): GrowTools,
  PixiEditor, Simple-Sprite-Tile-2D, Tile-Studio, aseprite-guide, aseprite, blockbench,
  bottled-up-tilemap, goxel, grafx2-dos, piskel (emptied workdir rebuilt), raster-master,
  sprite-studio-64, stipple-effect, tactile, tiled, tilemap-studio, voidsprite. Checkpoint
  commits remain in local history (nothing deleted).
- **12 dangling pins documented (left in place — re-pointing would fabricate history)**: Cytopia
  (`b67e255d3`), DTile (`22a977f4e`), OgmoEditor3-CE (`b2a52159e`), Pixelorama (`6bba90664`),
  PyxleOS (`624359cff`), Raylib-Examples (`abe00d9bc`), SpeedEd (`0be20dca3`), csprite
  (`11eca9014`), grafx2 (`94b1babf1`), retro-game-editor (`2a9378121`), rx (`1bcbe9052`),
  tilemap-editor (`758cdbb30`) — pinned commits unreachable locally AND on origin (upstream
  history rewrites); their checkouts sit at sync checkpoints; content = current upstream. These
  are the same profile as the earlier grafx2-dos dangling pin (that one healed; these can't).

## 2026-12-09 (verify-all diagnostic arc: core EQUAL; periphery breakage named)

- **CORRECTION to this entry (same day, later):** the "f5c66dc5 lost everywhere" claim was
  WRONG methodology (`ls-remote | grep <sha>` only proves a SHA is not a REF TIP, not that it is
  unreachable). A fresh `git clone --bare` proves basilisk-iii's REMOTE history is fully healthy:
  f5c66dc + all three "lost" renders are present, and remote HEAD (`528c524`, Web bundle Dec 5 —
  active product work: APEX repriced $57,999, Stripe checkout, Merchant Center) is FRESHER than
  the local checkout (`c201cbef`). Nothing is lost; the local checkout is stale + partially
  broken. Repair (re-clone the checkout) deferred to a quiet window / the workspace-tooling lane.
  `a648223e` attribution SOLVED: a ghost commit in basilisk-iii's destroyed LOCAL history (its
  `ls-tree` reproduces check-pins' exact error pair; stale commit-graph fits). Archive ref
  `archive/basilisk-iii-workdir-2026-12-09` (`429cb653`, ls-remote verified) kept as the local
  workdir fallback copy.

- **Ran `tools/verify-all.mjs` (full + --fast) and `tools/check-pins.mjs` directly.** Business
  chain: **EQUAL and healthy** (AngelAgent + HyperNexus direct==nested; every umbrella submodule
  reads clean at HEAD). verify-all exceeds cycle timeouts on this machine (even --fast > 250s) —
  run it detached at release cuts, not inline.
- **check-pins errors are real but BOUNDED to the twin-era periphery**: the `MilkDrop3/bg/
  references/editors/*` local-only editor-submodule family has repos with unreadable objects:
  `Tile-Studio` (`d0f5d2e0`), `Simple-Sprite-Tile-2D` (`c5ba692d`), `grafx2-dos` (pin `4258bdd7`
  is itself the unreadable object — dangling gitlink). One more missing object `a648223e` is
  referenced somewhere in the deep walk (not in any store, workspace/umbrella HEAD trees clean,
  not in the named three) — open thread; the walk also logs 3x stale commit-graph warnings from
  that family. Corruption family remains PERIPHERAL-ONLY.
- **check-pins drift (workspace level, deferred by guardrail)**: auto_dj_script, fwber,
  realestatecrm, multimousergy, superdawmcp checkouts != pins (all pushed; "bump safe once
  verified" = hypothesis, not authorization). Workspace still a live-lane zone → pin bump
  stays queued. The `LOCAL-ONLY - do not pin` family (editors/*) is correctly excluded.
- **Workspace `.git/modules/` structural breakage found (documented, not touched)**: 5 broken
  gitdirs (bobmani, bobzilla, hymnmania, makemoney, superbobbyball = "not a git repository") +
  13 orphaned core.worktree pointers (CLIProxyAPI, brokeragentworkflow, fil-c.bak,
  forclosureworkflow, freellm, p2p_service_marketplace, re-agent-workflow-media-1,
  realestateleadcaller, realestateprototype, socialmediacontentplanner, techno_platform_detroit,
  theta-data-api, tormentnexus) — cleanup candidates for the workspace-tooling lane's reset work,
  archive-never-delete applies.

## 2026-12-09 (pre-dawn: pin-lag deferred — workspace is a live-lane zone)

- **Workspace pin is STALE**: workspace pins unitedbeats `400e152cb` vs umbrella tip `fb2d2b78b`
  (1.3.8 + 1.3.9 + doc commits unbumped). Bump DEFERRED by the Live-Lane guardrail: the workspace
  workdir carries another lane's uncommitted work (modified `RESET_WORKSPACE.bat`, `full_sync.sh`,
  `SUBMODULES.md`; new `RESET_WORKSPACE.ps1`, `tools/` — a workspace-tooling lane active). Next
  quiet window: `git status` workspace + umbrella, then pathspec-limited `git commit unitedbeats`
  + push + check-pins re-verify.
- **Gate**: rename lane still shipping (`30c0cdd` handoff 2026-12-09 00:53) — 24h-quiet trigger
  not met; absorption batches stay gated as designed.
- Release **1.3.9** cut earlier this night (archive-integrity arc + loss incident into release
  history); archive map fully ls-remote-verified per the new standing rule.

## 2026-12-08 (rename lane health check: ALIVE and shipping — gate holds)

- **The `aicrm -> coreconsole` operation is NOT stalled** — it is a multi-day dual-name transition with active development inside it. Evidence 2026-12-08 evening: coreconsole shipped `v0.14.22` (5 handlers migrated to `requireBrokerageSession`) + `v0.14.23` (auth `sessionTenantId` dedupe); aicrm merged `upstream/main` (ort strategy) + a QA fix verified 66/66. Checkouts advanced again (`ab431de74`, `30ed8b0f4`). The staged rename in UnitedCore is the lane's working layout, not a half-finished commit. **Hands-off and the absorption gate both remain correct** — do not interrupt live security/auth work to add submodules; re-check for settle, or for the lane to announce completion.

## 2026-12-07 (intake archives done; corruption family = 3rd incident)

- **Absorption intake executed** (ruling #1, duplicates -> archive refs): all 9 duplicate sets classified + preserved — 6 archive branches pushed across bobsaver/bobfilez/bg/bob_and_lum_sitcom remotes (see the Intake-results table in `docs/ABSORPTION-PLAN-2026-12-07.md`). Highlights: `bg_fix/bobsgameonlinejava`'s unpushed HEAD `d111f7f` is now published; `HyperNexus/bob_and_lum_sitcom` was an UNTRACKED twin (`??`) preserved as a snapshot.
- **CORRUPTION FAMILY — 3rd incident:** `workspace/bobsaver_fix`'s git object store is comprehensively destroyed (fsck: **37,735 missing/invalid pointers** — wrecked reflog, shattered index cache-tree, even HEAD's own tree unreadable). Same family as the HyperNexus missing blobs and the Windows native-module damage. **Heal pattern that works:** missing blobs whose content exists in the workdir are rewritten byte-identical via `git hash-object -w <file>` (healed `.pi/memory-blocks/agent.md` -> ed7e9603). When the store is too far gone (like this one), do NOT try to repair — preserve the workdir as a root-commit snapshot to the remote + a full copy to `L:\_archive\` (the bobmani pattern). Suspect the same event hit `bobsaver_light` (566M of objects with zero commits). **Blast radius bounded same day:** fsck sweep of all 10 core clones (unitedbeats, UnitedCore, AngelAgent, HyperNexus, masterbeat, hyperbeat, dance, fwber, bobmani, workspace superproject) = **0 bad-object findings** — the family is peripheral-only; the estate's heart is sound.

## 2026-12-07 (absorption plan approved; tormentnexus recovered; rulings locked)

- **Robert approved the workspace→umbrella absorption plan** (`docs/ABSORPTION-PLAN-2026-12-07.md`) for 15 repos (bobsaver/bobble/bobcoin/bobtorrent/bobfilez/bg → `games/`; hyperharness/superdawmcp/multimousergy/newz/dao → `apps/`; hyperporn + realestatecrm → `websites/`; bob_and_lum_sitcom → `media/`). All are live `github.com/robertpelloni/*` repos with version-tagged histories. **Rulings:** (1) duplicate copies (`_fix` dirs, HyperNexus/ twins, temp copies, shared-remote checkouts) → diffed against the truth copy, uniques preserved as archive refs, never deleted; (2) tormentnexus → recovery branch — **DONE this cycle**: `recovery/tormentnexus-legacy-2026-12-07` on HyperNexus (`361e415`, 8,575 files, both differing merge-temp trees preserved whole + PROVENANCE.md). (3) Execution gate unchanged: absorption batches fire only after the `aicrm -> coreconsole` rename lands (still in flight as of this entry; hands-off per the Live-Lane guardrail).

## 2026-12-07 (later: Live-Lane guardrail landed; L2 fact-write path degraded)

- **Live-Lane Operation Guardrail added** (workspace `AGENTS.md`, `7709a668e`): check-pins' "pin drift - pin bump safe once verified" is a HYPOTHESIS, not authorization — `git status` the submodule AND superproject before any pin bump or pull; staged renames / modified `.gitmodules` / moving checkouts across checks = an active lane, HANDS OFF. Born from 3+ cycles of correctly standing down from the UnitedCore `aicrm -> coreconsole` rename while its chain kept advancing.
- **Kernel-side finding — CLOSED SAME DAY (root-caused + fixed + shipped).** The "second bottleneck" was precisely located: `f9fe8f7f` widened only the memory READ routes to `TN_MEM_TIMEOUT_MS` (8s) while all three WRITE paths — add_fact's `/api/memory/add` and memory_store's `/api/memory/add` + project-append — kept `TN_TIMEOUT_MS` (2.5s). An embedding-gated write under 2.5s dies whenever the Ollama model is cold/loading (the kernel blocks on the embed call; warm path measures just 37ms via direct kernel probe, so the budget only ever needed to span the cold-load window). Fixed all 3 call sites with rationale comments, parse-validated, shipped to HyperNexus as **`7bb818f2b7`**, end-to-end validated (the 3×-dying fact now stores: "Stored fact."). Also confirmed along the way: the split-remote footgun is gone in the workspace HyperNexus clone — `github` remote now fetches AND pushes the real repo.

## 2026-12-07 (STEP-2 branch sweep triaged: one live lane found, two non-issues confirmed)

The Executive-Protocol STEP-2 freshness sweep (branches with commits not on main, all repos) produced three findings — only one needed action, and it was *standing down*:

1. **`workspace/coreconsole` + `workspace/aicrm` "pin drift" is an active lane's in-flight rename, NOT drift.** UnitedCore's working tree holds a staged `aicrm -> coreconsole` (.gitmodules) and its local `main` sits 90 behind pushed lane work (AngelAgent pin advances, v1.12.34 release, 869-line dashboard/tooling batch). The check-pins verdicts ("pin bump safe once verified") are superseded by this verification: **do not pull UnitedCore or bump those pins while the rename is in flight** — re-check once its `git status` is clean, then fast-forward and let the pin chain follow. (Re-checked later same day: STILL in flight — staged rename persists; coreconsole checkout advanced `bfa951629 -> fef07e549`, aicrm chain moved to pin `ec476a58d` / checkout `7a479dc9f` — the owning lane is actively progressing, hands-off continues.)
2. **HyperNexus's 24 non-main branches are preserved history, not unmerged features**: `github/hn2old-merge` (3,849 = the old rewrite lineage), `tmp/sync-*` (402/401/1 unique commits but ZERO unique file content — sync scaffolding, exactly the empty-merge pattern the AGENTS.md guardrail names), `github/archive/cloud-dashboard-mcp-sse-*` (archived experiment), and the split-remote `default-placeholder` refs. Nothing there belongs in `main`.
3. **unitedbeats / AngelAgent / bobmani fully absorbed** (0 non-main branches, 0 unique commits).

## 2026-12-06 (E2E recovery: node_modules damage chain + orphaned-server trap, pi lane)

**What happened:** a full dual-agent E2E audit of the aicrm demo target (`localhost:3010/aicrm` — the documented demo topology per DEMO_RUNBOOK) uncovered a badly damaged `unitedcore/aicrm/node_modules` — five distinct casualties, all healed from workspace donors since registry TLS is broken on this machine (`ERR_SSL_TLSV1_ALERT_PROTOCOL_VERSION` to npmjs + font CDNs; github.com unaffected):

1. `next/dist/compiled/webpack/bundle5.js` missing → restored via `npm install` from cache (archive-damage pattern: `mv node_modules/next node_modules/next.stale-*` then reinstall).
2. `typescript` hollow (package.json present, lib gone) → grafted 5.9.3 from `HyperNexus/node_modules/typescript` (satisfies `^5`).
3. `@next/swc-win32-x64-msvc` pruned → **exact 15.5.27** grafted from `realestatecrm/apps/aicrm/node_modules` (fwber's 15.0.5 and the 16.x copies are ABI-incompatible).
4. Prisma toolchain gutted (`prisma/cli.js` + `.prisma/client` wasm payload) → grafted `prisma` + `@prisma/*` + `.prisma` from `realestatecrm/apps/aicrm` (identical schemas verified by diff, version 7.9.1 both sides), then `npx prisma generate`.
5. `.next/standalone/node_modules/.prisma/client` shadow copy lacked `query_compiler_fast_bg.wasm-base64.js` (`output: 'standalone'` in next.config.ts keeps a stale node_modules snapshot) → healed copy placed there too.

**The trap that masked the fix:** `Stop-Process` on the `cmd /c npx next start` wrapper kills cmd but orphans the node child. The orphan kept port 3010; every "restart" died silently on EADDRINUSE and the OLD broken process kept answering. ~4 wasted cycles. Always `netstat -ano | grep :3010` and kill the LISTENING pid (`taskkill //PID <pid> //F`). Stored as a gotcha fact (failure:orphaned-process).

**Verified end state:** seed-demo authenticates `demo@aicrm.com` (15 contacts in demo tenant), login API 200, route sweep clean (auth pages 200 / protected 307 / basePath 308 / API 401 unauthenticated), demo-screenshots recaptured (01-login 26KB, 02-console 73KB, 03-contacts 65KB — healthy renders). Server runs BelowNormal per the throttle rule; pid file at `$TEMP/aicrm-e2e.pid` (wrapper 78392, node 30808).

**Also this session:** STRUCTURE.md live pin table (all 15 pins, `5a1c33b`), branch sweep across 10 repos (0 mergeable — all candidates 0 unique commits), root pin sync (`a0abfb765`), tray.ps1 verified (7 paths valid, controls complete), verify-all ALL GREEN, pi-lens phantom-cache gotcha recorded (failure:lens-phantom-cache — ground-truth every substantive finding; they've all been false this session).

**Open for owner:** demo debrief (Kennedy ask), Lum's 3 brokerages, $1 Mercury test charge, `UB_SUBMODULE_TOKEN`. (Root `.gitignore` vs memory-tracking tension CLOSED 2026-12-07: verified Protocol #378 rules in force — 228 `.hypernexus/` files + 6 `.pi-lens/sessions/` tracked, zero untracked memory/session paths, nothing silently ignored.)

**Retention hazard (2026-12-06 late, Tier-3 sweep) — RESOLVED:** an estate-wide UNSTAGED deletion sweep had removed tracked files across repos (bobsgameweb: `.tormentnexus/agent_memory/memories.json`, imported sessions, `data/maps/*`, `public/map_lights.json`, `src/renderer/audio/tracker/libopenmpt.worklet.js`, game assets; aimoneymachine_site: `orchestrator/hustle.db` + binaries; workspace root: Hetzner SQL backup, hymnmania DBs + demo WAVs, 38 `nnt_content/site_media` files). Per the Executive Protocol's retention clause, **all protected classes restored from HEAD** (0 deletions remain anywhere except 2 regenerable `.pi-lens` cache files in bobsgameweb, left deleted per the Protocol #378 generated-artifacts intent). If a lane intended to untrack these, the mechanism is `git rm --cached` + `.gitignore`, never working-tree deletion.

## 2026-12-05 (verify-gate fix + branch reconciliation, pi lane)

- **Node 22 -> 24 broke the AngelAgent verify gate**: the unchanged parser expected classic TAP (# tests 70) but v24 non-TTY emits spec (U+2139 tests 70) -> blind FAIL on 70/70-passing suites. Fixed format-agnostically (AngelAgent b1ae1e2, on top of the lane test overhaul 34c7af0). verify-all ALL GREEN restored (RELEASE.md gate).
- **Executive Protocol STEP 2 branch reconciliation (complete)**: unitedbeats/aicrm/fwber feature branches all 0-ahead (redundant); multimousergy netmux branch delta = only deleting .hypernexus session docs (directive keeps those tracked) with feature already in main -> not merged forward; superdawmcp branch = 0-line delta (pure lineage); hermes-agent heads/upstream/* = upstream (ignored per protocol); HyperNexus2old = do-not-touch ruling respected. **No unique progress exists outside main anywhere.**
- **fwber security work closed**: revocation (de6c55d3e) + password policy (absorbed in lane commit afc9c64d6) verified 6/6 policy + 56 suites / 252 tests at tip.
- **Gotcha banked**: spawned subagent sessions share an orphaned sandbox (phantom success statuses) — verify claimed work against real artifacts (git refs), never job status.


## 2026-12-04 (demo-day tooling + final verification, pi lane)

- **Demo tooling shipped (aicrm):** `scripts/seed-demo.mjs` (idempotent data reset, 17 contacts), `scripts/demo-prewarm.mjs` (T-60 pre-flight as ONE GO/NO-GO command — validated 7/7), `scripts/demo-screenshots.mjs` + 6 deck evidence captures (browser CLI down all session; CDP-in-Edge is the working route, tool `unitedbeats/.hypernexus/muse-cdp.mjs`-pattern).
- **Middleware basePath bug fixed (aicrm):** `new URL('/login', …)` skipped `/aicrm` — logged-out pages 404'd instead of showing login. Both redirect sites now carry `BASE_PATH`; verified (307 → /aicrm/login → 200; bad token → login + cookie cleared). Found by prewarm's first run.
- **Beat-2 UI verified** through the real New Contact form (fill → Create → row lands, 16→17 contacts) — every demo beat now verified in UI + API.
- **All green after every change:** verify-all (146 tests + pins), prewarm 7/7, MCP survey 18/18, 20-repo fleet behind=0 (sweep in STATUS.md).
- **Docs current:** aicrm DEPLOY.md gained a validated "Production Reality" section (basePath contract, DB seeding, demo tooling, build races); aicrm IDEAS.md gained the post-demo idea set; MEMORY.md Section 6 updated.
- **Still failing on purpose:** muse close-out post (app won't hydrate; queued). Browser automation stack = broken; plan around CDP.
- **Next agent:** the demo is READY — do not rework the story. If Friday's demo is past, resume the blocked list in MEMORY.md (signature sprint items).

## 2026-12-03 (v1.3.3) — aicrm tsc debt 58 -> 0 + workflow engine migrated (pi lane)

- **Schema-drift sweep app-wide** (14 files): CSV export silently exported nothing (tenantId filtered by session.brokerageId), leads/[id] cross-tenant guard was a dead include (cross-tenant read possible), assistant matchProperties had a dangling `tid`, CSV import wrote a pre-split contact shape, campaigns/social/communications on dead fields. Repo tsc is now **0 errors** (was 58).
- **Workflow engine migrated**: the WorkflowTrigger/WorkflowAction split IS the design — trigger.config = condition JSON, action rows = flat fields packed as config ({type, ...fields} wire <-> {type, config} rows). Engine + 3 routes rewired, wire format unchanged for the UI. Fixed a `status is not defined` ReferenceError in create (caught by e2e). **E2E validated in an isolated checkout**: create -> 201, inbound SMS -> trigger matched -> follow-up task created (24 -> 25).
- **Ops finding (demo-critical)**: concurrent builds in the shared aicrm checkout race webpack's cache and corrupt `.next` (missing route chunks, phantom 500s, `__webpack_modules__` crashes — the `.next.broken*` archives are this disease). Isolated-copy testing proves code sound. Runbook updated: build once on a quiet machine; recovery = archive `.next` + rebuild, or fall back to `next dev`.
- Demo chain re-verified after every change. Next: tutoring session (walk the beats) -> Dan Kennedy demo Fri Dec 4.

## 2026-12-03 (v1.3.2) — Demo rehearsal: the prod-path bug chain (pi lane)

**Full-chain rehearsal in PRODUCTION mode killed a six-bug stack that would have broken the Dec-4 demo live.** All fixed and pushed (aicrm 334242a):

1. client fetch('/api/...') 404s under basePath '/aicrm' (Next never rewrites raw fetch) — FetchBasePathShim at bundle-eval time (NOT in an effect: children fetch before parent effects).
2. API shape: GET /api/contacts returns {contacts:[…]} — normalized in the SWR fetcher.
3+4. tags are join rows {tag:{name}} — parseTags normalized (was: React key crash + raw JSON blobs in rows).
3. **Prisma schema drift in the NL executors**: contact.brokerageId (Contact is tenant-scoped now) + removed isLead field — summarize/list 500d in prod only. Fixed with tenantIdFor() + stage/source.
4. **MOCK_TENANT_ID split universe**: contacts API hardcoded a zero-GUID tenant vs the engine's session tenant — UI said 10, engine said 5. Contacts route now session-scoped; verified UI 15 == engine 15.

**Ops lesson**: backgrounded `npx` servers ORPHAN on kill-by-pid (the npm wrapper dies, node lives). A stale orphan served old builds and masqueraded as an unfixed bug. Always kill by PORT before trusting a build reload.

**Demo assets final**: DEMO_STORY (7 beats) + DEMO_RUNBOOK (pre-flight/recovery ladder) + OFFER_ONE_PAGER + docs/demo-fallback deck (01 login, 02 console/BYOK, 03 contacts-15, 04 Agentic Automation Engine hero shot) + aicrm/scripts/seed-demo.mjs (idempotent, junk-purge). Full chain timed in prod: lead 368ms, NL task 88ms, verify 60ms, summarize 118ms, list 45ms — numbers consistent everywhere (16 = 16 after the rehearsal lead).

**Next**: tutoring session with Robert (pick workflow, walk beats, drill failure, rehearse the ask) → Friday demo. Council round still parked on muse thread 46f358df (CDP read hiccuped last attempt; fold when it reads clean).

## 2026-12-02 (v1.3.1) — Tenant-isolation proof pack + accountability cards (pi lane, mimo-v2.6-pro per owner)

- **Proof pack landed** (CONSENSUS_2026-12-02 build (b)): boundary matrix + 8 adversarial negative tests against the REAL AngelAgent server — auth wall, unknown-tenant rejection, notifyEmployees governance gate, per-tenant rule/workspace/meter/export separation all hold. 3 gap markers (GAP-1 caller-asserted tenant attribution, GAP-2 demo fallback, GAP-5 manifest 500) turn green one fix at a time. AngelAgent 70/70, full gate ALL GREEN.
- **GAP-5 is a real bug**: /api/workspace/manifest 500s on unknown tenants (missing null-guard siblings have). FIX WITHHELD: server.js carries another lane's uncommitted work (confused-deputy region) — the guard must ride that lane's commit. Exact fix in the matrix.
- **Pin chain fully bumped**: AngelAgent c33ec8d → unitedcore 84a7d6a → workspace 910bdf9f2 + umbrella 9932f78 (check-pins green both pairs).
- **muse dispatcher rebuilt** (tools/muse-cdp.mjs): old muse-call.mjs was uncommitted tooling, swept in the workspace extension rename (hypernexus-cdp-muse → hypernexus-muse); product also moved freebuff.com/chat → muse.ai/thread. New tool: tabs/read/post/call via CDP 9222 + Zustand store + composer DOM. Council brief posted to thread 46f358df (owner-requested round despite the post-Dan-Kennedy consensus moratorium — Robert's turn instruction overrides; ONE round only).
- **In-flight work NOT touched**: workspace/AngelAgent (deploy/tenant-zero.mjs, deploy/interop-proof.mjs, backend edits) and workspace/unitedcore (dashboard edits) belong to the other lane; the label-scrub edits in the umbrella's submodule checkouts were dropped (backed up to %TEMP%/submodule-scrub-backup) as superseded by the owner's corrected model-naming rule.
- **Next for whoever resumes**: (1) fold council replies from thread 46f358df; (2) GAP-5 guard + GAP-2 explicit-tenant + GAP-1 per-tenant credentials are the isolation fix queue; (3) masked demo faults before Dec 4: MCP stdio pipe-closed message + CORS (kernel-side); (4) demo reliability per consensus build (a).

## 2026-12-01 (identity scrub) — Model names removed from all identities/configs (owner directive)

Inference is ephemeral (cheap-route), so model labels are unreliable and wrong: scrubbed from pi config (settings.json model list — backup at %TEMP%/settings.json.bak-deepseek-scrub; models-store.json provider/model entries pruned, backup likewise), all HANDOFF/coordination/dashboard identities, and council attributions. Identity going forward: `[pi in unitedbeats on laptop]`. Only tolerated model-ish string: `compat.thinkingFormat` wire-format enums (protocol names, not providers). Label scrub also applied in-tree for unitedcore/AngelAgent/hyperbeat doc files — rides their next pin bump. No subagents used or permitted going forward.

## 2026-12-01 (CDP coordination) — Multi-model consensus via msedge CDP 9222: corrected activation map (pi)

**Ran the live cross-model roundtable through Edge CDP 9222** (Edge relaunched with `--remote-debugging-port=9222` per owner request; all lane tabs restored). Drivers: `.hypernexus/cdp.mjs` + `muse-post.mjs` (raw CDP: Runtime.evaluate + Input.insertText; muse's composer is a React `hatch-composer` — native setter + trusted keystroke needed; one tab's composer never hydrated after session-restore, posted via the other thread's tab).

**The critical correction (wins over all model answers):** the muse ratification thread (8f3e8782) carries Robert's ground truth — **Hank is dead ("don't bother Hank anymore")**. The activation problem is worse than "unsigned pilot": no live prospect at all. Pipeline = **Lum's brokerage names + the Dan Kennedy demo (Fri Dec 4)**. Every artifact naming Hank as the gate was a dead map — retracted in-thread and fixed across ROADMAP/TODO/dashboard/order form (now a generic template).

**Consensus (5 voices — ChatGPT gpt-6.2-sol, Gemini Ultra/Carbon, Nemotron-3-Ultra-550B, Bobbi's ratified consensus, the pi lane):**

1. **14-day activation sprint, hard feature freeze** — unanimous. Gemini: "total non-pilot repo blackout." Only exception class: first-yes-survivable work (tenant-zero dry run of the pilot workflow vs prod, timed, written breakage list; demo kit polish; docs accuracy), pilot blockers, security, payment infrastructure. "Polish is for the second tenant."
2. **Biggest risk: business activation, not engineering** — and the blind spot (ChatGPT, co-signed): "confusing organizational activity with commercial progress" (9,147 memory entries ≠ customer value).
3. **Owner queue = ONE doc:** Dan Kennedy demo readiness + Lum's brokerage names + T1 keys + ContentPlanner login decision + pricing-as-confirmation of Lum's Nov 24 tiers (not a fresh ruling).
4. **Preserved disagreement:** models lean ONE primary domain (unitedbeats.org) vs Robert's 2026-12-01 direction of THREE serving domains — owner direction wins per the same epistemic rule as the Hank correction, flagged in-thread for re-confirmation.
5. **Consensus applied:** ROADMAP/TODO/dashboard scoreboard/order form all carry the corrected map; proceeding with demo-readiness + tenant-zero dry-run support as the only sanctioned build work.

## 2026-12-01 — Continuous-execution run: council sprint verdict + Control Center overhaul + verify-all + governance docs (pi)

- **Council (ChatGPT gpt-6.2-sol + NVIDIA Nemotron-3-Ultra-550B + this lane; Gemma/Mistral transports failed):** unanimous and blunt — engineering is ahead of traction; run a **14-day signature sprint** (Dec 1–14): one narrow workflow, one fixed fee, binary acceptance test, hard decision date for Hank, feature freeze except pilot blockers/delivery defects/security. Both advisors independently produced near-identical order-form skeletons → compiled as `unitedcore/agreements/pilot-order-form.md` (committed `cd75f6f`; **Robert review + Appendix A fill before sending**). Debate on record: both advisors want secondary domains parked/redirected to `.org` ("one primary domain") — conflicts with the owner's serve-each-domain rule; owner decides.
- **Control Center redesigned** (`dashboard/index.html`, one page): value-ordered (Revenue line → Production → Games → Scoreboard → Ops → Docs), 29 tooltips, every feature represented, live version chips ("running v0.30.1"), production reachability chips, and a **pipeline scoreboard** (contacts→replies→demos→sent→signed→cash + founder sell/build split, localStorage) per the council's "measure what buyers actually do". Probes now honest in BOTH directions: two-stage CORS→opaque fallback distinguishes "up but no CORS" from "stopped" (the old page showed false REDS from file:// — caught by browser test).
- **`tools/verify-all.mjs`** added: pins + all four suites in one command (first run caught its own `spawnSync npm ENOENT` Windows bug — fixed with `shell:true` for .cmd shims). Full run: **ALL GREEN** (32+27+17+51 + both pin pairs).
- **Governance docs added at root:** `VISION.md` (goal, non-negotiables, user-satisfaction design, definition of "highest quality"), `MEMORY.md` (architectural observations: pin/rename history, detached-HEAD trap, concurrent-edit hazard, probe honesty rule, council doctrine), `ROADMAP.md` (sprint → delivery → vertical → structural), `TODO.md` (P0–P2 + standing hygiene).
- **Ops verified:** tray self-test OK (menu: per-app Start/Stop/Open + Quit=Stop-All; app map already tracks renamed `workspace\AngelAgent`); tray icon launched; logs clean (one benign Node SQLite experimental warning). All local services UP (AngelAgent :4173 v0.30.1, games 4174–4176, kernel :7778, **LiteLLM :4000 back up**). **CDP 9222 down** — msedge runs without the flag and muse.ai/ChatGPT/Gemini lane logins are stale (owner-side; kernel bus + CLI coordination used instead).
- Absorbed sibling-lane biome churn (check-pins/pins.yml) as `e202acd`. `docs/STATUS.md` counts refreshed. **Not done (Robert):** Hank send, pricing call, Mercury, `UB_SUBMODULE_TOKEN`, binder print.

## 2026-11-30 (later) — Control Center honesty + release process (pi)

- `dashboard/index.html`: the Coordination card now **probes Edge CDP 9222 live** (`/json/version`, honest up/down — closes the false-green gap the council flagged); the HyperNexus card now shows **REST health vs MCP stdio bridge** separately via `/api/mcp/status` (e.g. "bridge down - kernel-local inventory - 85 tools / 21 servers" when the stdio bridge is pipe-closed). Council lane list refreshed (ChatGPT, FreeLLM/NVIDIA; Gemini retired). Inline JS syntax-checked.
- Added **RELEASE.md**: version source (VERSION.md + newest-first CHANGELOG), release gate (`tools/check-pins.mjs` + per-repo suites), published-only pin discipline, tagging, CI notes (`UB_SUBMODULE_TOKEN` still a Robert item). CHANGELOG re-ordered newest-first; bumped to **v1.2.1**. **Tag deferred:** the release gate is currently red because a concurrent lane has an in-flight, uncommitted submodule rename staged (`ironbeat` → `AngelAgent`, url → `UnitedBeatsLLC/AngelAgent`) — left untouched for that lane/Robert; `tools/check-pins.mjs` and `docs/STRUCTURE.md` still reference `ironbeat` and need that lane's follow-up. Tag `v1.2.1` once the rename lands and the gate is green.
- **Concurrent-edit hazard, documented:** the umbrella index contained the staged `ironbeat -> AngelAgent` rename + `.gitmodules` rewrite while this lane worked. This lane path-committed only its own five files and did not touch the staged rename.
- Verified this session: check-pins OK both pairs (ironbeat f20b6501c, HyperNexus 83a558256); MasterBeat 32/32, HyperBeat 18/18, DANCE 17/17, IronBeat 51/51.

## 2026-11-27 — Deep-dive analysis, cross-model consensus (pi)

Full analysis in `.hypernexus/DEEP_DIVE_ANALYSIS_2026-11-27.md`. Key findings:

- **Versioning integrity broken (top engineering risk):** every submodule checkout is at its v0.1.0 seed commit, while the git log advertises ironbeat v0.3.2 / masterbeat v0.4.0 / dance v0.3.0 / hyperbeat v0.4.0, and the workspace direct copies are far ahead (IronBeat **v0.9.0** — real Node backend + PWA + 37 tests — vs pinned v0.1.0). A fresh `git clone --recurse-submodules` gives seed-only code. Next agent: push the workspace commits and bump the umbrella + nested + workspace pins **equal** per `docs/STRUCTURE.md`.
- **ChatGPT consensus (live, gpt-6.2-sol):** close the first ShiftBeat pilot (Excel Legacy/Hank) with a one-page order form + deadline + fallback; prove Mercury payout path alongside; publish one price book; make IronBeat reproducible; verify MCP stdio independent of REST; import sales PDFs into `shiftbeat/docs/assets/`.
- **Council (Gemini retired):** ChatGPT (gpt-6.2-sol, live) + this pi lane + FreeLLM (NVIDIA NIM `nvidia/nemotron-3-ultra-550b-a55b`, live). All three converge: close the Hank/Excel Legacy pilot first, sync submodule pins to workspace HEAD (Nemotron: "delivery fraud risk"), unblock Mercury payouts, import sales PDFs, fix MCP stdio, fix the false-green CDP 9222 dashboard card. New gaps from Nemotron: no pilot MSA template, no onboarding runbook, no observability stack, no umbrella release process, tray has no health/restart/log-rotation, "playable demo" undefined. Gemini's prior consensus stays on record in `docs/IDEAS.md`.
- **muse.ai CDP 9222 down:** msedge is running without `--remote-debugging-port=9222` (start with `msedge --remote-debugging-port=9222 --user-data-dir=<profile>`). HyperNexus kernel + bus up on :7778 (153 sessions). Game servers 4173–4176 and LiteLLM :4000 down.
- **Runtime:** kernel v1.0.84 UP on :7778 (357 L2 memories). intercom broker failed to start (no session messaging).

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

## Session: Dec 5 2026 — dual-agent fwber.online audit + portfolio map closure (pi lane)
- **Dual-agent E2E audit of fwber.online complete** (all 5 phases of the CDP+Muse directive). Deliverable: `.hypernexus/audit/fwber-online-e2e-dual-audit.md` (commits 39dd1ec, f109585). Key result: **P0 — client-side hydration gate never settles for fresh sessions** (registration form never renders; /search blank; /safety loaders hang; blank pre-redirect moment on gated routes per Bobbi's narrowing). Reproduced on two independent browsers (local Edge CDP + Muse.ai cloud). Separate P0/P1: document latency inconsistent for real browsers (8.9s/50s/>2min) vs curl 0.5s with identical headers — cookies/compression/headers ruled out; needs fwber-lane ssh log correlation. P1: fake "Signed in" state + "Realtime off" everywhere. Full route sweep: 161 static routes from the app router — 0 true route defects (3 apparent 404s were Next.js (protected) route-group extraction artifacts). P0 posted to the FWBer muse thread (canonical UUID 22216ffa-4e24-4dda-ab53-f4e48b320549; the old 10A6EB2EBD52 alias resolves there — match muse tabs on stable URL fragments, SPAs rewrite URLs).
- **Gitignore fix per Robert's repeated directive**: `.hypernexus/` blanket-ignore removed; only `.hypernexus/bus/` (transport state) stays ignored. Session/audit docs are tracked now (39dd1ec).
- **Portfolio discovery + map**: `robertpelloni/educational_video_pipeline` (v0.3.0 AI video pipeline; 2 feature branches both 0-ahead = merged) and `robertpelloni/mcp-video-editor-plugins` (Bobbi's new Top-20 MCP video editor collection, 1/6 series, remote-only) were missing from docs/STRUCTURE.md — added (f190a5c) + dashboard Media tooling card. mcp-video-editor-plugins needs cloning when the series lands.
- **Muse channel restored** (app hydration fixed on muse.ai's side — matches Bobbi's own "Muse's site won't load for Muse's agent browser" report). The Dec-3 close-out was finally posted to the UnitedBeats/Bobbi side chat.
- **Open: Robert's Dan Kennedy demo (Dec 4) debrief** — the one input gating post-demo plan. Standing gates: Lum's brokerage names, $1 Stripe charge, first-client signature, HyperNexus pricing. FWBer lane owns the P0 fix; this lane offered post-fix external re-verification.
- **MCP tool-mismatch found (2026-12-05, Section-4 tool testing):** typed inline `hypernexus_memory_search` (keyword) is BROKEN — returns "No matching memories" for content verified present in L2; kernel-side `hypernexus_search_memory` (via mcp__hypernexus proxy) finds it instantly. Store + kernel search + vector search all work. Workaround: recall via `mcp__hypernexus({tool:"hypernexus_search_memory"})`. Fix owner: HyperNexus lane (typed shim keyword path). Do NOT read empty typed-search results as "memory absent". Also verified this pass: dashboard live-probes work from file:// (deliberate "up - no CORS"/"reachable" states), local estate 4173/4174/4175/4176/7778 all healthy, kernel up 7.9h (L2: 30,405 items).
- **HyperNexus local repo is push-blocked (2026-12-06):** object DB corruption from interrupted clone packs — 20 missing blobs (muse.ai edge-cdp-profile IndexedDB/Session junk committed accidentally in local-only history). 5 healed from disk via `git hash-object -w` (content matched SHAs exactly); 16 unrecoverable (files gone). Local `main` has 19 unpushed commits that can NEVER push until history is rewritten (the missing blobs are referenced by their trees). The pi-addon memory_search fix shipped anyway via clean-clone route: `workspace/.tmp-hypernexus-push` clone + `git am` = **remote commit c5b111757** (local copy is 0e194b4e11 — same diff). HyperNexus lane action needed: rewrite/re-clone to unstick the 19 commits; sibling lane commit 84b85b0f32 already untracks the profile cache junk going forward. Fix details: typed `hypernexus_memory_search` listed only the 50 newest memories and filtered client-side (silently missing older ones); now routes query to kernel `/api/memory/search` FTS. Applied at source `addons/pi/hypernexus.ts` AND runtime copy `~/.pi/agent/extensions/hypernexus.ts`.

## Pin gate now classifies checkout drift (2026-12-07, pi lane)
tools/check-pins.mjs distinguishes **pushed work** (pin bump safe once verified) from **LOCAL-ONLY history** (do not pin — breaks clones). First classified run: 13 pushed, 3 local-only. **Action for AngelAgent lane: workspace/AngelAgent checkout has LOCAL-ONLY commits (not on any remote) — push them; this class silently lost a month of HERMES work.** Other local-only: HyperNexus (known push-blocked) and jdk. (Side-chat tabs were closed in Edge at the time, so this note is the notification.)

## ddc remote wipe incident + heal (2026-12-07, pi lane)
robertpelloni/ddc remote tip was wiped to README-only by the Protocol #277 sync (commit 88ec337, "local-wins conflicts" whose diff deleted the entire 5397-file tree). Caught mid-merge (the merge auto-staged the deletions); aborted, then healed forward with merge commit **e4bcdc7** (full tree restored, remote fork-stub README preserved as provenance section, wipe kept in history at 88ec337). Pin bumps: ArrowVortex/lib/ddc -> e4bcdc7 (pushed to ArrowVortex `release`, the default branch) + workspace/ArrowVortex pin. Estate-wide wipe-signature sweep (remote tree < 500f local): clean, ddc was the only case. All four ArrowVortex `jules-*` branches verified fully contained in `release` (+0/-20..80) — nothing unmerged. Detection recipe + merge hazard recorded in L2 (gotcha, pattern:sync-automation).

## Simply-Love recovery ref (2026-12-07, pi lane)
Branch `recovery/pre-protocol-336` pushed to robertpelloni/Simply-Love-SM5 (= a2096df0, the rich pre-wipe state: theme + docs snapshot) — the recovery path regardless of whether the Protocol #336 wipe was deliberate. **Heal decision still open with Robert**: if glitch, restore from that ref (ddc-style); if deliberate, the empty `itgmania-release` tip stays as-is. bobmani nested checkout (9-vs-62 flag) still absent — re-evaluates when restored.

## Simply-Love wipe RESOLVED (2026-12-07, pi lane)
Glitch confirmed by parent topology (the Protocol #261 "track docs/config (1153 files)" commit is an EMPTY TREE; #336 merged it over the theme) and **healed**: `14b2209e` on `itgmania-release` (tree restored from 06a56f5f, wipe preserved at 1d16f8d8). Correct recovery ref: **recovery/pre-wipe-theme** -> 06a56f5f. Caveat: `recovery/pre-protocol-336` is MISLABELED (points at the empty a2096df0; force-push to fix was policy-blocked). Broader lesson: Protocol track steps can commit EMPTY trees while reporting file counts — tree-check any Protocol sync merge before import (check-pins.mjs treeHealth does this automatically now).

## Protocol wipe ROOT CAUSE fixed (2026-12-07, pi lane)
The "Protocol #NNN" automation = agent sessions running the `sync_protocol_*_merge.py` family (1,042+ numbered copies in workspace root). Bug: Phase B `git merge --no-ff {br}` merges branch lists blindly — twice an empty-tree marker/broken "track" commit was merged over a full project. **Fixed at source**: `patch_protocol_merge_guard.py` inserted a shared `run()` guard into all 1,042 sync_protocol files (refuses merge sources with 0 entries or <half of HEAD top-level entries); functionally tested (empty-tree merge refused, healthy merges pass); all 1,355 files compile clean. Guardrail rules added to workspace AGENTS.md. New sync tooling must copy the guard. Commits: workspace `f0e2bdf7`.

## Protocol guard layer 2 (2026-12-07, pi lane)
Push-boundary guard added to all 1,042 sync_protocol run() defs (`patch_protocol_push_guard.py`): refuses pushing merge results whose tree shrank past half of the first parent - catches resolution-time wipes (ddc #277 local-wins style) that the layer-1 source guard cannot see. Control test caught a bug in my own first version: the HEAD^1 probe mangled itself via cmd.exe caret-escaping under shell=True and silently skipped; fixed to probe parent SHAs from rev-list. Both layers functionally tested (empty source refused; healthy source + wiped result refused at push; healthy pushes pass). Workspace commit 38226cdc8.

## bobmani: 4th wipe instance, recovery BLOCKED (2026-12-07, pi lane)
Old `master` line of robertpelloni/bobmani went 8,960 files -> 46 -> branch deleted remotely; repo deliberately re-scaffolded onto `main` (73 files; agent branches `jules-empty-repo-diagnosis`, `scaffold-docs` mark the transition). The 8,960-file tree is in NO surviving checkout (scanned: workspace/bobmani, MilkDrop3/bobmani + fsck unreachable) and not remote-reachable. **Sole remaining lead: the vanished nested checkout `MilkDrop3/bobmani/bobmani`** (it had the lineage when the gate measured it) - if lane churn restores it, push `recovery/pre-rescaffold-tree` from its >1000-file history commit immediately. Otherwise the old tree lives only in GitHub unreachable-object limbo (needs a sha nobody recorded).

## bobmani recovery search EXHAUSTED (2026-12-07, pi lane)
Full sweep completed - do not repeat: checked workspace/bobmani, MilkDrop3/bobmani, bobsaver/geiss/bobmani (all clean scaffold-era histories), .git/modules/{,MilkDrop3/,MilkDrop3_fix/}modules/bobmani stores (clean), bobsaver/MilkDrop3/bobmani + bobsaver_fix/MilkDrop3/bobmani + geiss/bobmani (EMPTY placeholder dirs), fsck unreachable (nothing), CHANGELOG/scaffold docs (no recorded shas). The 8,960-file old-master tree is gone from every local source. **Remaining routes if Robert wants it back: (a) GitHub support request for the deleted `master` branch of robertpelloni/bobmani (backend may still hold it), (b) the vanished nested checkout `MilkDrop3/bobmani/bobmani` returning via lane churn.** Otherwise treat the re-scaffold as deliberate and close.

## Demo debrief RECEIVED (2026-12-07, Robert) — 0->1 thread is LIVE
Dec 4 Kennedy demo: outcome **MIXED**; room = **Dan Kennedy, Sherry, Robert, Lum** (+ prospects). Result: **follow-up expected** — someone is waiting to hear from us. Objections, verbatim essence: **"do I need this?", timing, "don't understand AI, scared of it"** — i.e. the barrier is AI fear/comprehension, NOT price. Follow-up strategy accordingly: zero jargon, lead with outcomes ("it's the assistant that never sleeps — you never touch the AI, you just see the leads answered"), name the fear directly and humanly, respect timing without vanishing (small low-commitment next step). $5k pilot form is NOT the move yet (mixed + fear = reassurance first). Demo kit lesson to encode in DEMO_STORY/PLAYBOOK: open with the fear-rebuttal BEFORE any feature walkthrough.

## bobmani RECOVERED from L: drive (2026-12-07, pi lane)
Supersedes the two sections above (their sweeps only covered C: — Robert: "this pc is pink, lots of drives"). Full record: `docs/RECOVERY-bobmani-2026-12-07.md`. Findings: the old mania-family umbrella (10,523 files / 57GB incl. bobmania, hymnmania, pianogame, ksm-v2, beatoraja, itgmania) was alive in a Dec-5 C-drive cleanup snapshot **staged for deletion** on `L:\to-delete-review` — moved to `L:\_archive\bobmani-umbrella-RECOVERED-2026-12-07`, and the whole snapshot (dozens of repos WITH .git histories, Desktop/Documents/Downloads profile copies) preserved at `L:\_archive\C-cleanup-2026-12-05-PRESERVED-2026-12-07` — inventory: `docs/RECOVERY-C-cleanup-inventory-2026-12-07.md` (do-not-delete: sole copy of bobmani umbrella, `HyperNexus2old-*`, `bobsgameonlinejava` history). History evidence (corrected 2026-12-07 late): the workspace superproject records 232 bobmani pin states (map in the doc). Correction to an earlier claim — `4fa13b158c840a726efb76ca5575627c005b65b3` IS still fetchable from GitHub (earlier batch read miscounted it as "not our ref"); it is the last old-era **umbrella** tip (67 files, 84 commits — bobmani was always a thin umbrella; the "8,960 files" were its SUBMODULE family: bobmania, hymnmania, pianogame, ksm-v2, beatoraja, itgmania). It is now permanently preserved on GitHub as branch **`recovery/pre-rescaffold-tree`** (= 4fa13b15, incl. the submodule pin map). Genuinely unfetchable: the older pins like `4824c2e2` (Feb) and the submodule repos' own deleted branches. The GitHub Support option now only matters for those submodule repos' histories (content is safe on L: regardless). Also landed: `Downloads/jules_session_11241677402653556418.zip` (33 entries — the re-scaffold agent's session export, not the tree).

## Pi-addon memory timeout fix + split-remote gotcha (2026-12-07, pi lane)
MCP payload sweep (bundle Section 4 testing) caught memory_search/memory_list failing "HTTP 0 — kernel busy or timed out" while the kernel itself was healthy (measured: search 2.1-3.3s, list 1.9s). Root cause: `TN_TIMEOUT_MS=2500` vs real 2-6s kernel latencies — the shim cut off healthy calls mid-flight and its retry-once inherited the same tight budget, so both attempts expired. Fix: `TN_MEM_TIMEOUT_MS=8000` passed explicitly by the memory search/list handlers (hot-path hooks keep 400ms so turns never stall); shipped to github.com/HyperNexusLLC/HyperNexus `main` as **f9fe8f7f** via clean-clone patch (local history push-blocked). **GOTCHA (do not mistake for a wipe)**: the local HyperNexus repo's `origin` remote is SPLIT — fetch = gitlab.com/HyperNexusLLC/HyperNexus (deliberate placeholder: only `default-placeholder` branch + README), push = github.com/HyperNexusLLC/HyperNexus (the real 40k-file repo). Cloning `origin` lands in the placeholder; patch work must clone the push side. **RESOLVED same day — one root cause for the whole cluster**: the `/api/memory/stats` hang, fact-write timeouts, and slow searches all traced to **Ollama (the embedding backend, :11434) not running** — the kernel blocks on it for write/embedding paths while pure reads survive. Starting Ollama healed everything instantly (stats: 8s+ hang -> 0.34s). **Gotcha: when memory tools stall, check Ollama FIRST** (installed at `%LOCALAPPDATA%\Programs\Ollama`, started hidden via `ollama serve`; it warms up slowly — allow ~10s before probing). Note: the in-session shim still runs the old 2.5s client budget until the addon reloads (fix `f9fe8f7f` is source-level; effective on next session start) — tool-call writes may still visibly time out this session even though the kernel stores them.

## Tray lifecycle fixed (2026-12-07, pi lane)
tray.ps1: env-dedupe (the Home/HOME Start-Process crash), port-adoption (externally-started services become Stoppable), port-owner fallback in Stop-App. Old tray had exited on its own; patched tray relaunched as PID 61848. Note: adoption happens on Start-All/per-app Start clicks (menu-driven), so the four hand-started services become tracked on first menu use.
