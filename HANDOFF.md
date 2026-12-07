# Handoff — United Beats LLC umbrella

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

**Open for owner:** demo debrief (Kennedy ask), root `.gitignore` vs memory-tracking rule tension (uncommitted, other lane's work), Lum's 3 brokerages, $1 Mercury test charge, `UB_SUBMODULE_TOKEN`.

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
