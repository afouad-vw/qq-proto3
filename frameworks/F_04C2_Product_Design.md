# F_04C2_Product_Design

> **Round 2 · 16 December 2026.** Updated by the founding team from the prototype review (Framework and Agent Updates v1.3; Prototype Gap List v2.8); for Fouad's review. Governing product set: Product Story v3.9, Stage Anatomy v3.10, Roster and Orchestration v1.9, Entity and Data Model Brief v5.9, The Product Scope: Round One v5.5, My Product Decisions for the Extended Scope (16 December 2026).
> **Changed in this version:** the rule-sets this framework names are written down in FOUNDATION_08 Rule Sets and read from there (FC15). adds a step map: each method step marked code, single call, agent or person (FC13; X22). adds a step map: each method step marked code, single call, agent or person (FC13; X22).
> **One model (FC1).** The Method, Decision Rules and Output Contract govern this framework. Where a domain sheet differs from them, they apply, and the sheet is rewritten to them in one namespace when the workbook is next regenerated.



## Overview

F_04C2 — PRODUCT DESIGN
Build › Product · Venture Development · venture file Section 06
PURPOSE
Define what gets built, for whom, in what order, and what is bought or integrated instead of built. This is design, not development — it produces the specification a builder works from, not the build itself.
SHEET GUIDE
Sheet | Covers
1 Objectives & Direction | What the product is for, before any feature is named.
2 Scope Boundary | What this framework produces, and what belongs to F_05B
3 User Journeys | Persona mapping, end-to-end journeys, and where the experience breaks.
4 Structure & UX Direction | High-level. The shape of the product and the principles governing it — not screen design.
5 Features Matrix | Per product section: what to build, what to buy or integrate, and what to leave out.
6 AI Leverage | Where AI removes build cost, shortens time to ship, or replaces a feature entirely.
7 MVP | Direction, structure, exclusions, and the threshold set before building.
8 Roadmap | Version planning, release timeline, and how feedback re-enters the plan.
9 Architecture | A high-level overview so the cost, the risk and the dependencies are visible. Not a technical design.
Conclusion | Summary
Method
Elicitation | Where the founder is asked
Session | The working loop and what each step commits
Decision Rules | How judgements are made
Output Contract | Fields written to state
Quality & Anti-Patterns | What failure looks like

## 1 Objectives & Direction

1 · PRODUCT OBJECTIVES & DIRECTION
What the product is for, before any feature is named.
OBJECTIVES
Field | Required | Notes
objective_id | yes | po_01 …
objective | yes | What the product must achieve, stated as an outcome for the user or the business
traces_to | yes | A strategic objective, a validated problem, or a critical dependency
measured_by | yes | How it will be known
phase | yes | Which strategy phase it must be true by
Between 3 and 5. An objective that traces to nothing upstream is a preference.
PRODUCT DIRECTION
Field | Required | Notes
what_it_is | yes | One paragraph a non-technical founder could repeat accurately
core_mechanism | yes | The thing that makes it work, from the concept. Not a feature list.
primary_user | yes | Who touches it most, from the validated personas
design_constraints | yes | Read from brand experience attributes and the operating reality of the user
what_it_is_not | yes | Explicit exclusions. Prevents scope drift and sets expectations.
non_functional_targets | yes | Performance, reliability, security, offline behaviour, device and language support — realistic for the stage
Non-functional targets are set here at the level the venture can actually meet. Targets copied from a mature product become a permanent failure to meet a standard nobody asked for.

## 2 Scope Boundary

2 · SCOPE BOUNDARY
What this framework produces, and what belongs to F_05B
F_04C2 designs and specifies. F_05B creates. The line between them is the same line F_04C1 draws against F_05A, and it is stated explicitly here so neither framework drifts into the other’s territory.
PRODUCES
Output | Notes
Product objectives | What the product must achieve, tied to the business model
User journeys | The paths through the product, per persona
UX direction | Principles and intent. Direction only, not artifacts.
Features matrix with MoSCoW | Every feature classified must / should / could / won’t
MVP scope and threshold | What is in, and the evidence test that says it is done
Roadmap | Sequenced, with the gate at each step
Preliminary architecture | Enough to size the build. Not the build.
DOES NOT PRODUCE
Not produced here | Where it belongs
A prototype | F_05B · creation, stage 3
A built MVP | F_05B · creation, stage 4
UX artifacts, wireframes, screens | F_05B · on the shared UX foundation
Code, repositories, deployments | F_05B
Build prompts | F_05B
THE WORD PROTOTYPE
It means two different things in this set, and each framework uses exactly one. In F_04C2 a prototype is an mvp_type test format — one of the validation options a founder may choose. In F_05B a prototype is a creation, the stage-3 artifact that F_05B builds. Where F_04C2 refers to the F_05B creation it says "the built prototype" and points at F_05B.
OUTPUT CONTRACT MARKER
Field | Marker | Meaning
product.mvp_scope | DIRECTION ONLY | A specification. F_05B reads it and builds against it.
product.ux_direction | DIRECTION ONLY | Principles, not artifacts.
product.architecture | PRELIMINARY | Sized for planning. F_05B owns the real one.

