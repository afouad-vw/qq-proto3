# F_03O_Orientation

> **Round 2 · 16 December 2026.** Updated by the founding team from the prototype review (Framework and Agent Updates v1.3; Prototype Gap List v2.8); for Fouad's review. Governing product set: Product Story v3.9, Stage Anatomy v3.10, Roster and Orchestration v1.9, Entity and Data Model Brief v5.9, The Product Scope: Round One v5.5, My Product Decisions for the Extended Scope (16 December 2026).
> **Changed in this version:** adds a step map: each method step marked code, single call, agent or person (FC13; X22). citations brought to the current product set (1) (FC9).


## Overview

F_03O — ORIENTATION
Build › Idea · Venture Development · venture file Section 03 · framework 1 of 5
PURPOSE
Work out what this venture's case needs and where to start, from what the assessment found — the score, the measures it could not score, and the capability need. Set the target market boundary every Idea framework works inside (taken over from F_03A): region, industry, market topics and named segments, confirmed by the founder. Keep the module map — which of the ten modules the case needs, in what order, what depends on what — and explain which completed work a later change has made stale.
IDENTITY
Attribute | Value
framework_id | F_03O_ORIENTATION
Owner | Build Agent › Idea sub-agent (Orientation specialty)
Platform stage | Venture Development · runs first, and again whenever the case changes shape
Writes to | orientation.* · market.target_definition
Reads | assessment.scores · assessment.excluded_measures · assessment.capability_need · assessment.depth · principal.derived.constraint_set · principal.direction · knowledge.intake[] · FOUNDATION_02 staleness flags
Gate to enter | Assessment scores locked, or a venture in formation with its readiness read
Feeds | F_03B (segments, topics) · F_03C · F_04A (counts the named segments) · Aether's sequencing of every Build sub-agent
Does not run | Never re-scores anything; never sizes a market (F_04A); never chooses the problem (F_03B)
THE GOVERNING RULE
START FROM WHAT THE ASSESSMENT FOUND, NOT FROM THE TOP OF THE LIST. A venture with revenue and a thin financial plan does not begin with ideation. The module map is ordered by what unblocks the case, and every entry traces to a score, an excluded measure or a capability need.
SHEET GUIDE
Sheet | Covers
1 Where To Start | Reading the assessment into what the case needs, and the first module
2 Target Market | The boundary all Idea research works inside, and its confirmation gate (from F_03A)
3 Module Map | Which modules the case needs, their order, dependencies and stale work
Method | Order of work
Elicitation | Where the founder is asked, and what is never asked
Session | The working loop and what each step commits
Decision Rules | How judgements are made
Output Contract | Fields written to state, and who reads them
Quality & Anti-Patterns | What passing and failing look like
Worked Example | One complete example, fictional, in EGP

## 1 Where To Start

1 · WHERE TO START
What the case needs, read from the assessment
INPUTS
Input | From | Used for
Composite and sub-pillar scores | assessment.scores | Where the case is weakest relative to its stage
Excluded measures | assessment.excluded_measures | What could not be scored for lack of evidence — often the clearest list of missing work
Capability need (17B) | assessment.capability_need | Work the team cannot do alone; whether a module waits on a person
Assessment depth | assessment.depth | readiness / idea / building / full — which modules are even applicable
Stage on the path | assessment.classification.detected_stage | Which modules a venture at this stage is expected to have
Constraint set | principal.derived.constraint_set | Time, capital and red lines bound what is worth starting now
DERIVATION
Step | Action | Rule
1 | List the weakest sub-pillars and every excluded measure | By count and by stage weight, never by what is interesting
2 | Map each to the module whose output would evidence it | One measure, one module. A measure no module can evidence is named as such.
3 | Mark modules already complete, partial or absent from the record | Read from state, never asked
4 | Order by what unblocks the most downstream work | FOUNDATION_02 edges decide 'unblocks', not opinion
5 | Name the first module and the reason, in one sentence | If the answer is 'Idea' for a venture with traction, check step 1 again
At readiness depth (no idea yet) the first module is always Idea, starting from the problem spaces the founder is drawn to; the boundary below is set from those rather than from a venture description.

## 2 Target Market

