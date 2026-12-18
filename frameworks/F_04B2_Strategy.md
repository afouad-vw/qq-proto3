# F_04B2_Strategy

> **Round 2 · 16 December 2026.** Updated by the founding team from the prototype review (Framework and Agent Updates v1.3; Prototype Gap List v2.8); for Fouad's review. Governing product set: Product Story v3.9, Stage Anatomy v3.10, Roster and Orchestration v1.9, Entity and Data Model Brief v5.9, The Product Scope: Round One v5.5, My Product Decisions for the Extended Scope (16 December 2026).
> **Changed in this version:** the rule-sets this framework names are written down in FOUNDATION_08 Rule Sets and read from there (FC15). adds a step map: each method step marked code, single call, agent or person (FC13; X22). adds a step map: each method step marked code, single call, agent or person (FC13; X22).
> **One model (FC1).** The Method, Decision Rules and Output Contract govern this framework. Where a domain sheet differs from them, they apply, and the sheet is rewritten to them in one namespace when the workbook is next regenerated.



## Overview

F_04B2 — STRATEGY
Build › Business model & strategy · Venture Development · venture file Section 05 · framework 2 of 2
IDENTITY
Attribute | Value
framework_id | F_04B2_STRATEGY
Purpose | Define the high-level direction for building the business model. Not an execution plan — the direction the plan will follow.
Objective of the roadmap | Build momentum toward profitable, sustainable growth, at a high level of efficiency and effectiveness.
Reads | model.* · market.* · concept.* · principal.derived.constraint_set
Feeds | Every tactical framework · financial.phasing · investment.narrative
WHAT THIS FRAMEWORK PRODUCES
Part | Contains
1 Direction | Final positioning, mission, vision, strategic objectives
2 Roadmap | The phases, and the logic of why they run in that order
3 Phase detail | Per phase: duration, start and end triggers, focus, objectives, key activities, KPIs
4 Governing the strategy | What forces a revisit, and the dos and don'ts of execution
Conclusion | Summary of the direction
SHEET GUIDE
Sheet | Covers
1 Direction | Positioning · mission · vision · strategic objectives
2 Roadmap Logic | Phase sequence and the internal and external factors that shape it
3 Phase Definition | The required fields per phase
4 Strategy Governance | Revisit triggers, and the execution dos and don'ts
Conclusion | Summary

## 1 Direction

1 · DIRECTION
Where the business is going, stated before how it gets there.
FINAL POSITIONING
Where the business intends to stand once the model is built — not where it stands today. Stated as a single sentence that a customer would recognise and a competitor could not claim.
Field | Required | Notes
positioning_statement | yes | For [target customer], [name] is the [category] that [differentiator].
category | yes | The category the business intends to be understood as belonging to
differentiator | yes | The one thing no other player offers. Must be checkable against the market assessment landscape.
evidence | yes | What supports the differentiator claim today, and what does not yet
what_we_are_not | yes | What the business deliberately does not claim. Prevents drift.
MISSION AND VISION
Field | Definition | Rules
Mission | What the business does, and for whom, now | Present tense. One sentence. No aspiration.
Vision | What the market looks like if the business succeeds | Describes a changed state, not a company size or a revenue figure.
A vision stating a revenue number or a headcount is a target, not a vision. A mission describing an ambition is a vision. Where the two are indistinguishable, both are too vague.
STRATEGIC OBJECTIVES
Field | Required | Notes
objective_id | yes | so_01 …
objective | yes | What must be true for the positioning to be reached
why_it_matters | yes | What fails if this is not achieved
measured_by | yes | How it will be known — a stated condition, not a feeling
horizon | yes | Which phase or phases it spans
depends_on | where applicable | Other objectives that must come first
Rule | Reason
Between 3 and 5 strategic objectives | More than five is a task list, not a strategy
Each is a condition, not an activity | "Sell without founder involvement" is an objective. "Hire a salesperson" is an activity.
Each traces to the positioning | An objective that does not move the business toward its positioning does not belong
Ordered by dependency, not by preference | Some objectives cannot start until others are met

## 2 Roadmap Logic

