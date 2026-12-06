# Release Process — unitedbeats (umbrella)

How this repo versions and releases. The umbrella is a **docs hub + consistent pin set** — a release is a coherent snapshot of the business docs and the submodule commits they describe.

## Version source of truth

- **`VERSION.md`** — single-line current version + one-line summary. Never duplicated elsewhere.
- **`CHANGELOG.md`** — newest-first; one section per umbrella release. Bump both together in the same commit.
- Semver for the umbrella: **MINOR** for structure/doc-system changes (new submodules, renames, process changes); **PATCH** for pin bumps, doc refreshes, dashboard/tooling fixes. Subprojects version themselves independently.

## The release gate (run before tagging)

```bash
node tools/check-pins.mjs        # MUST print OK for every pair (nested == direct)
```

Plus, when touching the corresponding code:

```bash
node tools/check-tests.mjs                        # runs ALL game suites + parses results (use this)
# fallback, per repo by hand:
node --test --prefix masterbeat/game        # or: cd masterbeat/game && npm test
cd hyperbeat/game && npm test
cd dance/game && npm test
npm --prefix ../AngelAgent run verify          # from workspace: cd AngelAgent && npm run verify
```

Current verified state is recorded in `docs/STATUS.md` (audit file); refresh it when a release changes test counts or pins.

## Pin discipline (what makes a release honest)

1. **One authoritative pin per repo per parent** — nested and direct gitlinks must record the same commit (`tools/check-pins.mjs` enforces the pairs it knows).
2. **Published-only pins** — never record a submodule commit that is not on its remote (`git branch -r --contains HEAD` in the submodule). A recursive clone must be able to fetch every pin.
3. **Edit at the source, bump upward** — project repo → its parents (AngelAgent → UnitedCore → unitedbeats → workspace), one commit per parent.

## Tagging & publishing

```bash
# after VERSION.md + CHANGELOG.md are committed on main and the gate is green:
git tag v1.2.1
git push origin main v1.2.1
```

- Tag name = `v` + the umbrella VERSION.md value. Tag **only** umbrella releases here; subprojects tag their own repos.
- The commit message for the bump carries the version (e.g. `docs: v1.2.1 release — <one-line summary>`).

## CI

- **Pins CI** (`.github/workflows/`): runs `tools/check-pins.mjs` on push/PR. Private submodules need the `UB_SUBMODULE_TOKEN` repo secret (Robert item) — until then the workflow may skip private clones; local gate is authoritative.
- Per-repo suites run in their own repos' CI (games: Node 22 test suites; AngelAgent: `tools/verify.mjs backend`).

## What a release does NOT contain

- No price-bearing external asset ships without Robert's confirmation (GTM guardrail).
- No tenant data, credentials, or secrets — ever.
- No unpublished submodule pins, no broken pair-equality.