## 3 User Journeys

3 · USER JOURNEYS
Persona mapping, end-to-end journeys, and where the experience breaks.
PERSONA MAPPING
Field | Required | Notes
persona_id | yes | From validation. Not re-invented here.
journey_role | yes | primary / secondary — whose journey drives the design
what_they_do_in_the_product | yes | Their actual tasks
pain_points | yes | Specific to this persona, from validation evidence
goals_alignment | yes | What success looks like for them, and how the journey serves it
experience_level | yes | Technical sophistication and what it implies for the interface
Use the validated personas from concept validation. A persona invented at product stage has no evidence behind it.
END-TO-END JOURNEY
Stage | Covers | Rule
Awareness | How the user learns they have the problem | Starts at problem awareness, not product awareness
Consideration | Evaluation, comparison and decision factors | Includes the alternative of doing nothing
Onboarding | First-time experience and first value delivered | Time to first value is a stated target
Core usage | The primary task, repeated | The journey that must be frictionless
Advanced usage | Power-user behaviour | Deferred by default at MVP
Support | Help-seeking and resolution | A human touchpoint, not only a screen
Advocacy | Sharing and referral | Where a referral is actually made
Field per journey step | Required | Notes
step | yes | —
user_action | yes | What the user does
system_response | yes | What the product does
channel | yes | Digital, human or third-party
emotional_state | yes | How the user feels here — determines where effort is worth spending
friction | where present | What could stop them
opportunity | where present | Where value could be delivered or delight created
TOUCHPOINT ANALYSIS
Type | Includes | Why it matters
Digital | App, web, notifications, exported documents | Designed directly
Human | Onboarding visit, support call, quarterly review | Often the highest-impact moments and the least designed
Third-party | Sensors, integrations, external systems | Failures here are attributed to the product regardless of cause
Friction points and opportunity areas are recorded per touchpoint, and the highest-impact moments are named. Where a human touchpoint carries more weight than a screen, the design effort follows it.

## 4 Structure & UX Direction

4 · PRODUCT STRUCTURE & UX DIRECTION
High-level. The shape of the product and the principles governing it — not screen design.
PRODUCT STRUCTURE
Field | Required | Notes
section_id | yes | ps_01 …
section_name | yes | As a user would name it
purpose | yes | What the user does here, one line
primary_persona | yes | Who this section is for
journey_steps_served | yes | Which journey steps happen in this section
entry_points | yes | How a user arrives
in_mvp | yes | yes / no
NAVIGATION MODEL
Field | Required | Notes
model | yes | How sections relate — flat, hierarchical, task-led, or object-led
why_this_model | yes | Justified against the primary persona's daily reality, not against convention
default_view | yes | What a user sees on opening, and why that and not something else
device_priority | yes | Which device the primary journey happens on
UX PRINCIPLES
Between 4 and 6, each derived from a brand experience attribute or a validated user constraint, and each specific enough to fail a design review.
Field | Required | Notes
principle | yes | One line, actionable
derived_from | yes | A brand experience attribute or a validated constraint
means_in_practice | yes | A concrete design implication
violated_when | yes | A specific example of the principle being broken

## 5 Features Matrix

