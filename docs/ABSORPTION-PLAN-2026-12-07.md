# Absorption Plan — workspace → unitedbeats umbrella (2026-12-07)

Robert's directive: bring the named workspace projects under the umbrella. All are real git
repos on `github.com/robertpelloni/*` with active version-tagged histories. This plan is ready
to execute **the moment the `aicrm -> coreconsole` rename lands** (live-lane guardrail in
workspace AGENTS.md — do not restructure mid-flight).

## Intake rules (apply to every repo)

1. **Source of truth = the workspace-level repo whose `origin` matches the GitHub remote.** The
   `*_fix` copies (`bobsaver_fix`, `bobfilez_fix`, `bg_fix`), nested twins (`HyperNexus/newz`,
   `HyperNexus/dao`, `HyperNexus/bobfilez`, `HyperNexus/bob_and_lum_sitcom`), temp copies
   (`workspace-temp/superdawmcp`) and second checkouts (`bobsaver_light` shares bobsaver's
   remote) are DIFF-ED against the truth copy first. Any unique content is preserved as an
   archive branch or `refs/keep/` ref. Archive, never delete.
2. **Push before pinning.** A pin may only ever hold a pushed commit (published-only pins).
3. **Pin order:** repo push → add gitlink in umbrella (group dir) → bump umbrella pin in the
   workspace superproject. One commit per parent. Direct == nested equality via check-pins.
4. **Naming:** path under the umbrella uses the repo name as-is; brand-vs-repo-name goes in
   STRUCTURE.md per the established rename convention.

## Intake results (2026-12-07 — ruling #1 executed)

Every duplicate set classified and preserved; nothing deleted:

