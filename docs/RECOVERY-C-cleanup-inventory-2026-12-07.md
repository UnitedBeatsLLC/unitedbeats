# C-cleanup archive inventory — preserved 2026-12-07

`L:\to-delete-review\C-cleanup-2026-12-05\` was a Dec-5 C-drive cleanup snapshot **staged for eventual deletion**.
It contains the only surviving copy of the old bobmani umbrella (see `RECOVERY-bobmani-2026-12-07.md`), so the whole folder was moved intact (same-drive move, nothing deleted) to:

```
L:\_archive\C-cleanup-2026-12-05-PRESERVED-2026-12-07\
```

## What it holds

Top level mirrors `C:\Users\hyper` as of 2026-12-05: **Desktop, Documents, Downloads** plus workspace content — i.e. a full profile snapshot, not just code.

Workspace repos captured **with `.git` histories** (verified 2026-12-07):

| Repo | Size | Note |
|---|---|---|
| bobsgameonlinejava | 3.9G | not in the live workspace — likely only surviving copy |
| unitedbeats | 2.2G | Dec-5 snapshot of the umbrella (live repo exists) |
| HyperNexus2old-slim | 2.1G | archived generation — not in live workspace |
| AngelAgent | 1.7G | Dec-5 snapshot (live repo exists) |
| bobsaver_fix | 1.2G | Dec-5 snapshot (live repo exists) |
| HyperNexus2old-rewritten | 363M | archived generation — not in live workspace |
| antigravity-autopilot | 267M | with git dir (objects partly outside depth-3 count) |
| odcnn | 162M | |
| bobsgameonlinejava_fix | 60M | |
| bobsaver_light | 1.1M | |

Plus, from the deep scan: `workspace/.git/modules/**` submodule stores (bobmani family: bobmania, hymnmania, pianogame, ksm-v2, beatoraja, itgmania, arrowvortex, ddc, Simply-Love-SM5) and the recovered bobmani umbrella itself (10,523 files / 57GB) now at `L:\_archive\bobmani-umbrella-RECOVERED-2026-12-07`.

## Rules of engagement

1. **Do not delete this folder.** It is the only copy of several pre-Dec-5 states (bobmani umbrella, `HyperNexus2old-*`, `bobsgameonlinejava` history).
2. Treat each repo inside as a **point-in-time snapshot** — verify against the live repo before "restoring" anything that still exists live.
3. The per-repo git histories here are the record of what the workspace looked like on Dec 5; useful for archaeology (e.g. the bobmani pin-map work drew on this era).

## Status

- [x] Rescued from deletion staging (2026-12-07)
- [x] Inventoried (this doc)
- [ ] Optional: per-repo deep comparison vs live workspace (only if a specific recovery question arises)
