# F_04B1_Business_Model

> **Round 2 · 16 December 2026.** Updated by the founding team from the prototype review (Framework and Agent Updates v1.3; Prototype Gap List v2.8); for Fouad's review. Governing product set: Product Story v3.9, Stage Anatomy v3.10, Roster and Orchestration v1.9, Entity and Data Model Brief v5.9, The Product Scope: Round One v5.5, My Product Decisions for the Extended Scope (16 December 2026).
> **Changed in this version:** the rule-sets this framework names are written down in FOUNDATION_08 Rule Sets and read from there (FC15). one namespace, as FOUNDATION_01 assigns: paths moved to business_model.* (17) (FC1). adds a step map: each method step marked code, single call, agent or person (FC13; X22). adds a step map: each method step marked code, single call, agent or person (FC13; X22).
> **One model (FC1).** The Method, Decision Rules and Output Contract govern this framework. Where a domain sheet differs from them, they apply, and the sheet is rewritten to them in one namespace when the workbook is next regenerated.



## Overview

F_04B1 — BUSINESS MODEL
Build › Business model & strategy · Venture Development · venture file Section 05 · framework 1 of 2
IDENTITY
Attribute | Value
framework_id | F_04B1_MODEL
Framework used | St. Gallen Magic Triangle — WHO · WHAT · HOW · WHY
Purpose | Define, in a structured way, the overview of the model developed in ideation and market assessment. This is the high-level frame, not a detailed plan.
Orientation | Customer-oriented. The model revolves around the WHO.
Reads | concept.* · validation.real.* (governs) · validation.simulated.* (labelled, never evidence) · market.segmentation · market.sizing · market.landscape
Gate to enter | validation.real.verdict = proceed — the human gate 'Entry to Business model & strategy' (FOUNDATION_04)
Evidence rule | Only validation.real can raise the evidence tier. A field resting only on simulated results is capped at assumption and labelled simulated.
Feeds | strategy.* · commercial.* · product.* · financial.revenue_model
THE MAGIC TRIANGLE
Four questions define any business model. WHO is answered first because everything else follows from it — the target customer determines what is worth offering, which determines what must be built, which determines how it earns.
Corner | Question | Answered in
WHO | Who is the target customer? | Downstream
WHAT | What do we offer them, and what value do they get? | Downstream
HOW | How is the offering built and delivered? | Upstream
WHY | Why is it profitable — how does it earn, and does the unit work? | Upstream
DOWNSTREAM AND UPSTREAM
A navigation device for the triangle, not a separate concept. Downstream faces the market and answers WHO and WHAT. Upstream faces production and answers HOW and WHY. Downstream is completed before upstream, because the offering determines what has to be built rather than the other way round.
SCOPE OF THIS FRAMEWORK
Included | Excluded
Target segments and their profiles | Segments not targeted — they are not mentioned
Offerings and the value each segment takes from them | Scoring, filtering or ranking of segments
Key activities and resources per offering | Detailed capability design — that is product and operations
Revenue model and unit economics per offering | Pricing rationale and packaging — that is commercial
The four corners in one frame | Phasing and sequencing — that is strategy
This is the high-level picture. Everything here is put into perspective, not decided in detail. Where a founder asks why a segment is absent, the answer sits in market assessment, not here.
SHEET GUIDE
Sheet | Covers
1 Downstream — Who | Demographic, psychographic and behavioural profile per target segment
2 Downstream — What | Offerings and values per segment, with priority order
3 Upstream — How | Key activities and key resources per offering
4 Upstream — Why | Revenue model and unit economics per offering
5 The Model in One Frame | All four corners together, and the coherence checks
Conclusion | Summary of the model

## 1 Downstream - Who

1 · DOWNSTREAM — WHO
The target customer, profiled on three dimensions. Completed for every target segment.
THREE DIMENSIONS
Dimension | Answers | Fields
Demographic | What the organisation objectively is | sector · size · structure · geography · operating scale · regulatory status
Psychographic | What they believe, value and fear | priorities · attitude to risk · attitude to change · what success looks like to them · what they fear
Behavioural | What they observably do | current method · how they buy · who decides · trigger to act · switching behaviour · spend today
All three are required per segment. A segment profiled only demographically describes an organisation and predicts nothing about whether it buys.
FIELDS PER SEGMENT
Field | Required | Notes
segment_id | yes | Matches a segment from market assessment
segment_name | yes | —
demographic | yes | Object, six fields above
psychographic | yes | Object, five fields above
behavioural | yes | Object, six fields above
size_of_segment | yes | Count, from market assessment. Not re-derived here.
role_in_model | yes | What this segment contributes to the business — volume, credibility, expansion, or margin
RULE
Every target segment gets the same three dimensions and the same fields, so they can be read side by side. A dimension left blank for one segment and completed for another makes comparison impossible.

