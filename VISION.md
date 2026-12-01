# United Beats LLC — Vision (v1.0, 2026-12-01)

The ultimate goal, the foundational concepts, and the standard everything ships against.

## The goal

**Governed AI operations that give a 10-person business the leverage of a 50-person one — without handing any machine the keys.** United Beats puts a business on an *agentic hierarchy*: scoped AI agents arranged like its org chart, under named-human approval, sharing one memory across phone, office PCs, and contractor lanes — and we keep it running. The scoreboard is not demos or stars: **it is a signed pilot, cash in the bank, and a client's staff trusting the machine.**

## Foundational concepts (non-negotiable)

1. **Human authority is structural, not cosmetic.** Nothing external (send / purchase / delete class) happens without a named human's yes. Every action traces to a role, a prompt version, and an approver. A human can pause, redirect, or roll back anything, at any time.
2. **Hierarchy over monolith.** Small scopes keep accountability legible. A single god-assistant collapses under a real org's permission structure — org-chart-shaped agent teams do not.
3. **Model-agnostic forever.** Any provider per tenant. We sell the platform and the outcome; we never sell a third-party model name. Public copy says "Scoped Contractor & Partner Lanes", never "minions".
4. **Tenant isolation as a promise.** Per-tenant memory, credentials, and VM boundaries. Secrets live in secret stores only — never in a repository. No cross-tenant memory, ever.
5. **The product is honest.** Dashboards never show a false green (or a false red). "Ready" internally is not evidence externally — the only proof is a buyer paying for a defined outcome on a defined timeline. Documentation is versioned and boring on purpose; claims are verified by gates (`tools/verify-all.mjs`), not prose.
6. **Domains serve themselves.** Every United Beats property serves its own content and never silently forwards to another one — visitors keep their address bar, and links do the navigating.

## User-satisfaction design

- **For the client's staff:** the tool disappears into their day — approve/deny from a phone in one tap; the agent never asks for a master password; every action reviewable after the fact.
- **For the buyer (owner):** one page to read (the order form), one binary acceptance test, a money-back line, no jargon, no auto-renewal. Trust is built by a live screen-share of the actual workflow, not a deck.
- **For players (games arm):** "the pad never lies to you" — lossless input, measured smoothness, mindless-by-design rules, no fail state at a party. Quality is proven in tests and visible FPS counters, not claimed.
- **For future maintainers (AI lanes included):** one authoritative docs hub, one pin-equality rule, one release gate, HANDOFF.md per session, and a control center that tells the truth with tooltips on everything non-obvious.

## What "highest quality" means here

A feature is done when: it is wired end-to-end (backend + UI + tooltip + test), its behavior is covered by an automated gate, its docs and changelog are updated, its pins are equal across parents, and an independent advisor reviewing the artifact could not call it vapor. Ideas graduate through `docs/IDEAS.md` (status + decider) before they consume build time.
