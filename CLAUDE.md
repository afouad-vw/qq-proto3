# Rules for every build session

Read this file at the start of every session. It is the rules file of the build pack (Prototype Brief v1.2, section 10).

## What you are building
The QuidQuo prototype, rebuilt as the production front end behind a typed contract. Release 1 only. The specification is the Prototype Brief v1.2 (folder section 03). Build screen by screen in the order of the year with the team. A screen is done only when every acceptance row holds in every state.

## Where things are
- `frameworks/` the Round 2 framework set (source of truth for agents). Edit here, never in `build/prompts/`.
- `build/build_agent_prompts.py` the generator. Run `npm run generate` after any framework change; it fails on any error.
- `build/prompts/` generated agent and framework prompts. Runtime prompt = agent prompt + framework prompt + scoped state.
- `build/packages.json` the plans (PL_08). `build/screens.json` the status of every screen.
- `seed/venture.json` the one sample venture, Sanad, built to the landing page's fact sheet. `seed/evals.json` the evaluation cases.
- `src/contract/` the typed contract and its seed adapter. Screens call the contract, never the seed file. The snapshot replays the seed's events by chapter (`reached`, `last`) and carries the market's capability flags.
- `src/lib/store.ts` the one store: every write passes `src/lib/invariants.ts`, and confirmations, declines, stops and undos are recorded as Human–Machine Index events.
- `src/landing/` the landing page (Landing Page Brief v2.3), built from the same parts; `legal/` the privacy and terms drafts for counsel, the privacy page also in Arabic.
- `tokens/tokens.json` the one token file, exported to CSS variables by `build/build_tokens.mjs`.

## Invariants: never break these
- No personal data is written without resolving to a Processing Activity.
- Deal state changes only through a Movement with a structured reason, confirmed by a person. Two Positions per deal; forward needs both sides, back needs one; nothing is deleted.
- A Seal is issued by the platform service, never by an agent. "Verified" appears only on the Seal check page and in the verified-email link.
- Every Score and Finding records its model version. The same judge scores free and paying users.
- Escalation thresholds are absolute: money, something leaving the platform, irreversibility, deal state, low confidence, two seniors or two people disagreeing, a prior correction. Every one stops and asks with a confirmation card. No rhythm setting reaches a threshold.
- Aether routes and never does domain work. Assessment cannot see plans; Staffing cannot write assessment.*.
- No financial transaction happens on the platform. Every figure comes from the seed file, in USD, labelled "Illustrative example. Not a real venture's data."
- The improvement permission is asked once, off by default, refusable without loss of service.

## The per-screen bar
Every screen shows: the decision it supports; provenance and confidence on every figure; glance first, depth one step down; all its states (empty, loading, error, held back, simulated); its correction and undo path; WCAG 2.2 AA and Core Web Vitals on a mid-range Android phone over 4G; the brand tokens; every figure from the seed.

## Chart grammar
Every figure in JetBrains Mono with its word and unit. Confidence as a band, never hidden. A held-back area drawn empty, never as zero. Simulated and real evidence look different. Every point opens its provenance. Lime only where the member can act.

## Brand
Carbon and Bone surfaces. Lime for actions in dark mode, Olive in light mode, and nothing else. Pale Lime is Aether's voice. Signal colours always with a word. Sora for display, Inter for text, JetBrains Mono for figures. No streaks, badges or confetti. Lime and Olive in the token file are placeholders until the Brand Manual values are supplied. The mark is used only from the supplied files.

## Stack
Next.js and React in strict TypeScript; Tailwind from the token file; Radix UI primitives catalogued in Storybook; Motion only when data changes, each with a reduced-motion variant; D3 modules as our own React SVG; React Three Fiber for the twin and the team ring, with stills; Zod for the seed; one Zustand store, every change an event. Permissive licences only. No Build Index code, assets or data.

## Order of the build
Status: every step below is built, and the landing page with it. A screen counts as built only when "Done means" holds, the separate review included; `build/screens.json` carries each screen's status.

1. Build pack, typed contract, seed adapter.
2. Tokens and modes, then the accessible primitives.
3. The chart grammar set and the motion tokens.
4. The two 3D scenes with their stills and budgets.
5. Screens, the Onboarding slice first.
6. The demo engine last, so every chapter is a real state.

## Done means
Run `npm run verify`. Acceptance rows hold in every state; Playwright tests and visual snapshots pass; axe reports no WCAG 2.2 AA failure; the Core Web Vitals budget is met; a separate review agent has checked the screen against the brief and the bar; capabilities carry their per-market flag; Human–Machine Index events are emitted. Then set the screen to `built` in `build/screens.json`.

## Never
Mention a delivery date. Call QuidQuo an exchange in the present tense. Use the term "MVP". Put a model call in the landing page. Decide a regulatory question: it goes to the Licence Decision Record.