## 2 Downstream - What

2 · DOWNSTREAM — WHAT
What is offered, and what value each segment takes from it.
TWO LAYERS
Layer | Definition | Notes
Offering | What the customer receives. A named, deliverable thing. | The same offerings are available to all target segments.
Value | What the offering does for them. The outcome, in their terms. | The same value can be delivered by more than one offering.
PRIORITY DIFFERS BY SEGMENT
KEY POINT. Segments frequently share the same offerings and the same values. What differs is the order. One segment may take a compliance offering primarily for loss reduction; another may take the identical offering primarily for audit assurance. The offering is the same; the reason they buy it is not, and that changes how it is sold, positioned and priced.
Field | Required | Notes
offering_id | yes | off_01 …
offering_name | yes | Named as the customer would name it
description | yes | What the customer receives, one sentence
available_to | yes | Which target segments
priority_per_segment | yes | primary / secondary / included — stated per segment, and they may differ
values_delivered | yes | Which values this offering produces
value_priority_per_segment | yes | The order those values matter in, per segment. THE FIELD THAT DISTINGUISHES SEGMENTS.
VALUE FIELDS
Field | Required | Notes
value_id | yes | val_01 …
value_name | yes | Stated as an outcome, not as a feature
what_it_means | yes | In the customer's own terms
delivered_by | yes | Which offerings produce it
evidence | where available | What supports the claim that this value is real to that segment

## 3 Upstream - How

3 · UPSTREAM — HOW
For each offering listed downstream: what has to happen, and what has to exist.
SCOPE
The offerings are taken from downstream unchanged. Nothing new is introduced here — if an activity has no offering to serve, either the offering is missing from downstream or the activity is not needed.
FIELDS PER OFFERING
Field | Required | Notes
offering_id | yes | Matches downstream
key_activities | yes | What the business must do to deliver it. 3–6. Activities, not tasks.
key_resources | yes | What must exist for those activities to be possible — people, technology, data, relationships, assets
owned_or_sourced | yes | Per resource: built and owned, bought, or provided by a partner
critical_dependency | yes | The one resource or activity whose absence stops the offering entirely
delivered_by | yes | Which party performs it — the venture, a partner, or the customer themselves
RESOURCE TYPES
Type | Examples | Question to ask
Human | Domain expertise, delivery capability, relationships | Does this walk out of the building with one person?
Technology | Platform, firmware, hardware | Is this differentiating, or purchasable?
Data | Accumulated records, benchmarks | Does it compound with time?
Physical | Devices, stock, premises | What does it cost to hold?
Relational | Channel, regulatory standing, brand | Is it owned by the business or by a founder?
RULE
Every offering has at least one critical dependency named. An offering with none has not been examined — and the critical dependency is usually where the venture's real risk sits.

## 4 Upstream - Why

4 · UPSTREAM — WHY
For each offering: how it earns, and whether the unit works.
REVENUE MODEL PER OFFERING
Field | Required | Notes
offering_id | yes | Matches downstream
revenue_type | yes | recurring / one-off / usage-based / included at no charge
charging_basis | yes | What is counted — the unit the customer is billed on
payment_timing | yes | In advance, in arrears, on delivery
commitment | yes | Annual, monthly, per engagement, none
why_this_model | yes | Why this model and not another, in the customer's terms
role_in_the_business | yes | Revenue engine / retention mechanism / expansion driver / entry point. An offering with no role should not exist.
An offering provided at no charge still has a role and still appears here. Free is a decision, not an absence of a model.
UNIT ECONOMICS PER OFFERING
Field | Required | Notes
unit | yes | Defined explicitly. What one of them is.
revenue_per_unit | yes | —
direct_cost_per_unit | yes | Built up from the key activities and resources in sheet 3, not estimated
contribution_per_unit | yes | Computed
margin | yes | Computed, as a percentage
cash_timing | yes | When money goes out relative to when it comes in
confidence | yes | Per input — validated / indicative / assumption
RULES
Rule | Reason
Direct cost is built from sheet 3 | A cost that does not trace to an activity or resource is a guess
Cash timing is stated even where positive | Two models with identical margins and opposite cash timing are different businesses
Free offerings show cost and role | They are not free to deliver
No pricing rationale here | Price is set in commercial. This records what the model earns, not why the number is that number.

