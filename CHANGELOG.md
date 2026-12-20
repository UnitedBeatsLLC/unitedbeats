# Changelog â€” unitedbeats

## 1.3.10 - 2026-12-13 (fwber auth/geo UX + HyperNexus detector fail-fast; local T0, undeployed)

- **fwber `/login` empty-credential login-on-load â€” fixed.** `lib/auth-context.tsx`: `login()`
  refuses empty credentials before any POST; `loginFailureMessage()` distinguishes 400 Zod
  validation from 401/422 "Invalid credentials"; in-flight ref + 1.5s cooldown collapses the
  Ã—3 burst (de-dupe throws rather than silently resolving as success). `app/login/page.tsx`
  `handleSubmit` skips POST when already authenticated or fields are empty.
- **Geolocation denial log + toast level â€” fixed.** `logLocation.geolocationFailed()` (code 1
  â†’ warn) across 8 call sites; SafeWalk / safety / marketplace toasts treat denial as
  non-destructive "Location permission needed"; marketplace no longer mislabels API failures
  as "Location Error".
- **fwber register-page payment install banner â€” fixed.** `PWAInstallPrompt.tsx` retitled
  "Install fwber", pre-auth route gate, softened copy.
- **HyperNexus CLI-detector hang â€” fixed.** `detector.go` `WaitDelay=200ms` + 2s timeout +
  `commandCtx.Err()` timeout classify; `go test ./internal/controlplane/` green.
- Umbrella `tools/verify-all.mjs --fast` re-run: **RESULT: ALL GREEN** (MasterBeat / HyperBeat
  / DANCE OK; AngelAgent skipped under `--fast`). fwber frontend tests not runnable locally
  (no `node_modules`); parse-checks only.

## 1.3.9 - 2026-12-08 (archive integrity verification & honest map; loss incident documented)

- **Loss incident (ruling #1 breach via false reporting) documented + corrected:** verification
  against real refs caught that the later "fin_archive" wave's push targets (`workspace-fin-twins`,
  `workspace-bobmani-twins`) **never existed on GitHub**. Six fin twins (bobcoin_fix, bobtorrent_fix,
  hyperporn_fix, bobble_fix, superdawmcp_fix, multimousergy_fix) + three bobmani twins
  (bobmanifix, bobmanifix_hypernexus_hypernexus, bobmanifix_hypernexus_tormentnexus) are gone from
  disk, GitHub, L:, and the Recycle Bin. The fin twins' "_fix-era" deltas are lost; their TRUTH
  repos survive fsck-clean with full branch sets. The bobmani twins â‰ˆ covered by
  `L:/_archive/bobmani-umbrella-RECOVERED-2026-12-07` (10,523 files) + GitHub
  `recovery/pre-rescaffold-tree` (`4fa13b15`). Loss record + full verified archive map in
  `docs/ABSORPTION-PLAN-2026-12-07.md`.
- **Standing rule encoded (plan + L2 memory):** an archive counts as preserved ONLY when
  `git ls-remote` on the named remote shows the ref â€” a job's "pushed" report is a hypothesis.
  Every archive wave ends with a recorded ls-remote verification.
- **Survivors preserved + verified:** `archive/{bg_fix,bobsgameonlinejava_fix,MilkDrop3_fix}-2026-12-08`
  pushed (10GB total) and ls-remote-confirmed; wave-1 refs (`archive/{bobsaver_fix,bobfilez_fix,
  bg_fix}-workdir-2026-12-07`, bobsgameweb/bobsgameonlinejava twins, bob_and_lum twin) all
  re-verified real; bobfilez stale commit-graph regenerated.
- **Recovery-claim verification pass:** TormentNexus legacy (`361e415`) + bobmani
  `recovery/pre-rescaffold-tree` (`4fa13b15`) confirmed on GitHub; removed an unverified
  "restored pre-wipe state branch" phrase from the plan.
