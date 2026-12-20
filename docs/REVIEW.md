# Reviewing a change

Two kinds of change are reviewed: Fouad's screen changes in the prototype, and the build pack's work behind the screens.

## A screen change in the prototype

1. Open the prototype (qq-proto2.vercel.app) on the screen that changed, beside its section in the Prototype Brief v1.3 (section 4).
2. Check every acceptance row for the screen, in every state: empty, loading, error, held back, simulated.
3. Check the per-screen bar and the chart grammar (Prototype Brief, section 10; `CLAUDE.md`), and that nothing the original screen showed has been removed unless it belongs to a later release.
4. Record the result in the Coverage Audit (folder section 03), row by row.
5. Comments go to Karim, naming the screen and the acceptance ID (for example "S6, X14"); Karim updates the source documents, and the next round follows them.

## The work behind the screens

Read `build/generator_report.md` (the generator's checks) and the step maps in `build/stepmaps.json`. The step maps are a first classification; the CTO confirms them as each agent is wired to the evaluation set. Run `npm run verify`: the generator, the seed checks, the contract tests and the evaluation cases must pass.