5 · FEATURES MATRIX
Per product section: what to build, what to buy or integrate, and what to leave out.
FIELDS PER FEATURE
Field | Required | Notes
feature_id | yes | ft_01 …
section | yes | Which product section it belongs to
feature | yes | Named as a capability, not as a screen
feature_type | yes | See types below
sourcing | yes | build / buy / integrate / AI — see sourcing below
sourcing_rationale | yes | Why. A feature built that could be bought is capital spent on a commodity.
priority | yes | must / should / could / will-not — MoSCoW
priority_basis | yes | What in the validation or landscape evidence sets it
user_impact | yes | high / medium / low
effort | yes | high / medium / low
depends_on | where applicable | Other features that must exist first
in_mvp | yes | yes / no
FEATURE TYPES
Type | Means | Treatment
Core | Delivers the differentiator | Built. Never bought, never deferred.
Table stakes | Every player in the landscape has it | Must exist. Buy or integrate wherever possible.
Enabling | Makes a core feature usable | Built to the minimum that makes core work
Supporting | Improves the experience | Deferred unless cheap
Compliance | Required by regulation or contract | Non-negotiable where it applies. Timing set by the obligation.
Operational | Used by the venture, not the customer | Often the most deferred and the most missed
SOURCING DECISION
Sourcing | Choose when | Caution
Build | It is core, or it is the differentiator | Building a commodity spends the scarcest resource on the least valuable thing
Buy | A product exists, it is table stakes, and the cost is below the build cost | Recurring cost enters the unit economics — check contribution
Integrate | Someone else already holds the data or the capability | Creates a dependency and a failure mode attributed to you
AI | A model can do it well enough now, at acceptable cost and latency | See sheet 5. Verify quality before it becomes load-bearing.
NON-FUNCTIONAL REQUIREMENTS
Attribute | Must state | Note
Performance | Response time and capacity targets | Realistic for stage and infrastructure
Security | Authentication, data protection, privacy obligations | Set by the regulatory context, not by preference
Reliability | Uptime target, error handling, recovery | Includes what happens when a third-party dependency fails
Scalability | What the design must reach without a rebuild | The next phase, not the final vision
Usability | Accessibility and the conditions of actual use | Screen glare, gloves, one hand, poor connectivity
Compatibility | Devices, browsers, languages | Driven by what the users actually hold

## 6 AI Leverage

6 · AI LEVERAGE
Where AI removes build cost, shortens time to ship, or replaces a feature entirely.
WHY THIS IS ITS OWN SHEET
AI changes what a small team can ship and how fast. Treated as a feature it becomes a novelty; treated as a leverage decision it changes the build plan, the MVP scope and the cost line. Every feature in sheet 4 is assessed against this sheet before its sourcing is set.
THREE KINDS OF LEVERAGE
Kind | Means | Effect
Build leverage | AI writes, tests or scaffolds the product | Shortens time to ship. Does not appear in the product.
Product leverage | AI performs a function inside the product | Replaces a feature that would otherwise be built or bought
Operating leverage | AI performs work a person would do to deliver the service | Changes the unit economics and the org plan, not the product
FIELDS PER OPPORTUNITY
Field | Required | Notes
ai_id | yes | ai_01 …
kind | yes | build / product / operating
what_it_replaces | yes | The feature, the build effort, or the human task
effect | yes | Time saved, cost avoided, or capability gained — quantified where possible
quality_bar | yes | What "good enough" means here, stated before it is built
failure_mode | yes | What a wrong output causes. THE KEY FIELD.
human_in_the_loop | yes | Required / optional / none — set by the failure mode, not by preference
cost | yes | Per unit of use, and how it scales
confidence | yes | Proven / plausible / speculative
WHERE AI IS AND IS NOT APPROPRIATE
Use | Verdict | Reason
Scaffolding, boilerplate, tests, migrations | Strong | Build leverage with no customer-facing failure mode
Drafting documents, summaries, reports for human review | Strong | A human checks it before it matters
Classification and extraction with a review path | Good | Errors are caught before they compound
Natural-language interfaces over structured data | Good | Reduces UI build substantially
A regulated or evidential record | Caution | A wrong output is a liability, not an inconvenience. Human-in-the-loop required.
Anything the differentiator depends on | Caution | Verify quality before it becomes load-bearing
Decisions with legal or safety consequence | No | Assistive only
A feature routed to AI still carries a cost per use and a failure mode. Both enter the unit economics and the operations SOPs — AI is not free and it is not deterministic.

## 7 MVP

