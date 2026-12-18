# F_04V_Real_World_Validation

> **Round 2 · 16 December 2026.** Updated by the founding team from the prototype review (Framework and Agent Updates v1.3; Prototype Gap List v2.8); for Fouad's review. Governing product set: Product Story v3.9, Stage Anatomy v3.10, Roster and Orchestration v1.9, Entity and Data Model Brief v5.9, The Product Scope: Round One v5.5, My Product Decisions for the Extended Scope (16 December 2026).
> **Changed in this version:** adds a step map: each method step marked code, single call, agent or person (FC13; X22). verdict routing corrected: a price-only pivot goes to the business model and pricing, not back to Idea; recommendations applied or skipped by the founder before anything downstream uses them (FC22; C6); evidence grades on the single reliability scale (FC7).
> **Tracked regulatory questions** (Licence Decision Record and Register v1, routed to the Regulatory and Compliance workstream; nothing here changes until it rules): R-06.



## Overview

F_04V — REAL-WORLD VALIDATION
Build › Validation · Venture Development · venture file Section 04 · runs beside F_04A Market Assessment
PURPOSE
Test the concept with real people. Take F_03D's handoff — the aspects ranked riskiest first, the questionnaire and the simulated column — run the real-world test plan, record offline interviews by structured entry, upload or partial answers, and report real and simulated results in two columns. The real result governs. The evidence tier rises only on real results. Recommendations go back to Build › Idea with the proposed values pre-filled; kill, pivot or proceed is the founder's verdict.
IDENTITY
Attribute | Value
framework_id | F_04V_REAL_VALIDATION
Owner | Build Agent › Validation sub-agent
Platform stage | Venture Development
Writes to | validation.real.*
Reads | validation.simulated.* (F_03D handoff) · concept.* · problem.selected_problems · market.target_definition · market.segments
Gate to enter | F_03D simulated verdict recorded as proceed_to_real_world, and the concept confirmed
Feeds | validation.real.evidence_tier (caps all business model and plan confidence) · validation.real.verdict (gate into Business model & strategy) · F_04A · F_04B1
Source | Built from F_03D's former sheet 5 Real Interviews and its verdict gate (carry/F_04V_from_F_03D_real_interviews.md)
THE GOVERNING RULE
THE REAL RESULT GOVERNS. Real and simulated results sit in two columns and are never averaged. Where they disagree, the real result stands and the disagreement is a finding about the simulation. No volume of simulated agreement raises the evidence tier.
SHEET GUIDE
Sheet | Covers
1 Test Plan | The real-world test plan, from F_03D's handoff, with fail criteria
2 Real Interviews | How real answers are added, and the fields per participant (from F_03D)
3 Two Columns | Real beside simulated, the evidence tier, and the verdict
Method | Order of work
Elicitation | Where the founder is asked, and what is never asked
Session | The working loop and what each step commits
Decision Rules | How judgements are made
Output Contract | Fields written to state, and who reads them
Quality & Anti-Patterns | What passing and failing look like
Worked Example | One complete example, fictional, in EGP

## 1 Test Plan

1 · REAL-WORLD TEST PLAN
What to test first, with whom, and what would count as failure
PER TEST
Field | Required | Notes
aspect | yes | From F_03D's handoff, riskiest first
hypothesis | yes | What would have to be true
who | yes | Which named segment, and how many people
method | yes | Interview · observation · pilot · pre-sale · landing-page test
pass_condition | yes | Stated before anyone is asked
fail_condition | yes | MANDATORY. A test that cannot fail is theatre.
simulated_result | yes | Carried from F_03D, labelled simulated
RULES
Rule | Reason
Riskiest assumption first | The cheapest way to find out the concept is wrong
Pass and fail set before results | Thresholds set afterwards bend to the result
Every selected segment covered | An unasked segment is an untested assumption
The questionnaire is reused verbatim | So real and simulated answers compare question for question

## 2 Real Interviews

