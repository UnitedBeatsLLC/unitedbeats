# Demo Story — Dan Kennedy session, Fri Dec 4

*Prepared for the Thu Dec 3 walkthrough with Robert (the "tutoring session"). This doc is
the rehearsal artifact: we walk these beats live, kill what's weak, and Friday becomes
muscle memory. Consensus rule: **show a customer problem solved, not an architectural
tour.** Truth discipline: anything marked ⚠ is unverified and must be confirmed before Friday.*

## The one-sentence story
>
> "A broker loses deals because nobody follows up fast enough — and we show the follow-up
> happening, booked, and on the owner's dashboard, live, while we watch."

## Audience read (Dan Kennedy room)

Principals who buy **outcomes**, not platforms. They are allergic to "AI" as a buzzword and
allergic to demos that show menus. What lands: **one painful, expensive moment in their
business → the moment being handled → the number that improves.**

## The 7 beats (target: 10 minutes, live)

| # | Beat | What they see | What it proves |
|---|---|---|---|
| 1 | **The pain** (60s, talk only) | "Your best lead calls at 7pm. Nobody answers until Tuesday. That lead is gone." | We understand their world |
| 2 | **The moment** (live) | A lead comes in (real form/real data — the brokerage demo asset in RealEstateCRM) | This is real software, not slides |
| 3 | **The follow-up** (live) | The agent responds instantly in the right voice, qualifies, offers times | Speed + quality they can't staff |
| 4 | **The booking** (live) | Appointment lands on the agent's calendar / pipeline | The outcome, not the chat |
| 5 | **The owner's view** (live) | Dashboard: pipeline value, response time, what the AI handled | Control + visibility — the "I could run my office on this" moment |
| 6 | **The proof** (30s) | "This ran on its own this week — here's the log" (tenant-zero dry-run evidence) | It's not a staged puppet |
| 7 | **The ask** (60s) | The Founding Pilot offer, in their numbers, one page | A close, not a takeaway |

## The offer at the end (approved 2026-12-02)

- **Founding Pilot: $500 setup + $500/mo** — or the **$5,000 fixed pilot order form**
  (50% signature / 50% on acceptance-test pass; no recurring, no auto-renewal).
- One page. Signable. No money-back language (never a Robert decision — keep it out).
- Consult ($150) as the smallest yes for anyone not ready for the pilot.

## The stage — VERIFIED 2026-12-02 (aicrm / RealEstateCRM, the demo asset)

- **Entry: `http://<host>/aicrm/login`** — auth-gated console (API returns clean 401 JSON). Login page verified rendering (form + password field).
- **Demo login exists**: `demo@aicrm.com` / `demo-password` (aicrm HANDOFF). 
- **Boots in ~5.6s, SQLite zero-config** (no Postgres needed for the demo machine).
- **Beat map (the one workflow)**: beat 2 = create the lead in the console · beat 3 = type the natural-language command in the HyperNexus tab ("create a task to call John about the offer") and watch it execute · beat 4 = task + pipeline stage move · beat 5 = `summarize_brokerage` + pipeline view · beat 6 = the same actions in the activity log.
- **⚠ GOTCHA (costs 2 minutes if unknown): the app lives under `/aicrm/`** (basePath behind nginx). A demo URL without the prefix 404s — the demo machine bookmark must be the full path.
- NL orchestration + MCP tools (`list_contacts`, `update_lead_stage`, `create_task`, `summarize_brokerage`…) are the substance behind the "it just did that by itself" moment.

## Verified in PRODUCTION mode (2026-12-03)

The whole demo flow now runs on the production build (not `next dev`): beat-3 NL commands execute in **24–69ms** (vs 3.6s dev). Bug chain found + fixed by rehearsing prod end-to-end: stale-prisma executors (tenant scoping + removed `isLead` field), a **MOCK_TENANT_ID split universe** (UI and NL engine disagreed on the same data — now both session-scoped and verified agreeing: 15 = 15), and an orphaned stale server serving old builds (lesson: kill by PORT, not by npm pid). Reseeded: 15 contacts, 22 pending tasks, 5 properties.

## ⚠ Verify before Friday (the checklist)

- [x] **Masked faults RESOLVED with evidence (2026-12-02)**: CORS — disproven, 3/3 probes pass on the deployed surface (tools/cors-probe.mjs). MCP stdio pipe-closed — manual repro passes on the rebuilt kernel exe (2026-12-03 01:28 build, initialize handled, exit 0); the demo path never touches stdio anyway (aicrm MCP is HTTP POST /api/mcp). Recovery if any console hiccups: fall back to slides, never debug live.
- [x] **Demo data seeded** (2026-12-02, `aicrm/scripts/seed-demo.mjs`): 10 believable NJ brokerage contacts + 12 dated tasks; old test junk purged (exact-match deletes). Re-runnable: run it on the demo machine before doors open for a known-good reset.
- [ ] Dashboard opens clean on the demo machine (1.18s cold root was verified 2026-12-02)
- [x] **Fallback deck captured from the REAL system** (`docs/demo-fallback/` + `tools/demo-screenshots.mjs`): login, Model Manager/BYOK console, and the full seeded contacts pipeline — verified pixel-by-pixel, which is how four stacked UI bugs got found and fixed before Friday (basePath fetch 404, API shape mismatch, React key crash on object tags, join-object tags rendering raw JSON).
- [ ] The one-page offer printed/handout-ready
- [ ] Nothing on screen shows internal names (lane codenames, repo names, model names)

## Failure drill (5 min in the walkthrough)

The demo must survive: network drop, slow AI response, wrong page open.
Rule: **never debug live** — switch to the fallback slide, tell the story, move to the ask.
The story is the product; the screen is the illustration.

## Session agenda (30 min, Thu Dec 3)

1. Pick/kill the one workflow (5) — whatever is most reliably live beats whatever is flashiest
2. Walk the 7 beats on the real system (15) — Robert marks the weak beats
3. Failure drill + the ask, out loud (5)
4. Decisions needed before Friday (5)

## What "good" looks like Friday

A principal says: *"Wait — it just did that by itself?"* — and then hears the price without
flinching. Everything above exists to engineer those two moments.

## Debrief — what actually happened (recorded 2026-12-07)

- **Outcome: MIXED.** Room: **Dan Kennedy, Sherry, Robert, Lum** (+ prospects). One follow-up is expected and owed — the message is drafted and awaiting Robert's word to send.
- **The wall was fear, not money.** Objections in the room's own words: **"do I need this?", "don't understand AI", "scared of it"**, plus timing. Price never came up. The audience-read above called "allergic to AI as a buzzword" — reality was stronger: genuine apprehension. Allergic can be won with a clever line; scared must be won with safety.
- **Standing lesson for the next demo (BEAT 0):** open with the fear-rebuttal BEFORE any feature appears — "nothing to understand, nothing to be scared of; you never touch the AI, you just see the work already done." Then the pain beat, then the beats. Address "do I need this" in outcome language only (busywork handled, leads answered), never in feature language.
- **Offer gating (post-debrief):** the $5,000 pilot form stays in the pocket until the room feels safe — reassurance first, the ask only after the fear is down. Timing objection gets a graceful "after the holidays" door that keeps the thread alive.