2 · ROADMAP LOGIC
The phase sequence, and why it runs in that order.
THE OBJECTIVE THE SEQUENCE SERVES
The roadmap exists to build momentum toward profitable, sustainable growth with a high level of efficiency and effectiveness. Every phase boundary is set where continuing without proving something would waste effort. A sequence that could be reordered without consequence has not been reasoned.
Principle | Means | Consequence if ignored
Prove before scaling | Each phase proves one thing the next depends on | Scale is built on an unproven assumption and the cost of being wrong multiplies
Efficiency before volume | Establish that the model works at low volume before adding cost | Growth that consumes more than it returns
Sequence by dependency, not by ambition | What must be true first goes first | Work is redone when an earlier assumption fails
One thing per phase | A phase proving two things proves neither cleanly | An ambiguous result and no clear decision
Bounded by the real constraint | Phase length respects runway, capacity and the shortest-limit resource | A phase that outruns its constraint ends badly regardless of progress
FACTORS THAT SHAPE THE SEQUENCE
Type | Factor | What it does to the roadmap
Internal | Capital available and runway | Sets the maximum length of the early phases
Internal | Team capacity and coverage gaps | Determines what can run in parallel and what cannot
Internal | Founder commitment and availability | The shortest-committed founder bounds the first phase
Internal | What is already built or proven | Phases that would prove something already proven are removed
External | Regulatory timing | Can create a deadline that pulls a phase earlier
External | Competitive movement | A likely entrant compresses the window for establishing position
External | Market readiness and buyer sophistication | Long sales cycles lengthen any phase that depends on customer counts
External | Supply and currency exposure | Constrains how fast physical delivery can scale
Every phase boundary in the roadmap names which of these factors set it. A boundary with no stated factor was chosen for convenience.
ROADMAP FIELDS
Field | Required | Notes
phase_count | yes | Between 3 and 5
sequence_logic | yes | Prose. Why this order and not another — the argument, not a restatement of the phases.
bounding_factor | yes | Which internal or external factor sets the shape of the overall roadmap
momentum_argument | yes | How each phase makes the next one cheaper, faster or more certain

## 3 Phase Definition

3 · PHASE DEFINITION
What every phase must state. High-level only — detailed planning belongs to the tactical frameworks.
REQUIRED FIELDS PER PHASE
Field | Required | Notes
phase_id | yes | ph_01 …
phase_name | yes | Named for what it proves, not for a timeframe
duration | yes | In months, with a range where uncertain
start_trigger | yes | The condition that begins the phase. Not a date — a state.
end_trigger | yes | The condition that ends it. All parts must be true. This is the gate to the next phase.
focus | yes | The single thing this phase is about, in one line
objectives | yes | Maximum 3. Each a condition to be reached, not an activity.
key_activities | yes | 3–6. What the business does during the phase.
kpis | yes | 2–4. How progress is known during the phase, not only at the end.
what_this_phase_does_not_do | yes | Deliberate exclusions, so effort is not spread
team_and_burn | yes | Headcount and monthly cost, high level
risks_to_the_phase | where present | What would stop it, and the early signal
TRIGGERS
A trigger is a state, not a date. "Month 6" is a plan. "Three customers have acted on an attributed finding" is a trigger. Dates slip and the phase continues regardless; a state trigger forces the question of whether the phase actually succeeded.
Trigger type | Good | Poor
Start | The previous phase's end trigger is met | A calendar date
End | A measurable condition, all parts true | "Good progress made"
End | Includes a behavioural condition where possible | Counts alone — a customer who bought and did nothing is not the same as one who acted
KPI RULES
Rule | Reason
2–4 per phase | More and none is watched
At least one leading indicator | A lagging KPI reports a phase that has already succeeded or failed
Each states what a move causes | A KPI that changes nobody's behaviour should not be collected
Measurable with what exists | A KPI needing a system that has not been built is a plan for a KPI

## 4 Strategy Governance