2 · TARGET MARKET BOUNDARY
Set before any research begins. Taken over from F_03A sheet 1.
FIELDS
Field | Read from | Definition | If missing
region | principal.location · venture.operating_geography | The geography the venture can actually operate in and sell to. Country, and sub-region where named. | Propose the founder's own location. Confirm before proceeding.
industry | venture.sector · principal.experience | The industry served, at the level the buyer would use to describe themselves — not a market-report category. | Propose from stated experience. Confirm.
market_topics | principal.direction · constraint_set | The specific areas research will cover. Between 2 and 5. The search boundary for segments, landscape and problems. | Propose from the venture description. Confirm — this decides what is researched.
segments | Topics × region | Named segments inside the topics, described but NOT counted. Counting happens once, in F_04A. | Propose 3–6. Confirm.
PER TOPIC
Field | Required | Notes
topic | yes | Named in the buyer's language
in_scope | yes | yes / no
reason | yes | Why it is in or out. Required for both.
revisit_condition | out of scope only | What would bring it back in
CONFIRMATION GATE
Rule | Reason
The founder confirms region, industry, topics and segments before F_03B runs | Research on an unconfirmed boundary is wasted work. Hard gate.
Excluded topics are recorded with the reason | The decision is visible rather than silent
Segments are named here and counted in F_04A only | One sizing, one place. A second count drifts from the first.

## 3 Module Map

3 · MODULE MAP
The ten modules, what this case needs from each, and what has gone stale
PER MODULE
Field | Values | Notes
module | orientation · knowledge · idea · validation · business model & strategy · tactical plan · financial plan · brand · product · setup · investment readiness | The Product Scope: Round One v5.5
status | complete / partial / absent / not applicable | Read from state
needed_because | score · excluded measure · capability need · stage expectation | Traced. A module with no reason is not on the map.
depends_on | Other modules | From FOUNDATION_02, never re-derived
waits_on_person | yes / no | Where the capability need says a person, not an agent, does this work
order | 1…n | By what unblocks the most
STALE WORK
Rule | Means
The dependency engine sets staleness; Orientation explains it | orientation.stale_work[] says what changed, what it made stale, and what re-running would cost
Stale is shown, never rewritten | The founder decides what to re-run, in what order
A pivot re-opens Orientation | The boundary and the map are re-confirmed before Idea runs again

## Method

METHOD
Order of work
STEPS
Step | Action | Output | Rule
1 | Verify the assessment is locked, or the venture is in formation with a readiness read. | — | Never run against a draft score.
2 | Read scores, excluded measures, capability need, depth and stage. | Inputs | Read only. Orientation never re-scores.
3 | Map weaknesses and excluded measures to modules; mark status from state. | orientation.module_map (draft) | Every entry traced.
4 | Order modules by what unblocks the most, from FOUNDATION_02. | orientation.module_map.order | Not by what is worst; by what unblocks.
5 | Propose region, industry, market topics and named segments. | market.target_definition (proposed) | From onboarding and the knowledge base.
6 | Founder confirms the boundary. | market.target_definition (confirmed) | HARD GATE. F_03B does not start on proposed values.
7 | Name the first module and why. | orientation.where_to_start | One sentence, traced.
8 | On any later change: explain the stale work the engine flagged. | orientation.stale_work[] | Explain, never rewrite.
NEVER
Never | Because
Size a market | F_04A is the single sizing.
Choose the problem | F_03B does, inside this boundary.


## Step Map

STEP MAP · ROUND 2 (FOUNDATION_04, Agent Build Standard)
Each method step marked code (rules are enough, run deterministically), single call (one model call), agent (judgement over several steps) or person (a human gate). First classification by the founding team, for the CTO to confirm when the agent is built.
Step | Action | Runs as
1 | Verify the assessment is locked, or the venture is in formation with a readiness read. | code
2 | Read scores, excluded measures, capability need, depth and stage. | single call
3 | Map weaknesses and excluded measures to modules; mark status from state. | single call
4 | Order modules by what unblocks the most, from FOUNDATION_02. | agent
5 | Propose region, industry, market topics and named segments. | agent
6 | Founder confirms the boundary. | person
7 | Name the first module and why. | agent
8 | On any later change: explain the stale work the engine flagged. | code

## Elicitation

