# F_04C7_Org_HR

> **Round 2 · 16 December 2026.** Updated by the founding team from the prototype review (Framework and Agent Updates v1.3; Prototype Gap List v2.8); for Fouad's review. Governing product set: Product Story v3.9, Stage Anatomy v3.10, Roster and Orchestration v1.9, Entity and Data Model Brief v5.9, The Product Scope: Round One v5.5, My Product Decisions for the Extended Scope (16 December 2026).
> **Changed in this version:** adds a step map: each method step marked code, single call, agent or person (FC13; X22). adds a step map: each method step marked code, single call, agent or person (FC13; X22).
> **One model (FC1).** The Method, Decision Rules and Output Contract govern this framework. Where a domain sheet differs from them, they apply, and the sheet is rewritten to them in one namespace when the workbook is next regenerated.



## Overview

F_04C7 — ORGANISATIONAL STRUCTURE
Build › Tactical plan · Venture Development · venture file Section 06
PURPOSE
Define the organisational structure — team and technology together — that handles the operational functions. The organisation is not only people. A function can be handled by a person, by a system, or by an AI agent, and this framework treats all three as ways of covering the same load.
WHAT THIS FRAMEWORK READS
Reads | Used for
operations.tasks — duration × frequency | The actual load per function. This is what determines headcount.
operations.tasks[].tech_and_ai_enablement | What can be covered without a person
strategy.phases | When each role is needed and what the org must look like by each gate
financial.*  | What the org plan costs against what is available
brand.persona · brand.experience_attributes | Who is hired and how they are expected to behave
SHEET GUIDE
Sheet | Covers
1 Smart Organisation | The principles governing how the organisation is designed
2 Functions & Departments | The functions the organisation must cover
3 Organisation by Phase | What the organisation looks like at each strategy phase
4 Positions | Per position: type, reporting, responsibilities, AI tools, KPIs
5 Hierarchy & Reporting | The full structure and reporting lines
6 OKRs by Phase | Objectives and key results per phase
7 Approach Analysis | Human-machine ratio, efficiency versus effectiveness
Conclusion | Summary

## 1 Smart Organisation

1 · SMART ORGANISATION PRINCIPLES
The key aspects. Every position defined in sheet 4 is designed against these.
THE PRINCIPLES
Principle | Means | Test
Hire against load, not against ambition | Headcount follows duration × frequency from operations, not from an org chart of the company you want to be | Which tasks does this person do, and how many hours do they total?
Cover before hire | A function must be covered — by a person, a system or an agent. It does not have to be staffed. | Can this be automated, AI-executed, or bought before it is hired?
Hire the constraint | The first hire relieves whatever is binding, which is rarely the most obvious role | What breaks first at 3× volume? Hire that.
One accountable owner per function | Every function has one name against it, including functions nobody is hired into | Whose name is it? If it is a founder in the evening, say so.
AI agents are positions | Where an agent handles a function it appears in the structure, with responsibilities and KPIs | Is it doing a job? Then it is a position, and someone owns its output.
Design for the phase, not the endpoint | The organisation is different at each phase and each one is defined separately | What is the smallest team that clears this phase gate?
Judgement, relationship and consequence stay human | Automate execution, not accountability | Would a wrong output here cost trust, money or safety?
Every role carries a measure | A role without a KPI cannot be assessed, coached or made redundant fairly | What number says this role is working?

## 2 Functions & Departments

2 · FUNCTIONS & DEPARTMENTS
The functions the organisation must cover, and how each is covered.
FIELDS PER FUNCTION
Field | Required | Notes
function | yes | Matching the operations functions. Nothing is dropped.
purpose | yes | What this function exists to do
tasks_covered | yes | From operations
load | yes | Total duration × frequency, in hours per month
load_trajectory | yes | How that load grows with customers
covered_by | yes | person / system / AI agent / founder / not covered
coverage_by_phase | yes | How coverage changes across the strategy phases
accountable | yes | One name, always. Including where nobody is hired.
risk_if_uncovered | yes | What actually fails
A function marked "not covered" is honest and useful. A function silently omitted becomes a surprise in month four.

## 3 Organisation by Phase

