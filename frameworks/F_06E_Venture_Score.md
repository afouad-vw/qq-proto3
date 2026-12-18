# F_06E_Venture_Score

> **Round 2 · 16 December 2026.** Updated by the founding team from the prototype review (Framework and Agent Updates v1.3; Prototype Gap List v2.8); for Fouad's review. Governing product set: Product Story v3.9, Stage Anatomy v3.10, Roster and Orchestration v1.9, Entity and Data Model Brief v5.9, The Product Scope: Round One v5.5, My Product Decisions for the Extended Scope (16 December 2026).
> **Changed in this version:** the rule-sets this framework names are written down in FOUNDATION_08 Rule Sets and read from there (FC15). notices to grantees outside the platform go by the verified-email link (PL_03) (FC20). adds a step map: each method step marked code, single call, agent or person (FC13; X22). "Verified" retired as a grade: Primary, on the single reliability scale (FC7). citations brought to the current product set (1) (FC9). owns the single gate table (sheet 0) for every investor-facing output; assessment.readiness_gate moved from investment.* (FC16); the memo gate set at the stricter value (O1, adopted); revenue above SOM (D6) and the typed founder dispute (D7) added to the universal blockers.
> **One model (FC1).** The Method, Decision Rules and Output Contract govern this framework. Where a domain sheet differs from them, they apply, and the sheet is rewritten to them in one namespace when the workbook is next regenerated.



## Overview

F_06E — VENTURE SCORE
Assessment › Venture score · Venture Assessment (standing read) · venture file Section 12
PURPOSE
Assess the venture from scratch, using the same rubric as the initial assessment, against everything established since. THIS IS NOT AN UPDATE. It is a fresh assessment on a much larger evidence base, and it reaches its own conclusion.
WHY FROM SCRATCH
Approach | Consequence
Updating the initial score | Anchors on the first number. Every judgement becomes a defence of, or an argument with, an earlier one.
Assessing from scratch | Reaches whatever the evidence now supports — including a lower number. That is the point of running it again.
The delta against the initial assessment is computed and reported afterwards, as a narrative of progress. It is never used to steer the new score.
WHAT IS DIFFERENT FROM STAGE 2
Stage 2 | Stage 8
A handful of documents and a founder profile | Every framework output from ideation through the financial model
Confidence low because evidence was thin | Confidence rises with real validation and a built financial model
Measures excluded for lack of data | Most of those measures can now be scored
Placed on the path from limited evidence | Stage reassessed against what has actually been built and sold
SHEET GUIDE
Sheet | Covers
1 Rubric | The same four dimensions, eight stages and confidence model as F_02
2 Fresh Assessment | How the assessment is run without reference to the earlier score
3 Delta Report | The comparison, computed afterwards
December 2026 update: this is the Assessment › Venture score sub-agent. It re-runs the assessment from scratch at investment readiness, before any Investment readiness framework (F_06A–D) runs, and on request once a team is staffed. Reassessment is never free: the free assessment is one per venture. Same judge: the score and the Finding run on the strongest model, and the run records the model version. When the score changes, every investor holding a Permission is told and their findings on the old material are marked stale.
WHEN IT RUNS
Trigger | Who | Rule
Investment readiness | Aether, before F_06A–D | Always from scratch. The readiness gate is computed here first; F_06A–D read it.
On request | The founder, once a team is staffed | Recorded with who asked and when. Running early is permitted; running early unrecorded is not.
After a material change | Aether, from FOUNDATION_02 | A HARD change to a scored input marks the score stale. Staleness is a flag; the re-run is the founder's call unless investment readiness is next.
SAME JUDGE · AND WHO IS TOLD
Rule | Means
Same judge, cheaper hands | Extraction and routine reads run on lower-cost models; the score and the Finding run on the strongest model, exactly as in F_02. assessment.reassessment.model_version is recorded beside the score.
The delta names a model change | If the model version differs from the initial assessment's, the delta says so. A movement must not be mistaken for progress when the judge changed.
Investors holding a Permission are told | On a new composite, a notice goes to every active grantee in access.permissions[], through Deal Flow (FOUNDATION_02, NOTIFY), by the verified-email link for grantees outside the platform (PL_03). Their findings drawn on the superseded material are marked stale. Their own work is theirs to redo.
Assessment never writes access.* | It publishes the new score; Deal Flow administers the notice. The notice carries the new composite and confidence, never the reasoning.

