#!/usr/bin/env node
// check-tests.mjs — run every game suite and parse the result robustly.
//
// WHY THIS EXISTS (2026-12-06): parsing `node --test` output bit this workspace
// THREE times in one sweep — the reporter format shifted TAP ("# tests 32") to
// spec ("ℹ tests 32") on Node 22->24 (the same class that broke AngelAgent's
// verify gate), and ANSI color codes silently defeat naive greps. This script is
// the single release-gate entry point: RELEASE.md's per-repo suite runs become
// one command with one honest exit code.
//
// Parser contract: strip ANSI first, then accept BOTH formats. Never trust a
// missing "fail" line as success — require an explicit pass count.

import { execFileSync } from "node:child_process";
import { existsSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");

// Only game suites today; add repos here as their test runners stabilize.
const SUITES = [
	{ name: "MasterBeat", dir: join(ROOT, "masterbeat", "game") },
	{ name: "HyperBeat", dir: join(ROOT, "hyperbeat", "game") },
	{ name: "DANCE", dir: join(ROOT, "dance", "game") },
];

// eslint-disable-next-line no-control-regex -- ANSI codes are the whole point
const ANSI = /\u001b\[[0-9;]*m/g;

function parseCounts(raw) {
	const clean = raw.replace(ANSI, "");
	const grab = (key) => {
		// TAP: "# tests 32" — spec: "ℹ tests 32" — tolerate either leader.
		const m = clean.match(new RegExp(`^[^a-zA-Z0-9]*${key}\\s+(\\d+)$`, "m"));
		return m ? Number(m[1]) : null;
	};
	return { tests: grab("tests"), pass: grab("pass"), fail: grab("fail") };
}

let failures = 0;
for (const s of SUITES) {
	if (!existsSync(s.dir)) {
		console.log(`FAIL ${s.name}: directory missing (${s.dir})`);
		failures++;
		continue;
	}
	let raw = "";
	// Windows: npm is npm.cmd — a bare "npm" spawn resolves to ENOENT even though
	// a shell would find it. And since the CVE-2024-27980 fix, spawning a .cmd
	// without shell:true fails EINVAL. Args here are a constant, so shell:true is
	// safe and is the documented way to run npm programmatically.
	const npmBin = process.platform === "win32" ? "npm.cmd" : "npm";
	try {
		// Whole command string (not an args array) — passing args with shell:true
		// trips DEP0190; both parts here are constants so concatenation is safe.
		raw = execFileSync(`${npmBin} test`, {
			cwd: s.dir,
			encoding: "utf8",
			shell: true,
			stdio: ["ignore", "pipe", "pipe"],
			maxBuffer: 16 * 1024 * 1024,
		});
	} catch (e) {
		// Non-zero exit is the normal "tests failed" path; keep parsing stdout.
		raw = `${e.stdout ?? ""}${e.stderr ?? ""}`;
		if (!raw.trim()) {
			console.log(`FAIL ${s.name}: npm test produced no output (${e.message})`);
			failures++;
			continue;
		}
	}
	const { tests, pass, fail } = parseCounts(raw);
	// An explicit fail count > 0 is failure; a MISSING pass count is also
	// failure — we never treat "no numbers found" as green.
	if (fail === null || pass === null || tests === null || fail > 0 || pass !== tests) {
		console.log(
			`FAIL ${s.name}: tests=${tests ?? "?"} pass=${pass ?? "?"} fail=${fail ?? "?"}`,
		);
		failures++;
	} else {
		console.log(`OK   ${s.name}: ${pass}/${tests} passed`);
	}
}

if (failures > 0) {
	console.log(`\n${failures} suite(s) FAILED — do not tag.`);
	process.exit(1);
}
console.log("\nAll game suites green.");