3 · ORGANISATION BY PHASE
What the organisation looks like at each strategy phase.
FIELDS PER PHASE
Field | Required | Notes
phase | yes | Matching the strategy phases
headcount | yes | People only
ai_agent_positions | yes | Counted separately, never blended into headcount
positions | yes | Which roles exist
what_is_added | yes | And why now rather than earlier or later
what_remains_uncovered | yes | And what that costs
monthly_cost | yes | Fully loaded
load_coverage | yes | Total load versus total capacity. Above 100% the plan does not work.
trigger_to_add | yes | The condition that justifies each addition — a state, not a date
Adding a role before its trigger spends runway on capacity that has nothing to do yet. Adding it after the trigger means the constraint has already been binding for a while.

## 4 Org Structure

4 · ORG STRUCTURE
One hierarchy. People and agents, together.
Positions, agents and reporting lines were three sheets describing one thing: who does the work. They are one structure here. The hierarchy is by function; inside each function sit the roles, whether a person or an agent holds them.
THE THREE LEVELS
Level | Contains | Behaviour in the output
Venture | The founder line, and every function reporting into it | Always expanded
Function | A department: Commercial, Product, Operations, Finance, People | Collapsible. Shows filled against planned, and the agent count.
Role | A single position, held by a person or an agent | Clickable. Opens the detail panel described below.
ROLE DETAIL
The same fields whether the holder is a person or an agent. That is the point: the operating model does not distinguish between them, so the record must not either.
Field | For a person | For an agent
type | Employee, contractor, advisor, founder | Platform agent, or a third-party tool
title | The role title | The agent name and the mode it runs in
employment | Full time, part time, fractional, equity only | Always on, or staffed per engagement
reporting | Who they report to | Which agent brokers the work, usually Aether
responsibilities | What they own, written as outcomes | The same, written the same way
ai_tools | Tools and automation they use | The models and tools the agent calls
requirements | Key attributes and experience needed | The inputs the agent needs before it can run
kpis | From F_04C8, by function | The same KPIs, from the same source
okrs | Objectives and key results for the period | The same
salary_band | Market range, cited | Cost per engagement or per run
description | What the role exists to do | The same
hiring_status | Filled, open, planned, not yet needed | Active, available, not yet released
RULES
Rule | Reason
A role is a role, whoever holds it | If an agent does the job, the job still exists and still carries KPIs.
Salary bands are cited, never invented | A made-up band produces a hiring plan nobody can execute.
Planned roles appear, marked planned | An org chart of only filled roles hides the gap the raise is for.
Every role carries its KPIs from F_04C8 | A role with no measure is a title.
Agents sit in the hierarchy, not in a separate list | Two lists is how a venture stops noticing what its agents do.
One function, one owner | A function reporting to two people reports to neither.

## 5 OKRs by Phase

5 · OKRs BY PHASE
What the organisation is trying to achieve in each phase, and how it is known.
FIELDS
Field | Required | Notes
phase | yes | —
objective | yes | Qualitative and directional. 2–4 per phase.
traces_to | yes | A strategic objective or a phase end trigger
key_results | yes | 2–4 per objective. Measurable, with a number and a date.
owner | yes | One position per objective
contributing_positions | yes | Who else moves it
depends_on | where applicable | Other objectives or external conditions
RULES
Rule | Reason
OKRs trace to the strategy | An OKR that does not serve a phase end trigger is a distraction with a number attached
Key results are measurable | "Improve onboarding" is an objective. "Onboarding under 4 hours" is a key result.
One owner per objective | Shared objectives are unowned objectives
Between 2 and 4 objectives per phase | More and the organisation is not focused on the phase
A key result nobody can influence is removed | It is a forecast, not a target

## 6 Approach Analysis

6 · ORGANISATIONAL APPROACH ANALYSIS
The balance the organisation actually strikes.
HUMAN-MACHINE RATIO
Field | Required | Notes
total_load | yes | Hours per month, from operations
human_capacity | yes | Headcount × available hours
machine_covered_load | yes | Load handled by systems and agents
ratio | yes | Weighted by load, never by position count
ratio_by_phase | yes | How it should move, and what moves it
cost_per_unit_of_load | yes | Human versus machine, so the trade-off is visible
EFFICIENCY VERSUS EFFECTIVENESS
Question | Assessed by
Is every function covered? | Coverage before efficiency. An uncovered function is not efficient, it is absent.
Is the load within capacity? | Total load versus total capacity per phase. Above 100% the plan is fiction.
Is anyone doing work below their cost? | A founder doing administration is the most expensive administration available
Where does automation cost more than it saves? | Including build and maintenance time, not only running cost
Where has efficiency cost effectiveness? | Named explicitly — usually in support and in onboarding
KEY RISKS
Risk | Must state
Key-person dependency | Which functions rest on one individual, and what happens if they leave
Founder concentration | What share of total load sits with founders, and when that becomes the constraint
Uncovered functions | What is not covered, and what it costs
Hiring ahead of trigger | Capacity added before there is work for it
Hiring behind trigger | A constraint that has been binding for months
Agent without an owner | An AI position whose output nobody checks

