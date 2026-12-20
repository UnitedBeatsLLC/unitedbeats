#!/usr/bin/env node
// Pin-equality check (docs/STRUCTURE.md rule 1): the nested pin and the direct
// pin for the same repo must record the same commit, or the two checkout paths
// silently test different code. Run from the unitedbeats repo root; requires
// unitedcore/ and AngelAgent/ submodules initialized (post-rename paths; shiftbeat -> unitedcore Nov 2026) (depth 1 is enough).
// Exit 0 = equal, 1 = drift (with a human-readable diff), 2 = setup error.
import { execFileSync } from "node:child_process";
import { existsSync } from "node:fs";

function gitlink(cwd, path) {
	try {
		const out = execFileSync("git", ["-C", cwd, "ls-tree", "HEAD", path], {
			encoding: "utf8",
			timeout: 8000,
		}).trim();
		const m = out.match(/^160000 commit ([0-9a-f]{40})\t/);
		return m ? m[1] : null;
	} catch {
		return null;
	}
}

const pairs = [
	{
		repo: "AngelAgent",
		direct: gitlink(".", "AngelAgent"),
		nested: gitlink("unitedcore", "AngelAgent"),
		nestedWhere: "unitedcore/AngelAgent",
	},
	{
		repo: "HyperNexus",
		direct: gitlink(".", "HyperNexus"),
		nested: gitlink("AngelAgent", "HyperNexus"),
		nestedWhere: "AngelAgent/HyperNexus",
	},
];

let failed = false;
// Hard deadline for the WARN-only health/sweep layer (2026-12-19): these must
// never block the pin gate. Once the budget is gone, skip further treeHealth
// and keep only the pin-equality result.
const SWEEP_BUDGET_MS = 30000;
const sweepStart = Date.now();
const sweepBudgetLeft = () => Date.now() - sweepStart < SWEEP_BUDGET_MS;
for (const p of pairs) {
	if (!p.direct || !p.nested) {
		console.error(
			`SETUP ERROR: could not read ${p.repo} pins (direct=${p.direct}, nested(${p.nestedWhere})=${p.nested}). Init submodules first: git submodule update --init --depth 1 unitedcore AngelAgent`,
		);
		process.exit(2);
	}
	if (p.direct === p.nested) {
		console.log(`OK  ${p.repo}: direct == nested @ ${p.direct.slice(0, 9)}`);
	} else {
		failed = true;
		console.error(
			`DRIFT ${p.repo}: direct=${p.direct.slice(0, 9)} vs ${p.nestedWhere}=${p.nested.slice(0, 9)} - bump the stale pin in the same session (STRUCTURE.md rule 1).`,
		);
	}
}

// Checkout-currency sweep (added 2026-12-06): rule 1 keeps the two PINS equal,
// but nothing was watching pin vs the actual checkout, which is where this
// session's real drift appeared (and where root-level pins lagged behind pushed
// work). WARN-only on purpose: a submodule checkout legitimately differs from
// its pin while a lane is mid-work; the signal says "bump when verified", it
// does not fail the gate. Paths are enumerated from .gitmodules so new
// submodules are covered without editing this file.
function checkoutHead(path) {
	// Walk-up guard: git rev-parse in a plain subdirectory silently climbs to the
	// nearest parent repo and returns ITS HEAD, which made nested drift lines
	// report phantom "checkout" shas (caught live: unitedcore/aicrm showed
	// unitedcore's own HEAD). A real checkout always has .git in its root (a dir,
	// or the gitfile submodules use), so require it before trusting rev-parse.
	if (!existsSync(`${path}/.git`)) return null;
	try {
		return execFileSync("git", ["-C", path, "rev-parse", "HEAD"], {
			encoding: "utf8",
			stdio: ["ignore", "pipe", "ignore"],
			timeout: 8000,
		}).trim();
	} catch {
		return null;
	}
}

