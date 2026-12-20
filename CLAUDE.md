# Rules for every build session

Read this file at the start of every session. It is the rules file of the build pack (Prototype Brief v1.3, section 10).

## Who does what
The Release 1 front end is the original prototype (qq-proto2.vercel.app), kept by Fouad. Every change a screen shows is his, made in his file, to the Prototype Brief v1.3 (folder section 03). This repository holds what the screens do not show, and a Next.js reference build of the screens kept in step with the specification for Fouad and the CTO to use or not.

What you build here:
- The agents: prompts generated from the frameworks and agent files, their step maps, handoffs, gates and rhythm.
- The seed: the sample ventures, every figure coherent, and the evaluation cases.
- The typed contract and its seed adapter, which the screens call when they are wired to data and which the CTO's backend later answers.
- The capability flags from the Licence Decision Record, and the backend specification the CTO builds from.
- The reference build, kept in line with the Brief and with Fouad's prototype: never ahead of either.

It is not a demo. Whoever opens the product uses the actual platform, from a concept onward, on a sample venture or on their own.

## The design reference
The original prototype, as Fouad keeps it, is the design reference. The work adjusts it and adds to it; it never trims it.
- Nothing the original shows is removed unless it belongs to a later release. Later-release screens (the investor side, agent rooms) are never shown.
- Home follows the original prototype's layout around the twin.
- The original's agent figures stay everywhere except the sign-up screen, whose hero is the venture twin as a seed.
- Onboarding has the split pane: the twin and the members' profiles building above, the record below.
- No time control, chapter player, scripted conversation path, day counts, or screen codes and spec chips on screen. Agents answer through the contract.
- Every screen's craft follows its named reference in the Prototype Brief v1.3, section 10: Build Index for linked state, charts and motion; Handlr for the per-agent rhythm controls. Build each pattern once as our own component (src/components/charts.tsx and patterns.tsx) and reuse it. References are their public pages only.

## Where things are
- `frameworks/` the Round 2 framework set (source of truth for agents). Edit here, never in `build/prompts/`.
- `build/build_agent_prompts.py` the generator. Run `npm run generate` after any framework change; it fails on any error.
- `build/prompts/` generated agent and framework prompts. Runtime prompt = agent prompt + framework prompt + scoped state.
- `build/packages.json` the plans (PL_08). `build/screens.json` the status of every screen in the reference build.
- `seed/ventures/` the sample ventures, one file each: Pharma Cold Chain Record, built to the landing page's fact sheet, and the original's other ventures, each a complete record at a real point in its life. Every figure passes the eight coherence checks wherever it appears. `seed/evals.json` the evaluation cases.
- `src/contract/` the typed contract and its seed adapter. Screens call the contract, never the seed file. Each venture's view is its record replayed from its events, and carries the market's capability flags. Switching venture switches the whole workspace.
- `src/lib/store.ts` the one store of the reference build: every write passes `src/lib/invariants.ts`, and confirmations, declines, stops and undos are recorded as Human–Machine Index events.
- `src/landing/` the landing page (Landing Page Brief v2.4), following the prototype's design; `legal/` the privacy and terms drafts for counsel, the privacy page also in Arabic.
- `tokens/tokens.json` the one token file, exported to CSS variables by `build/build_tokens.mjs`.

## Invariants: never break these
- No personal data is written without resolving to a Processing Activity.
- Deal state changes only through a Movement with a structured reason, confirmed by a person. Two Positions per deal; forward needs both sides, back needs one; nothing is deleted.
- A Seal is issued by the platform service, never by an agent. "Verified" appears only on the Seal check page and in the verified-email link.
- Every Score and Finding records its model version. The same judge scores free and paying users.
- Escalation thresholds are absolute: money, something leaving the platform, irreversibility, deal state, low confidence, two seniors or two people disagreeing, a prior correction. Every one stops and asks with a confirmation card. No rhythm setting reaches a threshold.
- Aether routes and never does domain work. Assessment cannot see plans; Staffing cannot write assessment.*.
- No financial transaction happens on the platform. Every figure comes from the seed, in USD, labelled "Illustrative example. Not a real venture's data."
- The improvement permission is asked once, off by default, refusable without loss of service.

## The per-screen bar
Every screen shows: the decision it supports; provenance and confidence on every figure; glance first, depth one step down; all its states (empty, loading, error, held back, simulated); its correction and undo path; WCAG 2.2 AA and Core Web Vitals on a mid-range Android phone over 4G; the brand tokens; every figure from the seed. Fouad may use this bar as the checklist for his screen changes; the review checks every changed screen against it.

## Chart grammar
Every figure in JetBrains Mono with its word and unit. Confidence as a band, never hidden. A held-back area drawn empty, never as zero. Simulated and real evidence look different. Every point opens its provenance. Lime only where the member can act.

## Brand
Carbon and Bone surfaces. Lime (#C6FF34) for actions in dark mode, Olive (#4E7400) in light mode, and nothing else. Pale Lime is Aether's voice. Signal colours always with a word. Sora for display, Inter for text, JetBrains Mono for figures. No streaks, badges or confetti. The mark is used only from the supplied files (Brand Assets, 01_Logo).

## Stack of the reference build
Next.js and React in strict TypeScript; Tailwind from the token file; Radix UI primitives catalogued in Storybook; Motion only when data changes, each with a reduced-motion variant; D3 modules as our own React SVG; React Three Fiber for the twin and the team ring, with stills; Zod for the seed; one Zustand store, every change an event. Permissive licences only. No Build Index code, assets or data.

## Order of the work
1. The typed contract and the seed adapter.
2. The seed, every figure coherent, and the evaluation cases.
3. The agent prompts from the frameworks; `npm run generate` passes.
4. The capability flags from the Licence Decision Record.
5. The reference build brought into line with the Brief and with Fouad's prototype after each round of his changes.

## Done means
Run `npm run verify`. The generator, the seed checks, the contract tests and the evaluation cases pass. For the reference build: acceptance rows hold in every state; Playwright tests and visual snapshots pass; axe reports no WCAG 2.2 AA failure; the Core Web Vitals budget is met; nothing the original screen shows has been removed unless it belongs to a later release; capabilities carry their per-market flag; Human–Machine Index events are emitted. A separate review checks the work, and the Coverage Audit records the result.

## Never
Mention a delivery date. Count days in the product's story. Call QuidQuo an exchange in the present tense. Use the term "MVP". Put a model call in the landing page. Decide a regulatory question: it goes to the Licence Decision Record. Change a screen in Fouad's prototype file: screen changes are his.
