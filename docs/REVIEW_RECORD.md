# Review record

Every screen is checked against its acceptance rows in the Prototype Brief v1.2 (section 4), the per-screen bar and the chart grammar in `CLAUDE.md`, and then by a separate review agent that did not build it. The browser tests check every screen in both modes on every change.

How each row is met. "On screen": shown and working in the prototype. "In the agents": a rule for the agents, carried in the frameworks and the generated prompts, and checked by the evaluation set. "Backend": needs the CTO's backend; the prototype shows the state the backend will produce.

## Across every screen

- **Per-market capability flags.** The snapshot resolves the venture's market (Egypt) against the Licence Decision Record's flags. S9 shows the direct door's flag (off in Egypt until reconvergence passes its evaluation) with a beta marker.
- **Human–Machine Index events.** Every confirmation card records that agents prepared it; every confirm, decline, stop and undo is recorded. S8 shows this session's tally beside the seed's reading.
- **Invariants in the store.** Every write is checked before it reaches the record: a personal-data write must name its processing activity, a deal movement must carry a reason and a person, and only the platform issues a Seal. Unit tests prove each one is refused.
- **The month replays.** Screens read the seed's events up to the chapter: at Month 3 the verdict chosen on day 60, the boundary confirmed on day 20 and the pivot's stale modules all show as recorded.
- **Figures from the seed.** Plan prices come from `build/packages.json`, confirmation values from the seed, ownership and runway are computed in code, and no figure is typed into a screen.

## By screen

| Screen | Rows | How they are met |
|---|---|---|
| S1 Sign-up | A1, A2, A18 | On screen: invitation only, sent to Hany and accepted by him; Google, LinkedIn, email or an existing login under another address; nothing fills from an access request |
| S2 Notice | A3 | On screen: a notice, not a gate, versioned; who sees what; the improvement permission asked once, off, refusable, changeable in Profile |
| S3 Onboarding | A4 to A7, A19 | On screen: Aether hands to Identity; founders, intended equity, the three questions; collaborators with roles and access; the five shifts and character dimensions recorded and never shown on a seat; the weekly framework read; proxy capture with nothing evaluative; private divergence; rhythm presets; the end gate confirmed by Hany |
| S4 Assessment | A8 to A10, X10 | On screen: depth and model version; composite and confidence; low confidence stops and says so, and uncertain readings look uncertain; six steps agreed one by one, then one end gate; unscanned measures; the Finding with its evidence rail; the market bridge with full labels; the Command Centre in preview, with no actions in it |
| S5 Purchase | A11 to A14, A16, A17, X15, X16 | On screen: the recommendation re-runs when the assessment changes; why not higher or lower; per-gap answers; the plans grouped side by side with prices from `packages.json`; Ask Aether about the plan; the three choices at the limit, with money confirmed; capacity in units; founding-member credit; checkout confirmation |
| S6 Team forms | A15 | On screen: the ring fills one by one (all at once with reduced motion), every member with its first three tasks; no confetti; replay |
| S7 Home, today | A16, B1, B2, B7, B9, X7, X17 | On screen: twin with Aether beside it; six vital signs; briefings by day, with the quiet day reading "Nothing new since yesterday."; what needs you, from the seed's escalation; quiet hours, settings by event and the weekly note when stood down; working states with Stop |
| S8 Home, the team | B3, B4, B6, B8, X9, X20 | On screen: team ring with handoffs; the agent's tier, exposure, autonomy, version, kits, owner and recent work with provenance; runs with specialists and credits; the paused run at its threshold; capacity; the Index with confidence, provenance and what an active day is |
| S9 Direct door | B5, X13 | On screen: the flag; a real thread with Build; the notice and summary driven by the script; scripted answers for escalation cases (deletion, anything sent outside, price, the raise) and an honest line for anything else |
| S10 Venture record | C1 to C20, D8, X2, X11, X12, X18, X19 | On screen: modules replayed by chapter, with the module map and its dependencies; after the pivot, Assessment re-runs and Staffing proposes the team again; the verdict recorded on a card; the boundary confirmed; opportunities, the problem that fails its checks blocked, the five-part thesis; AI recommendations applied or skipped, with the conclusion; two market methods; the pricing gate and its indicative label; the fifteen sections of the venture file with kill criteria, three founders, caps, legal items for counsel, named owners and triggers, the north star with Impact and the 2026 metrics, year-3 revenue against SOM, downside runway in USD and local currency, Mode A with five participants, one version of each document, the stage bar, ownership across rounds, the fundraising strategy and target list, and reassessment with its movement classes; the metrics coverage matrix by stage, market and business model |
| S11 Capital Formation | D1 to D5, D7, D8, X14 | On screen: raise closed until the agreement is signed and the company formed; the board's six states, replayed by chapter; any deal moved with a reason from the list, confirmed by a person, and undone by a recorded move back; verified-email link with scope, expiry, opens and cut access; contact logging with structured fields, the notice and removal on request; received terms read provision by provision; ownership through the next round, computed |
| S12 Investor's view | D6 | On screen: no Aether for investors; sections granted or not; sealed sections; a question to the founder; separate opt-ins; who holds their email; colours from the tokens |
| S13 Seal | X5 | On screen: Seal issued by the platform with its service version; code, short link and QR; the send to an investor as a confirmation; the public check page with all five results |
| S14 Investor Relations | C21, C24 | On screen: four close milestones; holdings as events; monthly recap; update drafted, confirmed, sealed, no tracking; the year in review between rounds |
| S15 Intelligence and Presence | C22, C23 | On screen: cited, dated items with why; dismiss and mute; Presence's draft held for approval; unpublish, edit and republish, and delete as actions, deletion confirmed |
| S16 Workspace | E1 to E8, X6, X21 | On screen: Knowledge Base with archive, restore and permanent deletion on request, confirmed; connectors with true scope; rhythm per agent and per event, quiet hours, each change recorded; improvement permission; access review with every connector; usage; help through Aether with a working request to the team; the organisation's pooled capacity, usage by cohort and governance layer (roles, audit, connector approval) |
| S17 Control Plane | X8, X22 to X27 | On screen, internal: six agents with owners; a pause reviewed by one person and appealed to another; expert review; evaluation set; step maps per framework; one requirement document per agent; Stage 0 in shadow mode |

