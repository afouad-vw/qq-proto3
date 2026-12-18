# F_04C5_Operations

> **Round 2 · 16 December 2026.** Updated by the founding team from the prototype review (Framework and Agent Updates v1.3; Prototype Gap List v2.8); for Fouad's review. Governing product set: Product Story v3.9, Stage Anatomy v3.10, Roster and Orchestration v1.9, Entity and Data Model Brief v5.9, The Product Scope: Round One v5.5, My Product Decisions for the Extended Scope (16 December 2026).
> **Changed in this version:** the rule-sets this framework names are written down in FOUNDATION_08 Rule Sets and read from there (FC15). one namespace, as FOUNDATION_01 assigns: paths moved to operations.* (4) (FC1). adds a step map: each method step marked code, single call, agent or person (FC13; X22). adds a step map: each method step marked code, single call, agent or person (FC13; X22).
> **One model (FC1).** The Method, Decision Rules and Output Contract govern this framework. Where a domain sheet differs from them, they apply, and the sheet is rewritten to them in one namespace when the workbook is next regenerated.



## Overview

F_04C5 — OPERATIONS
Build › Tactical plan · Venture Development · venture file Section 06
PURPOSE
Define the operational aspects and standard operating procedures the business needs to deliver its values efficiently and effectively. The brand states what is promised; operations is where the promise is either kept or broken.
SHEET GUIDE
Sheet | Covers
1 Smart Operations Principles | The key aspects governing how operations are designed
2 Customer Journeys & Workflows | The operational view of the customer journey, and the workflows behind it
3 Business Functions | Every function, its tasks, and full task detail
4 Operational Approach Analysis | Human-machine ratio, efficiency versus effectiveness, and where the balance sits
Conclusion | Summary

## 1 Smart Operations

1 · SMART OPERATIONS PRINCIPLES
The key aspects. Every task designed in sheet 3 is designed against these.
THE PRINCIPLES
Principle | Means | Test
Design for the promise | Every operational standard traces to a brand promise or experience attribute | Name which promise this task protects. If none, question the task.
Machine by default, human by decision | Automation is the starting assumption; human involvement is chosen deliberately | Why does a person do this? If the answer is "we always have", automate it.
Human where judgement, relationship or consequence lives | Some tasks are worse when automated | Would a wrong output here cost trust, money or safety? Then a human stays.
One owner per task | Accountability does not distribute | Can you name one person? If not, it will not happen.
Instrument what you run | A task with no measure cannot be improved or delegated | What number tells you this task went well?
Written before repeated | A task done twice gets an SOP | Could a new joiner do this from the description alone?
Designed for the actual conditions | Operations meet reality — heat, interruption, poor connectivity, time pressure | Would this survive at 6am in a loading bay?
Efficient enough, effective first | Effectiveness before efficiency, always, in that order | Is this faster at the cost of the outcome? Then it is not an improvement.
These principles are not aspirational. Sheet 3 requires every task to state its owner, its tools, its AI enablement, its duration and its KPI — which is these principles made mandatory.

## 2 Journeys & Workflows

2 · CUSTOMER JOURNEYS & WORKFLOWS
The operational view of what a customer experiences, and the workflow that produces it.
JOURNEYS
The product journeys describe what the user does. These describe what the business does at the same moments. Every customer-visible moment has a workflow behind it, and every workflow has an owner.
Journey | Covers | Owner
Acquisition to signature | First contact through to a signed agreement | Commercial
Onboarding | Signature through to first value delivered | Operations
Steady-state service | Ongoing delivery, monitoring and support | Operations
Expansion | Growing an existing customer | Commercial · Operations
Issue and escalation | Something goes wrong | Operations
Renewal or exit | End of term, either direction | Commercial
Field per journey step | Required | Notes
step | yes | —
customer_experiences | yes | What the customer sees or feels
business_does | yes | The internal work behind it
function | yes | Which business function
tasks | yes | Which tasks from sheet 3
handoffs | where present | Where work passes between functions. The most common failure point.
sla | yes | How long this step should take, from the customer's perspective
promise_protected | yes | Which brand promise this step is protecting
WORKFLOW RULES
Rule | Reason
Every handoff is named | Work is lost between functions, not within them
Every step has an SLA the customer would recognise | Internal cycle times the customer never sees are not SLAs
Every workflow has one owner end to end | Shared ownership of a workflow means nobody owns the outcome
Exception paths are designed, not improvised | The issue journey is where the brand promise is actually tested