2 · REAL INTERVIEWS
Added by the founder from conversations with actual people. Never merged with simulated results.
HOW THEY ARE ADDED
Route | How | Notes
Structured entry | The founder answers the questionnaire on behalf of a named participant | Fastest. Keeps question mapping intact.
Upload | Transcript, notes or a recording summary uploaded as a document | The agent maps statements to question_ids and shows the mapping for confirmation before use
Partial | Some questions answered, others not | Accepted. Unanswered questions are recorded as not asked, never inferred.
FIELDS PER REAL PARTICIPANT
Field | Required | Notes
participant_id | yes | real_01 …
role_and_segment | yes | Must map to one of the named segments
organisation | yes | Named or anonymised consistently
date | yes | —
conducted_by | yes | Who ran the interview
answers | yes | Mapped to question_id where possible
unmapped_statements | where present | Anything said that does not map to a question. Often the most valuable material — kept.
Participants are third parties. Only what the test needs is held, under legitimate interest, minimised; names may be anonymised consistently.

## 3 Two Columns

3 · TWO COLUMNS, THE TIER AND THE VERDICT
Real governs. The tier rises only on real results.
HOW REAL RESULTS CHANGE THE ANALYSIS
Rule | Effect
Real results are reported separately from simulated | Two columns, never one average
Where they disagree, the real result governs | And the disagreement is reported as a finding about the simulation
Evidence tier rises only on real results | Simulation cannot raise the tier at any volume
One real participant outweighs six personas | For any aspect they both cover
Aspects with no real coverage stay marked simulated | Even where every persona agreed
EVIDENCE TIER
Tier | Reached when | Caps
1 | Simulated only | All business model and plan confidence at assumption
2 | At least 5 real conversations, every selected segment covered | Supports a teaser and a conditional readiness gate
3 | At least 10 real conversations, every selected segment covered, the riskiest assumption passed | Supports the full investor set
— | Confirmed December 2026 (Master Guide open decision 4).
VERDICT · THE FOUNDER'S
Option | Effect
Proceed | validation.real.verdict = proceed; Business model & strategy opens
Pivot | Routed by what failed: the problem or the concept goes back to Build › Idea (F_03B or F_03C); a price-only pivot goes to the business model and pricing (F_04B1, F_04C3), the concept unchanged. The recommendations are pre-filled, and each is applied or skipped by the founder; nothing downstream uses a recommendation until it is applied.
Revalidate | A revised test plan; nothing downstream opens
Kill | Recorded as the founder's decision with the evidence beside it

## Method

METHOD
Order of work
STEPS
Step | Action | Output | Rule
1 | Load F_03D's handoff: aspects riskiest first, questionnaire, simulated column, who to speak to. | — | Gate: simulated verdict = proceed_to_real_world.
2 | Draft the test plan with pass and fail conditions. | validation.real.test_plan | Fail condition mandatory on every test.
3 | Founder runs the conversations; answers added by entry, upload or partial. | validation.real.participants[] | Uploads mapped and confirmed before use.
4 | Report real beside simulated, per aspect. | validation.real.results | Two columns. Real governs.
5 | Compute the evidence tier. | validation.real.evidence_tier | From real results only.
6 | Draft recommendations back to Idea, each traced to a real finding. | validation.real.recommendations | Max 3. Pre-filled, never applied automatically.
7 | Founder records the verdict. | validation.real.verdict | HUMAN GATE. The agent does not decide.
NEVER
Never | Because
Average real and simulated | A third number from neither source.
Record a verdict for the founder | A kill an agent made is one no founder honours.


## Step Map

STEP MAP · ROUND 2 (FOUNDATION_04, Agent Build Standard)
Each method step marked code (rules are enough, run deterministically), single call (one model call), agent (judgement over several steps) or person (a human gate). First classification by the founding team, for the CTO to confirm when the agent is built.
Step | Action | Runs as
1 | Load F_03D's handoff: aspects riskiest first, questionnaire, simulated column, who to speak to. | code
2 | Draft the test plan with pass and fail conditions. | single call
3 | Founder runs the conversations; answers added by entry, upload or partial. | code
4 | Report real beside simulated, per aspect. | agent
5 | Compute the evidence tier. | code
6 | Draft recommendations back to Idea, each traced to a real finding. | single call
7 | Founder records the verdict. | person

## Elicitation

