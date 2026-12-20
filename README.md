# QuidQuo build pack

What the screens do not show, for Release 1, and a reference build of the screens. The Release 1 front end is the original prototype (qq-proto2.vercel.app), kept by Fouad, who makes every screen change in his file to the Prototype Brief v1.3. This repository holds everything behind it, kept current for Fouad and the CTO to use as they choose. All data is illustrative.

- Run it: `npm install`, then `npm run dev` and open [http://localhost:3000](http://localhost:3000) (the reference build) or [http://localhost:3000/landing](http://localhost:3000/landing) (the landing page).
- Check it: `npm run verify` (generator, types, unit tests, production build, browser tests, component catalogue).
- Deploy it: see `docs/DEPLOY.md`.
- Review it: see `docs/REVIEW.md`; the acceptance record is `docs/REVIEW_RECORD.md`, and the prototype's coverage is in the Coverage Audit (folder section 03).
- Rules for every build session: `CLAUDE.md`.

## What is in place

- **The agents:** the generator (`build/build_agent_prompts.py`) turns the Round 2 frameworks and agent files into one prompt per agent and per framework, with step maps, handoffs, gates and the daily rhythm. The generator report lists its checks.
- **The seed and the evaluation cases:** the sample ventures in the entity model's shape, every figure coherent, and `seed/evals.json`.
- **The typed contract:** generated from the Entity and Data Model Brief, with a seed adapter that answers it until the CTO's backend does, and each market's capability flags from the Licence Decision Record.
- **The rules in code:** every write passes the invariants (a personal-data write names its processing activity; a deal movement carries a reason and a person; only the platform issues a Seal), and every confirmation, decline, stop and undo is recorded as a Human–Machine Index event.
- **The landing page** at `/landing`, following the prototype's design: ten sections over one 3D twin; the two-step access form, which forwards to the admin system; privacy and terms pages rendered from the draft for counsel, the privacy page also in Arabic, under a draft banner until counsel confirms.
- **The reference build** of the seventeen screens, kept in line with the Prototype Brief v1.3 for Fouad and the CTO to use or not. Time is real time, with real dates and no day counts or time control. The original prototype's six ventures sit in a venture switcher, each at a real point in its year: Pharma Cold Chain Record (raising, Obsidra's terms in, the deepest record), Haulvine (raising its seed), Approqa and Harfora (after a close), Routanza Freight and Crunavi Foods (between rounds). It follows the four design calls of 19 December: Home in the original's layout, with the venture at the centre, its six section buttons around it, the briefing above and the vital signs beneath; the agent figures everywhere but sign-up; the twin as a seed on sign-up; the split pane in onboarding. Every section is reachable through Aether, and every briefing can be answered in place: the reply opens a thread with Aether on Home. The morning briefing is the default; noon and night are the member's to switch on.
- **The patterns, each to its reference:** every screen's pattern from the Prototype Brief v1.3, section 10, built once as our own component: the charts in `src/components/charts.tsx` (score with contributors, confidence dial, sizing layers, three markets, flow, linked cash curves, status modules, run trace, pipeline by state, the round's progress, usage against the pool, readings compared, events on a line, source coverage) and the other patterns in `src/components/patterns.tsx` (Handlr's segmented rhythm control, the Seal drawn, previews on real surfaces, answers side by side, members forming a structure, case states). Every figure comes from the seed; no Build Index or Handlr code, assets or data.
- **The component catalogue:** Storybook, with every shared part in both modes (`npm run storybook`).

## Brought into line on 19 December

- The reference build moved to real time and the original's sample ventures, and follows the four design calls and the briefings and Home of 19 December (above).
- Lime (#C6FF34) and Olive (#4E7400) are set in the token file; the mark files from the Brand Assets folder are in `public/brand/` and show in the header in both modes.

## Brought into line on 20 December

- The full venture case renamed Pharma Cold Chain Record and completed, with the first close, the commercial journey and the lead's terms.
- Every design reference in the Gap List's Appendices A and D drawn in the reference build: the linked financial model with undo and its eight checks, the run trace, the pricing test, the personas compared, the status modules, brand and post previews, readiness as checks, the terms against the founder's priorities, drag between deal states, the Seal drawn, knowledge controls, connectors' last sync, Handlr's rhythm control, case states, members forming a structure, and the free assessment's four stages in onboarding.

## Checks

All in `npm run verify`: the generator, types, unit tests, the production build, browser tests (every screen and the landing page in both modes: no errors, no WCAG 2.2 AA failure under axe, nothing left invisible, a visual snapshot; phone, tablet and desktop widths with nothing wider than the screen; keyboard-only use; the main flows and the rules above; the 3D scenes; the speed budget on a throttled phone over 4G), and the Storybook build.
