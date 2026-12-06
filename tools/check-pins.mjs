#!/usr/bin/env node
// Pin-equality check (docs/STRUCTURE.md rule 1): the nested pin and the direct
// pin for the same repo must record the same commit, or the two checkout paths
// silently test different code. Run from the unitedbeats repo root; requires
// unitedcore/ and AngelAgent/ submodules initialized (post-rename paths; shiftbeat -> unitedcore Nov 2026) (depth 1 is enough).
// Exit 0 = equal, 1 = drift (with a human-readable diff), 2 = setup error.
import { execFileSync } from "node:child_process";

function gitlink(cwd, path) {
	try {
		const out = execFileSync("git", ["-C", cwd, "ls-tree", "HEAD", path], {
			encoding: "utf8",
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
process.exit(failed ? 1 : 0);