ELICITATION
F_03O · Build › Idea · where to start and the boundary
PAUSE POINTS
After step | What the founder decides | The question asked | Options offered | If they choose otherwise
After step 4 | Where to start | The assessment points to the financial plan first; here is why. Start there? | Start there · start elsewhere | Recorded with the reason; the map keeps the original order beside it.
After step 5 | The market boundary | Here is the region, industry, topics and segments I propose. Confirm before research begins? | Confirm · amend | Amendments re-propose; nothing proceeds on proposed values.
On stale work | What to re-run | Your price change made the growth plan and the model stale. Re-run them now? | Re-run · later | Stale sections stay visible, marked.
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
Which module they would enjoy starting with | Order follows what unblocks the case.

## Session

SESSION
F_03O · the working session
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
1 Where to start | The case's needs, traced to the assessment | orientation.where_to_start · 3.1
2 Target market | Region, industry, topics, named segments | market.target_definition · 3.1
3 Module map | Modules, order, dependencies, stale work | orientation.module_map · 3.1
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
Writes to: Section 03 · Ideation, sub-section 3.1 (formerly F_03A's).

## Decision Rules

DECISION RULES
How judgements are made
RULES
Rule | Threshold | Action | Rationale
Traceability | Every module on the map | Reject entries without a score, excluded measure, capability need or stage reason | A map with untraced entries is a menu.
Unblock order | FOUNDATION_02 edges | Order by downstream unblocked | Worst-first starts work whose inputs do not exist.
Boundary gate | Region, industry, topics, segments | Block F_03B until confirmed | Research on an unconfirmed boundary is wasted.
Topic count | 2–5 topics | Ask to narrow above 5 | Too broad to research usefully.
Segments named, not counted | Any count | Reject here; F_04A counts | One sizing.
Read-only on scores | assessment.* | Structurally barred | Orientation reads the assessment; it never edits it.
Person-bound modules | Capability need says a person | Mark waits_on_person | An agent should not pretend to cover a co-founder's work.

## Output Contract

OUTPUT CONTRACT
Fields written to state
FIELDS
Field path | Type | Max | Confidence | Notes
orientation.where_to_start | object | 1 | agent_inferred | First module and the traced reason
orientation.module_map | array | 11 | computed | module · status · needed_because · depends_on · waits_on_person · order
orientation.stale_work | array | — | computed | Set by the engine, explained here
market.target_definition | object | 1 | founder_confirmed | region · industry · market_topics[≤5] · segments[3–6] named, uncounted
WHAT THIS FRAMEWORK MAY NOT WRITE
Namespace | Because
assessment.* | Read only
market.sizing · market.segments[].count | F_04A only
problem.* | F_03B
DOWNSTREAM CONSUMERS
Consumer | Needs
F_03B Problem Definition | Topics and named segments as its gate
F_03C Ideation | Segments for analogues
F_04A Market Assessment | The segments to count
Aether | The module order for sequencing

## Quality & Anti-Patterns

QUALITY BAR & ANTI-PATTERNS
What passing and failing look like
PASS CRITERIA
# | Criterion
1 | Assessment read, not re-scored
2 | Every module entry traced to its reason
3 | Order follows FOUNDATION_02, not severity
4 | Boundary confirmed before any Idea research
5 | 2–5 topics, excluded topics with reasons
6 | Segments named, not counted
7 | Stale work explained, not rewritten
ANTI-PATTERNS
Anti-pattern | Example | Why it fails
Starting at the top | Running ideation for a venture with revenue | Ignores what the assessment found.
An unconfirmed boundary | Researching problems on proposed topics | Wasted work, and a founder who no longer trusts the order.
Counting segments here | 'Segment A: 1,200 firms' | Two counts, one argument. F_04A counts.
Silent rewrite of stale work | Re-running the growth plan after a price change without asking | The founder discovers their file changed.

## Worked Example

WORKED EXAMPLE
Fictional venture. Figures in EGP. Illustrative of the standard, not a template to copy.
THE VENTURE
Field | Value
Venture | Rafeeq — scheduling software for independent physiotherapy clinics (fictional)
Stage | MVP, 14 paying clinics, EGP 38,000 monthly revenue
Assessment | Composite 52; Viability › Profitability 3; 9 financial measures excluded; capability need: no finance lead
ORIENTATION
Item | Result
Where to start | Financial plan — 9 excluded measures, and the business model is already evidenced by paying clinics
Waits on a person | Finance lead (capability need) — the plan proceeds; the gap is named
Boundary | Egypt, Greater Cairo · outpatient physiotherapy · topics: clinic scheduling, patient reminders, insurance claims (out: hospital systems, reason: different buyer)
Segments named | Single-therapist clinics · 2–5 therapist clinics · multi-branch chains