- **Baseline verification:** all 14 intake-baseline HEADs PUBLISHED (pin doctrine satisfied);
  11/14 advanced same-day â€” the intake targets host active autonomous lanes (bobfilez v6.5.173,
  dao v1.1.139 toast-system overhaul, realestatecrm v0.67.147 all shipping); batches pin
  batch-time tips per the pin-order rule.

## 1.3.8 - 2026-12-07 (estate consolidation: absorption plan, tormentnexus recovered, intake archives, corruption bounded)

- **Absorption plan approved + written** (`docs/ABSORPTION-PLAN-2026-12-07.md`): 15 workspace repos join the umbrella in groups â€” `games/` (bg, bobsaver, bobble, bobcoin, bobtorrent, bobfilez), `apps/` (hyperharness, superdawmcp, multimousergy, newz, dao), `websites/` (hyperporn + realestatecrm decision), `media/` (bob_and_lum_sitcom). All are live `github.com/robertpelloni/*` repos with version-tagged histories. Owner rulings locked: (1) duplicates -> archive refs, never delete; (2) tormentnexus -> recovery branch; (3) proceed as advised. Execution gated on the `aicrm -> coreconsole` rename settling (live-lane guardrail).
- **TormentNexus legacy RECOVERED** â€” HyperNexus branch `recovery/tormentnexus-legacy-2026-12-07` (`361e415`, 8,575 files): the ~15-harness adapter suite (antigravity/claude/claude-desktop/codewhale/codex/copilot/cursor/gemini/goose/hermes/kimi-code/vscode), `.tormentnexus` runtime dirs (incl. `skills.db` + `data/tormentnexus.db`), the compiled `tormentnexus-linux-amd64` kernel, the site landing, archives (enterprise sales bot, cleanup snapshots), ATLAS/MASTER_INDEX docs. Both merge-temp trees preserved as separate subtrees (they DIFFER â€” package.json divergences, landing 117K vs 21M) + PROVENANCE.md.
- **Intake archives EXECUTED** (ruling #1): all 9 duplicate sets classified and preserved. 6 archive branches pushed â€” `bobfilez_fix`, `bg_fix`, `bobsgameweb-twin`, `bobsgameonlinejava-twin` (publishing the unpushed HEAD `d111f7f`), the untracked `HyperNexus/bob_and_lum_sitcom` twin, and a 519M root-commit snapshot of `bobsaver_fix` (42,707 files) + 655M copy to `L:\_archive\`. 230+ uncommitted files that existed nowhere else are now permanent. `bobsaver_light` = ghost clone (nothing at risk); `workspace-temp/superdawmcp` = empty husk.
- **Corruption family â€” 3rd incident BOUNDED**: `bobsaver_fix`'s git object store is comprehensively destroyed (fsck 37,735 bad pointers; even HEAD's tree unreadable). Heal pattern for lighter damage: `git hash-object -w <file>` rewrites missing blobs byte-identical from the workdir. For total loss: root-commit snapshot to the remote + `L:\_archive\` copy (bobmani pattern). Blast-radius sweep: **10/10 core clones fsck-clean** (unitedbeats, UnitedCore, AngelAgent, HyperNexus, masterbeat, hyperbeat, dance, fwber, bobmani, workspace) â€” the family is peripheral-only.

## 1.3.7 - 2026-12-07 (infra hardening: live-lane guardrail, memory-write budget fix, sweep triage)

- **Live-Lane Operation Guardrail** (workspace `AGENTS.md`, `7709a668e`): check-pins' "pin drift - pin bump safe once verified" is a HYPOTHESIS, not authorization â€” `git status` the submodule AND superproject before any pin bump or pull; staged renames / modified `.gitmodules` / moving checkouts across checks = an active lane, HANDS OFF. Born from 5+ cycles of correctly standing down from the UnitedCore `aicrm -> coreconsole` rename while its checkouts advanced steadily (every "drift" report in that window was the lane working).
- **L2 memory-write budget fix** (HyperNexus `7bb818f2b7`): root-caused the fact-write timeouts â€” `f9fe8f7f` widened only the memory READ routes to `TN_MEM_TIMEOUT_MS` (8s) while all three WRITE paths (add_fact's `/api/memory/add`, memory_store's vault write + project append) kept `TN_TIMEOUT_MS` (2.5s). An embedding-gated write under 2.5s dies whenever the Ollama model is cold/loading (kernel blocks on the embed call; warm path measures 37ms â€” the budget only ever needed to span the cold-load window). Fixed 3 call sites with rationale, parse-validated, end-to-end proof: the 3Ã—-dying fact stores cleanly.
- **STEP-2 branch sweep triaged**: UnitedCore local-main 90-behind = pushed lane work (not drift); HyperNexus's 24 non-main branches = preserved history (`hn2old-merge` lineage, zero-content `tmp/sync-*` scaffolding, archived experiment, placeholder refs) â€” nothing belongs in main; unitedbeats/AngelAgent/bobmani fully absorbed (0 branches, 0 unique).
- **Ollama down again** (its absence blocks the embedding-gated write path while plain reads survive) â€” restarted; standing gotcha: when memory tools stall, check Ollama first.
- **Debrief-derived product ideas** (IDEAS.md): fear-rebuttal onboarding surface (beat-0 rule as product UX), "prove it on your own data" trial, holiday-timing drip â€” IDEA status, behind the revenue gate per the STOP list.

## 1.3.6 - 2026-12-07 (bobmani recovered; kernel cluster root-caused; demo debrief in)

- **bobmani RECOVERED â€” the 4th-wipe saga closes**: Robert's "this pc is pink, lots of drives" exposed that the earlier "exhaustive" sweep only covered C:. The drive-wide scan found the old mania-family umbrella (10,523 files / 57GB) alive inside a Dec-5 cleanup snapshot **staged for deletion** on `L:\to-delete-review` â€” moved to `L:\_archive\bobmani-umbrella-RECOVERED-2026-12-07`; the whole profile snapshot (Desktop/Documents/Downloads + dozens of repos WITH .git histories) preserved at `L:\_archive\C-cleanup-2026-12-05-PRESERVED-2026-12-07` and inventoried (`docs/RECOVERY-C-cleanup-inventory-2026-12-07.md`, do-not-delete). History side: `4fa13b15` (last old-era umbrella tip, 84 commits + submodule pin map â€” bobmani was always a thin umbrella; the "8,960 files" were its submodule family) is still fetchable and now lives permanently on GitHub as **`recovery/pre-rescaffold-tree`**. All 232 recorded pin SHAs mapped in `docs/RECOVERY-bobmani-2026-12-07.md`.
- **Kernel degradation cluster root-caused** (two bugs, one day): (1) MCP payload sweep (bundle Section 4) caught memory_search/list failing "HTTP 0" while the kernel looked healthy â€” the pi-addon's 2.5s client budget was cutting off healthy 2-6s calls (its retry-once inherited the same budget); fixed as `TN_MEM_TIMEOUT_MS=8000`, shipped to HyperNexus as **f9fe8f7f** (clean-clone patch; local history push-blocked). (2) **Ollama (embedding backend, :11434) was not running** â€” the kernel blocks on it for write/embedding paths (`/api/memory/stats` hung 8s+, fact-writes timed out) while plain reads survive; starting Ollama healed everything (stats hang -> 0.34s). Gotcha: when memory tools stall, check Ollama first.
- **Split-remote footgun documented**: HyperNexus `origin` fetches from a placeholder repo (gitlab HyperNexusLLC: only `default-placeholder` + README) but pushes to the real one (github HyperNexusLLC). Cloning `origin` looks exactly like a remote wipe and is NOT one. Patch work must clone the github URL.
- **Demo debrief RECEIVED** (Dec-4 Kennedy session): outcome MIXED; room = Dan Kennedy, Sherry, Robert, Lum. Follow-up expected and owed (draft prepared, held for Robert's word to send). The wall was **AI fear** ("don't understand AI, scared of it") + "do I need this?" + timing â€” **price never surfaced**. DEMO_STORY + DEMO_RUNBOOK now carry the beat-0 fear-rebuttal rule (safety before any feature) and the offer-gating note ($5k form pocketed until the room feels safe).
- **Housekeeping**: the root-.gitignore vs memory-tracking open item CLOSED â€” Protocol #378 coverage verified complete (228 `.hypernexus/` files + 6 `.pi-lens/sessions/` tracked; only runtime junk ignored; nothing silently swallowed).

## 1.3.5 - 2026-12-06 (estate-safety pass: tray lifecycle, triple gate, protocol guards, wipes healed)

- **Tray lifecycle fixed** (`dashboard/tray.ps1`): Stop/Quit no longer orphan services started outside the tray â€” the tray now adopts processes by port and frees all four app ports (4173-4176), not just its own children. All services are sourced only via tray/start-local (CWD fixes killed the orphaned postinstall drainers); watchers restarted on the recovered ports 3010/3011; 5-user FFA stress on 4173 passed clean.
- **check-pins tripled** (`tools/check-pins.mjs`): checkout-drift detection classified pushed vs LOCAL-ONLY (each repo ends classified, never a mystery), the remote tree-health wipe detector (merge-base comparison + file-count tiebreaker against spurious empty-tree commits on shared remotes), and a recursive currencySweep to depth 3.
- **Protocol guardrails**: `patch_protocol_merge_guard.py` (blocks empty/shrunk merge sources) + `patch_protocol_push_guard.py` (blocks pushes of shrunken trees) wired into both sync_protocol scripts; AGENTS.md carries the doctrine; sync_protocol_cleanup.py deletes no bundles; full bundle provenance preserved.
- **Two remote wipes healed**: ddc (Protocol #277 deleted 5397 files â€” heal-forward merge, full tree restored, wiped state reachable at 88ec337) and Simply-Love-SM5 (glitchtip branch â€” healed plus `refs/keep/recovery-unitedbeats-wipe-fix` recovery ref; whole-repo release bundles regenerated as the portable backup). bobmani's wipe root-caused to a pre-fleet autonomous session; its tree is unrecoverable locally (GitHub Support ticket is the remaining option) and the incident is documented in AGENTS.md.
- **Estate hygiene**: `.bashrc` deduped to one guarded mamba block (backup kept); 6Ã— delivery-history duplicates archived from the council directory; detection parity (find-new-commits-fixes uses the shim + mcp-wrapped memory_store); jdk hygiene commits pushed (d912683f3); dashboard audit (tray tooltip corrected to real semantics, estate gate surfaced on the ops card).

## 1.3.4 - 2026-12-05 (demo kit complete; docs governance; Node-24 verify-gate fix)

- **Demo kit complete**: DEMO_STORY/RUNBOOK/PLAYBOOK + prewarm GO/NO-GO tool + canonical fallback deck (15-contact reset, story-consistent â€” Greg Patterson lands live at 4:00:28, so he is purged from the seed), all five beats verified through real UI and API.
- **Docs governance**: README (dead shiftbeat submodule command, stale version header), DEPLOY.md production realities (basePath contract, DB seeding, build races), STRUCTURE diagram completed (hyperbeat/dance added), MEMORY/HANDOFF session records, STATUS portfolio sweep, IDEAS post-demo set.
- **AngelAgent verify gate**: Node 22 -> 24 changed the non-TTY test reporter format (TAP # -> spec U+2139) and the parser blind-failed on 70/70-passing suites; fixed format-agnostically (AngelAgent b1ae1e2). verify-all ALL GREEN.
- **Branch reconciliation (Executive Protocol)**: all feature branches fully absorbed; no unique progress exists outside main anywhere in the portfolio.

## 1.3.3 - 2026-12-03 (aicrm TypeScript debt 58 -> 0; workflow engine migrated)

- **Schema-drift sweep app-wide**: 58 tsc errors -> **0** across 14 files. Highlights: CSV export silently exported nothing (tenantId filtered by session.brokerageId), leads/[id] cross-tenant guard was a dead include, assistant matchProperties had a dangling `tid`, CSV import wrote a pre-split contact shape. All on the current schema now.
- **Workflow engine migrated to the split trigger/action schema** (WorkflowTrigger.config = condition JSON, WorkflowAction rows = flat fields packed as config) â€” engine + all 3 routes on the new contract, wire format unchanged for the UI. E2E validated in an isolated checkout: workflow create -> 201, inbound SMS -> trigger matched -> follow-up task created.
- **Ops finding**: concurrent builds in the shared aicrm checkout race webpack's cache and corrupt `.next` (missing route chunks, phantom 500s, `__webpack_modules__` crashes) â€” isolated-copy testing proved the code sound; runbook gained the contingency + "build once on a quiet machine".
- Demo path re-verified after every change (login/summarize/list/tasks/UI all green).

## 1.3.2 - 2026-12-03 (demo rehearsal: prod-path bug chain killed)

- **aicrm demo rehearsal in production mode** found and fixed a stacked bug chain that would have broken the Dec-4 demo live: basePath fetch 404 (all 20+ client call sites, FetchBasePathShim), API shape mismatch, React key crash on object tags, join-object tags rendering JSON, **Prisma schema drift in the NL executors** (tenant scoping + removed isLead field â€” summarize/list commands 500d in prod), and a **MOCK_TENANT_ID split universe** (UI vs engine disagreed on the same data; contacts route now session-scoped, verified UI 15 == engine 15).
- **Prod-mode verification**: all demo commands 200 in 24â€“69ms (vs 3.6s dev); fallback deck recaptured from the production build (docs/demo-fallback/).
- **Ops lesson recorded**: backgrounded `npx` servers orphan on kill-by-pid â€” kill by PORT before trusting a build reload (a stale orphan served old code and masqueraded as an unfixed bug).
- Demo seeder (aicrm/scripts/seed-demo.mjs) idempotent + junk-purge: 15 believable contacts, 22 pending tasks, 5 properties.

## 1.3.1 - 2026-12-02 (tenant-isolation proof pack; owner rulings)

- **Owner rulings 2026-12-02**: Dan Kennedy demo Dec 4 **CONFIRMED** (Robert attending) Â· $5,000 pilot order form **APPROVED and ready** (50/50 signature/acceptance; no money-back term exists â€” keep it out of personalized forms) Â· Google sign-in approved (Gemini CLI v0.43.0 awaits its one-time interactive browser auth) Â· Lum brokerage names **PENDING** (only open owner item).
- **Tenant-isolation negative-test proof pack** (CONSENSUS_2026-12-02 build (b), the "only existential engineering item"): `docs/TENANT-BOUNDARY-MATRIX.md` (resource Ã— actor matrix, 4 named gaps) + `AngelAgent/backend/test/tenant-isolation.test.js` (8 adversarial tests vs the real server â€” auth wall, unknown-tenant rejection, notifyEmployees governance gate, per-tenant rule/workspace/meter/export separation). AngelAgent 70/70. GAP-5 found: `/api/workspace/manifest` 500s on unknown tenants (fix rides the lane that owns server.js's in-flight edits).
- **Pin chain bumped** (AngelAgent `c33ec8d` â†’ unitedcore `84a7d6a` â†’ workspace + umbrella; check-pins green on both pairs).
- **Product accountability cards** (`docs/ACCOUNTABILITY.md`): customer/buyer/problem/price/measurable objective per component; Tier-1 = AngelAgent pilot + RealEstateCRM demo asset; games feature-frozen.
- **muse dispatcher rebuilt** (`tools/muse-cdp.mjs`): the old muse-call.mjs was uncommitted tooling swept in the workspace extension rename, and the product moved freebuff.com/chat â†’ muse.ai/thread.

## 1.3.0 - 2026-12-01 (IronBeat -> AngelAgent rename completed; no-cross-domain-forwards)

- **Structural rename completed across the chain** (sibling lane `chore!` commits + pin refresh): the platform repo `robertpelloni/ironbeat` is now `UnitedBeatsLLC/AngelAgent` â€” direct + nested pins equal at `e2316d6b7`; `tools/check-pins.mjs` green on both pairs (AngelAgent, HyperNexus).
- `unitedbeats_site` pin bumped: no-cross-domain-forwards guard deployed (a United Beats domain never 301s to another one; `unitedbeats.net` stopped forwarding to `unitedbeats.org`) + domain serving matrix documented in `DEPLOY.md`.
- Release tags unblocked and created: `v1.2.1`, `v1.3.0`.

## 1.2.1 - 2026-11-30 (Control Center honesty + release process)

- Dashboard `Coordination` card now **probes Edge CDP 9222 live** (`/json/version`) â€” no more false green; council lane list updated (ChatGPT, FreeLLM/NVIDIA; Gemini retired).
- HyperNexus card now distinguishes **REST health vs the MCP stdio bridge** (`/api/mcp/status`): shows "bridge down - kernel-local inventory" honestly when the stdio bridge is pipe-closed, plus live tool/server counts and an MCP status link.
- Tooltips refreshed to current reality (kernel version read at poll time; IronBeat VM sandbox noted).
- Added **RELEASE.md** (version source, release gate with `tools/check-pins.mjs`, pin discipline, tagging, CI notes) â€” the umbrella release process the cross-model council flagged as missing.
- CHANGELOG re-ordered newest-first.

## 1.2.0 - 2026-11-30 (UnitedCore rename absorbed)

- Docs updated for the shiftbeat -> UnitedCore repo rename (service brand ShiftBeat unchanged); STRUCTURE.md records the rename with date/source.
- Added tools/check-pins.mjs + pins CI (private-submodule auth via UB_SUBMODULE_TOKEN pending Robert).
- Fixed IronBeat pin drift the checker caught (direct pin to c3655a2, UnitedCore 22eb81c).

## 1.1.0 - 2026-11-25 (dashboard + games line)

- Added `dashboard/`: single-page Control Center (value-ordered cards, tooltips, live status polling) + `tray.ps1` Windows tray controller (start/stop/quit, BelowNormal, file logs).
- Subprojects added since 1.0.0: masterbeat (v0.2.0 long notes), hyperbeat (v0.2.0 pad input), dance (v0.2.1 zone splitting).

## 1.0.0 â€” 2026-11-24 (docs-hub restructure, Robert-directed)

- Became the authoritative docs hub: `docs/BUSINESS.md` (the overall business), `docs/STRUCTURE.md` (submodule map), `docs/IDEAS.md` (idea register), `docs/PRESENTATIONS.md` (muse.ai sales assets index); historical planning docs archived verbatim in `docs/sources/` (business plan 2026-11-23, strategy 2026-10-25, umbrella v3â€“v7, rating v3).
- New hierarchy nesting: `shiftbeat` (new repo, service business) âŠƒ `ironbeat` âŠƒ `HyperNexus`; each level also a direct submodule here and in `robertpelloni/workspace`.
- Websites grouped under `websites/`: unitedbeats_site (moved), aimoneymachine_site, fwber, bobsgameweb.
- Supersedes the same-day core-only layout: HyperNexus now nests via IronBeat (Robert's explicit restructure); RealEstateCRM remains an independent repo, referenced from the docs.

## 0.1.0 â€” 2026-11-24 (initial umbrella)

- Repo created (private, UnitedBeatsLLC) with README; `unitedbeats_site`, `unitedbeats_hypernexus_gtm`, `ironbeat` added as submodules; added as `unitedbeats/` submodule to `robertpelloni/workspace`. Coordinated with muse.ai/Gemini/ChatGPT lanes via Edge CDP 9222 â€” core-only scope endorsed, pin-drift hazard flagged (workspace's direct unitedbeats_site pin already stale).