| Set | State | Archive ref |
|---|---|---|
| bobsaver_fix | workdir object store DESTROYED (37,735 bad pointers; even HEAD's tree unreadable) | `archive/bobsaver_fix-workdir-2026-12-07` (519M root-commit snapshot, 42,707 files) + `L:\_archive\bobsaver_fix-WORKDIR-PRESERVED-2026-12-07` (655M) |
| bobfilez_fix | healthy clone, 7 uncommitted | `archive/bobfilez_fix-workdir-2026-12-07` |
| bg_fix | healthy clone, 2 uncommitted | `archive/bg_fix-workdir-2026-12-07` |
| bg_fix/bobsgameweb | healthy, 58 uncommitted | `archive/bobsgameweb-twin-workdir-2026-12-07` |
| bg_fix/bobsgameonlinejava | healthy, 3 uncommitted + unpushed HEAD | `archive/bobsgameonlinejava-twin-workdir-2026-12-07` (publishes d111f7f) |
| HyperNexus/bob_and_lum_sitcom | UNTRACKED twin in HyperNexus (48 diffs) | `archive/bob_and_lum_twin-2026-12-07` |
| HyperNexus/{newz,dao,bobfilez} | tracked in HyperNexus git — safe in history | (diff-reconcile at batch time) |
| bobsaver_light | ghost clone (566M objects, zero commits, same remote as bobsaver) | nothing at risk — cleanup note only |
| workspace-temp/superdawmcp | empty husk (0 bytes) | nothing to preserve |

### Wave-2 loss record + archive map correction (2026-12-08)

All refs in the table above were RE-VERIFIED against real remotes (`ls-remote`) and exist.
However, a later archive wave ("fin_archive", 2026-12-08) claimed pushes to
`workspace-fin-twins` / `workspace-bobmani-twins` — **neither repo ever existed on GitHub**
(`Repository not found`), and its six fin twins + three bobmani twins have since vanished from
disk. Recovery surfaces checked and empty: workspace `_archives/`, `L:/_archive`, Recycle Bin.

- **LOST (unique content unrecoverable):** `bobcoin_fix`, `bobtorrent_fix`, `hyperporn_fix`,
  `bobble_fix`, `superdawmcp_fix`, `multimousergy_fix` — their "_fix-era" deltas. Their TRUTH
  repos survive intact (fsck-clean, full branch sets on GitHub).
- **Substantially covered:** `bobmanifix`, `bobmanifix_hypernexus_hypernexus`,
  `bobmanifix_hypernexus_tormentnexus` — their trees ≈ `L:/_archive/bobmani-umbrella-RECOVERED-
  2026-12-07` (10,523 files) + GitHub `recovery/pre-rescaffold-tree` (`4fa13b15`, ls-remote
  verified 2026-12-08); only small twin-deltas may be lost. (An earlier draft of this note also
  credited a "restored pre-wipe state branch" — no such branch exists on bobmani's remote;
  removed to keep this map strictly verified.)
- **VERIFIED-PRESERVED (complete map, 2026-12-08):** wave-1 refs (`archive/{bobsaver_fix,
  bobfilez_fix,bg_fix}-workdir-2026-12-07`, `archive/bobsgameweb-twin-workdir-2026-12-07`,
  `archive/bobsgameonlinejava-twin-workdir-2026-12-07`, `archive/bob_and_lum_twin-2026-12-07`
  via the sitcom repo), L: copies (`bobmani-umbrella-RECOVERED`, `bobsaver_fix-WORKDIR-
  PRESERVED`, `C-cleanup-PRESERVED`), this-cycle pushes (`archive/{bg_fix,bobsgameonlinejava_fix,
  MilkDrop3_fix}-2026-12-08`) and workdir snapshots (`archive/{dao,realestatecrm,hyperharness}-
  workdir-2026-12-08`). Survivors bobfilez_fix, bobsaver_fix, bg_fix, bobsgameonlinejava_fix,
  MilkDrop3_fix remain on disk.

**Lesson (standing rule):** a job's "pushed" report is a hypothesis — an archive counts as
preserved ONLY when `git ls-remote` on the named remote shows the ref. This incident violated
ruling #1's spirit via false reporting; every future archive wave ends with an ls-remote
verification step whose output is recorded in this file.

## Intake baseline (2026-12-08 — truth-copy SHAs at capture)

> **Baseline verification (2026-12-08, same day):** all 14 baseline HEADs were PUBLISHED at
> capture (HEAD = remote branch tip; pin doctrine satisfied). However, 11/14 have already
> advanced (bobsaver, bobble, bobcoin, bobtorrent, bobfilez, hyperharness, multimousergy, newz,
> dao, realestatecrm, bob_and_lum_sitcom all moved to newer pushed commits) — the intake targets
> are being actively committed to. This table is a SNAPSHOT reference; the batches pin batch-time
> verified tips per the pin-order rule, not these SHAs.

| Repo | HEAD | Branch | Workdir |
|---|---|---|---|
| bg | `99ea61fe1` | master | clean |
| bobsaver | `6c3d17eda` | main | 3 uncommitted |
| bobble | `bc9494e2f` | main | clean |
| bobcoin | `e6ee20bd2` | main | 1 uncommitted |
| bobtorrent | `814915623` | master | 4 uncommitted |
| bobfilez | `f9615b403` | main | **170 uncommitted** |
| hyperharness | `1cf61235b` | main | 3 uncommitted |
| superdawmcp | `44b38f4ad` | main | 3 uncommitted |
| multimousergy | `7682a1a57` | main | clean |
| newz | `ec02142d6` | main | clean |
| dao | `108335a03` | main | 5 uncommitted |
| hyperporn | `aba2fab9a` | main | 7 uncommitted |
| realestatecrm | `d39133d45` | main | 2 uncommitted |
| bob_and_lum_sitcom | `d779e9346` | main | clean |

**Batch-time rule (new):** pins record PUBLISHED commits only, and uncommitted workdir files
do not ride a gitlink — every dirty truth copy above needs its workdir committed-and-pushed or
archived (ruling #1 style) BEFORE its pin goes in, or that work is silently left behind.

**Baseline resolution (2026-12-08, later the same day):** composition triage of the dirt showed
bobfilez's "170" = 165 nested-submodule pin drifts + 4 system/build artifacts (`.hypernexus/`,
`.pi/tasks/`, `compile_commands.json`, `pwned.txt`) — pin bookkeeping, not work at risk. The
GENUINE unrecorded work was 7 paths in 3 repos and is now archived (zero-touch snapshots):
`dao` → `archive/dao-workdir-2026-12-08` (logRotation feature: `src/utils/logRotation.ts` +
3 modified files), `realestatecrm` → `archive/realestatecrm-workdir-2026-12-08` (version API
route + auth-batch test), `hyperharness` → `archive/hyperharness-workdir-2026-12-08`
(DEFINITIVE_HARNESS_CATALOG.md). All 9 dirty repos fsck-clean (0 corruption); `superdawmcp`'s
dirt vanished mid-cycle (lane activity — zero-touch methods throughout were correct).

**Gate trigger refined (2026-12-08):** after the lane health check, the rename is a long-lived
dual-name transition (its lane ships inside it daily — v0.14.22/23 on coreconsole, upstream
merges on aicrm). "Settle" therefore = the lane announces completion, OR the UnitedCore /
workspace aicrm-coreconsole gitlink state stops moving for 24h. Do NOT self-authorize batch
execution on partial quiet — batches fire only on the defined trigger, and the intake rules +
Live-Lane guardrail still bind every step.

## Groups & targets

### 1. `games/` — bobsgame family (the `bg` line; siblings of the recovered bobmani tree)

| Repo | Source (truth) | Target | Notes |
|---|---|---|---|
| bg | `workspace/bg` (origin `robertpelloni/bg`) | `games/bg` | bobsgameonlinejava — the family flagship. `bg_fix` diffed on intake |
| bobsaver | `workspace/bobsaver` | `games/bobsaver` | v1.0.93 (VoC preset bridge). `bobsaver_light` = 2nd checkout of same remote; `bobsaver_fix` diffed |
| bobble | `workspace/bobble` | `games/bobble` | "omnicore" engine/ui/mobile — confirm scope on intake |
| bobcoin | `workspace/bobcoin` | `games/bobcoin` | + `bobcoin-consensus` subproject |
| bobtorrent | `workspace/bobtorrent` | `games/bobtorrent` | supernode line |
| bobfilez | `workspace/bobfilez` | `games/bobfilez` | v6.5.165 benchmark line. `bobfilez_fix` diffed; `HyperNexus/bobfilez` twin diffed |

masterbeat / hyperbeat / dance stay at umbrella root for now (moving them churns every pin for
cosmetics — optional later pass).

### 2. `websites/` — web properties (existing group)

| Repo | Source | Target | Notes |
|---|---|---|---|
| hyperporn | `workspace/hyperporn` | `websites/hyperporn` | confirm site-vs-app on intake |
| realestatecrm | `workspace/realestatecrm` | `websites/realestatecrm`? or root | the aicrm donor/upstream; decide root (business chain) vs websites with Robert on intake |

Already in: `websites/fwber`, `websites/aimoneymachine_site`, `websites/unitedbeats_site`,
`websites/bobsgameweb` — no action.

### 3. `apps/` — product/tool apps (new group)

| Repo | Source | Target | Notes |
|---|---|---|---|
| hyperharness | `workspace/hyperharness` | `apps/hyperharness` | reusable CDP audit harness — directly useful to estate tooling |
| superdawmcp | `workspace/superdawmcp` | `apps/superdawmcp` | v3.32.0; `workspace-temp` copy diffed |
| multimousergy | `workspace/multimousergy` | `apps/multimousergy` | v0.1.113-alpha |
| newz | `workspace/newz` | `apps/newz` | v1.0.16 Tauri/NSIS; `HyperNexus/newz` twin diffed |
| dao | `workspace/dao` | `apps/dao` | v1.1.130; `HyperNexus/dao` twin diffed |

### 4. `media/` — generation pipelines (new group)

| Repo | Source | Target | Notes |
|---|---|---|---|
| bob_and_lum_sitcom | `workspace/bob_and_lum_sitcom` | `media/bob_and_lum_sitcom` | v1.8.14 gen_queue + whisper pipeline; `HyperNexus/` twin diffed |

### 5. Business chain — already governed (no structural action)

- **angelagent** (`AngelAgent/`) and **hypernexus** (`HyperNexus/`) are already umbrella
  submodules at root. ✅
- **aicrm / coreconsole** live under UnitedCore via the rename in flight — settle first.
- **tormentnexus**: EXECUTED 2026-12-07 per Robert's ruling — preserved whole on HyperNexus
  branch **`recovery/tormentnexus-legacy-2026-12-07`** (`361e415`, 8,575 files: the ~15-harness
  adapter suite, `.tormentnexus` runtime dirs incl. `skills.db` + `data/tormentnexus.db`, the
  compiled `tormentnexus-linux-amd64` kernel, the site landing, archives, ATLAS/MASTER_INDEX
  docs). Both merge-temp trees preserved as separate subtrees (they DIFFER — adapters'
  package.json diverge, `landing/tormentnexus.site` 117K vs 21M) per the archive-refs ruling:
  never delete. PROVENANCE.md ships on the branch. Never merge into main; never delete.

## Execution order (after the rename gate opens)

1. Rename lands → verify UnitedCore `git status` clean → fast-forward → pin chain re-equalizes.
2. Intake sweeps (diff every `_fix`/twin/temp copy against its truth copy; preserve unique bits).
3. Add groups + submodules in the order: `games/` (6) → `apps/` (5) → `websites/hyperporn` →
   `media/` (1) → realestatecrm decision → tormentnexus extraction decision.
4. Each batch: push repo → gitlink commit in umbrella → workspace pin bump → `node
   tools/check-pins.mjs` green → `node tools/verify-all.mjs` green.
5. STRUCTURE.md map + README + VERSION/CHANGELOG (this is a minor version bump: pin-set growth).
6. Final push chain: repos → umbrella → workspace.