## 3 Business Functions

3 · BUSINESS FUNCTIONS & TASKS
Every function, its tasks, and the full detail per task.
FUNCTIONS COVERED
All functions the business needs, whether or not anyone is hired into them yet. A function with no named owner is still a function — it is being done by a founder in the evening.
Function | Covers
Marketing | Content, channels, campaigns, brand consistency, community
Sales | Lead generation, qualification, demos, proposals, closing, CRM
Account management | Onboarding, success, support, renewal, expansion
Service delivery / operations | The core delivery work — installation, configuration, monitoring, analysis
Product & engineering | Build, release, quality, technical support
Supply & procurement | Sourcing, stock, vendors, logistics, import
Finance | Invoicing, collections, payables, payroll, budgeting, reporting
Administration & legal | Entity, contracts, compliance, filings, insurance, records
People | Hiring, onboarding, performance, culture
Business intelligence | Data collection, reporting, dashboards
REQUIRED PER TASK
Field | Required | Notes
task_id | yes | tk_01 …
function | yes | —
task | yes | Named as an action
description | yes | What actually happens, specifically enough to be followed
owner | yes | Accountable for the outcome. One person or role. Never a team.
executer | yes | Who performs it — may be a person, a system, or an AI agent
participants | where applicable | Who else is involved, and in what capacity
channels_and_tools | yes | Where it happens and with what
tech_and_ai_enablement | yes | What is automated or AI-assisted, and what remains manual. THE FIELD THAT DETERMINES SCALE.
materials_required | yes | Templates, documents, checklists, hardware
duration | yes | How long it takes, per occurrence
frequency | yes | How often — this plus duration gives the real load
kpis | yes | 1–2. How it is known the task went well.
prerequisites | yes | What must be true or complete before it can start
Duration times frequency is the real cost of a task. A five-minute task done forty times a day is a full-time role. This calculation is what the organisation framework consumes.
TECH & AI ENABLEMENT LEVELS
Level | Means | Effect on the org plan
Manual | A person does all of it | Load scales linearly with customers
Tool-assisted | A person does it with software | Load scales sub-linearly
AI-assisted | A model drafts or classifies, a person reviews | Load scales weakly. Review time is the remaining cost.
AI-executed | A model does it, exceptions escalate to a person | Load is near flat. Exception rate is the cost.
Automated | A system does it deterministically | Load is flat
Every task states its level and what would move it to the next one. This is where operational leverage is found, and it is the input the organisation framework uses to decide what to hire.

## 4 Approach Analysis

4 · OPERATIONAL APPROACH ANALYSIS
The balance the operation actually strikes, examined rather than assumed.
HUMAN-MACHINE RATIO
Field | Required | Notes
total_tasks | yes | Count
by_level | yes | How many tasks at each enablement level
weighted_by_load | yes | Duration × frequency at each level — the number that matters
human_hours_per_customer | yes | The figure that determines whether the model scales
machine_share | yes | Percentage of weighted load handled without a person
trajectory | yes | What that ratio should be by each strategy phase, and what moves it
Task count is misleading. Twenty automated tasks and three manual ones can still be 80% human by load. Weight by duration and frequency, always.
EFFICIENCY VERSUS EFFECTIVENESS
Dimension | Question | Rule
Effectiveness | Does the task produce the intended outcome? | Assessed first. An efficient task producing the wrong outcome is worse than a slow one.
Efficiency | Does it produce it at acceptable cost? | Assessed second, and only on tasks that are effective
Trade-off | Where has speed been bought with quality? | Named explicitly per task where it applies
Field | Required | Notes
task_id | yes | —
effectiveness | yes | high / medium / low, with the basis
efficiency | yes | high / medium / low, with the basis
verdict | yes | Keep · automate · redesign · remove
trade_off | where present | What is being given up, and whether that is acceptable
SCALE TEST
Question | Why it matters
What breaks first at 3× customers? | Names the binding operational constraint
Which task grows fastest with volume? | Usually support or onboarding. Usually underestimated.
Which task depends on one named person? | A key-person risk disguised as a process
Which task has no owner today? | It is being done by a founder in the evening
Where would an error be invisible? | The most dangerous class of operational risk