## Conclusion

CONCLUSION
Summary of the organisational structure. Required, at the end of the sub-section.
FIELDS
Field | Required | Notes
org_summary | yes | 2–4 paragraphs. How the work gets covered, by whom or by what, and how that changes by phase.
first_hire | yes | The role and why it relieves the binding constraint
human_machine_ratio | yes | Weighted by load, in one line
ai_positions | yes | Which functions are handled entirely by agents, and who owns them
key_person_risk | yes | Where the structure rests on one individual
strongest_element | yes | Best supported
weakest_element | yes | Least supported
binding_constraint | where present | What limits the organisation regardless of budget
RULES
Rule | Reason
Prose, not bullets | A conclusion is an argument
No new evidence | Everything referenced appears in the sheets above
Name the weakest element explicitly | A summary that only states strengths is a pitch
State the binding constraint even where uncomfortable | Particularly where uncomfortable

## Method

METHOD
Step | Action | Output | Rule
1 | Set organisation principles, each naming what it rules out. | org.principles | Including what is shared rather than hired.
2 | Load the effort model from operations. | — | Headcount is derived from it, never chosen.
3 | Compute headcount requirement per phase. | org.headcount_by_phase | Total task hours ÷ productive hours.
4 | Define each role across all eight fields. | org.roles | 'Why now' mandatory.
5 | Assign every operations task to exactly one role. | org.task_coverage | Unassigned tasks are a gap; doubly-assigned is a conflict.
6 | Tie every role to the phase that justifies it. | org.roles[].phase | A role that cannot answer 'why now' is deferred.
7 | State role evolution between phases. | org.roles[].evolution | Especially the first generalist hire.
8 | Build the end-state hierarchy and check span of control. | org.hierarchy | Flag single points of failure.
9 | State founder compensation per phase, including zero. | org.founder_comp | The month salary begins is a financial event.
10 | Run the affordability check month by month. | org.affordability | Against revenue and capital.
11 | State what is cut first if a phase misses its revenue threshold. | org.contingency | Decided in advance, not in a panic.
12 | Derive OKRs per phase from strategy objectives. | org.okrs | One owner each, traced to a BI metric.
13 | Pass the fully loaded personnel line to financial. | financial.personnel | This IS the personnel line. Never re-estimated.
ORDER AND FINAL STEP
Step | Action
Order | Functions and their load first, from operations. Only then decide what is covered by whom.
Then | Define the organisation at each phase, then every position, then the hierarchy.
Then | Set OKRs per phase, then run the approach analysis.
Last | Write the conclusion.
Never | Count an AI agent position inside headcount.
Never | Create an AI agent position without a named human owner.
Never | Compute the human-machine ratio by position count.


## Step Map

STEP MAP · ROUND 2 (FOUNDATION_04, Agent Build Standard)
Each method step marked code (rules are enough, run deterministically), single call (one model call), agent (judgement over several steps) or person (a human gate). First classification by the founding team, for the CTO to confirm when the agent is built.
Step | Action | Runs as
1 | Set organisation principles, each naming what it rules out. | agent
2 | Load the effort model from operations. | code
3 | Compute headcount requirement per phase. | code
4 | Define each role across all eight fields. | agent
5 | Assign every operations task to exactly one role. | agent
6 | Tie every role to the phase that justifies it. | agent
7 | State role evolution between phases. | agent
8 | Build the end-state hierarchy and check span of control. | agent
9 | State founder compensation per phase, including zero. | agent
10 | Run the affordability check month by month. | agent
11 | State what is cut first if a phase misses its revenue threshold. | agent
12 | Derive OKRs per phase from strategy objectives. | agent
13 | Pass the fully loaded personnel line to financial. | agent

