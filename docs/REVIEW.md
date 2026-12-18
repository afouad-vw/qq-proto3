# Reviewing a build

All 17 screens are built. Review them in one pass, in the order of the year; the review record shows how each was checked.

1. Open the preview URL and step through the chapters with the time control.
2. For the screen under review, open its section in the Prototype Brief v1.2 (section 4) and check every acceptance row, in every state: empty, loading, error, held back, simulated.
3. Check the per-screen bar and the chart grammar in `CLAUDE.md`.
4. Leave feedback as a comment on the Prototype Brief in the shared folder, naming the screen and the acceptance ID (for example "S6, X14").
5. Agree, and the screen moves to `built`. Nothing needs editing on the reviewer's side.

To review the agents: read `build/generator_report.md` (the generator's checks) and the step maps in `build/stepmaps.json`. The step maps are a first classification; the CTO confirms them as each agent is wired to the evaluation set.