## Conclusion

CONCLUSION
Summary of the operational design. Required, at the end of the sub-section.
FIELDS
Field | Required | Notes
operations_summary | yes | 2–4 paragraphs. How this business delivers, where the load sits, and what breaks first.
human_machine_ratio | yes | The weighted figure, in one line
binding_operational_constraint | yes | What breaks first as volume grows
key_person_risk | yes | Which tasks depend on one named individual
strongest_element | yes | Best supported by evidence
weakest_element | yes | Resting on the least evidence
binding_constraint | where present | What caps operations regardless of execution
RULES
Rule | Reason
Prose, not bullets | A conclusion is an argument
No new evidence | Everything referenced appears in the sheets above
Name the weakest element explicitly | A summary that only states strengths is a pitch
State the binding constraint even where uncomfortable | Particularly where uncomfortable

## Method

METHOD
Step | Action | Output | Rule
1 | Set 5–8 operating principles, each naming what it rules out. | operations.principles | Cut any that exclude nothing.
2 | Map the client journey using the shared stage set. | operations.journey | Same stages as commercial and brand.
3 | Assign one owning function per stage and specify every handoff. | operations.journey[] | Handoff names what travels with it.
4 | Define 4–6 functions. | operations.functions | Adapted to the venture, not copied.
5 | Break each function into 3–4 tasks. | operations.tasks | Max ~20 tasks total.
6 | Specify every task across all nine fields. | operations.tasks[] | Nine fields or it is not a task.
7 | Compute total effort at planned volume. | operations.effort_model | Frequency × effort, per phase.
8 | Derive the headcount requirement and pass it to org. | org.headcount_requirement | This is the basis of the hiring plan.
9 | Derive direct cost per service unit and pass it to commercial. | commercial.services[].cost | Built, never percentaged.
10 | Establish the capacity ceiling and break point per phase. | operations.capacity | Named as numbers.
11 | Check the SOM against capacity. | registers.conflicts | A SOM above capacity is raised, not accepted.
12 | Build the operational risk register with early signals. | registers.risks | Every risk has an observable signal and an owner.
ORDER AND FINAL STEP
Step | Action
Order | Principles, then journeys and workflows, then functions and tasks, then the analysis.
Then | Compute the human-machine ratio weighted by duration × frequency, never by task count.
Then | Assess effectiveness before efficiency, and run the scale test.
Last | Write the conclusion.
Never | Leave a task without an owner. An unowned task is being done by a founder in the evening.
Never | Report a human-machine ratio by task count.


## Step Map

STEP MAP · ROUND 2 (FOUNDATION_04, Agent Build Standard)
Each method step marked code (rules are enough, run deterministically), single call (one model call), agent (judgement over several steps) or person (a human gate). First classification by the founding team, for the CTO to confirm when the agent is built.
Step | Action | Runs as
1 | Set 5–8 operating principles, each naming what it rules out. | agent
2 | Map the client journey using the shared stage set. | single call
3 | Assign one owning function per stage and specify every handoff. | single call
4 | Define 4–6 functions. | agent
5 | Break each function into 3–4 tasks. | agent
6 | Specify every task across all nine fields. | agent
7 | Compute total effort at planned volume. | code
8 | Derive the headcount requirement and pass it to org. | agent
9 | Derive direct cost per service unit and pass it to commercial. | single call
10 | Establish the capacity ceiling and break point per phase. | agent
11 | Check the SOM against capacity. | code
12 | Build the operational risk register with early signals. | agent