7 · MVP
Direction, structure, exclusions, and the threshold set before building.
WHAT THE MVP IS FOR
Field | Required | Notes
mvp_purpose | yes | Which specific open assumption it tests. Not "to launch".
tests | yes | The assumptions from validation that remain open
does_not_test | yes | What it deliberately leaves unanswered
threshold | yes | THE KEY FIELD. What result counts as a pass, stated before anything is built.
if_it_fails | yes | What happens. Decided now, while nobody is attached to the outcome.
duration | yes | How long it runs before it is judged
The threshold is set before the build. Set afterwards it will be set to whatever the result was.
MVP STRUCTURE
Field | Required | Notes
included_features | yes | From the features matrix, must-have only
excluded_features | yes | Named explicitly, with when they return
manual_substitutions | yes | What is done by a person that will later be automated. A concierge or Wizard-of-Oz path is a valid MVP.
ai_substitutions | yes | What is done by a model that would otherwise be built
bought_or_integrated | yes | What is not built at all
user_visible_gaps | yes | What the user will notice is missing, and what is said about it
Manual and AI substitution are the two fastest routes to a testable MVP. Both are legitimate. Both must be recorded, because both have a cost that disappears from the plan if they are not.
MVP RULES
Rule | Reason
Tests one thing | An MVP testing three assumptions produces an ambiguous result
Threshold set before building | Otherwise it is set to whatever happened
Manual is allowed | If a person can deliver the value, the product does not need to yet
Core feature is never substituted | The differentiator must be real or the test proves nothing
Excluded features are named | Silent exclusions become surprises at launch

## 8 Roadmap

8 · PRODUCT ROADMAP
Version planning, release timeline, and how feedback re-enters the plan.
VERSION PLANNING
Version | Defines | Aligned to
MVP | Scope that tests the open assumption | Strategy phase 1
v1.0 | First full release — the offering as sold | Strategy phase 2
v2.0 | Enhanced capability once retention and expansion are proven | Strategy phase 3
Beyond | Direction only, not a commitment | Strategy phase 4
Field per version | Required | Notes
version | yes | —
scope | yes | Which features from the matrix
success_criteria | yes | What makes this version a success, stated before release
release_approach | yes | How it reaches users — all at once, cohort, or per customer
depends_on | yes | What must exist first, including non-product dependencies
strategy_phase | yes | Which phase it serves
Version boundaries follow the strategy phases. A product roadmap that does not align to the strategy phases is a second, competing plan.
RELEASE TIMELINE
Field | Required | Notes
milestone | yes | A technical or delivery achievement
target_period | yes | Quarter or month range
dependencies | yes | Prerequisites, sequential requirements
testing_window | yes | QA and user acceptance before release
launch_readiness | yes | What marketing, training and support need in place
rollback | where risk exists | What happens if the release fails
Include buffer. A timeline with no buffer is a forecast of the best case presented as a plan.
FEEDBACK INTEGRATION
Field | Required | Notes
collection_methods | yes | Analytics, support tickets, interviews, usage data — which are actually instrumented
evaluation_process | yes | How a request becomes a prioritised item, and who decides
iteration_cadence | yes | How often the backlog is re-ordered
critical_path | yes | How a severe issue bypasses the normal cadence
what_does_not_change_the_roadmap | yes | A single customer request is not a roadmap change

## 9 Architecture

9 · PRELIMINARY ARCHITECTURE
A high-level overview so the cost, the risk and the dependencies are visible. Not a technical design.
SCOPE
This is an overview at the level a founder can discuss with a technical hire or an investor. It names the layers, what each does, what is built versus bought, and where the risk sits. It does not specify implementation.
LAYERS
Layer | States | Notes
Capture | How data enters the system | Devices, integrations, human input
Transport | How it moves | Connectivity assumptions, offline behaviour, buffering
Store | Where it lives | Retention, residency and regulatory obligations
Process | What turns data into the value | Where the differentiator actually lives
Present | How the user sees and acts on it | Interfaces, exports, notifications
Operate | How the venture runs it | Monitoring, support tooling, deployment
Field per layer | Required | Notes
layer | yes | —
what_it_does | yes | One line
build_or_buy | yes | And what specifically
key_dependency | yes | What it relies on that the venture does not control
failure_mode | yes | What the user experiences when this layer fails
cost_driver | yes | What makes this layer more expensive as volume grows
ai_role | where applicable | From sheet 5
ARCHITECTURE RISKS
Risk | Must state
Single points of failure | Which layer, and what the fallback is
Vendor lock-in | Where switching cost would be material
Data residency and regulation | Where data lives and whether that is permitted
Cost that scales badly | Any layer whose cost grows faster than revenue
Capability the team does not have | What would need hiring or buying to build this

## Conclusion

