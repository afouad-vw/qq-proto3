# QuidQuo prototype and landing page

The production front end of QuidQuo's Release 1, built to the Prototype Brief v1.2, behind a typed contract the backend completes later; and the landing page, built to the Landing Page Brief v2.3 from the same parts. All data is illustrative: one fictional venture, Sanad.

- Run it: `npm install`, then `npm run dev` and open http://localhost:3000 (the prototype) or http://localhost:3000/landing (the landing page).
- Check it: `npm run verify` (generator, types, unit tests, production build, browser tests, component catalogue).
- Deploy it: see `docs/DEPLOY.md`.
- Review it: see `docs/REVIEW.md`; the acceptance record is `docs/REVIEW_RECORD.md`.
- Rules for every build session: `CLAUDE.md`.

## What is in place

- **The 17 screens** at `/`, each drawing on the Sanad seed through the typed contract, which replays the seed's events chapter by chapter and resolves each market's capability flags from the Licence Decision Record.
- **The venture file:** the fifteen output sections on S10, with the gates that block when they should, the stage bar, ownership across rounds, the runway scenarios computed in code, and the metrics coverage matrix in USD beside local currency.
- **One story across the year:** every chapter shows only what the seed's events have made true by then (the score, the team, the deals, the data room, the holders), and a test checks the story holds together.
- **The rules in code:** every write passes the invariants in the store (a personal-data write names its processing activity; a deal movement carries a reason and a person; only the platform issues a Seal), and every confirmation, decline, stop and undo is recorded as a Human–Machine Index event.
- **The demo controls:** the time control (Play, Pause, Replay, arrow keys); working confirmation cards, Stop and Undo; light and dark modes that follow the device, with a switch; the 3D venture twin and team ring (React Three Fiber), each with a still for reduced motion and low-power phones.
- **The landing page** at `/landing`: ten sections over one 3D twin whose camera glides as each section arrives; the two-step access form, which forwards to the admin system; privacy and terms pages rendered from the draft for counsel, in English with the privacy page also in Arabic, under a draft banner until counsel confirms; a sharing image.
- **The component catalogue:** Storybook, with every shared part in both modes (`npm run storybook`).

## Checks

All in `npm run verify`: the generator, types, 49 unit tests, the production build, 73 browser tests (every screen and the landing page in both modes: no errors, no WCAG 2.2 AA failure under axe, nothing left invisible, a visual snapshot; every screen in every chapter at phone, tablet and desktop widths with nothing wider than the screen; keyboard-only use; the main flows and the rules above; the 3D scenes; the speed budget on a throttled phone over 4G), and the Storybook build.