## Elicitation

ELICITATION
F_04C5 · operations
PURPOSE
The task list is constructed from the delivery model. The founder is asked only where a task depends on a person behaving in a way nobody has observed.
PAUSE POINTS
After step | What the founder decides | The question asked | Options offered | If they choose otherwise
After task list | Whether the load is realistic | 23 tasks, this much load per week. Is that what the work actually takes? | Realistic · adjust a task | Adjusted load flows straight into the org plan and the financial model.
At a critical dependency | Whether the dependency has been observed | Everything downstream assumes this happens unsupervised. Has anyone watched it happen? | Yes, observed · no, never | If never observed it is recorded as an untested critical dependency and carried to the assessment.
RULES
Rule | Reason
The agent asks only what is the founder's to decide | Selection, scope, price, risk appetite and trade-offs are founder decisions. Anything the agent can determine from evidence, it determines.
One question per pause | A pause carrying three questions gets one answer and two silent defaults.
Every question states what it changes downstream | A founder cannot weigh a decision whose consequence is hidden from them.
Options are real, and the recommended one is named | Presenting a recommendation as a neutral menu is a way of avoiding responsibility for it.
A choice against the recommendation is recorded, not argued | Once. The reasoning is already written down. The founder may know something the evidence does not carry.
The agent does not advance past an unanswered pause | A default taken silently becomes an assumption nobody remembers making.
Every answer is written to state with who gave it and when | A decision without provenance is indistinguishable from a guess later.
An unobserved critical dependency is always surfaced | It is the single most common silent failure in an operating plan.
NEVER ASKED
The agent must not ask | Because
Anything already in state | Re-asking signals the agent did not read the file, and invites an inconsistent second answer.
Anything a connected channel or uploaded document already answers | A fact from a source outranks a fact from memory.
A question whose answer the agent will override anyway | Asking for form and then ignoring the answer is worse than not asking.
For a number the framework is meant to compute | If the agent asks the founder for the market size, the framework has failed.
The founder to estimate how long a task takes for someone else | They estimate their own speed, not a new hire's.

## Session

SESSION
F 04C5 Operations · the working session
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
1 Smart Operations | Which work a machine does and which a human must | operations.model · 6.5
2 Journeys & Workflows | Operational journeys end to end | operations.workflows · 6.5
3 Business Functions | Tasks with load, owner and automation level | operations.tasks · 6.5
4 Approach Analysis | Load-weighted automation share, and unobserved dependencies flagged | operations.analysis · 6.5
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
This framework writes to: Section 06 · Tactical Context, sub-section 6.5

## Decision Rules

DECISION RULES
Rule | Threshold | Action | Rationale
Principles rule something out | Every principle names its rejected alternative | Cut those that don't | A principle nobody could breach is a platitude.
Shared journey stages | Same set as commercial and brand | Block a separate model | Three journey models is three sources of truth.
One owner per stage | Exactly one function | Block shared ownership | Shared ownership is no ownership.
Handoffs specified | What information travels | Block | Handoffs are where service fails.
Nine fields per task | All nine | Exclude incomplete tasks | Otherwise cost and headcount cannot be built.
Task cap | ~20 total | Merge | Beyond that it is a procedure manual.
Effort model built | Frequency × effort, per phase | Block estimates | This is the headcount engine.
Direct cost built | From tasks, not as a percentage | Reject percentages | A percentage assumption compounds everywhere.
Capacity per phase | Ceiling and break point as numbers | Block a single figure | Strategy phases are built on these thresholds.
SOM capacity check | SOM deliverable at planned capacity | Raise conflict | An undeliverable SOM is fiction.
Risks have signals | Every risk has an observable early signal | Block | Otherwise it cannot be watched.
Automation posture stated | Per task | Block | Feeds the roadmap and prevents premature building.