CONCLUSION
Summary of the product design. Required, at the end of the sub-section.
FIELDS
Field | Required | Notes
product_summary | yes | 2–4 paragraphs. What is being built, for whom, in what order, and what is deliberately not built.
what_it_is | yes | The product in one line
what_the_mvp_tests | yes | The open assumption and its threshold
ai_leverage_summary | yes | What AI removes from the build and from the running cost
build_vs_buy_summary | yes | How much is genuinely built and why that is the right split
strongest_element | yes | The part best supported by evidence
weakest_element | yes | The part resting on the least evidence
binding_constraint | where present | What limits the product regardless of execution
RULES
Rule | Reason
Prose, not bullets | A conclusion is an argument
No new evidence | Everything referenced appears in the sheets above
Name the weakest element explicitly | A summary that only states strengths is a pitch
State the binding constraint even where uncomfortable | Particularly where uncomfortable

## Method

METHOD
Step | Action | Output | Rule
1 | Load selected problems, concept solutions, riskiest assumptions, downstream segments and the service journey. | — | Requirements derive from these only.
2 | Build user journeys — max 4, one per primary user type per core job. | product.journeys | Journeys before features. Shared stage set with commercial and operations.
3 | Per stage: user action, system response, friction, evidence. | product.journeys[].stages | Friction is mandatory. A frictionless journey has been imagined.
4 | Name the first value moment and the failure modes on every journey. | first_value_moment · failure_modes | The anchor for MVP scoping and the Must-list test.
5 | Derive objects, capabilities and surfaces from the journeys. | product.structure | Surfaces include people, spreadsheets and message threads.
6 | Run the shared-capability check — map every capability to the stages needing it. | structure.capabilities[].used_by | A capability used by three journeys is core. One stage is a deferral candidate.
7 | Decide manual / buy / build per capability. | product.sourcing | Test: would a buyer choose us because of how this works? If not, buy it or do it by hand.
8 | Derive requirements, each tracing to a journey stage AND a problem. | product.requirements | Untraced requirements are cut.
9 | State what each requirement explicitly excludes. | requirements[].out_of_scope | Mandatory.
10 | Prioritise Must / Should / Could / Won't, with reasons on Won't. | product.prioritization | A Must must block a stage at or before the first value moment.
11 | Estimate effort per requirement and map dependencies. | effort · product.dependencies | Feeds the roadmap and the financial plan.
12 | Identify the first unproven risk on the assumption ladder. | product.mvp.riskiest_assumption | Check against the ladder. Founders name solution risk while problem risk is still open.
13 | Select the MVP type that tests it. | product.mvp.mvp_type | The type follows the assumption, not the ambition.
14 | Scope the MVP to the Must requirements at or before the first value moment. | product.mvp.scope | Everything after that point is manual, faked, or absent.
15 | Set ONE binary success metric and the kill / iterate / scale thresholds. | product.mvp.thresholds | Before the build. Never revised after results arrive.
16 | Identify 10–30 real target users by name. | product.mvp.test_population | Lined up in advance. Recruiting after building is how a test slips a month.
17 | State what the MVP will NOT prove. | product.mvp.what_it_does_not_prove | Mandatory. Prevents a concierge result being read as evidence of scale.
18 | Sequence versions against strategy phases, each with a stated proof. | product.roadmap | V0 is manual and deliberate.
19 | Pass development cost to financial, and the MVP record plus build scope to Stage 5. | financial · product_build | Scope is the Must list, the Won't list, and the six pre-build decisions.
ORDER AND FINAL STEP
Step | Action
Order | Objectives, then journeys, then structure, then features. Features designed before journeys serve the builder, not the user.
Then | Assess every feature against AI leverage before setting its sourcing.
Then | Define the MVP and set its threshold BEFORE any build begins.
Then | Roadmap aligned to the strategy phases, then the architecture overview.
Last | Write the conclusion.
Never | Set an MVP threshold after seeing a result.
Never | Build a feature that is table stakes and purchasable.


## Step Map

STEP MAP · ROUND 2 (FOUNDATION_04, Agent Build Standard)
Each method step marked code (rules are enough, run deterministically), single call (one model call), agent (judgement over several steps) or person (a human gate). First classification by the founding team, for the CTO to confirm when the agent is built.
Step | Action | Runs as
1 | Load selected problems, concept solutions, riskiest assumptions, downstream segments and the service journey. | code
2 | Build user journeys — max 4, one per primary user type per core job. | single call
3 | Per stage: user action, system response, friction, evidence. | single call
4 | Name the first value moment and the failure modes on every journey. | agent
5 | Derive objects, capabilities and surfaces from the journeys. | agent
6 | Run the shared-capability check — map every capability to the stages needing it. | single call
7 | Decide manual / buy / build per capability. | agent
8 | Derive requirements, each tracing to a journey stage AND a problem. | single call
9 | State what each requirement explicitly excludes. | agent
10 | Prioritise Must / Should / Could / Won't, with reasons on Won't. | single call
11 | Estimate effort per requirement and map dependencies. | single call
12 | Identify the first unproven risk on the assumption ladder. | agent
13 | Select the MVP type that tests it. | agent
14 | Scope the MVP to the Must requirements at or before the first value moment. | agent
15 | Set ONE binary success metric and the kill / iterate / scale thresholds. | agent
16 | Identify 10–30 real target users by name. | agent
17 | State what the MVP will NOT prove. | agent
18 | Sequence versions against strategy phases, each with a stated proof. | single call
19 | Pass development cost to financial, and the MVP record plus build scope to Stage 5. | single call

