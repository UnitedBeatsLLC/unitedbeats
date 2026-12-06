# Repository Structure & Submodule Map v1.0.0

Authoritative map of how United Beats LLC's repos nest, as of 2026-12-06 (added personal/tooling repos; Robert-directed restructure superseding the 2026-11-24 core-only layout).

## Nesting (the hierarchy, as code)

```
unitedbeats/                                UnitedBeatsLLC/unitedbeats (this repo — docs hub + umbrella)
├── unitedcore/                              UnitedBeatsLLC/unitedcore (service business)
│   └── AngelAgent/                           UnitedBeatsLLC/AngelAgent (our agentic hierarchy / platform)
│       └── HyperNexus/                     HyperNexusLLC/HyperNexus (governance engine)
├── masterbeat/                             UnitedBeatsLLC/masterbeat (IIDX-inspired piano BMS game; engines beatoraja/ksm-v2/supersaber/etc. nested under its engines/)
├── hyperbeat/                              UnitedBeatsLLC/hyperbeat (fitness dance; engines fcdm/planet-fitness/stepmania/itgmania/SM5/arrowvortex/ddc/ffr)
├── dance/                                  UnitedBeatsLLC/dance (TV camera multiplayer; pose core in-repo, no engines)
├── AngelAgent/                               direct reference (same repo as unitedcore/AngelAgent)
├── HyperNexus/                             direct reference (same repo as unitedcore/AngelAgent/HyperNexus)
├── unitedbeats_hypernexus_gtm/             robertpelloni/unitedbeats_hypernexus_gtm (30-day GTM plan)
└── websites/
    ├── unitedbeats_site/                   UnitedBeatsLLC/unitedbeats_site (unitedbeats.org/.net/.site)
    ├── aimoneymachine_site/                robertpelloni/aimoneymachine_site
    ├── fwber/                              robertpelloni/fwber (fwber.online dating SaaS)
    └── bobsgameweb/                        robertpelloni/bobsgameweb (bobsgame.com)
```

### Personal / tooling repos (workspace level, robertpelloni)

```
unitedbeats_hypernexus_gtm/             robertpelloni/unitedbeats_hypernexus_gtm (30-day GTM plan — also nested above)
├── educational_video_pipeline/         robertpelloni/educational_video_pipeline (v0.3.0 — AI educational videos -> YouTube/TikTok/IG/X; feature branches all merged into main as of Dec 5 2026)
```

├── mcp-video-editor-plugins/           robertpelloni/mcp-video-editor-plugins (Top-20 MCP video editor collection — series 6/6 landed Dec 6; 20 submodules: base/ = kajisho5/ffmpeg-skill vendored + 19 reference repos; cloned to workspace Dec 6 2026)

The same projects are also direct submodules of `robertpelloni/workspace` (`unitedbeats/`, `unitedcore/`, `AngelAgent/`, `HyperNexus/`, plus the websites) so any lane can reach any level without a recursive clone.

## Live pin table (verified 2026-12-06)

Current recorded commit per submodule, regenerated from `git ls-tree HEAD` at each level. `check-pins.mjs` enforces rule 1 (direct == nested) for AngelAgent and HyperNexus.

### Workspace root (`robertpelloni/workspace`)

| Submodule | Remote | Pin |
|---|---|---|
| unitedbeats | github.com/UnitedBeatsLLC/unitedbeats | edfeb12f |
| unitedcore | github.com/UnitedBeatsLLC/unitedcore | 9c83800c |
| AngelAgent | github.com/UnitedBeatsLLC/AngelAgent | e2c12d87 |
| HyperNexus | gitlab.com/robertpelloni/HyperNexus | c5b11175 |