## Output Contract

OUTPUT CONTRACT
Field path | Type | Max | Confidence | Notes
operations.principles | array | 8 | — | Each names what it rules out
operations.journey | array | 7 | indicative | Shared stage set, with handoffs
operations.functions | array | 6 | —
operations.tasks | array | 20 | indicative | 9 fields each
operations.effort_model | object | — | computed ‡ | Frequency × effort per phase
operations.capacity | object | — | computed ‡ | Ceiling and break point per phase
operations.direct_cost | object | — | computed ‡ | Per service unit → commercial
org.headcount_requirement | array | — | computed ‡ | Derived here, consumed by org
registers.risks | array | 15 | — | With early signal and owner
FIELDS
Field path | Type | Max | Confidence expected | Notes
operations.principles | array | 8 | — | The smart operations principles, applied
operations.journeys | array<journey> | 6 | indicative | Operational view, with handoffs and SLAs
operations.functions | array<function> | 10 | — | All functions, whether staffed or not
operations.tasks | array<task> | 120 | indicative | All fourteen fields required per task
operations.tasks[].tech_and_ai_enablement | enum | — | indicative | manual / tool-assisted / AI-assisted / AI-executed / automated
operations.tasks[].duration × frequency | computed | — | indicative | The real load. Consumed by the organisation framework.
operations.human_machine_ratio | object | — | indicative | Weighted by load, not by task count
operations.efficiency_effectiveness | array | — | indicative | Effectiveness assessed first
operations.scale_test | object | — | indicative | What breaks first at 3×
operations.conclusion | object | — | indicative | See Conclusion sheet

## Quality & Anti-Patterns

QUALITY BAR & ANTI-PATTERNS
PASS CRITERIA
1 | 5–8 principles, each naming what it rules out
2 | Client journey uses the shared stage set
3 | One owning function per stage
4 | Every handoff specifies what travels with it
5 | Every task carries all nine fields
6 | Effort model computed from frequency × effort
7 | Headcount requirement derived and passed to org
8 | Direct cost built from tasks and passed to commercial
9 | Capacity ceiling and break point stated per phase
10 | SOM checked against capacity
11 | Every operational risk has an early signal and an owner
12 | Automation posture stated per task
ANTI-PATTERNS
Anti-pattern | Example | Why it fails
Platitude principles | "We put clients first" | Rules nothing out. Nobody can breach it.
Functions without tasks | Five boxes labelled Sales, Marketing, Ops… | An org chart, not an operating model.
Unspecified handoffs | "Passes to operations" | Documents the failure point rather than preventing it.
Shared stage ownership | "Sales and ops both own onboarding" | Nobody owns it.
Percentage costing | "Delivery costs 35% of revenue" | An assumption compounding through the whole model.
Single capacity figure | One number for the whole plan | Strategy phases depend on the thresholds between them.
Capacity above SOM ignored | Selling more than can be delivered | Discovered when clients are already waiting.
Risks without signals | A list of things that might go wrong | Nobody can watch for them.
Premature automation | Automating a task before volume justifies it | Spends the runway on a problem that isn't binding yet.
Separate journey model | Ops has its own stages | Three versions of the same journey, guaranteed to diverge.
Anti-pattern | Instead
Human-machine ratio computed by task count | Weight by duration × frequency
Tasks with a team as owner | One person or role. Accountability does not distribute.
Efficiency assessed before effectiveness | An efficient task producing the wrong outcome is worse than a slow one
A function omitted because nobody is hired into it | It is still being done, by someone, at some cost
SLAs stated as internal cycle times | State them as the customer experiences them
Handoffs between functions left unnamed | Work is lost between functions, not within them
No exception path designed | The issue journey is where the brand promise is actually tested
Tasks designed for ideal conditions | Design for 6am in a loading bay