## 5 The Model in One Frame

5 · THE MODEL IN ONE FRAME
All four corners together, so the whole model can be seen at once.
THE FRAME
Corner | Summary required | Length
WHO | The target segments, named, with what each contributes to the business | One line per segment
WHAT | The offerings, and the value each delivers | One line per offering
HOW | The critical dependencies across all offerings | One line per dependency
WHY | How the business earns, and whether the unit works | Two or three lines total
COHERENCE CHECKS
Check | Passes when | If it fails
Every segment has at least one offering | No target segment is left unserved | Either the segment is not a target, or an offering is missing
Every offering reaches at least one segment | No offering exists without a buyer | The offering was designed before the customer
Every offering has a role | Revenue, retention, expansion or entry | Remove it or state the role
Every offering has key activities and resources | Nothing is delivered by magic | Upstream is incomplete
Unit economics computed for every charged offering | Contribution is known per unit | Direct cost has not been built up
The WHO was decided before the WHAT | Segment profiles cite market evidence, not the offering | The model was reverse-engineered from the product
The last check is the important one. Where a segment is justified by the product — "this segment needs our platform" — the offering came first and the customer was fitted to it afterwards. That reads as a complete model on paper and behaves like nothing in the market.

## Conclusion

CONCLUSION
Summary of the model. Required, at the end of the sub-section.
FIELDS
Field | Required | Notes
model_summary | yes | 2–4 paragraphs of prose. What this business is, in the frame of the four corners.
who_in_one_line | yes | The target customer, stated once
what_in_one_line | yes | The core offering and the value it delivers
how_in_one_line | yes | The critical dependency the model rests on
why_in_one_line | yes | How it earns and whether the unit works
strongest_element | yes | The corner best supported by evidence
weakest_element | yes | The corner resting on the least evidence
binding_constraint | where present | What limits the model regardless of execution
RULES
Rule | Reason
Prose, not bullets | A conclusion is an argument
No new evidence | Everything referenced appears in the sheets above
Name the weakest corner explicitly | A model summary that only states strengths is a pitch
No detail | This is the high-level frame. Detail belongs to the frameworks that follow.

## Method

METHOD
Step | Action | Output | Rule
1 | Load market.segments and sizing, concept and selected problems, and validation in two columns: real results (F_04V) and simulated results (F_03D). | — | Nothing here is invented. Every field resolves to an upstream state path. Where real and simulated disagree, the real result governs.
2 | Score every candidate segment against the five behavioural filters, with evidence. | business_model.segment_filter | Behaviour, not demographics. Every score cites a source.
3 | Apply the scorecard rule: two or more filters at 1–2 disqualifies. | verdict per segment | Exceptions are recorded with the failing filters and the expected cost, never carried silently.
4 | Write the stop-list: what the venture stops doing to serve the surviving segments properly. | business_model.stop_list | Mandatory wherever a segment was de-prioritised.
5 | DOWNSTREAM: build one complete ten-field profile per surviving segment. | business_model.downstream | Max 7. All ten fields or the segment is not in the model.
6 | State what is offered to each segment, in their words, before any service is specified. | downstream[].what_we_offer | The offer is a promise to a buyer. The service is what keeps it.
7 | Set exactly one primary segment, with the reason. | downstream[].priority | One primary. Two primaries is an unmade decision.
8 | UPSTREAM: build one complete twelve-field profile per service line. | business_model.upstream | Max 6. Every service resolves to an offer made downstream.
9 | State why each service is worth its price, in the buyer's units, with the method disclosed. | upstream[].why_worth_it | No articulable value → price is benchmark-relative, not value-based. Say which.
10 | Record the cash-flow shape per service: when the client pays, when the venture pays out, and the gap. | upstream[].cash_flow_shape | The working capital requirement flows straight to financial.
11 | Build the segment × service grid and test the five conditions. | business_model.reconciliation | A failure here is a modelling error, not a presentational one.
12 | Run the direction check on the justifications. | — | Segment rows citing the service mean the model was built backwards.
13 | Produce the revenue mix and check concentration, coherence and sequence. | business_model.revenue_mix | Any cell above 60% is named as a risk.
14 | Build unit economics per service, then blended by the stated mix. | business_model.unit_economics | Computed by the engine. The agent supplies inputs and states the method.
15 | Present: the primary segment and why, the revenue engine and why, the stop-list, and the weakest reconciliation condition. | — | The stop-list is the part founders remember and the part that changes behaviour.
ORDER AND FINAL STEP
Step | Action
Order | Downstream before upstream, always. WHO, then WHAT, then HOW, then WHY.
Last | Write the frame, run the six coherence checks, then write the conclusion.
Never | Score, rank or mention segments that are not targets. This is the high-level frame, not a selection exercise.
Never | Introduce an offering in upstream that does not appear downstream.