## Elicitation

ELICITATION
F_04C7 · organisation and people
PURPOSE
Positions are derived from task load. The founder decides hiring sequence and equity, because both are capital decisions with consequences they carry personally.
PAUSE POINTS
After step | What the founder decides | The question asked | Options offered | If they choose otherwise
After org design | Whether the role sequence is right | The load says this role is needed first. Does that match what you feel? | Matches · reorder · delay a hire | Reordering re-runs the capacity check and may push a phase gate.
Where capacity is exceeded | How to resolve it | Phase 1 needs more hours than you have. Hire earlier, or stretch the phase? | Hire earlier · stretch the phase · reduce scope | Recorded. Each option is priced in the model before the choice is made.
At the option pool | How much equity to reserve | Sized from the hiring plan, not a convention. Confirm the pool? | Confirm · larger · smaller | Recorded. The cap table and valuation frameworks read this figure.
RULES
Rule | Reason
The agent asks only what is the founder's to decide | Selection, scope, price, risk appetite and trade-offs are founder decisions. Anything the agent can determine from evidence, it determines.
One question per pause | A pause carrying three questions gets one answer and two silent defaults.
Every question states what it changes downstream | A founder cannot weigh a decision whose consequence is hidden from them.
Options are real, and the recommended one is named | Presenting a recommendation as a neutral menu is a way of avoiding responsibility for it.
A choice against the recommendation is recorded, not argued | Once. The reasoning is already written down. The founder may know something the evidence does not carry.
The agent does not advance past an unanswered pause | A default taken silently becomes an assumption nobody remembers making.
Every answer is written to state with who gave it and when | A decision without provenance is indistinguishable from a guess later.
The pool is sized from the hiring plan and the derivation is shown | A conventional ten per cent with no basis is a guess that costs real equity.
NEVER ASKED
The agent must not ask | Because
Anything already in state | Re-asking signals the agent did not read the file, and invites an inconsistent second answer.
Anything a connected channel or uploaded document already answers | A fact from a source outranks a fact from memory.
A question whose answer the agent will override anyway | Asking for form and then ignoring the answer is worse than not asking.
For a number the framework is meant to compute | If the agent asks the founder for the market size, the framework has failed.
What salary they think a role should pay | It is benchmarked, then confirmed.

## Session

SESSION
F 04C7 Org HR · the working session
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
1 Smart Organisation | Where an agent is a position rather than a tool | org.model · 6.7
2 Functions & Departments | Functions derived from the task list | org.functions · 6.7
3 Organisation by Phase | What the org looks like at each strategy phase | org.by_phase · 6.7
4 Positions | Roles sized from load, with the capacity check | org.positions · 6.7
5 Hierarchy | Reporting, and who decides what | org.hierarchy · 6.7
6 Hiring Plan | Sequence and cost, feeding the financial model | org.hiring · 6.7
7 Option Pool | Sized from the hiring plan, never from convention | org.pool · 6.7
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
This framework writes to: Section 06 · Tactical Context, sub-section 6.7

## Decision Rules

DECISION RULES
Rule | Threshold | Action | Rationale
Headcount derived | From the operations effort model | Reject chosen headcount | Otherwise it is benchmarked against irrelevant companies.
Why now mandatory | Every role | Defer roles that can't answer | The main control against over-hiring.
Every task owned | Exactly one role per task | Gap or conflict raised | Unowned tasks don't get done.
Phases from strategy | Never a separate phasing | Block | Two phase models guarantee divergence.
Loaded cost | Including employer costs and equipment | Reject salary-only | Understates by 15–30%.
Founder comp stated | Per phase, including zero | Block if absent | An undisclosed cost and an undisclosed risk.
Affordability check | Month by month against revenue and capital | Any collision stated | A hiring plan that doesn't fit the runway isn't one.
Contingency stated | What is cut first if the threshold is missed | Block if absent | Decided in advance or decided badly.
Span of control | Within the stated principle | Restructure | Otherwise the structure fails on contact with volume.
Single points flagged | Critical tasks with no backup | Write to risk register | Key-person risk is the commonest fatal one at this size.
OKR ownership | One role per key result, existing in that phase | Block | Shared accountability is none.
OKR measurability | Traced to a BI metric | Flag instrumentation gap | An unmeasurable key result cannot be managed.
Founder concentration | Founder owns >50% of a phase's key results | Flag as risk | The business cannot scale past the founder.