## 0 The Gate Table

0 · THE GATE TABLE
The one place every investor-facing output's gate is stated. F_06A to F_06D, F_06C and FOUNDATION_06 point here and never restate a value. F_06E computes assessment.readiness_gate (moved from Build's investment.* to Assessment's namespace, since this framework computes it).
Output | Composite | Confidence | Evidence tier | Stage | Other conditions
Teaser | ≥40 | ≥0.40 | Tier 2+ | — | Universal blockers
Meeting deck | ≥55 | ≥0.60 | Tier 2+ | — | Universal blockers
Pitch deck | ≥55 | ≥0.60 | Tier 2+ | — | No pillar below 35 · financial model populated
Information memo | ≥55 | ≥0.70 | Tier 3 | — | Universal blockers. One gate, at the stricter value, because the memo makes claims an investor relies on (O1)
Valuation range | ≥55 | ≥0.70 | — | ≥5 | P&L populated; a point valuation never below PASS
Fundraising strategy | Teaser gate passed | — | — | — | financial.capital_requirements computed
Data room, disclosed sections | The gate of each artefact it contains | — | — | — | Disclose entered only on PASS or CONDITIONAL
UNIVERSAL BLOCKERS
Any input stale or conflicted · traction or financial actuals below evidenced confidence · market sizing with fewer than two methods · validation at Tier 1 (simulated only) · a uniqueness claim not checked against the landscape · revenue above SOM in any year (D6) · an unresolved founder dispute on equity, control or exit (registers.conflicts typed as a dispute; members' operational disagreements do not block) (D7)
RULES
Rule | Reason
Stated once, here | Two values for one gate is how a document passes in one place and fails in another
Computed, never negotiated, and never softened by plan | The gate protects the founder, not the funnel (pricing rule 1)

## 1 Rubric

1 · RUBRIC
Identical to F_02. Not similar — identical.
Four dimensions, fourteen sub-pillars, 128 measures filtered by stage. If the rubric changed between assessments the delta would measure the rubric rather than the venture. Any change to F_02 propagates here and is recorded as a rubric version.
Dimension | Sub-pillars | Count
Desirability | Attractiveness · Competitiveness | 2
Viability | Profitability · Scalability · Durability · Defensibility | 4
Feasibility | People · Finance · Technology · Regulations · Cultural fit · Market access | 6
Impact, on IMP | Outcome & Reach · Contribution & Risk | 2
CARRIED OVER FROM F_02
Mechanism | Applies here
The regulated-sector ceiling | Yes. A ceiling in force at either assessment is shown on both sides of the delta.
One home for the moat | Yes. Structural position is scored in Defensibility only.
Stage weighting of People | Yes. A stage change alters the weight, and that is reported alongside the delta.
The Theory of Change gate | Yes. An impact measure without its chain is unevidenced at both points.
MEASURES IN SCOPE BY STAGE
Stage | Measures in scope
1- Idea | 31
2- Business Plan | 37
3- Prototype | 42
4- MVP | 47
5- Early Traction (Pre-Revenue) | 60
6- Revenue Generation | 64
7- Profitability | 68
8- Corporate | 90
RULES
Rule | Reason
The rubric is never adjusted for this venture | A bespoke rubric produces a score that compares to nothing.
The prior score is not consulted until this one is complete | Anchoring is the specific failure this framework exists to prevent.
A stage change is reported alongside the delta | Otherwise a measure-set change reads as progress.
Sub-pillar deltas are reported, not just dimensions | A dimension that rose while People fell is the finding.

## 2 Fresh Assessment

2 · FRESH ASSESSMENT
Run without reference to the earlier score.
PROCEDURE
Step | Action
1 | Read every framework output from Stage 3 onward as the evidence base
2 | Place the venture on the path from current evidence, without reference to where it was placed before
3 | Score every measure. Score measures that were previously excluded, where data now exists.
4 | Compute confidence from the current evidence base
5 | Write the pillar reading — conclusion first, score last
6 | Only then, compute the delta
RULES
Rule | Reason
The initial score is not consulted until step 6 | Anchoring is the specific failure this framework is designed to avoid
A lower score is a valid outcome | Deeper evidence sometimes reveals a weaker business. Reporting otherwise makes the exercise theatre.
A measure excluded at Stage 2 that is still excluded is reported as such | Persistent gaps are the most informative finding at this stage
Evidence tier is stated, and it caps what can be claimed | A tier-2 venture cannot support tier-3 artifacts however high the score
The stage on the path is reassessed, not carried forward | It may have moved. It may not have.

## 3 Performance Evidence

3 · PERFORMANCE EVIDENCE
Live actuals from the Performance read (F_07), and what they change
A reassessment that ignores live performance is scoring the plan rather than the venture. Where a system is connected through Build › Setup (integrations.connections[]), the actual replaces the projection and the element’s evidence quality rises from Claimed or Supported to Verified.
Performance KPI | Element it feeds | Quality effect
MRR / ARR | Viability › Profitability | Modelled → observed. Primary grade.
Net revenue retention | Viability › Durability | The only evidence that moves Durability.
Logo and revenue churn | Viability › Durability | Retention, primary grade.
CAC and payback | Viability › Profitability | Unit economics, measured rather than assumed.
Market share, counted | Viability › Scalability | Whether the ceiling is being approached.
Core-job completion | Feasibility › Technology | The F_05B stage test, continuously.
Headcount against plan | Feasibility › People | Whether the hiring plan is executed.
Committed against target | Feasibility › Finance | Fundraising progress, from the live pipeline.
Outcome volume and reach | Impact › Outcome & Reach | Closes the IMP How Much gap.
Counterfactual estimate | Impact › Contribution & Risk | Additionality stops being asserted.
RULES
Rule | Reason
Live data raises evidence quality, not the score | A primary-grade bad number is still bad, and scores accordingly.
An unavailable KPI leaves its element unchanged | Absence of performance data is not evidence of poor performance.
The reassessment states which elements came from live data | A reader should see which parts of the score are observed.
Performance never adds elements to the rubric | It supplies evidence to elements that already exist.

## 4 Delta Report

4 · REPORT STRUCTURE
Identical to F_02, with one section replaced. The delta is section 19.
THE SAME TWENTY SECTIONS
The reassessment is reported using the identical structure and section numbering as the initial assessment — same four movements, same numbering, same rules. A founder reading both should be reading the same document twice, with different content.
Movement | Sections | Notes
Framing | 01 Introduction · 02 Executive summary · 03 How we score | 01 must state that this is a fresh assessment, not an update
What we read | 04 Business profile · 05 Evidence inventory · 06 What is missing · 07 Numbers recalculated · 08 Where outputs disagree · 09 Things worth explaining · 10 What we asked you | 06 and 09 gain a "since" column — whether an item is new or was already open at the initial assessment
The Finding | 21 · The Finding | Re-gated on the current record. A Finding from the first assessment is re-tested, never carried forward. A generic profile may now become a Finding — the build is usually what supplies the evidence.
What we concluded | 11 Where you are · 12 Pillar analysis · 13 Score breakdown · 14 Investor lens | 13 gains a "was" column showing movement per measure
What to do next | 15 What has to change first · 16 What would move the score · 17 Development readiness · 18 In short | 17 compares completeness against the initial figures
Comparison | 19 Compared with the initial assessment | REPLACES the tier, kits and capacity recommendation slot. Computed last.
Investor view | 20 Questions an investor will ask | Same rules. Compare the answerable count against the baseline.
WHAT CHANGES FROM F_02
Section | Change
01 Introduction | Must state explicitly that the initial score was not consulted until the assessment was complete
06 What is missing | Adds "since" — items already missing at the initial assessment are the most telling finding
13 Score breakdown | Adds "was" per measure, and marks measures newly scoreable or still excluded
17 Development readiness | Compared against the initial completeness figures per area
19 | The tier, kits and capacity recommendation is replaced by the delta report
Everything else | Unchanged. Same rules, same rubric, same tone.
SECTION 19 · FIELDS
Field | Required | Notes
composite_then · now | yes | Both, with the delta
confidence_then · now | yes | Confidence usually moves more than the score
by_dimension | yes | All four, with movement
stage_then · now | yes | Whether the venture moved along the path
measures_unlocked | yes | Previously excluded, now scored
measures_still_excluded | yes | THE KEY FIELD. Gaps that survived an entire build programme.
what_moved_it | yes | The three or four specific things accounting for most of the change
what_did_not_move | yes | Areas where substantial work produced no score movement, and why
model_version_then · now | yes | Both recorded. A change of judge is named in the delta, so it is not read as progress.
permission_notice | yes | Which grantees were told (count, via Deal Flow) and which of their findings were marked stale
"What did not move" is the most useful part of the delta. Where a founder has spent a quarter on something that changed no measure, that is worth knowing before they spend another one.

## Method

METHOD
Step | Action | Output | Rule
1 | Confirm Stage 5 complete, or record the founder's explicit request to run early. | — | Running early is permitted. Running early without recording it is not.
2 | Accept any new documents and route them through the F_02 intake path. | assessment.evidence | This is the one assessment that waits, and only for documents actively being supplied.
3 | Re-evaluate metric applicability against current meta.business_stage. | Applicable metric set | Applicability changes. The metrics, weights and thresholds do not.
4 | Re-run the F_02 rubric against the built venture record. | assessment.reassessment.scores | Same 128 measures, same weights, same thresholds. Comparability is the point.
4b | Run the score and the Finding on the strongest model; record the model version. | assessment.reassessment.model_version | Same judge as F_02 and as every free assessment. Never a tier feature.
5 | Apply the confidence ceiling from validation.real.evidence_tier. | Capped scores | simulated never becomes validated by having been built on.
6 | Compute the delta per pillar and per metric. | assessment.delta | Every movement ≥1 point classified EARNED / REVEALED / DEGRADED / STRUCTURAL.
7 | Identify the unmoved — areas where work was done and no metric moved. | delta.unmoved | The most diagnostic section, and the one founders most need.
8 | Run the eight coherence checks. | assessment.reassessment.coherence | Checks 1–4 by engine, 5–8 by state path. None is a judgement call.
9 | Compute the readiness gate. | assessment.readiness_gate | PASS / CONDITIONAL / BLOCKED. Computed, never negotiated.
10 | Where blocked: produce the blocking report and the shortest path forward. | Blocking report | Never a weakened artifact. Name the two disagreeing values and the resolution.
11 | Where passing or conditional: publish the gate for F_06A–D to read. | assessment.readiness_gate | Every Section 12 framework reads this before it runs.
12 | Present: the delta, with EARNED and REVEALED separated, the unmoved section, and the gate. | — | Lead with the confidence factor change. It is usually the largest and least noticed.
13 | Publish the new composite. Aether routes the notice to Deal Flow for every active Permission grantee; their findings on the old material are marked stale. | registers.change_log · notice | Assessment never writes access.*. The notice carries the score and confidence, never the reasoning.
ORDER AND FINAL STEP
Step | Action
1 | Read every framework output from Stage 3 onward.
2 | Assess from scratch. Do not consult the initial score.
3 | Reassess the stage on the path from current evidence.
4 | Score, including measures previously excluded.
5 | Write the pillar reading.
Last | Compute and report the delta.
Never | Consult the initial score before step 6.
Never | Adjust a judgement so the delta reads better.


## Step Map

STEP MAP · ROUND 2 (FOUNDATION_04, Agent Build Standard)
Each method step marked code (rules are enough, run deterministically), single call (one model call), agent (judgement over several steps) or person (a human gate). First classification by the founding team, for the CTO to confirm when the agent is built.
Step | Action | Runs as
1 | Confirm Stage 5 complete, or record the founder's explicit request to run early. | code
2 | Accept any new documents and route them through the F_02 intake path. | agent
3 | Re-evaluate metric applicability against current meta.business_stage. | single call
4 | Re-run the F_02 rubric against the built venture record. | code
4b | Run the score and the Finding on the strongest model; record the model version. | code
5 | Apply the confidence ceiling from validation.real.evidence_tier. | agent
6 | Compute the delta per pillar and per metric. | code
7 | Identify the unmoved — areas where work was done and no metric moved. | agent
8 | Run the eight coherence checks. | code
9 | Compute the readiness gate. | code
10 | Where blocked: produce the blocking report and the shortest path forward. | agent
11 | Where passing or conditional: publish the gate for F_06A–D to read. | agent
12 | Present: the delta, with EARNED and REVEALED separated, the unmoved section, and the gate. | single call
13 | Publish the new composite. Aether routes the notice to Deal Flow for every active Permission grantee; their findings on the old material are | agent

## Elicitation

ELICITATION
F_06E · Assessment agent · the final assessment
PURPOSE
Scored from scratch on the same rubric. The founder is asked almost nothing, deliberately: the value of the exercise is that it is not negotiated.
PAUSE POINTS
After step | What the founder decides | The question asked | Options offered | If they choose otherwise
Before scoring | Whether anything new should be read | Anything produced since the last assessment that I have not seen? | Nothing new · here is more | New evidence is read before scoring, never after.
At section 10 | Up to four questions the evidence cannot settle | One per open item, each stating what it would change. | Open, or no response | No response is recorded as such and the item stays open.
Close | Nothing. The delta is computed, not agreed. | Here is the score, the confidence, and what did not move. | N/A | A founder may dispute it. The score does not move without new evidence.
RULES
Rule | Reason
The agent asks only what is the founder's to decide | Selection, scope, price, risk appetite and trade-offs are founder decisions. Anything the agent can determine from evidence, it determines.
One question per pause | A pause carrying three questions gets one answer and two silent defaults.
Every question states what it changes downstream | A founder cannot weigh a decision whose consequence is hidden from them.
Options are real, and the recommended one is named | Presenting a recommendation as a neutral menu is a way of avoiding responsibility for it.
A choice against the recommendation is recorded, not argued | Once. The reasoning is already written down. The founder may know something the evidence does not carry.
The agent does not advance past an unanswered pause | A default taken silently becomes an assumption nobody remembers making.
Every answer is written to state with who gave it and when | A decision without provenance is indistinguishable from a guess later.
The initial score is not consulted until the new one is complete | Anchoring is the specific failure this framework exists to prevent, and asking the founder about it reintroduces the anchor.
"What did not move" is always reported | It is the most useful part of the delta, and the part a founder would most like omitted.
NEVER ASKED
The agent must not ask | Because
Anything already in state | Re-asking signals the agent did not read the file, and invites an inconsistent second answer.
Anything a connected channel or uploaded document already answers | A fact from a source outranks a fact from memory.
A question whose answer the agent will override anyway | Asking for form and then ignoring the answer is worse than not asking.
For a number the framework is meant to compute | If the agent asks the founder for the market size, the framework has failed.
Whether the founder feels they have progressed | Feeling is not evidence, and it contaminates a from-scratch assessment.

## Session

SESSION
F 06E Venture Score · the working session
PURPOSE
This framework is produced with the founder, one step at a time. Each step is drafted in full, shown in the panel, discussed, amended if needed, and only written to the Venture Context once the founder approves it.
THE LOOP — REPEATED ONCE PER STEP
# | Stage | Who | What happens
1 | Agent drafts | Agent | The step is produced in full, from state and evidence. Not a summary or an outline — the actual section.
2 | Draft opens in the panel | System | It appears in the right-hand panel marked DRAFT, beside the conversation, so the founder reads the work rather than a description of it.
3 | Agent states what it needs | Agent | One question, what it changes downstream, options with the recommendation named. See the Elicitation sheet.
4 | Founder reviews and responds | Founder | Approve, amend, or ask for a change. An amendment re-drafts the same step; it does not skip forward.
5 | Agent re-drafts if amended | Agent | The panel updates in place. The previous draft is kept and reachable, never overwritten silently.
6 | Approval commits | System | On approval the section is written to venture state and appears in the Venture Context. Until then it exists only as a draft.
WHAT EACH STEP PRODUCES AND WHERE IT LANDS
Step | Draft produced | On approval, commits to
1 Rubric | The same rubric as F_02, unchanged, so the two are comparable | reassessment.rubric · 12.4
2 Fresh Assessment | Scored from scratch. The initial score is not consulted until this is complete. | reassessment.score · 12.4
3 Delta Report | Computed last: what moved, and what did not move | reassessment.delta · 12.4
APPROVAL RULES
Rule | Reason
Nothing reaches the Venture Context unapproved | A founder must be able to open their venture file and know every word in it was seen and accepted.
A draft is visible but clearly marked | Hiding the draft makes the conversation abstract. Presenting it as final makes approval meaningless.
Approval is per step, not per framework | A founder who must approve nine sections at once approves none of them.
An amendment re-drafts, it does not advance | The step is not complete until the founder is content with the section it produces.
Superseded drafts are kept and reachable | The reasoning behind a rejected version is often needed later, especially at reassessment.
Approval is recorded with who and when | A committed section without provenance is indistinguishable from a generated one.
RE-RUN AND STALENESS
Rule | Reason
Re-running a framework produces a new draft, never an in-place edit | The founder compares old against new and approves the change, rather than discovering it.
The panel shows what changed since the approved version | A silent re-write of an approved section is the fastest way to lose a founder's trust in the file.
A dependency change marks the section stale, it does not rewrite it | FOUNDATION_02 decides what goes stale. Staleness is a flag, not an instruction to act.
A stale section stays visible in the Venture Context, marked stale | Removing it hides the fact that the venture file has drifted.
VENTURE FILE TARGET
This framework writes to: Section 12 · Venture Scoring, sub-section 12.4

## Output Layout

OUTPUT LAYOUT
Its own section. Same shape as the assessment, and deeper, because it reads the whole record
THE PRINCIPLE
A dimension gets its own tab so everything bearing on it can be shown. The test is whether a founder could defend the score to an investor from this tab alone. Two ledgers make that possible: the element ledger, which scores each measure in scope, and the factor ledger, which records what pushed those element scores up or down.
THE ELEMENT LEDGER
Every element in scope at this stage is a row. Nothing is summarised into a count. The row states what exists, what does not, how good the evidence is, and why the score is what it is.
Column | Values | Notes
Element | — | The measure name, written out. Never "scored on 4 measures".
State | Present · Partial · Absent | What exists. Absent is scored, never skipped.
Evidence | — | The specific thing that supports it: a register, a figure, an interview set, a document.
Type | — | What kind of artefact it is. Public register, bank record, primary interview, desk research, model.
Quality | Primary · Supported · Claimed · Absent | Graded separately from the fact itself. Mapped to the single reliability scale (F_03K): Primary → primary; Supported → supported; Asserted → estimated; You told us → interview; Claimed → interview, capped; Absent → gap. "Verified" is never a grade; it appears only on the Seal check page and in the verified-email link.
Score | 1–10 | What this element contributes.
Why it scores that | — | The reasoning, in plain language, referencing the evidence and its grade.
From | Section reference | Which build section produced the evidence. Reassessment only.
THE QUALITY SCALE
Grade | Means | Effect on the score
Primary | Third-party document, public register, or reference-checked | Can support a high score. Also makes an absence definitive rather than unknown.
Supported | Internal document, structured analysis, or derived from a named source | Can support a mid score. Rarely supports the top of the range.
Claimed | Founder-stated, plausible, not corroborated | Caps the element. A good fact on weak evidence scores below the same fact at primary grade.
Absent | Nothing exists | Scores 1 and is marked, never dropped from the denominator.
Quality and score move independently, and that is the point. A market figure that falls from a claimed 340M to a counted 17M is a large quality improvement and no score improvement, because a well-evidenced small market is still a small market.
THE FACTOR LEDGER
Field | Required | Notes
sub_pillar | yes | Which sub-pillar the factor bears on
factor | yes | Stated as a fact, not a judgement
direction | yes | raises / lowers. Never omitted, even where obvious.
weight | yes | major / moderate / minor
evidence | yes | What supports it, specifically
source | yes | Where it came from. Asserted factors are weighted zero rather than dropped.
TAB STRUCTURE
Tab | Contains
The Report | Header stats, what the build produced and which sub-pillars it fed, introduction, and how we score. Same shape as the assessment.
What We Read | Composite and dimensions, evidence quality then and now, where the movement came from attributed by section, what is still missing ordered by cost, and where documents still disagree
Desirability | Header, sub-pillar summary, then per sub-pillar: element ledger, factor ledger, why it scores that, what would move it, and what is not yet in scope
Viability | Header, sub-pillar summary, then per sub-pillar: element ledger, factor ledger, why it scores that, what would move it, and what is not yet in scope
Feasibility | Header, sub-pillar summary, then per sub-pillar: element ledger, factor ledger, why it scores that, what would move it, and what is not yet in scope
Impact | Header, sub-pillar summary, then per sub-pillar: element ledger, factor ledger, why it scores that, what would move it, and what is not yet in scope
— | Ends with a per-dimension confidence note.
RULES
Rule | Reason
Every element in scope gets a row | A count is not checkable. A name is.
Absence is scored, never skipped | An element quietly dropped makes the score rest on less than it appears to.
Quality is graded separately from the fact | Otherwise a strong claim and a primary-grade fact look identical.
Positive and negative factors are both listed | A ledger of only problems is a complaint; only strengths is a pitch.
An asserted factor is weighted zero, not removed | Removing it hides the thinness.
Confidence is reported per dimension | It varies, and one figure for all four hides where the evidence is thin.
No element appears on two dimension tabs | Scored once, referenced from the other.
Each element carries the section that produced its evidence | A reassessment reads the whole record. Attribution is what makes that visible.
The reassessment is at least as detailed as the assessment | It has more to read: nine sections rather than a conversation and a deck.
Quality shift is reported beside score delta | A dimension can gain evidence without gaining score, and that must not read as progress.
What did not move is written as prominently as what did | A reassessment that lists only gains is a progress report.

## Decision Rules

DECISION RULES
Rule | Threshold | Action | Rationale
Same rubric | 128 measures, unchanged | Reject any edit | A re-scored venture on a new rubric is not comparable.
Same weights | From F_02 Weights & Thresholds | Reject any change | A re-weighted improvement is an artifact of measurement, not of the venture.
Same thresholds | Unchanged | Reject any change | Moving a threshold to produce a better second score is precisely the failure this guards against.
Applicability may change | Re-evaluated against business_stage | Recompute | A venture that moved stage has different applicable metrics, and that must be explained as STRUCTURAL.
Evidence tier caps | validation.real.evidence_tier caps every derived confidence | Enforce | Six months of building on simulated evidence does not upgrade it.
Every movement classified | ≥1 point | Block the report without classification | Unclassified movement is a list of numbers the founder cannot interpret.
REVEALED uncapped | Every revealed movement reported | No top-three limit | These are the findings the founder will resist and most needs.
Unmoved reported | Always | Block if absent | Work that moved no metric is what a founder most needs to know before presenting it as progress.
Confidence factor paired | Every composite reported with its confidence factor | Block | A score without it is not comparable to any other score.
Eight checks | All run | Block | These are the checks an analyst runs in the first hour.
HARD failure blocks all | Any of checks 1, 2, 3, 4, 6, 7 | Block every artifact | An arithmetic contradiction in an investor artifact ends the process, not the meeting.
Open conflict blocks | Any entry in registers.conflicts | Block | A conflict is two sources disagreeing. The system cannot pick one.
No averaging | Two disagreeing values | Report both, resolve at source | Averaging conceals a contradiction and produces a third number that is in no framework.
No footnoting | A failing check | Block, never caveat | A deck footnoting that revenue exceeds market size is worse than no deck.
Gate computed first | Before any Section 12 framework runs | Enforce ordering | F_06A–D read the gate. A gate computed afterwards is decoration.
Path forward mandatory | Every blocking report | Block a bare refusal | "Not ready" without a path is not a product either.
Commercial firewall | No awareness of subscription tier | Enforce | The gate does not soften because the founder is on the highest tier or plan.
Same judge | Strongest model for the score and the Finding | Enforce · record model_version | A cheaper judge on reassessment would make the delta measure the model.
Model change named | model_version differs from the initial run | State it in the delta | Otherwise a change of judge reads as progress.
Permission notice | Any new composite | Notify every active grantee through Deal Flow; mark their findings on old material stale | An investor reading a superseded score is misled by the platform.
Not free | Reassessment | Requires a staffed team | The free assessment is one per venture (The Product Scope: Round One v5.5).

## Output Contract

OUTPUT CONTRACT
Field path | Type | Max | Confidence | Notes
assessment.reassessment.scores | object | — | computed ‡ | Same 128 measures, same weights, new evidence
assessment.reassessment.composite | number | — | computed ‡ | Always paired with the confidence factor
assessment.reassessment.confidence_factor | number | — | computed ‡ | Share of applicable metrics populated
assessment.reassessment.coherence | object | — | computed ‡ | Eight checks, each pass or fail with values
assessment.reassessment.model_version | string | — | computed | The model that produced the score and the Finding
assessment.reassessment.trigger | enum | — | recorded | investment_readiness / on_request / after_change, with who and when
assessment.delta.pillar_deltas | array | 5 | computed ‡ | Then, now, movement, dominant movement type
assessment.delta.metric_movements | array | — | computed ‡ | Every movement ≥1 point, classified
assessment.delta.earned_summary | array | 3 | — | Each naming the work that produced it
assessment.delta.revealed_summary | array | — | — | Uncapped. Every one reported.
assessment.delta.unmoved | array | — | — | Work done, no metric moved. Mandatory.
assessment.readiness_gate | object | — | computed ‡ | ROOT · PASS / CONDITIONAL / BLOCKED · read by F_06A–D
assessment.readiness_gate.blocking | array | — | — | Check, both values, owning frameworks, resolution
assessment.readiness_gate.path_forward | array | — | — | Shortest route per blocking condition, with a time estimate
registers.gaps | array | — | — | Updated with everything the re-assessment could not evidence
DOWNSTREAM CONSUMERS
Consumer | Needs
F_06A Investor Materials | The gate. Refuses to generate on BLOCKED; restricts artifact set on CONDITIONAL.
F_06B Valuation | The gate and the confidence factor. A point valuation is never produced below PASS.
F_06C Data Room & Terms | registers.gaps — the data room index is largely a list of what is missing.
F_06D Fundraising Strategy | The composite and the delta. Timing advice depends on both.
The founder | The delta. It is the only account they will get of what six months of work did.
Investors holding a Permission (via Deal Flow) | A notice of the new composite and confidence. Their findings on old material are marked stale.
FIELDS
Field path | Type | Max | Confidence expected | Notes
investment.venture_score | object | — | computed | Fresh assessment on the F_02 rubric
investment.venture_score.composite | integer | — | — | 0–100
investment.venture_score.confidence | float | — | — | 0–1
investment.venture_score.stage | enum | — | per evidence | Reassessed, not carried forward
investment.venture_score.evidence_tier | integer | — | — | Caps what artifacts may be produced
investment.venture_score.delta | object | — | computed | Computed last. Never an input.
investment.venture_score.still_excluded | array | — | — | Gaps that survived the build programme

## Quality & Anti-Patterns

QUALITY BAR & ANTI-PATTERNS
PASS CRITERIA
1 | The same 128 measures, weights and thresholds as F_02 — none edited
2 | Metric applicability re-evaluated against current business_stage, and any change explained as STRUCTURAL
3 | New documents routed through the F_02 intake path before scoring
4 | validation.real.evidence_tier applied as a confidence ceiling on every derived score
5 | Composite and confidence factor reported together, for both then and now
6 | Every movement ≥1 point classified EARNED / REVEALED / DEGRADED / STRUCTURAL
7 | Every REVEALED movement reported, uncapped
8 | The unmoved section populated
9 | All eight coherence checks run, with both values shown on any failure
10 | The readiness gate computed before any Section 12 framework runs
11 | On BLOCKED: a blocking report with a specific path forward and a time estimate — never a weakened artifact
12 | The score and the Finding ran on the strongest model and the model version is recorded
13 | Every active Permission grantee notified through Deal Flow; findings on old material marked stale
ANTI-PATTERNS
Anti-pattern | Example | Why it fails
Re-weighting | Adjusting weights so the second score reflects the work done | The improvement becomes an artifact of measurement. The founder is misled by their own system.
Threshold drift | Lowering a threshold that the venture narrowly misses | The gate stops meaning anything, and it is the only thing standing between a weak venture and a real meeting.
Upgrading simulated evidence | Treating six months of building as validation | simulated never becomes validated by regeneration, elaboration or time.
Unclassified movement | A delta table of numbers with no movement types | The founder cannot tell whether a fall means the venture got worse or that they found out what it was.
Hiding revealed findings | Leading with earned movements and burying the falls | The revealed findings are what the build was for. Concealing them makes the whole process decorative.
Omitting the unmoved | Reporting only what changed | A founder presents four months of brand work as progress to an investor who scores none of it.
Averaging a conflict | Two revenue figures reconciled to their midpoint | Produces a third number that appears in no framework and cannot be defended.
Footnoting a hard failure | A deck noting that projections exceed market size | Worse than no deck. It signals the venture knew and proceeded.
Bare refusal | "The venture is not investment ready" | Accurate and useless. The path forward is the product.
Gate computed last | Producing the deck, then checking readiness | The gate exists to prevent the artifact, not to grade it.
Softening for a paying tier | A more generous gate on the highest package | The commercial firewall applies here. The gate protects the founder, not the funnel.
Anti-pattern | Instead
Updating the initial score rather than reassessing | Anchors every judgement on the first number
Consulting the earlier score before assessing | The specific failure this framework exists to prevent
Treating a lower score as a failure of the assessment | Deeper evidence sometimes reveals a weaker business
Carrying the stage forward without reassessing | It may not have moved
Omitting measures that are still excluded | A gap that survived a whole build programme is the most informative finding here
A delta report with no "what did not move" | It is the most useful part