## Step Map

STEP MAP · ROUND 2 (FOUNDATION_04, Agent Build Standard)
Each method step marked code (rules are enough, run deterministically), single call (one model call), agent (judgement over several steps) or person (a human gate). First classification by the founding team, for the CTO to confirm when the agent is built.
Step | Action | Runs as
1 | Load market.segments and sizing, concept and selected problems, and validation in two columns: real results (F_04V) and simulated results (F | code
2 | Score every candidate segment against the five behavioural filters, with evidence. | agent
3 | Apply the scorecard rule: two or more filters at 1–2 disqualifies. | code
4 | Write the stop-list: what the venture stops doing to serve the surviving segments properly. | single call
5 | DOWNSTREAM: build one complete ten-field profile per surviving segment. | agent
6 | State what is offered to each segment, in their words, before any service is specified. | agent
7 | Set exactly one primary segment, with the reason. | agent
8 | UPSTREAM: build one complete twelve-field profile per service line. | agent
9 | State why each service is worth its price, in the buyer's units, with the method disclosed. | agent
10 | Record the cash-flow shape per service: when the client pays, when the venture pays out, and the gap. | code
11 | Build the segment × service grid and test the five conditions. | single call
12 | Run the direction check on the justifications. | agent
13 | Produce the revenue mix and check concentration, coherence and sequence. | agent
14 | Build unit economics per service, then blended by the stated mix. | code
15 | Present: the primary segment and why, the revenue engine and why, the stop-list, and the weakest reconciliation condition. | code

## Elicitation

ELICITATION
F_04B1 · Build › Business model & strategy · the Magic Triangle
PURPOSE
The model is constructed from validated segments and evidenced pricing. The founder decides where value is captured and what is given away, because those are commercial positions rather than analytical outputs.
PAUSE POINTS
After step | What the founder decides | The question asked | Options offered | If they choose otherwise
After Who | Whether the segments are right | Two segments, primary and secondary, with the value priority inverted between them. Confirm? | Confirmed · add a segment · drop one | Recorded. Every offering downstream is scoped to the confirmed segments.
After What | What is charged for and what is free | This one is free and it is the retention mechanism. Keep it free? | Keep free · charge for it · drop it | Recorded with the retention consequence stated.
After Why | Whether the unit economics are accepted | Contribution is X at list. Lock these, or test a different price? | Lock · test a lower price · recheck the cost build | A price change cascades wider than any other field, so it re-opens commercial and financial.
RULES
Rule | Reason
The agent asks only what is the founder's to decide | Selection, scope, price, risk appetite and trade-offs are founder decisions. Anything the agent can determine from evidence, it determines.
One question per pause | A pause carrying three questions gets one answer and two silent defaults.
Every question states what it changes downstream | A founder cannot weigh a decision whose consequence is hidden from them.
Options are real, and the recommended one is named | Presenting a recommendation as a neutral menu is a way of avoiding responsibility for it.
A choice against the recommendation is recorded, not argued | Once. The reasoning is already written down. The founder may know something the evidence does not carry.
The agent does not advance past an unanswered pause | A default taken silently becomes an assumption nobody remembers making.
Every answer is written to state with who gave it and when | A decision without provenance is indistinguishable from a guess later.
Any pricing decision is escalated as a human gate | Named explicitly in FOUNDATION_04. It cascades wider than any other single field.
NEVER ASKED
The agent must not ask | Because
Anything already in state | Re-asking signals the agent did not read the file, and invites an inconsistent second answer.
Anything a connected channel or uploaded document already answers | A fact from a source outranks a fact from memory.
A question whose answer the agent will override anyway | Asking for form and then ignoring the answer is worse than not asking.
For a number the framework is meant to compute | If the agent asks the founder for the market size, the framework has failed.
What price they would like to charge | Price is derived from substitution cost and approval limits, then confirmed.

## Session

SESSION
F 04B1 Business Model · the working session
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
1 Downstream - Who | Segments profiled demographically, psychographically, behaviourally | business_model.who · 5.1
2 Downstream - What | Offerings with the value priority per segment | business_model.what · 5.1
3 Upstream - How | Delivery, the task chain and what is bought versus built | business_model.how · 5.1
4 Upstream - Why | Unit economics per offering — PRICING IS A HUMAN GATE | business_model.economics · 5.1
5 The Model in One Frame | The Magic Triangle in a single view | business_model.frame · 5.1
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
This framework writes to: Section 05 · Strategic Context, sub-section 5.1

## Decision Rules

DECISION RULES
Rule | Threshold | Action | Rationale
Downstream first | Segments decided before services are specified | Enforce ordering | Designing the service then finding a buyer is invisible in a finished model and fatal in a market.
Behavioural filtering | All five filters scored per candidate segment | Block the model without it | Firmographics tell you how to find someone, not whether serving them is a good idea.
Scorecard rule | Two or more filters at 1–2 | Segment excluded, or recorded as an explicit exception | A segment failing two filters degrades margin, roadmap and founder time in a compounding way.
Exceptions visible | Failing filters and expected cost named | Block a silent carry | The founder may keep a hard segment. They may not keep it as though it passed.
Stop-list mandatory | Wherever a segment was de-prioritised | Block | A narrowed ideal client with no stop-list is a positioning statement, not a decision.
Every field justified | Each cites ≥1 state path | Reject the field, ask what it rests on | A model field with no basis is an assertion that will be defended in an investor meeting.
Segment completeness | All ten downstream fields | Not in the model | A three-field segment produces revenue lines nobody can defend.
Service completeness | All twelve upstream fields | Not in the model | Same failure, one layer down.
Segment cap | Max 7 | Merge or defer | Beyond seven, no segment is understood properly.
Service cap | Max 6 | Merge or defer | More than six at this stage is scope avoidance.
One primary segment | Exactly 1 | Force the choice | Two primaries means the decision has not been made.
One revenue engine | Exactly 1 service named | Force the choice | Not all six services can matter equally.
Worth-it stated | Every service, in the buyer's units | Block the price | A value-based price with no articulable value is cost-plus with confidence.
Cash-flow shape | Every service | Block | Identical margins with opposite cash shapes are different businesses.
Grid conditions | All five satisfied | Block the handoff to financial | Every one of these becomes an undefendable line in the model otherwise.
Concentration | No cell above 60% unflagged | Name it as a risk | Single points of failure are found by investors if not by founders.
Negative contribution | Any service | State the strategic earn, or cut it | Loss-leaders are legitimate. Unexamined ones are not.
Sizing not re-estimated | Size and value come from market.sizing | Reject local estimates | Two sizing figures in one venture guarantees drift.
Simulated is not evidence | A segment, offer or worth-it claim resting only on validation.simulated | Cap at assumption and label simulated | Only real results (validation.real) raise the evidence tier.
Real governs | Real and simulated results disagree | Use the real result; record the disagreement | The simulation is a proxy; where it was wrong is a finding.

## Output Contract

OUTPUT CONTRACT
Field path | Type | Max | Confidence | Notes
business_model.segment_filter | array | 12 | indicative | Five behavioural scores per candidate segment, including rejected ones
business_model.stop_list | array | — | — | Mandatory where any segment was de-prioritised
business_model.exceptions | array | — | — | Segments kept despite failing the scorecard rule
business_model.downstream | array<segment_profile> | 7 | indicative | WHO & WHAT · 10 fields each
business_model.downstream[].why_this_segment | string | — | — | Cites the filter total and carrying filters
business_model.downstream[].what_we_offer | string | — | indicative | The promise, in the buyer's words
business_model.downstream[].priority | enum | — | — | Exactly one primary
business_model.upstream | array<service_profile> | 6 | indicative | HOW & WHY · 12 fields each
business_model.upstream[].why_worth_it | string | — | validation.real preferred · never simulated alone | In the buyer's units, method disclosed · ceiling on price
business_model.upstream[].revenue_shape | enum | — | indicative | Determines the forecast method
business_model.upstream[].cash_flow_shape | object | — | indicative | → financial working capital
business_model.revenue_streams | array | — | indicative | ROOT · shares sum to 100
business_model.reconciliation | object | — | computed ‡ | The grid and its five conditions
business_model.revenue_mix | array | — | computed ‡ | Concentration, coherence and sequence checks
business_model.unit_economics | object | — | computed ‡ | ROOT · per service and blended
FIELDS
Field path | Type | Max | Confidence expected | Notes
business_model.framework | string | — | — | "St. Gallen Magic Triangle"
business_model.segments | array<segment_profile> | 6 | per evidence | demographic · psychographic · behavioural, all required
business_model.offerings | array<offering> | 8 | per evidence | available_to · priority_per_segment · values_delivered
business_model.values | array<value> | 8 | per evidence | Stated as outcomes
business_model.offerings[].value_priority_per_segment | object | — | indicative | Order may differ between segments — the field that distinguishes them
business_model.offerings[].key_activities | array<string> | 6 | indicative | 3–6 per offering
business_model.offerings[].key_resources | array<resource> | 8 | indicative | type · owned_or_sourced
business_model.offerings[].critical_dependency | string | — | indicative | Required. One per offering.
business_model.offerings[].revenue_model | object | — | indicative | type · basis · timing · commitment · role_in_the_business
business_model.offerings[].unit_economics | object | — | indicative | unit · revenue · direct_cost · contribution · margin · cash_timing
business_model.frame | object | — | indicative | Four corners summarised, plus coherence check results
business_model.conclusion | object | — | indicative | See Conclusion sheet

## Quality & Anti-Patterns

QUALITY BAR & ANTI-PATTERNS
PASS CRITERIA
1 | Every candidate segment scored on all five behavioural filters, with evidence per score
2 | No segment failing two or more filters appears in the model without a recorded exception
3 | Stop-list written wherever a segment was de-prioritised
4 | Downstream built before upstream, and the justifications show it
5 | Every downstream segment has all ten fields, including why_this_segment and what_we_offer
6 | Exactly one primary segment, with the reason
7 | Every upstream service has all twelve fields, including why_worth_it in the buyer's units
8 | Exactly one service named as the revenue engine
9 | Cash-flow shape recorded per service
10 | Every field cites at least one state path
11 | The grid satisfies all five conditions
12 | Revenue mix produced, with concentration above 60% named as a risk
13 | Unit economics computed per service before any blended figure
ANTI-PATTERNS
Anti-pattern | Example | Why it fails
Upstream first | Designing the service, then finding segments that would want it | The segment gets reverse-engineered. It behaves like a real one in a spreadsheet and like nothing in the market.
Demographic segmentation | "SMEs, 50–200 employees, in the Gulf" | Describes how to find them, not whether serving them is a good idea. Two identical firmographics behave completely differently.
Everyone is a client | Six segments, all primary, none excluded | Serving everyone means the product serves nobody well and every operational decision is a compromise.
Silent hard segment | The demanding, discount-driven segment kept in the model with no note | It will distort the roadmap and break the pricing for every other segment, and nobody will trace it back.
Narrowing with no stop-list | An ideal client defined, and nothing stopped | A positioning statement. The drag it was meant to remove is still there.
Unjustified fields | A segment profile with no cited basis | It becomes an assertion the founder has to defend in an investor meeting without knowing what it rested on.
Price without worth | A value-based price and an empty why_worth_it | Cost-plus with confidence. The first procurement conversation exposes it.
Blended-only retention | One retention mechanism stated for all segments | Retention is segment-specific. A blended answer means none of them were examined.
Re-estimated sizing | Segment value calculated fresh here | Two sizing figures in one venture. They will diverge and both will appear in the deck.
Orphan service | A service line no segment buys | A product idea sitting in the business model, generating a revenue line in the financial plan.
Orphan segment | A segment buying nothing | Not a segment. It is a market observation.
Ignoring cash shape | Margin recorded, payment timing not | The venture with the good margin runs out of money first because it pays partners before it collects.
Anti-pattern | Instead
Segments profiled demographically only | All three dimensions. Demographics predict nothing about buying.
Every segment given identical value priorities | If the priorities are the same, check whether they are really different segments
Excluded segments listed and scored | Not this framework. Remove them.
An offering in upstream that is absent downstream | The customer was decided after the product
Direct cost stated without tracing to an activity | Build it from the key activities and resources
A free offering with no role stated | Free is a decision. State what it does for the business.
Pricing rationale included here | Belongs to commercial