ELICITATION
F_04V · Build › Validation · real people
PAUSE POINTS
After step | What the founder decides | The question asked | Options offered | If they choose otherwise
After step 2 | Whether the plan is right | Here is what to test first, with whom, and what would count as failure. Run it? | Run · amend | Amendments re-draft the plan; fail conditions stay mandatory.
After upload | Whether the mapping is right | I mapped these statements to these questions. Correct? | Confirm · fix | Unconfirmed mappings are not used.
After step 6 | THE VERDICT | Here is what real people said and where the simulation was wrong. Proceed, pivot, revalidate or kill? | Proceed · pivot · revalidate · kill | Recorded as the founder's verdict with the evidence beside it. Never overruled.
RULES
Rule | Reason
The agent asks only what is the founder's to decide | Selection, scope, price, risk appetite and trade-offs are founder decisions. Anything the agent can determine from evidence, it determines.
One question per pause | A pause carrying three questions gets one answer and two silent defaults.
Every question states what it changes downstream | A founder cannot weigh a decision whose consequence is hidden from them.
Options are real, and the recommended one is named | Presenting a recommendation as a neutral menu is a way of avoiding responsibility for it.
A choice against the recommendation is recorded, not argued | Once. The reasoning is already written down. The founder may know something the evidence does not carry.
The agent does not advance past an unanswered pause | A default taken silently becomes an assumption nobody remembers making.
Every answer is written to state with who gave it and when | A decision without provenance is indistinguishable from a guess later.
NEVER ASKED
The agent must not ask | Because
Anything already in state | Re-asking signals the agent did not read the file, and invites an inconsistent second answer.
Anything a connected channel or uploaded document already answers | A fact from a source outranks a fact from memory.
A question whose answer the agent will override anyway | Asking for form and then ignoring the answer is worse than not asking.
For a number the framework is meant to compute | If the agent asks the founder for the market size, the framework has failed.
What participants 'probably' would have said | Unasked is recorded as not asked.
Whether the founder feels validated | Feeling is not evidence.

## Session

SESSION
F_04V · the working session
THE LOOP — REPEATED ONCE PER STEP
# | Stage | Who | What happens
1 | Agent drafts | Agent | The step is produced in full, from state and evidence. Not a summary or an outline — the actual section.
2 | Draft opens in the panel | System | It appears in the right-hand panel marked DRAFT, beside the conversation, so the founder reads the work rather than a description of it.
3 | Agent states what it needs | Agent | One question, what it changes downstream, options with the recommendation named. See the Elicitation sheet.
4 | Founder reviews and responds | Founder | Approve, amend, or ask for a change. An amendment re-drafts the same step; it does not skip forward.
5 | Agent re-drafts if amended | Agent | The panel updates in place. The previous draft is kept and reachable, never overwritten silently.
6 | Approval commits | System | On approval the section is written to state and appears in the venture's record. Until then it exists only as a draft.
WHAT EACH STEP PRODUCES AND WHERE IT LANDS
Step | Draft produced | On approval, commits to
1 Test plan | Tests with pass and fail conditions | validation.real.test_plan · 4.7
2 Real interviews | Participants and mapped answers | validation.real.participants · 4.7
3 Results and tier | Two columns, evidence tier | validation.real.results · evidence_tier · 4.7
4 Verdict | The founder's decision with the evidence | validation.real.verdict · 4.7
APPROVAL RULES
Rule | Reason
Nothing reaches the record unapproved | A founder must be able to open their venture file and know every word in it was seen and accepted.
A draft is visible but clearly marked | Hiding the draft makes the conversation abstract. Presenting it as final makes approval meaningless.
Approval is per step, not per framework | A founder who must approve nine sections at once approves none of them.
Superseded drafts are kept and reachable | The reasoning behind a rejected version is often needed later.
Approval is recorded with who and when | A committed section without provenance is indistinguishable from a generated one.
RE-RUN AND STALENESS
Rule | Reason
Re-running produces a new draft, never an in-place edit | The founder compares old against new and approves the change, rather than discovering it.
A dependency change marks the section stale, it does not rewrite it | FOUNDATION_02 decides what goes stale. Staleness is a flag, not an instruction to act.
A stale section stays visible, marked stale | Removing it hides the fact that the record has drifted.
VENTURE FILE TARGET
Writes to: Section 04 · Market Context, sub-section 4.7 Real-world validation.