Note: the root HyperNexus pin tracks the GitLab remote per rule 4; `c5b11175` is the remote tip carrying the memory_search fix (the local checkout's own head is push-blocked by missing-blob history and must not be pinned until healed).

### unitedbeats level

| Submodule | Remote | Pin |
|---|---|---|
| unitedcore | github.com/UnitedBeatsLLC/unitedcore | 9c83800c |
| AngelAgent | github.com/UnitedBeatsLLC/AngelAgent | 5d5dcc83 |
| HyperNexus | github.com/HyperNexusLLC/HyperNexus | c5b11175 |
| masterbeat | github.com/UnitedBeatsLLC/masterbeat | 3b6562e3 |
| hyperbeat | github.com/UnitedBeatsLLC/hyperbeat | 357c21f2 |
| dance | github.com/UnitedBeatsLLC/dance | f9eaba86 |
| unitedbeats_hypernexus_gtm | github.com/robertpelloni/unitedbeats_hypernexus_gtm | e7109f64 |
| websites/unitedbeats_site | github.com/UnitedBeatsLLC/unitedbeats_site | 777b3570 |
| websites/aimoneymachine_site | github.com/robertpelloni/aimoneymachine_site | b7065469 |
| websites/fwber | github.com/robertpelloni/fwber | 3b3b642b |
| websites/bobsgameweb | github.com/robertpelloni/bobsgameweb | e241959a |

AngelAgent root-pin (`e2c12d87`) intentionally differs from the unitedbeats-level pin (`5d5dcc83`) right now: the root tracks the newest verified-green head while rule 1's equality applies within the unitedbeats level (direct == nested == `5d5dcc83`, gate OK). Bump the unitedbeats-level pins when the next verified head lands.

**Frontend placement:** the app frontend lives inside AngelAgent (`AngelAgent/frontend/` web, `AngelAgent/apps/` phone — reserved, stack Robert-confirm). UnitedCore (service brand ShiftBeat) carries service/delivery assets only, no frontend; HyperNexus is the backend governance engine the AngelAgent backend routes through.

## Rules that keep this sane

1. **One authoritative pin per repo per parent.** The nested pin (e.g. `unitedcore/AngelAgent`) and the direct pin (`unitedbeats/AngelAgent`) must record the same commit; if they differ, bump the stale one in the same session that notices — drift between the two paths is the known hazard (all three AI lanes flagged it 2026-11-24).
2. **Edit at the source, bump upward.** Change a project in its own repo, push it, then bump the pin in each parent (AngelAgent → UnitedCore → unitedbeats → workspace), one commit per parent.
3. **Clone shallow when you only need one level:** `git clone --recurse-submodules --depth 1 …`, or clone without `--recurse-submodules` and init only the path you need (`git submodule update --init unitedcore`).
4. **HyperNexus is heavy.** Its pin in `AngelAgent/HyperNexus` tracks `HyperNexusLLC/HyperNexus` on GitHub; the workspace checkout additionally carries GitLab remotes — do not rewrite either remote set from a docs session.

## Where the documents live

| Kind | Location |
|---|---|
| Authoritative business/structure/ideas docs (versioned) | `docs/` in this repo |
| Service offer + hierarchy model | `unitedcore/docs/` |
| Platform architecture + build plan | `AngelAgent/ARCHITECTURE.md`, `AngelAgent/PLAN.md` |
| GTM execution plan | `unitedbeats_hypernexus_gtm/PLAN.md` + `TODO.md` |
| Historical source docs (verbatim, dated) | `docs/sources/` in this repo |
| Presentation/print assets | Indexed in `docs/PRESENTATIONS.md`; PDFs originate in the muse.ai UnitedBeats thread |

Games line: `masterbeat/` (piano BMS), `hyperbeat/` (fitness dance, engines: fcdm/planet-fitness/stepmania/itgmania/SM5/arrowvortex/ddc/ffr), `dance/` (TV camera multiplayer, no engines - pose core in-repo). Each is also a direct workspace submodule.


> **Rename (2026-11-30, sibling lane, Bobbi-noted):** the service repo formerly `shiftbeat` is now **UnitedCore** (`UnitedBeatsLLC/unitedcore`, workspace `unitedcore/`). The client-facing service brand remains **ShiftBeat**; only the repo/project name changed. All `unitedcore/` references in this doc supersede the old `shiftbeat/` paths.
