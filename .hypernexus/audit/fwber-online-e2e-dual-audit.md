# fwber.online — Dual-Agent E2E Audit (Phase 5 Consolidated)
**Date:** Dec 5, 2026 | **Agents:** pi (local, Edge CDP :9222) + Muse.ai (internal cloud browser) | **Target:** https://fwber.online (prod)

## Coverage Matrix
| Route | Local (pi) | Muse (external) | Notes |
|---|---|---|---|
| / (landing) | PASS (200, 0.5s) | PASS | renders |
| /terms /privacy | PASS (200) | PASS | static, instant |
| /forgot-password | PASS (200) | PASS | renders |
| /contact | PASS (200) | WARN | ~2min render for Muse; header overlaps "Realtime off" @1920px (UX) |
| /safety | PASS (200) | WARN | renders but "Loading contacts/blocked users" never resolve |
| /premium | FAIL (client) | FAIL | doc 200 but app body = "v2.3.130" only; spinner >2min; TTFB 178ms, load 8.9s |
| /search | FAIL (client) | FAIL | identical: blank dark page + spinner |
| register form | not exercised | FAIL | form never renders — validation untestable |
| robots.txt /sitemap.xml | PASS | — | |

## Phase 2 Full Route Sweep (supersedes the sample table above)
Manifest extracted from fwber-frontend/app router: **161 static routes** (+ dynamic [id]/[slug]/[token] variants covered via parents). Document-level sweep (curl, parallel x10): **131 x 200**, **27 x 307**, **0 x true 404** (3 apparent 404s were Next.js route-group (protected) path extraction artifacts; corrected paths: /audio-rooms 200, /burner 200, /settings/matching 307). 307 classes: (a) protected routes -> /login (matches Bobbis narrowing: the gate is a redirect; the defect is the blank pre-redirect moment + the never-settling hydration gate on non-redirecting pages), (b) deliberate aliases (/discover -> /recommendations, /journals -> /journal, /date-ideas -> /wingman/date-ideas). Route surface is ~149 named pages incl. wingman suite, merchant/venue portals, federation settings, premium, safety — all serve; client-side hydration failures remain the only route-level failure class (see P0).

## Root-Cause Synthesis (cross-verified)
1. **P0 — app-shell hydration gate never resolves for fresh sessions.** Both independent browsers show: HTML shell + version footer render; ALL app content behind the loading/auth gate hangs forever with no error, timeout, or retry. Registration form never appears. (/premium, /search definite; /safety partial.)
2. **P0/P1 — document response latency is wildly inconsistent.** curl (no cookies, identical headers incl. full browser Accept/Sec-Fetch/br-zstd) = 200 in 0.3-0.6s every time; browsers observed 8.9s / >50s / >2min for the same URLs. Not cookies (jar empty), not compression, not headers. Likely SSR/proxy behavior under real browser connection patterns (h2/keep-alive) or intermittent backend blocking. Needs server-log correlation (fwber lane has ssh).
3. **P1 — fake auth state.** Every app page shows generic "User" avatar + "Signed in" + Log out for a session that never authenticated (Muse). Misleading UX + suggests auth context defaults instead of gating.
4. **P1 — "Realtime off" everywhere** = WebSocket never connects for fresh sessions (same gate family).
5. **P2 — /contact header overlap** "Realtime off" text at 1920px.
6. **P3 — Server banner** `nginx/1.24.0 (Ubuntu)` version disclosure (curl -I).

## Local PASS items (headers, externally visible)
HSTS preload 63072000 includeSubDomains ✓ | X-Content-Type-Options nosniff ✓ | X-Frame-Options SAMEORIGIN + CSP frame-ancestors ✓ | CSP allowlist (Stripe/DiceBear/Sentry/WebSocket/Nominatim) ✓ with known `'unsafe-eval' 'unsafe-inline'` in script-src (P2, Next.js trade-off) | zero localhost/127.0.0.1 hardcoding in served HTML + 3 JS chunks ✓

## Prioritized Fix Plan (for FWBer lane)
- **P0:** name the never-resolving request behind the hydration gate — repro: DevTools Network on fwber.online/premium with a fresh profile; likely one auth/context fetch without settle handler. Fix = settle/timeout the gate + render error state instead of infinite spinner.
- **P0/P1:** correlate slow document responses with server access logs (client IP, request time) to find the SSR/proxy stall; browsers vs curl discrepancy is the key.
- **P1:** gate the "Signed in" UI on real session resolution (default = signed-out); connect or consciously degrade Realtime with a clear indicator.
- **P2:** /contact header overlap fix; reduce script-src unsafe-* (nonce-based CSP) when convenient.
- **P3:** `server_tokens off` in nginx.

## Test safety
All tests non-destructive: no accounts created, no logins attempted, no billing touched. Dedicated audit tab used per directive.