## The landing page (Landing Page Brief v2.3)

On screen: ten sections over one 3D twin whose camera glides to a new viewpoint as each section arrives, with stills that crossfade for reduced motion and low-power phones, and a pause; dark and light modes with a switch; the sample Finding and held-back line from the seed; Your team with agents at work and recent handoffs; the before-and-after slider; the two-step form with errors beside each field; footer lines, email, place, and LinkedIn, Instagram and the founders' posts and sessions (addresses set at deploy); a sharing image; the privacy page in English and Arabic under the draft banner. Checked in both modes for errors, WCAG 2.2 AA, the forbidden words, the form flow and the speed budget.

## The reviews

- **First separate review, 17 December 2026:** 6 critical, 16 major and 9 minor gaps, all addressed in the fix pass recorded above.
- **Second separate review, 17 December 2026:** S1 to S4, S7 to S9 and S12 to S17 and the landing page passed; S5, S6, S10 and S11 did not (figures typed in, the twin missing at the team forming, the pivot incomplete, the founders' divergence on a shared page, the verdict without a card, deals not replayed by chapter, undo deleting a movement). All fixed.
- **Third separate review, on S5, S6, S10 and S11, 18 December 2026:** S5 and S6 passed. Three gaps remained and are fixed: the raise now opens only when the founders' agreement is signed and the company formed (D1); S10 shows the module map with its dependencies (C2); a removal request deletes the contact's details from the record, not just from view (X14). The suite passes on every run, and the flows passed three runs in a row.
- **Pre-deploy round, 18 December 2026.** A clean install and build from the package, as a new machine would do it; every route checked on the production build, including broken links and the form answering 503 until the admin system is connected; the GitHub workflow simulated on a clean copy; no known vulnerabilities in the dependencies, no secrets in the repository, and permissive licences (the image library's LGPL part is a dynamically linked part of Next.js); security headers added. A sweep of every screen in every chapter at phone, tablet and desktop widths found a form and the team ring wider than a phone, both fixed. A fresh independent review found the year telling more than one story (the round closed but S10 still blocked; holders missing; the data room opened before it was sealed; terms shown before they arrived; raise seniors working who were never staffed; one Presence draft with three stories; the quiet day unreachable; the pace not in Profile). The seed now tells one story, every screen reads it by chapter, and a test checks it holds together.
- **Minor items left, none breaking a row:** applying or skipping a recommendation is not yet an Index event; some labels on S12 to S14 (the investor's name, "month 1") are written into the screen rather than read from the seed; S17's expert review is read-only; "Mute source" hides one item rather than the source.

## Open, for the founding team

- Lime and Olive from the Brand Manual (placeholders in `tokens/tokens.json`, checked for contrast by the build).
- The supplied mark and lockups (the header uses a text wordmark until then).
- The footer's LinkedIn, Instagram and founders' posts addresses.
- The rest of the landing page in Arabic (Landing Page Brief v2.3: open, for the founding team).

## Backend, for the CTO

The admin system's intake for the access form and its slot picker; export and deletion of access requests; cookieless counting. The screens call the typed contract; the seed adapter stands in until the backend answers it.