4 · STRATEGY GOVERNANCE
What forces a revisit, and how the strategy should be executed.
REVISIT TRIGGERS
A strategy that is never revisited becomes a plan nobody believes. A strategy revisited constantly is not a strategy. The triggers below are the defined conditions under which it is re-opened — and outside them, it is executed.
Element | Definition | Category
Assumption invalidated | A stated assumption is proven wrong | Mandatory revisit
End trigger missed | A phase reaches its duration without meeting its end trigger | Mandatory revisit
Constraint changed | Runway, capacity or founder commitment changes materially | Mandatory revisit
Market movement | A competitor, regulator or buyer behaviour shifts materially | Assess, then decide
New evidence | Validation or customer data contradicts a directional choice | Assess, then decide
Opportunity appears | An unplanned route presents itself | Assess against the positioning. Usually declined.
Progress slower than planned | Behind schedule but the end trigger is still reachable | Not a revisit. Execute.
Field per trigger | Required | Notes
trigger_id | yes | rt_01 …
condition | yes | The specific, observable condition
what_it_affects | yes | Which phase, objective or positioning element
response | yes | Revisit / assess / continue
owner | yes | Who watches for it
EXECUTION — DO
Do | Why
Finish a phase before starting the next | Overlapping phases produce an unclear result on both
Judge end triggers as written | They were set before anyone was attached to the outcome
Say no to opportunities outside the positioning | Every yes costs capacity that a phase objective needed
Watch the leading KPIs weekly | They move before the lagging ones and leave time to act
Record what was declined and why | Prevents the same debate recurring monthly
Revisit when a trigger fires, not when morale dips | The triggers exist so the decision is not emotional
EXECUTION — DO NOT
Do not | Instead
Reinterpret an end trigger once results arrive | Judge it as written, then decide what to do about the result
Run two phases in parallel to save time | Sequence exists because of dependency, not caution
Add objectives mid-phase | Record them for the next phase
Scale a channel or a hire before its phase proves it works | Scaling an unproven mechanism multiplies its cost
Treat a slipped date as a failed phase | Duration is an estimate; the end trigger is the test
Change the positioning to fit an opportunity | The positioning is the strategy. Changing it restarts this framework.
Keep an objective nobody is accountable for | Assign it or remove it

## Conclusion

CONCLUSION
Summary of the direction. Required, at the end of the sub-section.
FIELDS
Field | Required | Notes
direction_summary | yes | 2–4 paragraphs. Where the business is going, how it gets there, and why in that order.
positioning_in_one_line | yes | Restated once
the_sequence_argument | yes | One line — why this order produces momentum
first_phase_focus | yes | What the business is actually doing next
strongest_element | yes | The part of the direction best supported by evidence
weakest_element | yes | The assumption the direction most depends on
binding_constraint | where present | What limits the direction regardless of execution
RULES
Rule | Reason
Prose, not bullets | A conclusion is an argument
No new evidence | Everything referenced appears above
Name the weakest assumption explicitly | A direction summary that only states strengths is a pitch
State the constraint even where uncomfortable | Particularly where uncomfortable

## Method

METHOD
Step | Action | Output | Rule
1 | Derive positioning from the competitive analysis, not from ambition. | strategy.positioning | The claim names which players match on which aspect.
2 | State what the business deliberately will not do. | strategy.positioning.exclusions | Mandatory.
3 | Set 3–5 objectives with measure, baseline, target, owner. | strategy.objectives | At least one commercial. All measurable.
4 | Define phases by question, maximum 4. | strategy.phases | One question each.
5 | For each phase set what happens, what is deferred, exit and kill criteria. | strategy.phases[] | All three criteria mandatory.
6 | Cost each phase. | strategy.phases[].cost | Feeds financial directly.
7 | Run the runway check month by month against capital plus revenue. | strategy.runway_check | Any collision stated as a finding, never smoothed.
8 | Where the plan exceeds runway, name which of the three resolutions applies and its threshold. | strategy.funding_dependency | State what happens if the threshold is missed.
9 | Map every objective to at least one phase. | — | An objective spanning all phases is a mission statement.
10 | State what each phase unlocks. | strategy.phases[].unlocks | The sequencing logic made explicit.
ORDER AND FINAL STEP
Step | Action
Order | Direction before roadmap. Positioning, mission, vision and objectives are set before any phase is drawn.
Then | Build the roadmap and state the sequence logic in prose, naming the factors that set each boundary.
Then | Define every phase in full. A phase missing an end trigger is not defined.
Then | Set the revisit triggers and the execution rules.
Last | Write the conclusion.
Never | Set a phase boundary at a calendar date without a state trigger behind it.


## Step Map

STEP MAP · ROUND 2 (FOUNDATION_04, Agent Build Standard)
Each method step marked code (rules are enough, run deterministically), single call (one model call), agent (judgement over several steps) or person (a human gate). First classification by the founding team, for the CTO to confirm when the agent is built.
Step | Action | Runs as
1 | Derive positioning from the competitive analysis, not from ambition. | agent
2 | State what the business deliberately will not do. | agent
3 | Set 3–5 objectives with measure, baseline, target, owner. | agent
4 | Define phases by question, maximum 4. | agent
5 | For each phase set what happens, what is deferred, exit and kill criteria. | agent
6 | Cost each phase. | agent
7 | Run the runway check month by month against capital plus revenue. | agent
8 | Where the plan exceeds runway, name which of the three resolutions applies and its threshold. | agent
9 | Map every objective to at least one phase. | single call
10 | State what each phase unlocks. | agent