function treeHealth(label, path) {
	// Timeout every git call below: ls-tree -r on large trees (HyperNexus,
	// parent workspace) was unbounded and hung verify-all >5min (2026-12-19).
	// WARN-only health must never block the pin gate.
	const GT = 15000; // git-call timeout ms
	// Wipe detector (learned from the ddc 88ec337 incident, 2026-12-07): a sync
	// automation deleted a repo's whole remote tree down to a README stub.
	// Signature: the remote's default-branch tree carries a fraction of the
	// entries the common ancestor had. Comparing against the MERGE-BASE (not
	// local HEAD) is deliberate: a remote that is merely behind unpushed local
	// work is healthy and must not alarm, while a wiped tip drops most of the
	// ancestor's entries and must. WARN semantics - verify, don't fail.
	if (!existsSync(`${path}/.git`)) return;
	let ref = null;
	try {
		ref = execFileSync("git", ["-C", path, "symbolic-ref", "refs/remotes/origin/HEAD"], {
			encoding: "utf8",
			stdio: ["ignore", "pipe", "ignore"],
			timeout: GT,
		}).trim();
	} catch {
		/* fall through to conventional names */
	}
	if (!ref) {
		for (const fb of ["refs/remotes/origin/main", "refs/remotes/origin/master"]) {
			try {
				execFileSync("git", ["-C", path, "rev-parse", "--verify", "--quiet", fb], {
					stdio: ["ignore", "ignore", "ignore"],
					timeout: GT,
				});
				ref = fb;
				break;
			} catch {
				/* try next */
			}
		}
	}
	if (!ref) return;
	const count = (rev) =>
		execFileSync("git", ["-C", path, "ls-tree", rev, "--name-only"], {
			encoding: "utf8",
			stdio: ["ignore", "pipe", "ignore"],
			timeout: GT,
		})
			.trim()
			.split("\n").filter(Boolean).length;
	try {
		const base = execFileSync("git", ["-C", path, "merge-base", "HEAD", ref], {
			encoding: "utf8",
			stdio: ["ignore", "pipe", "ignore"],
			timeout: GT,
		}).trim();
		const baseN = count(base);
		const remoteN = count(ref);
		if (baseN >= 4 && remoteN * 2 < baseN) {
			// Tiebreaker: top-level shrink alone cannot tell a wipe from a
			// restructure (litellm collapsed 69 dirs into 13 with every file
			// still present). A wipe deletes the FILES; a restructure keeps them
			// under fewer directories. Compare recursive entry counts to split
			// the two before alarming.
			const rcount = (rev) =>
				execFileSync("git", ["-C", path, "ls-tree", "-r", rev, "--name-only"], {
					encoding: "utf8",
					stdio: ["ignore", "pipe", "ignore"],
					timeout: GT * 2, // recursive walk is the expensive one
				})
					.trim()
					.split("\n").filter(Boolean).length;
			const baseR = rcount(base);
			const remoteR = rcount(ref);
			const who = ref.replace("refs/remotes/", "");
			if (remoteR * 2 < baseR) {
				console.log(
					`WIPE-SUSPECT ${label}: ${who} has ${remoteN} top-level entries vs ${baseN} at the common ancestor AND files dropped ${remoteR} vs ${baseR} - do not merge; verify the remote first (cf. ddc 88ec337, healed e4bcdc7).`,
				);
			} else {
				console.log(
					`RESTRUCTURE-NOTE ${label}: ${who} collapsed top-level dirs (${remoteN} vs ${baseN}) but files survive (${remoteR} vs ${baseR}) - reorganization, not a wipe.`,
				);
			}
		}
	} catch {
		/* no common history or unreadable tree - skip silently */
	}
}

function currencySweep(label, repoDir, depth = 0) {
	// Depth cap: the known nesting is workspace -> unitedbeats -> unitedcore ->
	// AngelAgent (4 levels of labels); anything deeper is pathological (vendored
	// trees like jdk/llvm have no submodules, so recursion usually stops at 2).
	if (depth > 3) return;
	if (!sweepBudgetLeft()) {
		console.log(`SWEEP-BUDGET ${label}: time budget exhausted, remaining submodules skipped`);
		return;
	}
	let names;
	try {
		const out = execFileSync(
			"git",
			["-C", repoDir, "config", "-f", ".gitmodules", "--get-regexp", "submodule.*.path"],
			{ encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] },
		).trim();
		names = out.split("\n").filter(Boolean).map((l) => l.split(/\s+/)[1]);
	} catch {
		return; // no .gitmodules at this level - skip silently (e.g. deep clones)
	}
	for (const name of names) {
		if (!sweepBudgetLeft()) {
			console.log(`SWEEP-BUDGET ${label}: time budget exhausted after ${name}, remaining skipped`);
			return;
		}
		const pin = gitlink(repoDir, name);
		const head = checkoutHead(`${repoDir}/${name}`);
		if (!pin) continue;
		if (!head) {
			console.log(`SYNC ${label}/${name}: pin=${pin.slice(0, 9)} (checkout not initialized)`);
		} else if (head !== pin) {
			// Classify the drift before advising: a checkout whose HEAD is contained
			// in SOME remote-tracking ref is pushed work (pin bump is reproducible);
			// one with no remote ref containing it is local-only history - pinning
			// that would break clones (the HyperNexus push-blocked trap). Purely
			// uncommitted work never reaches rev-parse HEAD anyway.
			let origin = "LOCAL-ONLY - do not pin; push first (or the pin legitimately holds the remote tip, cf. HyperNexus)";
			try {
				const refs = execFileSync(
					"git",
					["-C", `${repoDir}/${name}`, "for-each-ref", "--contains", head, "refs/remotes/"],
					{ encoding: "utf8", timeout: 15000 },
				).trim();
				if (refs) {
					origin = `pushed (on ${refs.split("\n")[0].split(/\s+/).pop()}) - pin bump safe once verified`;
				}
			} catch {
				/* keep LOCAL-ONLY verdict */
			}
			console.log(
				`SYNC ${label}/${name}: checkout=${head.slice(0, 9)} != pin=${pin.slice(0, 9)} - ${origin}.`,
			);
		}
		// Wipe-signature check per checkout (see treeHealth) + recurse into
		// submodules inside submodules, which drift the same way and were
		// invisible to the two-level sweep (currencySweep returns silently
		// when the child has no .gitmodules).
		if (head) treeHealth(`${label}/${name}`, `${repoDir}/${name}`);
		currencySweep(`${label}/${name}`, `${repoDir}/${name}`, depth + 1);
	}
}

currencySweep("unitedbeats", ".");
treeHealth("unitedbeats", ".");
// Parent workspace level (robertpelloni/workspace) - only when we are nested
// inside it; keeps the tool working when unitedbeats is cloned standalone.
if (checkoutHead("..") && gitlink("..", "unitedbeats")) {
	currencySweep("workspace", "..");
	treeHealth("workspace", "..");
}

process.exit(failed ? 1 : 0);
