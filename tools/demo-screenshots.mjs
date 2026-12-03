// tools/demo-screenshots.mjs — capture fallback-deck screenshots of the aicrm
// demo surface via the running Microsoft Edge CDP (9222).
// WHY: the demo story's failure rule is "never debug live — switch to the
// fallback slide". This produces those slides from the REAL system so the
// fallback deck shows the same software the live demo does.
// AUTH: session cookie is obtained through the real login API and injected via
// CDP Network.setCookie — reliable where React controlled-input fiddling isn't.
import { writeFileSync, mkdirSync } from "node:fs";

const CDP = "http://127.0.0.1:9222";
const BASE = (process.argv[2] || "http://localhost:3010/aicrm").replace(/\/$/, "");
const OUT = "docs/demo-fallback";
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const cdp = (target) =>
  new Promise((resolve) => {
    const ws = new WebSocket(target.webSocketDebuggerUrl);
    let id = 0;
    const pending = new Map();
    ws.addEventListener("open", () => {
      resolve({
        send: (method, params = {}) =>
          new Promise((res) => {
            const i = ++id;
            pending.set(i, res);
            ws.send(JSON.stringify({ id: i, method, params }));
          }),
        close: () => ws.close(),
      });
    });
    ws.addEventListener("message", (e) => {
        // CDP frames can interleave non-JSON noise; a malformed frame must not
        // kill the pending-request map (pi-lens: unguarded JSON.parse).
        let m;
        try { m = JSON.parse(e.data); } catch { return; }
        if (m.id && pending.has(m.id)) { pending.get(m.id)(m.result ?? m.error); pending.delete(m.id); }
    });
  });

const open = async (url) => {
  const t = await (await fetch(`${CDP}/json/new?${url}`, { method: "PUT" })).json();
  await sleep(3500);
  return t;
};

const shot = async (conn, name) => {
  const r = await conn.send("Page.captureScreenshot", { format: "png" });
  if (r?.data) { writeFileSync(`${OUT}/${name}.png`, Buffer.from(r.data, "base64")); console.log("captured:", name); }
  else console.log("FAILED:", name, JSON.stringify(r).slice(0, 80));
};

mkdirSync(OUT, { recursive: true });

// 0. real session via the API (same flow the seeder uses)
const loginRes = await fetch(`${BASE}/api/auth/login`, {
  method: "POST",
  headers: { "content-type": "application/json" },
  body: JSON.stringify({ email: "demo@aicrm.com", password: "demo-password" }),
});
const setCookie = loginRes.headers.get("set-cookie") || "";
// Split at the FIRST "=" only — session values (JWT/base64) contain "=" and a
// naive split truncates them into an invalid cookie (caught by screenshot audit).
const pair = setCookie.split(";")[0];
const eq = pair.indexOf("=");
const cookieName = pair.slice(0, eq);
const cookieValue = pair.slice(eq + 1);
if (!cookieValue) { console.log("login failed:", loginRes.status); process.exit(1); }
console.log("session acquired via API");

// 1. login page (fallback slide 1: the entry)
const tab = await open(`${BASE}/login`);
const conn = await cdp(tab);
await shot(conn, "01-login");

// 2. inject the session cookie, land on the console
await conn.send("Network.setCookie", { name: cookieName, value: cookieValue, url: BASE });
await conn.send("Page.navigate", { url: `${BASE}/` });
await sleep(5000);
await shot(conn, "02-console");
conn.close();

// 3. contacts (the seeded pipeline) in a fresh tab with the cookie pre-set
const tab2 = await open(`${BASE}/contacts`);
const conn2 = await cdp(tab2);
await conn2.send("Network.setCookie", { name: cookieName, value: cookieValue, url: BASE });
await conn2.send("Page.navigate", { url: `${BASE}/contacts` });
await sleep(5000);
await shot(conn2, "03-contacts");
// verify it's not a 404 frame
const probe = await conn2.send("Runtime.evaluate", { expression: "document.body.innerText.slice(0,60)", returnByValue: true });
console.log("contacts page says:", String(probe?.value ?? "").slice(0, 60));
conn2.close();

console.log("fallback deck written to", OUT);
process.exit(0);
