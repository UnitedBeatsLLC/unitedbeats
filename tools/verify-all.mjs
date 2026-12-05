#!/usr/bin/env node
// verify-all — one command to verify the entire umbrella honestly.
// Runs the pin-equality gate plus every subproject's own test gate and prints
// a single table. Exit 0 = all green. This is the command the continuous
// automation loop and the docs/STATUS.md audit both run.
//
// Usage:
//   node tools/verify-all.mjs          # everything (AngelAgent backend gate included)
//   node tools/verify-all.mjs --fast   # skip AngelAgent's full backend gate (~1 min)
import { execFileSync, spawnSync } from "node:child_process";
import { existsSync } from "node:fs";

const fast = process.argv.includes("--fast");
const rows = [];
let failed = false;

function run(name, cmd, args, cwd) {
	if (!existsSync(cwd)) {
		rows.push([name, "SKIP", "not initialized (init on demand)"]);
		return;
	}
	// shell:true on Windows so npm.cmd shims resolve (spawnSync without a shell
	// cannot execute .cmd — caught by the first full run of this tool).
	const r = spawnSync(cmd, args, {
		cwd,
		encoding: "utf8",
		timeout: 600000,
		shell: process.platform === "win32",
	});
	const out = (r.stdout || "") + (r.stderr || "");
	const m = out.match(/# pass (\d+)[\s\S]*?# fail (\d+)/); // node:test summary
	const v = out.match(/tests=(\d+) pass=(\d+) fail=(\d+)/); // AngelAgent verify.mjs
	if (r.status === 0) {
		rows.push([
			name,
			"OK",
			m
				? `${m[1]} pass / ${m[2]} fail`
				: v
					? `${v[2]} pass / ${v[3]} fail`
					: "exit 0",
		]);
	} else {
		failed = true;
		rows.push([
			name,
			"FAIL",
			`exit ${r.status}` + (r.error ? ` ${r.error.message}` : ""),
		]);
		console.error(out.split("\n").slice(-12).join("\n"));
	}
}

// 1. Pin equality (the release gate) — read inline so its OK/DRIFT lines land in the table.
try {
	const out = execFileSync(process.execPath, ["tools/check-pins.mjs"], {
		encoding: "utf8",
	});
	for (const line of out.trim().split("\n")) {
		const m = line.match(/^OK\s+(\S+):/);
		if (m)
			rows.push([`pins:${m[1]}`, "OK", line.split("@")[1]?.trim() || "equal"]);
		else rows.push(["pins", "OK", line]);
	}
} catch (e) {
	failed = true;
	rows.push([
		"pins",
		"FAIL",
		(e.stdout || e.stderr || "").trim().split("\n")[0] || "drift",
	]);
}

// 2. Game suites (zero-dependency, fast).
run("MasterBeat", "npm", ["test"], "masterbeat/game");
run("HyperBeat", "npm", ["test"], "hyperbeat/game");
run("DANCE", "npm", ["test"], "dance/game");

// 3. Platform backend gate (slower — the real proof).
if (fast) rows.push(["AngelAgent", "SKIP", "--fast"]);
else run("AngelAgent", "npm", ["run", "verify"], "AngelAgent");

const w1 = Math.max(...rows.map((r) => r[0].length)) + 2;
console.log(
	"\nUNITED BEATS — FULL VERIFY (" +
		new Date().toISOString().slice(0, 16) +
		"Z)" +
		(fast ? " [fast]" : ""),
);
for (const [n, s, d] of rows)
	console.log("  " + n.padEnd(w1) + s.padEnd(6) + d);
console.log(
	failed
		? "\nRESULT: FAIL — fix before tagging (RELEASE.md gate)"
		: "\nRESULT: ALL GREEN",
);
process.exit(failed ? 1 : 0);
