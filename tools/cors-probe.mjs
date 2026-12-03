// CORS probe — settle the "masked CORS fault" question with evidence.
// The preflight (2026-12-02) found server.js's origin-echo looks correct but
// said "needs a failing repro before it is called fixed". This probes the real
// surface both ways: echoed origin, credentials posture, preflight, and a
// foreign origin attempt.
const BASE = process.env.PROBE_BASE || "https://unitedbeats.net";

const probe = async (label, path, opts = {}) => {
  const res = await fetch(BASE + path, { redirect: "manual", ...opts });
  const acao = res.headers.get("access-control-allow-origin");
  const vary = res.headers.get("vary");
  const acac = res.headers.get("access-control-allow-credentials");
  console.log(
    `${label}: status=${res.status} acao=${acao ?? "(none)"} vary=${vary ?? "(none)"} acac=${acac ?? "(none)"}`,
  );
  return { acao, vary, res };
};

const main = async () => {
  console.log("== CORS probe against", BASE, "==");
  // 1. simple cross-origin GET from a foreign origin — must echo THAT origin (or be refused), never '*'
  const a = await probe("foreign-origin GET /api/health", "/api/health", {
    headers: { origin: "https://evil.example" },
  });
  if (a.acao === "*") console.log("FAIL: wildcard ACAO with per-origin posture");
  else if (a.acao === "https://evil.example") console.log("PASS(asis): origin echoed (auth remains the gateway token — CORS is not auth)");
  // 2. preflight from the owner dashboard's actual origin (file:// => Origin: null)
  const b = await probe("preflight Origin:null", "/api/health", {
    method: "OPTIONS",
    headers: {
      origin: "null",
      "access-control-request-method": "GET",
      "access-control-request-headers": "content-type,authorization",
    },
  });
  if (b.res.status === 204 && b.acao === "null") console.log("PASS: dashboard (Origin: null) preflight ok");
  else console.log("CHECK: preflight result unusual — inspect");
  // 3. Vary header present (per-origin echo must vary caches on Origin)
  if ((a.vary || "").toLowerCase().includes("origin")) console.log("PASS: Vary: Origin present (cache-safe echo)");
  else console.log("FAIL: missing Vary: Origin — per-origin echo without Vary leaks across origins via caches");
};

main().catch((e) => console.log("PROBE ERROR:", e.message));
