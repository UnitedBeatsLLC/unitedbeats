# United Beats — MEMORY.md (architectural observations & design preferences)

Living notes for every lane and successor model. Newest last. Facts only — decisions live in HANDOFF/CHANGELOG, the business in `docs/BUSINESS.md`.

## Repo & structure

- The umbrella is a **docs hub + consistent pin set**. A release = coherent docs + equal submodule pins, verified by `tools/check-pins.mjs` and `tools/verify-all.mjs`.
- **One authoritative pin per repo per parent** (nested == direct). Edit at the source, bump upward (child → parent → umbrella → workspace), one commit per parent. Published-only pins: never record an unpublished commit.
- **Rename history (same pattern each time):** `shiftbeat` → `UnitedCore` (brand ShiftBeat kept), `robertpelloni/ironbeat` → `UnitedBeatsLLC/AngelAgent` (2026-11-30). Renames are `chore!` commits sweeping paths/URLs/docs, keeping brand-vs-repo-name explicit in STRUCTURE.md.
- Heavy submodules (HyperNexus, fwber, engines/*) are gitlinks — init on demand. Full clones are slow and unnecessary for docs/pin work.
- Submodule checkouts get **detached** after pin bumps — `git checkout <sha>` in a submodule and then committing lands on a detached HEAD; always `git checkout main && git merge --ff-only <sha>` before pushing a submodule change (cost one silent no-op push on 2026-12-01).

## Platform (AngelAgent)

- Backend-only repo: web/PWA/apps/aicrm are API clients. Stack: TormentNexus/HyperNexus Go kernel (`:7778`) + Node tenant API + LiteLLM sidecar (`:4000`) + full VM per user (Cloud Hypervisor; WSL2 KVM group required for guest boot).
- Version source is `VERSION.md` → `/api/health` (the dashboard reads the live version from it).
- Tests are the truth: the backend gate is `npm run verify` (`tools/verify.mjs backend`). Sibling lanes advance it fast (v0.26 → v0.30.1 in one day) — do not restructure their repo; re-equalize pins and verify.
- MCP stdio bridge can report pipe-closed while kernel REST is healthy — REST is the reliable check; the dashboard shows both separately.

## Domains / production (Hetzner)

- Three serving domains, **never forwards** (owner rule): `.org` WP primary (Cloudflare), `.site` own WP + Pressure Circle root, `.net` own placeholder (2026-12-01). Guard: `ub-no-crossdomain-redirect.php` mu-plugin in both WP installs (blocks only cross-domain `redirect_canonical`, keeps www↔apex).
- Browser-cached 301s from the pre-split era still send users to `.org` — remedy is a one-time "clear site data", not more server config.
- nginx pattern for a domain split: backup the shared vhost (`*.bak-<date>-<reason>`), strip the domain from both `server_name` lines and Certbot `if ($host=…)` blocks, add a dedicated vhost. The `unitedbeats.org` cert is multi-domain (covers `.net`+`.site` + www).
- Deploy discipline: **back up before modifying** live config/content (standing owner rule); `nginx -t` before reload.

## Coordination & automation

- Multi-lane world: muse-code autopilot lanes (hourly + 30-min loops), leader/worker lanes on the kernel bus (`:7778/api/sessions/bus/*`). **Concurrent-edit hazard is real** — before committing, inspect `git status` for other lanes' staged work and use **path-limited commits** (`git commit -- <paths>`) to never sweep their changes.
- Cross-model council (owner wants consensus on big decisions): ChatGPT (Codex CLI `codex exec`), the pi lane (this harness family), FreeLLM/NVIDIA NIM frontier models. **Gemini is retired on this machine** (invalid key + revoked OAuth); Gemma via NIM is the closest Google-family voice but can 404. Codex output arrives after hook noise — extract from the bare `codex` marker.
- CDP 9222 (muse.ai/Gemini/ChatGPT browser lanes) requires msedge relaunched with `--remote-debugging-port=9222` **and** fresh site logins — both owner-side. Kernel bus + CLI are the coordination channels that actually work.
- **Owner updates 2026-12-02 (later):** Gemini sign-in is DEAD (CLI reports not-available; Google route withdrawn) — the Gemini leg is retired permanently, council = ChatGPT + muse coordinator + NVIDIA free models. Demo walkthrough/tutoring session with Robert set for **Thu Dec 3** (day before the Dan Kennedy demo).
- **Owner rulings 2026-12-02:** (1) Dan Kennedy demo Fri Dec 4 CONFIRMED (Robert attending). (2) Lum brokerage names: PENDING (chase Lum). (3) $5,000 pilot order form APPROVED and ready ($5k fixed, 50/50 signature/acceptance; no money-back term exists — keep out of forms). (4) Google login popup: Robert approved the sign-in; Gemini CLI (v0.43.0) still needs its one-time interactive browser auth to be usable again.
- **Model naming rules (owner clarified 2026-12-01):** (1) Identity labels MAY and SHOULD carry the current model name — inference is cheap-routed and the model changes per call: use `[<current model> in pi in unitedbeats on laptop]`. (2) NEVER pin a specific model in subagent config or shared settings where it silently propagates to every lane/invocation — model choice stays per-call and price-driven. (3) Do NOT route inference to the DeepSeek provider: that account is Lum’s, and its credits must not be run down (keep `deepseek/*` out of provider configs). Tolerated model-ish strings: wire-format enums like `compat.thinkingFormat` (protocol names, not providers).
- Never false-green: probes must distinguish "down" from "up but CORS-blocked" (two-stage fetch: cors, then opaque `no-cors`). Applies to every status UI.

## Business doctrine (council-consensus, 2026-12-01)

- Technical readiness ≠ customer demand. The one metric: **a signed pilot and cash collected.**
- Sell ONE narrow workflow at ONE fixed price with a binary acceptance test and a money-back line (`unitedcore/agreements/pilot-order-form.md`).
- Feature work is frozen during the signature sprint except pilot blockers, delivery defects, and security. Games = brand arm on maintenance.
- Robert-reserved: pricing, prospects/outreach execution, spending, credentials, signatures, legal, launch authorization. Agents prepare; Robert decides and sends.

## Session 2026-12-03/04 (pi — demo-readiness sprint, Section 6 update)

- **Reviewed:** aicrm end-to-end (next.config basePath contract, instrumentation.client fetch shim, src/middleware.ts, workflows migrated to Prisma relations + e2e-proven, NLHyperNexusCommandDialog keyless path), umbrella docs (DEMO_STORY/RUNBOOK/PLAYBOOK/DEMO_SCRIPT), masterbeat-suite + unitedcore-submodules workflows, repo graphs + open workflows fleet-wide.
- **Key commits:** aicrm `1451ca8→e35871f` (seed-demo, prewarm GO/NO-GO, middleware BASE_PATH redirect fix, workflow e2e + types, DEPLOY reality) · masterbeat-suite `2344873→73fa038` (workflow security hardening) · unitedcore-submodules `6b8fc3a→b9f04d3` (4 workflows decommissioned + branch-policy migrate) · unitedbeats `06bc542→ac56829+` (DEMO_* docs, STATUS sweep, demo-fallback evidence).
- **Verified:** verify-all ALL GREEN (146 tests + pins) after every change; all 5 demo beats through real UI+API; prewarm 7/7; logged-out redirect fixed and proven.
- **What remains (unchanged gates):** Robert's $1 test charge · first-client signature (Dan Kennedy demo Fri Dec 4) · HyperNexus 3-tier pricing · Lum brokerage names (chase) · UB_SUBMODULE_TOKEN secret · AngelAgent Actions allocation · Muse GitHub App access · print the binder · WSL kvm group · beatoraja timing diff (Java toolchain) · saber/knob modes · tenant-isolation proof pack. Muse close-out post queued (app didn't hydrate late 12-03).

## Session 2026-12-05→07 (pi — recovery, infra hardening, board truth-sync)

- **Memory-subsystem traits (HyperNexus pi addon `addons/pi/hypernexus.ts`):** embedding-gated paths need `TN_MEM_TIMEOUT_MS` (8s), NEVER the `TN_TIMEOUT_MS` (2.5s) hot-path budget. The family hit twice: reads (f9fe8f7f) and writes (7bb818f2b7 — add_fact + memory_store's 3 call sites were still on 2.5s). Warm path measures ~37ms; the budget only exists to span the Ollama cold-model-load window. When memory tools stall: **check Ollama (`:11434`) first** — the kernel blocks on it for write/embedding paths while plain reads survive (its absence looks like a healthy kernel with hanging writes).
- **check-pins verdicts are hypotheses, never authorization:** before any pin bump or pull, `git status` the submodule AND superproject — a staged rename (UnitedCore `aicrm -> coreconsole`, in flight 2026-12-07 across many cycles), modified `.gitmodules`, or checkouts moving between checks = an active lane, hands off. Doctrine: workspace `AGENTS.md` "Live-Lane Operation Guardrail" (`7709a668e`).
- **HyperNexus remote-direction footgun:** `origin` can fetch from a placeholder (gitlab) while pushing to the real repo (github) — cloning `origin` then looks exactly like a remote wipe and is NOT one. Verify remote fetch/push directions before trusting any "remote wiped" appearance (workspace clone now shows `github` for both).
- **Gates refresh (supersedes the 2026-12-03/04 list above):** Dan Kennedy demo **DONE** — debrief received 2026-12-07 (MIXED: AI-fear wall + timing; price never surfaced); follow-up drafted, HELD for Robert's word + channel. Remaining owner gates unchanged: $1 test charge · Lum brokerage names · HyperNexus pricing · UB_SUBMODULE_TOKEN · Actions allocation · Muse GitHub App · binder · WSL kvm · beatoraja timing. (bobmani recovery COMPLETE: `L:\_archive\bobmani-umbrella-RECOVERED-2026-12-07` + GitHub `recovery/pre-rescaffold-tree`.)

## Session 2026-12-10 (pi — local E2E deep-exercise wave, loop `22dfe70f`)

- **CDP false-red/false-green footguns, now encoded in the probes themselves:**
  1. **Click the control, not its label.** Omnifeed "Read Later" is a `BUTTON` whose inner
     `SPAN` also reads "Read Later". Clicking the SPAN is a silent no-op and looks exactly
     like a broken view-switch. Click the element with `onclick` / `cursor-pointer`.
  2. **Close full-viewport modals before nav hit-targets.** Omnifeed's Feeds panel is
     `fixed inset-0 z-50` and covers the whole sidebar; `elementFromPoint` on a nav item
     then returns the overlay and reports "blocked" — that was the earlier "Export menu
     overlap" story, and it was wrong.
  3. **Instrument fetch, don't infer mount behavior.** The Core Console "boot-only fetch"
     hypothesis for the Admin health-panel P2 was wrong. Wrapping `window.fetch` across a
     Console→Admin nav on live `angelagent v0.44.44` showed `loadSystem()` firing the full
     `/api/health` … `/api/aggregates` set on the route change. The v0.44.42-era "Loading…"
     repro was a settle race; upstream's "prefer `.nav[data-view].active` + bounded
     nav/panel agree poll" stamps closed it. **No AngelAgent source edit** (active lane).
  4. **Settle still matters.** Authed RealEstateCRM routes need ≥8s; 6s shows a false red
     sign-in wall. Always `Emulation.setFocusEmulationEnabled` before reading a tab that
     may be occluded.
- **Umbrella version stays 1.3.9** (`VERSION.md`) — audit/tooling work does not bump it.
  App version strings come from the apps (`/api/health` → `angelagent v0.44.44`,
  Omnifeed `1.0.39`), never hardcoded in umbrella docs beyond "as observed".
- **Remaining open P2s from this wave** (all in `docs/AUDIT-E2E-2026-12-09.md`):
  fwber `/login` stale-credentials 401 · geolocation error-log level (post-`577d746f`
  deploy) · HyperNexus CLI-detector fail-fast (`detector.go`, lane dirty — direction only) ·
  `/dashboard/billing` 307 · fwber register-page payment banner · Omnifeed Feeds `⚠️ 1`
  source-naming gap (badge `title` says "1 feed(s) unreachable or degraded" but no row is
  flagged; two Reddit sources at 0 articles are the suspects; newz lane dirty).
- **Lane state this wave:** AngelAgent detached `5d5dcc8` vs origin `dbd0f81`/v0.44.44 —
  active, hands off. newz has 3 dirty layout files (`globals.css`, `LayoutSwitcher.tsx`,
  `layoutMode.ts`) — active, hands off. HyperNexus / unitedcore / websites/* dirty — hands
  off.
