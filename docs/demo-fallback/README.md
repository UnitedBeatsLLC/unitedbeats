# Demo fallback — slides & evidence (Dan Kennedy demo, Fri Dec 4)

Captured 2026-12-04 against the canonical demo state (15 contacts, seeded by
`unitedcore/aicrm/scripts/seed-demo.mjs`). Recapture any time with:

```bash
node scripts/demo-screenshots.mjs <baseUrl> <this folder>
```

## The deck slides (in story order)

| File | Slide | Shows |
|---|---|---|
| `01-login.png` | 1 | The real login page (proof the app is real software, not slides) |
| `02-console.png` | 2 | The console / BYOK vault (the "your keys, your data" beat) |
| `03-contacts.png` | 3 | The contacts roster — canonical 15. **Greg Patterson is deliberately absent**: the story lands him live at 4:00:28 via the mock MLS webhook |
| `04-hypernexus-nl.png` | 4 | The Agentic Automation Engine hero shot (the NL command dialog) |

## Evidence shots (not deck slides)

| File | What it proves |
|---|---|
| `05-beat2-form.png` | Beat 2's New Contact form filled through the real UI |
| `06-beat2-result.png` | The row landing in the list (15 → 16 contacts) — the full form path verified |

If a live beat fails mid-demo, walk the slides in order and tell the story over
them (see `docs/DEMO_RUNBOOK.md` → recovery). The slides show the same universe
the live demo starts from — they are consistent with the seeded reset by design.