## Elicitation

ELICITATION
F_04C2 · product design
PURPOSE
Features are derived from the validated problems. The founder decides build, buy or integrate, because that is a capital and capability decision rather than a design one.
PAUSE POINTS
After step | What the founder decides | The question asked | Options offered | If they choose otherwise
After feature list | Which features are in the first build | These features trace to a validated problem. Anything here you would cut, or anything missing? | Accept · cut · add | A feature added without a problem behind it is marked as founder-requested and unvalidated.
Per major component | Build, buy or integrate | This one can be bought. Building it costs you X months. Which? | Build · buy · integrate | Recorded against the engineering capacity in the org framework and the cost in the model.
RULES
Rule | Reason
The agent asks only what is the founder's to decide | Selection, scope, price, risk appetite and trade-offs are founder decisions. Anything the agent can determine from evidence, it determines.
One question per pause | A pause carrying three questions gets one answer and two silent defaults.
Every question states what it changes downstream | A founder cannot weigh a decision whose consequence is hidden from them.
Options are real, and the recommended one is named | Presenting a recommendation as a neutral menu is a way of avoiding responsibility for it.
A choice against the recommendation is recorded, not argued | Once. The reasoning is already written down. The founder may know something the evidence does not carry.
The agent does not advance past an unanswered pause | A default taken silently becomes an assumption nobody remembers making.
Every answer is written to state with who gave it and when | A decision without provenance is indistinguishable from a guess later.
Every feature names the problem it answers | A feature with no problem is a preference, and it should be visible as one.
NEVER ASKED
The agent must not ask | Because
Anything already in state | Re-asking signals the agent did not read the file, and invites an inconsistent second answer.
Anything a connected channel or uploaded document already answers | A fact from a source outranks a fact from memory.
A question whose answer the agent will override anyway | Asking for form and then ignoring the answer is worse than not asking.
For a number the framework is meant to compute | If the agent asks the founder for the market size, the framework has failed.
What features they want | It produces a wish list. Features are derived from problems, then confirmed.

## Session

SESSION
F 04C2 Product Design · the working session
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
1 Objectives & Direction | What the product must achieve, traced to validated problems | product.objectives · 6.2
2 User Journeys | The journeys, with the critical dependency named | product.journeys · 6.2
3 Structure & UX Direction | Information structure and interaction direction | product.structure · 6.2
4 Features Matrix | Features, each naming the problem it answers | product.features · 6.2
5 Build/Buy/Integrate | The decision per component, with the time cost of building | product.sourcing · 6.2
6 AI Leverage | Where a machine does the work, and where it must not | product.ai · 6.2
7 MVP Definition | The smallest build that tests the critical assumption | product.mvp · 6.2
8 Roadmap | Release sequence tied to the strategy phases | product.roadmap · 6.2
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
This framework writes to: Section 06 · Tactical Context, sub-section 6.2

## Decision Rules

