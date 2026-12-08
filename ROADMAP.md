# United Beats — ROADMAP.md (structural milestones)

Long-term structural plans for the umbrella. Granular work lives in `TODO.md`; the business in `docs/BUSINESS.md`; per-project roadmaps in each submodule.

## Now — Activation Sprint (Dec 1 → Dec 14, 2026)

**Corrected map (Robert's ground truth via muse ratification 2026-12-01): Hank is off the table ("don't bother Hank anymore"). The pipeline is Lum's brokerage names + the Dan Kennedy demo (Fri Dec 4).** Multi-model consensus (ChatGPT + Gemini + Nemotron + Bobbi + the pi lane): 14-day sprint = first-yes-survivable work only; total non-pilot blackout otherwise.

- [x] **Dan Kennedy demo (Fri Dec 4) — DONE; debrief received 2026-12-07 (MIXED)** — the wall was AI fear ("scared of it", "do I need this?") + a timing objection; **price never surfaced** (good sign for the offer). Beat-0 fear-rebuttal rule now in the demo kit (safety before any feature) + offer gating ($5k form pocketed until the room feels safe). New gate: the Dan & Sherry follow-up — drafted, held for Robert's word (channel: email vs text).
- [ ] **Lum's brokerage names** — the replacement pipeline; the real gate (zero names = zero prospects)
- [ ] Owner queue as ONE doc: demo readiness + Lum's names + T1 keys + ContentPlanner login decision + pricing-as-confirmation of Lum's Nov 24 tiers
- [x] Mercury rail live (Stripe→Mercury linked Nov 29, automatic payouts); remaining: Robert's $1 test charge to prove settlement timing end-to-end
- [ ] Founder cadence: outbound blocks daily; scoreboard (`dashboard/index.html` §4) updated weekly

## Next — Pilot delivery, repeatable (Dec → Jan)

- [ ] **Tenant-zero dry run** of the pilot workflow against prod — timed, with a written breakage list (the top "first-yes-survivable" work item per consensus)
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