## Elicitation

ELICITATION
F_04B2 · Build agent · direction and roadmap
PURPOSE
The roadmap is constructed from constraints and evidence. The founder owns the direction and the phase gates, because a phase gate is a commitment about when they will stop and check.
PAUSE POINTS
After step | What the founder decides | The question asked | Options offered | If they choose otherwise
After direction | Whether the mission statement holds | This is the direction the evidence supports. Is it the direction you want? | Confirm · rewrite it | The founder's wording is used. A mission an agent wrote is one nobody repeats.
After roadmap logic | Whether phases end on conditions or dates | Phases end on conditions here, not dates. A date-bounded phase ends whether or not you learned the thing. Agree? | Conditions · use dates instead | Dates are permitted and recorded, with the consequence stated: the gate no longer tests anything.
After phase definition | Whether each exit condition is acceptable | Phase 1 ends when these three things are true. Are they the right three? | Accept · amend a condition · extend the phase | Amended conditions are re-recorded. Constraint-derived bounds are re-checked against the constraint set.
RULES
Rule | Reason
The agent asks only what is the founder's to decide | Selection, scope, price, risk appetite and trade-offs are founder decisions. Anything the agent can determine from evidence, it determines.
One question per pause | A pause carrying three questions gets one answer and two silent defaults.
Every question states what it changes downstream | A founder cannot weigh a decision whose consequence is hidden from them.
Options are real, and the recommended one is named | Presenting a recommendation as a neutral menu is a way of avoiding responsibility for it.
A choice against the recommendation is recorded, not argued | Once. The reasoning is already written down. The founder may know something the evidence does not carry.
The agent does not advance past an unanswered pause | A default taken silently becomes an assumption nobody remembers making.
Every answer is written to state with who gave it and when | A decision without provenance is indistinguishable from a guess later.
Where a phase is bounded by a constraint, the constraint is named | A founder should know a phase is five months because of a co-founder's availability, not because five is a round number.
NEVER ASKED
The agent must not ask | Because
Anything already in state | Re-asking signals the agent did not read the file, and invites an inconsistent second answer.
Anything a connected channel or uploaded document already answers | A fact from a source outranks a fact from memory.
A question whose answer the agent will override anyway | Asking for form and then ignoring the answer is worse than not asking.
For a number the framework is meant to compute | If the agent asks the founder for the market size, the framework has failed.
How long they think each phase should take | Duration is an output of the exit condition, not an input.

## Session

SESSION
F 04B2 Strategy · the working session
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
1 Direction | Mission, vision and positioning, in the founder's wording | strategy.direction · 5.2
2 Roadmap Logic | Why phases end on conditions rather than dates | strategy.logic · 5.2
3 Phase Definition | Four phases with exit conditions, and the constraint behind each bound | strategy.phases · 5.2
4 Strategy Governance | The conditions that force a revisit | strategy.governance · 5.2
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
This framework writes to: Section 05 · Strategic Context, sub-section 5.2

## Decision Rules

DECISION RULES
Rule | Threshold | Action | Rationale
Positioning from evidence | Derived from landscape analysis | Reject invented positioning | Otherwise it is marketing copy.
Exclusion mandatory | At least one 'deliberately not' | Block | Positioning without exclusion is a slogan.
Objective count | 3–5 | Cut lowest | Six or more means none is an objective.
One commercial objective | At least one revenue or margin outcome | Block | Capability-only strategy is a plan to run out of money.
Measurable | Every objective has a number BI can produce | Block | If it can't be measured it can't be managed.
Outcomes not activities | "Launch X" is a milestone, not an objective | Reclassify | Activities complete. Objectives are achieved.
Phase cap | Max 4 | Merge or defer | Beyond four is a wish list.
Three criteria per phase | Central question, exit, kill | Block | A phase that cannot fail cannot inform.
One question per phase | Exactly one | Split into two phases | Two questions means neither is answered cleanly.
Deferral stated | Every phase names what it does not do | Block | This is what makes a phase a phase.
Runway fit | Pre-revenue phases within personal runway | Compress or flag | Hard constraint from onboarding.
Cumulative check | Month-by-month against capital plus revenue | Any collision stated | The most valuable output of this framework.
Threshold consequence | Where revenue funds the next phase | State what happens if missed | A plan contingent on a number needs the downside named.