DECISION RULES
Rule | Threshold | Action | Rationale
Journeys first | No requirement written before journeys exist | Block | Features derived before journeys produce a product where every screen exists and no path works.
Journey cap | Max 4 | Merge, or split the venture | More means the product is unfocused.
Segment coverage | Every primary segment has a journey | Block | A segment with no journey is a segment nobody has imagined using the product.
Friction mandatory | Every stage | Block | A frictionless journey has been imagined rather than researched.
First value moment | Named on every journey | Block | It anchors MVP scope, the Must-list test, and every activation metric.
Failure modes | 2–3 per journey | Block | Where people abandon is where the product has to be good.
Shared stages | Same set as commercial and operations where they overlap | Block a separate model | Three journey models diverge within a quarter.
Structure before requirements | Capabilities mapped before features are written | Enforce ordering | Otherwise the same capability is specified three times in three vocabularies and built two and a half times.
Capability used_by | Non-empty | Cut the capability | An unused capability does not exist.
Sourcing decision | Manual / buy / build stated per capability | Block | Building something purchasable is the costliest avoidable error at this stage.
Differentiation test | Would a buyer choose us because of how this works? | If no → buy or manual | "Important" is not the test. Everything in the product is important.
Trace mandatory | Every requirement names a journey stage and a problem | Cut untraced | Otherwise it is a feature someone wanted.
Competitor features are not requirements | A rival having it is not a reason | Reject | The competitive analysis already sorted table stakes from noise.
Out of scope mandatory | Every requirement | Block | Prevents scope drift during build.
Must-list discipline | A Must blocks a stage at or before the first value moment | Downgrade to Should | Must lists expand until nothing ships.
Won't list reasoned | Each with a reason and revisit condition | Block | Stops the same debate recurring monthly.
One assumption per MVP | Exactly 1 | Block | An MVP testing three things answers none of them cleanly.
Ladder order | Test the first UNPROVEN risk | Reject a later-stage test while an earlier risk is open | Demand testing on an unvalidated problem measures politeness.
Binary metric | One number, one threshold | Reject a dashboard | A metric set that can be read three ways will be.
Thresholds pre-set | Kill / iterate / scale written before the build | Block the build without them | A threshold chosen after results is a rationalisation, and it is how a failing MVP gets funded.
Thresholds immutable | Not revised after results arrive | Escalate any revision request | The revision is never dishonest, which is exactly why the rule has to be structural.
Build window | 7–14 days, hard ceiling 3 weeks | Reduce scope, not the window | Past three weeks it is a product, and the test has become the build.
Users pre-identified | 10–30 real target users named before building | Block | Recruiting after building is how a two-week test slips a month.
Limits stated | what_it_does_not_prove populated | Block | A concierge result read as evidence of scale is how ventures raise on the wrong proof.
Version proves something | Each version has a stated proof | Cut versions that prove nothing | Otherwise it is building for its own sake.
Effort feeds financial | Every requirement estimated | Block | Development cost is a real line.

## Output Contract

OUTPUT CONTRACT
Field path | Type | Max | Confidence | Notes
product.journeys | array<journey> | 4 | indicative | Shared stage set · friction and evidence per stage
product.journeys[].first_value_moment | string | — | indicative | Anchors MVP scope and the Must-list test
product.journeys[].failure_modes | array | 3 | indicative | Where people abandon
product.structure.objects | array | — | — | The data model implied by the journeys
product.structure.capabilities | array | — | — | used_by mandatory · shared_count drives core-vs-peripheral
product.structure.surfaces | array | — | — | Includes people, spreadsheets and message threads
product.sourcing | array | — | — | Manual / buy / build per capability, with the reason
product.requirements | array | 40 | indicative | 9 fields each · trace to journey stage AND problem
product.requirements[].out_of_scope | array | — | — | Mandatory
product.prioritization | object | — | — | ROOT · MoSCoW with reasons
product.dependencies | array | — | — | Determines sequence
product.mvp.riskiest_assumption | string | — | assumption | The first unproven risk on the ladder
product.mvp.mvp_type | enum | — | — | concierge / wizard_of_oz / landing_page / prototype / scripted_demo
product.mvp.scope | object | — | — | Must requirements at or before the first value moment
product.mvp.success_metric | object | — | — | ONE binary metric
product.mvp.thresholds | object | — | founder_locked | Kill / iterate / scale · set before build · immutable
product.mvp.test_population | array | 30 | — | 10–30 real users, named in advance
product.mvp.what_it_does_not_prove | string | — | — | Mandatory
product.roadmap | array | 4 | indicative | Versions tied to strategy phases, each with a proof
product.development_cost | money | — | indicative | → financial
product_build.scope | object | — | — | Must list + Won't list + the six pre-build decisions → Stage 5
FIELDS
Field path | Type | Max | Confidence expected | Notes
product.objectives | array | 5 | indicative | Each traces to a strategic objective or validated problem
product.direction | object | — | indicative | what_it_is · core_mechanism · what_it_is_not · non_functional_targets
product.journeys | array<journey> | 8 | per evidence | Validated personas only. Emotional state and friction per step.
product.touchpoints | array | — | per evidence | digital · human · third_party
product.structure | array<section> | 12 | indicative | purpose · primary_persona · in_mvp
product.ux_principles | array | 6 | indicative | derived_from · violated_when
product.features | array<feature> | 60 | indicative | feature_type · sourcing · priority · in_mvp
product.features[].sourcing | enum | — | — | build / buy / integrate / AI
product.ai_leverage | array | — | indicative | kind · quality_bar · failure_mode · human_in_the_loop · cost
product.mvp | object | — | indicative | purpose · tests · threshold SET BEFORE BUILD · if_it_fails
product.roadmap | array<version> | 4 | indicative | Aligned to strategy phases
product.architecture | array<layer> | 6 | indicative | build_or_buy · key_dependency · failure_mode · cost_driver
product.conclusion | object | — | indicative | See Conclusion sheet

