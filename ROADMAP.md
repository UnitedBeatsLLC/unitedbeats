# United Beats — ROADMAP.md (structural milestones)

Long-term structural plans for the umbrella. Granular work lives in `TODO.md`; the business in `docs/BUSINESS.md`; per-project roadmaps in each submodule.

## Now — Signature Sprint (Dec 1 → Dec 14, 2026)

The window ends with $0 collected. Everything bends toward **one signed pilot and one paid invoice**.

- [ ] **Hank / Excel Legacy decision** — the one-page order form out (`unitedcore/agreements/pilot-order-form.md`), 5-business-day decision date, fallback prospect queued
- [ ] Resolve pricing conflict (Executive tier vs $5,000 multi-site) → one price book
- [ ] Mercury payout access cleared; Stripe destination verified (cash can actually land)
- [ ] Founder cadence: outbound blocks daily; scoreboard (`dashboard/index.html` §4) updated weekly

## Next — Pilot delivery, repeatable (Dec → Jan)

- [ ] Pilot 1 runs the full 14-day shape from `unitedcore/onboarding/pilot-onboarding-runbook.md` (consult → setup → Shadow Week → live)
- [ ] Tenant-isolation proof pack for buyers: "your data never touches tenant B" (row-level security, separate pgvector collections, audit export)
- [ ] Hosting/deployment path for a clean customer tenant on Hetzner (one repeatable script; the WSL2 VM stack is dev-side)
- [ ] Delivery checklist + printable Shadow Week leave-behind already shipped → iterate from real pilot use

## Then — Second vertical + evidence loop (Q1)

- [ ] RealEstateCRM packaged as the next vertical from Pilot 1 learnings
- [ ] Case study with numbers from the pilot (the only marketing that matters after signature)
- [ ] Weekly operating rhythm automated: pipeline digest (scoreboard numbers → a single summary), CI health, service availability, backup status

## Structural, longer horizon

- [ ] **GameCo split** (council proposal, Robert-decision): MasterBeat/HyperBeat/DANCE under a separate entity for IP/cadence isolation — parked while B2B proves out
- [ ] `.net` real content (placeholder live 2026-12-01) or park/redirect per the one-primary-domain debate (owner call)
- [ ] Council UI + multi-model council as a sellable AngelAgent feature (today it is an internal practice)
- [ ] Tenant marketplace: businesses publishing scoped role-agent templates (post-pilot)
- [ ] Course-ification of the ShiftBeat/UnitedCore delivery method (the gods'-eye-view slot)

## Non-goals while the sprint runs

No new platform features (council-unanimous), no game feature work beyond maintenance, no new repos/renames, no marketing-site rebuilds. Bug fixes, delivery defects, and security always excepted.
