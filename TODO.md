# United Beats — TODO.md (granular, immediate)

Short-term tasks across the umbrella. Structural milestones: `ROADMAP.md`. Per-project detail: each submodule's `TODO.md`.

## P0 — this week (Robert/Lum actions, agent-prepared)

- [ ] Robert: send the pilot order form to Hank (`unitedcore/agreements/pilot-order-form.md`) + book the decision call
- [ ] Robert/Lum: settle Executive-tier vs $5,000 multi-site → write the price book into `unitedcore/docs/`
- [ ] Lum: Mercury payout access escalation (blocks all card settlement)
- [ ] Fill Appendix A of the order form (qualified-lead definition, CRM, sources, the 5 agents)

## P1 — pilot delivery readiness (code-shaped, unblocked)

- [ ] Tenant-isolation proof pack (Postgres RLS + separate pgvector collections + audit export demo)
- [ ] Hetzner customer-tenant provisioning script (one repeatable path; dev VM stack is WSL2-side)
- [ ] Demo "magic link" (read-only live workflow walkthrough for closing calls) — small and disposable, not a product surface
- [ ] Pilot workspace checklist wired to the onboarding runbook's exit checks

## P2 — housekeeping & process

- [ ] Pins CI secret `UB_SUBMODULE_TOKEN` (Robert) → pins workflow stops skipping private submodules
- [ ] AngelAgent GitHub Actions allocation (account-level `startup_failure`, Robert)
- [ ] Muse GitHub App access for Bobbi's lane (private org repos 404 lane-side)
- [ ] Print the physical binder (Pavement Binder v5 is imported in `unitedcore/docs/assets/`)
- [ ] beatoraja binary timing diff for MasterBeat (needs a Java toolchain session)
- [ ] `.net` content decision (real page vs park/redirect — one-primary-domain debate)

## Standing hygiene (every session)

- [ ] Run `node tools/verify-all.mjs` before any umbrella tag; keep `docs/STATUS.md` counts fresh
- [ ] Keep pins equal (nested == direct); bump one commit per parent after every source change
- [ ] Path-limited commits whenever `git status` shows another lane's staged work
- [ ] Update `HANDOFF.md` per session; `CHANGELOG.md` newest-first with the `VERSION.md` string
- [ ] Never a false green (or false red) in any status UI; tooltips on non-obvious elements