## Quality & Anti-Patterns

QUALITY BAR & ANTI-PATTERNS
PASS CRITERIA
1 | Journeys built before any requirement was written
2 | Maximum 4 journeys, using the shared stage set, one per primary segment
3 | Friction and evidence recorded per stage; failure modes and first value moment named per journey
4 | Objects, capabilities and surfaces derived from the journeys
5 | Every capability names the journey stages that use it
6 | Manual / buy / build decided per capability, against the differentiation test
7 | Every requirement traces to a journey stage AND a selected problem
8 | Every requirement states what it excludes
9 | Won't list populated, each with a reason and revisit condition
10 | Every Must blocks a stage at or before the first value moment
11 | Exactly one riskiest assumption, and it is the first unproven risk on the ladder
12 | MVP type selected against the assumption, not against ambition
13 | One binary success metric, and kill / iterate / scale thresholds set before any build
14 | 10–30 real target users identified by name in advance
15 | what_it_does_not_prove populated
16 | Every roadmap version states what it proves; V0 is manual and deliberate
17 | Effort estimated and passed to financial
ANTI-PATTERNS
Anti-pattern | Example | Why it fails
Feature list first | Writing requirements, then drawing journeys to justify them | Produces a product where every screen exists and no path through it works.
Competitor feature copying | "They have a dashboard, so we need one" | Builds someone else's product with none of their reasons.
Untraced requirements | Features with no journey stage behind them | Discovered half-built in Stage 5, at cost.
Frictionless journeys | Every stage smooth | The journey was imagined. Friction is where the product earns its price.
No first value moment | A journey with no named point of return | MVP scope then gets argued from feature preference instead of from the user's experience.
Skipping structure | Requirements written straight from journeys | The same capability specified three times in three vocabularies, and built two and a half times.
Building the purchasable | A custom CRM | The most expensive avoidable mistake at this stage.
Everything is a Must | A 30-item Must list | Nothing ships, or it ships far too late.
MVP as small product | "The MVP is version 1 with fewer features" | Optimises for polish, defers the uncomfortable test, and cannot tell a weak concept from weak execution.
Testing the wrong rung | A pricing test while nobody has confirmed the problem | Measures politeness. Demand on an unvalidated problem tells you nothing.
Multi-assumption MVP | One build testing problem, solution and pricing together | Answers none of them cleanly, and the ambiguity gets resolved in favour of continuing.
Thresholds after results | Deciding what counts as success once the numbers land | Never dishonest, always fatal. It is the standard route from a failing MVP to a funded product.
Dashboard as success metric | Six metrics, no threshold | A metric set readable three ways will be read the flattering way.
Recruiting after building | Finding testers once the build is done | A two-week test becomes a two-month one.
Testing on friends | Ten supportive people who are not in the segment | They will find anything usable and say so, and the result is unfalsifiable.
Overclaiming the result | A concierge MVP cited as proof the model scales | The one thing it structurally cannot prove.
Versions that prove nothing | V2 with no stated question | Building for its own sake.
Unestimated effort | A roadmap with no cost | The financial plan is missing a real line.
Anti-pattern | Instead
Features listed before journeys are mapped | The journey determines what is needed
Personas invented at product stage | Use the validated personas from concept validation
Everything sourced as build | Building commodities spends the scarcest resource on the least valuable work
AI treated as a feature rather than a leverage decision | It changes scope, cost and the org plan — assess it before sourcing
AI used for an evidential record with no human in the loop | A wrong output is a liability, not an inconvenience
MVP threshold set after the result | Set it before the build or it means nothing
MVP testing several assumptions | The result will be ambiguous
Non-functional targets copied from a mature product | A permanent failure against a standard nobody asked for
A product roadmap not aligned to the strategy phases | It is a second, competing plan
Architecture specified in implementation detail | This is an overview for cost, risk and dependency visibility