## Output Contract

OUTPUT CONTRACT
Field path | Type | Max | Confidence | Notes
strategy.positioning | object | — | indicative | 6 elements incl. deliberate exclusions
strategy.objectives | array | 5 | indicative | Measure, baseline, target, owner, dependency
strategy.phases | array | 4 | indicative | ROOT · 9 fields each
strategy.phases[].central_question | string | — | — | Mandatory
strategy.phases[].exit_criteria | object | — | — | Mandatory, measurable
strategy.phases[].kill_criteria | object | — | — | Mandatory
strategy.phases[].cost | money | — | indicative | Feeds financial
strategy.runway_check | object | — | computed ‡ | Month-by-month collision analysis
strategy.funding_dependency | object | — | — | Which resolution applies, and the threshold
registers.risks | array | — | — | Threshold-miss consequences
FIELDS
Field path | Type | Max | Confidence expected | Notes
strategy.positioning | object | — | indicative | statement · category · differentiator · evidence · what_we_are_not
strategy.mission | string | — | founder_confirmed | Present tense, one sentence
strategy.vision | string | — | founder_confirmed | A changed market state, not a revenue figure
strategy.objectives | array<objective> | 5 | indicative | 3–5. Conditions, not activities.
strategy.roadmap.sequence_logic | string | — | indicative | Prose argument for the order
strategy.roadmap.bounding_factor | string | — | — | Which internal or external factor sets the shape
strategy.phases | array<phase> | 5 | indicative | All twelve fields required per phase
strategy.phases[].start_trigger | string | — | — | A state, never a date
strategy.phases[].end_trigger | object | — | — | All parts must be true. Gate to the next phase.
strategy.phases[].kpis | array | 4 | — | 2–4, at least one leading
strategy.revisit_triggers | array<trigger> | 8 | — | condition · affects · response · owner
strategy.execution_rules | object | — | — | Dos and don'ts
strategy.conclusion | object | — | indicative | See Conclusion sheet

## Quality & Anti-Patterns

QUALITY BAR & ANTI-PATTERNS
PASS CRITERIA
1 | Positioning derived from the competitive analysis, with matching players named
2 | At least one explicit 'deliberately not'
3 | 3–5 objectives, each with measure, baseline, target and an accountable role
4 | At least one commercial objective
5 | Maximum 4 phases, each with a single central question
6 | Every phase has exit AND kill criteria, both measurable
7 | Every phase states what it defers
8 | Every phase costed and the cost passed to financial
9 | Runway check run month by month, collisions stated
10 | Where revenue funds a later phase, the threshold and the miss-consequence are stated
11 | Every objective mapped to at least one phase
ANTI-PATTERNS
Anti-pattern | Example | Why it fails
Calendar phases | Q1, Q2, Q3, Q4 | Time passing is not progress. The question ending is.
No kill criteria | Phases that can only succeed | A phase that cannot fail teaches nothing.
Two questions in one phase | "Prove demand and build the platform" | Neither gets answered cleanly.
Phase that does everything | No deferral list | Not a phase. A plan.
Runway ignored | A 16-month plan on 12 months of runway | The most common and most fatal planning error.
Smoothed collision | "We'll raise if needed" | Not a plan. State when, on what proof, and what if not.
Activities as objectives | "Hire a sales lead" | A milestone. The objective is what the hire produces.
Unmeasurable objectives | "Build brand awareness" | If BI can't measure it, nobody can manage it.
Invented positioning | A claim with no competitive basis | Marketing copy dressed as strategy.
Building before proving | Automating in phase 1 | Spends the runway answering a question a spreadsheet answers.
Anti-pattern | Instead
A vision stating revenue or headcount | Describe the changed market state
Objectives that are activities | State the condition to be reached
Phase boundaries at calendar dates | Use state triggers
A roadmap whose phases could be reordered | The sequence has not been reasoned
More than five phases or five objectives | It is a task list
End triggers that count without behaviour | A customer who bought and did nothing is not proof
No revisit triggers | The strategy will be re-opened emotionally instead of by condition
Dos and don'ts that are generic advice | Each must be specific to this venture and this roadmap