## Output Contract

OUTPUT CONTRACT
Field path | Type | Max | Confidence | Notes
org.principles | array | 6 | — | Each names what it rules out
org.headcount_by_phase | array | 4 | computed ‡ | Derived from operations effort model
org.roles | array | — | indicative | 8 fields each, phase-tied
org.task_coverage | object | — | computed | Every operations task → one role
org.hierarchy | array | — | — | End-state, with span check
org.founder_comp | array | — | — | Per phase, including zero
org.affordability | object | — | computed ‡ | Month by month
org.contingency | object | — | — | Cut order if thresholds missed
org.okrs | array | — | — | 3–5 per phase, one owner each
org.headcount_plan | array | — | computed ‡ | ROOT · IS the financial personnel line
registers.risks | array | — | — | Single points of failure, founder concentration
FIELDS
Field path | Type | Max | Confidence expected | Notes
org.principles | array | 8 | — | Smart organisation principles, applied
org.functions | array<function> | 10 | indicative | load · covered_by · accountable · risk_if_uncovered
org.by_phase | array | 5 | indicative | headcount · ai_agent_positions counted separately · load_coverage
org.positions | array<position> | 25 | indicative | All thirteen fields. ai_tools_and_automation required on every human position.
org.positions[].handled_by | enum | — | — | human / AI agent — stated explicitly and prominently
org.positions[].human_owner | string | — | — | Required on every AI agent position
org.hierarchy | object | — | — | One reporting line per position. Agents shown as agents.
org.okrs | array | — | indicative | 2–4 objectives per phase, each tracing to strategy
org.ratio | object | — | indicative | Weighted by load, never by position count
org.conclusion | object | — | indicative | See Conclusion sheet

## Quality & Anti-Patterns

QUALITY BAR & ANTI-PATTERNS
PASS CRITERIA
1 | Principles set, each naming what it rules out, including what is shared not hired
2 | Headcount derived from the operations effort model
3 | Every role carries all eight fields, including 'why now'
4 | Every operations task assigned to exactly one role
5 | Phases taken from strategy, not invented
6 | Costs fully loaded
7 | Role evolution between phases stated
8 | Founder compensation stated per phase including zero
9 | Affordability checked month by month
10 | Contingency cut-order stated in advance
11 | Span of control respected, single points of failure flagged
12 | 3–5 OKRs per phase, each with one owner and a traceable metric
13 | Personnel line passed to financial as the authoritative figure
ANTI-PATTERNS
Anti-pattern | Example | Why it fails
Benchmarked headcount | "Companies our size have 12 people" | Their tasks aren't yours. Derive it.
Roles without triggers | A hiring plan by job title | How early ventures run out of money fully staffed.
Unowned tasks | Operations tasks with no role | They don't get done, or the founder absorbs them silently.
Salary-only costing | Excluding employer costs and equipment | Understates personnel by 15–30%.
Invisible founder cost | Assuming unpaid founders indefinitely | Hides both a cost and the runway risk.
Separate org phasing | An org roadmap that doesn't match strategy | Two plans that will diverge.
No contingency | No stated cut order | The decision gets made under pressure, badly.
Aspirational org chart | Roles the plan can't afford | A wish list wearing a structure.
Silent role narrowing | Generalist scope shrinks without explanation | The first hire leaves.
Shared OKR ownership | "Owned by the team" | Nobody is accountable.
Unmeasurable OKRs | Key results with no source metric | Cannot be tracked, so won't be.
Anti-pattern | Instead
Headcount planned from an org chart rather than from load | Load comes from operations: duration × frequency
AI agents blended into headcount | Counted separately and labelled explicitly
An AI agent position with no human owner | An agent cannot be accountable for its own output
A function omitted because nobody is hired into it | It is still being done, usually by a founder in the evening
A position reporting to two people | Two managers means no manager
Roles added on a date rather than a trigger | A date spends runway on capacity with nothing to do
Load coverage above 100% presented as a plan | It is fiction. Add capacity or remove scope.
A position with no KPI | It cannot be assessed, coached or made redundant fairly
ai_tools_and_automation left blank on a human position | Every human position should be doing more than a person otherwise could