## Decision Rules

DECISION RULES
How judgements are made
RULES
Rule | Threshold | Action | Rationale
Fail criteria | Every test | Block the plan without them | A test that cannot fail is theatre.
Real governs | Real and simulated disagree | Real stands; disagreement logged as a simulation finding | Simulated enthusiasm must not reach investor materials.
Tier from real only | validation.real.evidence_tier | Never raised by simulated results | FOUNDATION_02 HARD edge.
Tier thresholds | Tier 2 ≥5, tier 3 ≥10 real conversations, all segments covered | Compute | Confirmed December 2026.
Segment coverage | Every selected segment | Block tier 2+ if any uncovered | An unasked segment is untested.
Partial answers | Unanswered questions | Record as not asked | Inference fills exactly the gaps that matter.
Verdict | Founder only | Never set by the agent | FOUNDATION_04 human gate.
Contradiction routing | Real results contradict the concept | Back to Idea, recommendations pre-filled | FOUNDATION_02: the founder decides; the system does not choose.

## Output Contract

OUTPUT CONTRACT
Fields written to state
FIELDS
Field path | Type | Max | Confidence | Notes
validation.real.test_plan | array | — | agent_inferred | aspect · hypothesis · who · method · pass · fail · simulated_result
validation.real.participants | array | — | founder_stated | participant fields; third-party data minimised
validation.real.results | array | — | validated | Per aspect: real · simulated · governs = real · divergence
validation.real.evidence_tier | enum 1–3 | — | computed | Raised only by real results
validation.real.recommendations | array | 3 | agent_inferred | what_changes · current · proposed · basis · impact_if_ignored
validation.real.verdict | enum | — | founder_confirmed | proceed / pivot / revalidate / kill — GATE
WHAT THIS FRAMEWORK MAY NOT WRITE
Namespace | Because
validation.simulated.* | F_03D's; read only
concept.* · problem.* | Changes go back to Idea as pre-filled recommendations
DOWNSTREAM CONSUMERS
Consumer | Needs
F_04B1 Business Model | verdict = proceed to enter; real results govern
Every plan framework | The evidence tier as confidence cap
F_06A Investor Materials | Which findings are real, labelled
Build › Idea | Recommendations when the concept is contradicted

## Quality & Anti-Patterns

QUALITY BAR & ANTI-PATTERNS
What passing and failing look like
PASS CRITERIA
# | Criterion
1 | F_03D handoff loaded; gate checked
2 | Every test has a fail condition set in advance
3 | Every selected segment covered or the gap named
4 | Real and simulated in two columns, never averaged
5 | Tier computed from real results only
6 | Recommendations traced to real findings, max 3
7 | Verdict recorded as the founder's
ANTI-PATTERNS
Anti-pattern | Example | Why it fails
Averaging columns | 'Interest 7.5 across simulated and real' | Hides where the simulation was wrong.
A plan that cannot fail | 'Talk to 10 customers' | No result is possible.
Upgrading on volume | Tier 2 from 40 personas | Simulation never raises the tier.
Agent verdict | 'The concept should be killed' | The verdict is the founder's.

## Worked Example

WORKED EXAMPLE
Fictional venture. Figures in EGP. Illustrative of the standard, not a template to copy.
REAL VS SIMULATED
Aspect | Simulated (6 personas) | Real (7 clinics) | Governs
Clinics lose revenue to no-shows | 6 of 6 agree | 7 of 7 agree, median 4 no-shows a week | Real: confirmed
Would pay EGP 900 a month | 5 of 6 yes | 2 of 7 yes; 5 cap at EGP 500 | Real: contradicted — pricing to the business model (F_04B1, F_04C3)
Evidence tier | — | 7 conversations, all 3 segments | Tier 2
VERDICT
Item | Result
Recommendation | Revise price point to EGP 450–500 (rec_01, basis: 5 of 7 real)
Founder verdict | Pivot — price only; concept unchanged