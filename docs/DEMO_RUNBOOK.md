# Demo-Day Runbook — Friday 2026-12-04 (Dan Kennedy session)

*Companion to `docs/DEMO_STORY_2026-12-04.md` (the beats) and `docs/OFFER_ONE_PAGER.md`
(the close). This is the machine side: do these in order and the software will not be the
thing that goes wrong. Target: 10 minutes of setup before guests arrive.*

## T-60min: pre-flight (the demo machine)

1. **Start the CRM (production build, not dev) and run the pre-flight:**
   ```bash
   cd workspace/unitedcore/aicrm
   npx next build            # ~60s; if it fails, see "recovery" (step 3)
   npx next start -p 3010    # ready in ~3s
   node scripts/demo-prewarm.mjs    # ONE command: resets data, warms routes, checks the beats
   ```
   The prewarm ends in a verdict: **GO (7/7)** or **NO-GO with a fix list**. Treat
   anything less than GO as "start the failure drill now, not mid-demo".
   ⚠ **Build once on a quiet machine.** Concurrent builds in this checkout race
   webpack's cache and corrupt `.next` (seen 2026-12-03: missing route chunks,
   phantom 500s). If anything about the build output looks odd, archive `.next`
   and rebuild before trusting it.
   ⚠ **Kill by PORT first if anything already listens there** (a stale orphan will
   silently serve old code — happened during rehearsal):
   ```bash
   netstat -ano | grep ":3010" | grep LISTENING   # then taskkill /PID <pid> /F
   ```
2. **Reset is already done by the prewarm** (idempotent seeder inside it). If you want
   to run it alone: `node scripts/seed-demo.mjs http://localhost:3010/aicrm` — expect
   `VERIFY: contacts now: 17`.
3. **Pre-warm the routes** (kill first-compile cold latency): open
   `http://localhost:3010/aicrm/login` in the demo browser, log in
   (`demo@aicrm.com` / `demo-password`), and click through Contacts once.
4. **Verify the numbers agree** (the "it's real" tell):
   - Contacts page shows **(15)**;
   - run `summarize my brokerage` in the HyperNexus tab → "15 contacts".
5. **Open the fallback deck**: `docs/demo-fallback/*.png` in an image viewer, behind the
   browser window (Cmd-Tab ready). Printed `OFFER_ONE_PAGER.md` in your hand.

## T-5min: stage set

- Browser on `http://localhost:3010/aicrm/` (logged in), HyperNexus tab visible.
- Screen brightness up; notifications OFF; power ON.
- One rule taped to the monitor: **never debug live — fall back to the slide, keep the story.**

## During: the beats (see DEMO_STORY for the script)

| Beat | On screen | If it breaks |
|---|---|---|
| 2 The moment | New Contact form → create the lead | fallback slide 03-contacts |
| 3 The follow-up | HyperNexus tab: type `create a task to call John about the offer` (60ms, keyless) | fallback slide 02-console |
| 4 The booking | Task appears in the list / pipeline moves | tell the story over slide 03 |
| 5 The owner's view | `summarize my brokerage` → the numbers | read them from the slide |
| 6 The proof | the activity/task history is the log | "this ran by itself" line |
| 7 The ask | the printed one-pager, in their hands | — (paper never crashes) |

## Recovery procedures (in order of escalation)

1. **Page shows an error** → hard-refresh once (Ctrl+Shift+R). If still: slide, story, move on.
2. **Server wedged** → kill by port (above), restart `npx next start -p 3010`, re-login. ~15s.
3. **Routes 500 with "Cannot find module … route" or `__webpack_modules__` errors** →
   **another build was running concurrently** (shared checkout: webpack's cache races and
   corrupts `.next`). Move `.next` aside (e.g. `.next.broken-<time>`), rebuild ONCE when the
   machine is quiet. If pressed for time, skip to step 4.
4. **Build is broken** → `npx next dev -p 3010` (dev mode works, just slower — audiences
   don't know the difference; the NL moment is still sub-4s).
5. **Machine dead** → slides + one-pager. The story survives without the screen; the
   offer survives without the story. The close is the only part that must happen live.

## Post-demo (30 min, still warm)

- **Debrief 2026-12-07 (logged):** outcome MIXED; room = Dan Kennedy, Sherry, Robert, Lum. The wall was AI fear ("don't understand AI, scared of it") + "do I need this?" + timing — price never surfaced. **Standing rule for the next demo: open with the fear-rebuttal (beat 0) before anything technical appears.** Full debrief + offer-gating note in `DEMO_STORY_2026-12-04.md`.
- Note every stumble + what the room reacted to → back into DEMO_STORY for the next one.
- If a name/lead came up: put it in the CRM live in front of them (the best possible demo).
- Log the outcome (signature / follow-up date / no) in the pipeline — the December
  objective counts only purchases that onboard and use.
