# F_04A_Market_Assessment

> **Round 2 · 16 December 2026.** Updated by the founding team from the prototype review (Framework and Agent Updates v1.3; Prototype Gap List v2.8); for Fouad's review. Governing product set: Product Story v3.9, Stage Anatomy v3.10, Roster and Orchestration v1.9, Entity and Data Model Brief v5.9, The Product Scope: Round One v5.5, My Product Decisions for the Extended Scope (16 December 2026).
> **Changed in this version:** adds a step map: each method step marked code, single call, agent or person (FC13; X22). one reliability scale, F_03K's (FC7). SOM rule aligned with F_04D (D6) (FC4).
> **One model (FC1).** The Method, Decision Rules and Output Contract govern this framework. Where a domain sheet differs from them, they apply, and the sheet is rewritten to them in one namespace when the workbook is next regenerated.



## Overview

F_04A — MARKET ASSESSMENT
Build › Validation · Venture Development · venture file Section 04 · runs beside F_04V Real-world Validation
IDENTITY
Attribute | Value
framework_id | F_04A_MARKET
Group | Build › Validation · the single market sizing
Owner / mode | Build Agent › Validation sub-agent · market_assessment
Writes to | market.value_stream · market.segmentation · market.sizing · market.behaviour · market.landscape · market.conclusion
Reads | market.target_definition (boundary and named segments, Orientation) · problem.opportunities · concept.* incl. global_comparables · validation.simulated.* · validation.real.* where F_04V has results
Gate to enter | AI validation verdict recorded (proceed_to_real_world), concept confirmed
Feeds | business_model.segments · strategy.phases · commercial.pricing · financial.revenue_model · investment.memorandum
RELATIONSHIP TO ORIENTATION AND THE IDEA SUB-AGENT
This framework is the venture's single market sizing. Orientation set the boundary — region, industry, market topics — and named the segments without counting them. Problem Definition found the opportunities; Ideation found the global comparables. This framework counts, sizes and maps the market at depth, from five angles, with the concept now known.
Rule | Detail
Single sizing | No other framework sizes the market. Every downstream figure references market.sizing; none restates it.
Segments counted here | Segments arrive named from Orientation. This framework gives each a countable boundary and a count with its source. A segment that cannot be counted is flagged, not estimated.
Boundary fixed | This framework adds depth, not scope. Region, industry and market topics are Orientation's; changing them is done there and re-runs what depends on them.
Comparables extended, not re-researched | The global tier starts from F_03C's comparables. The concept's differentiator is re-checked against the full landscape; a player found offering it raises a contradiction against the concept.
THE FIVE ANGLES
Sub-section | Question it answers
1 Value Stream & Stakeholders | How does this industry actually work, and who holds what at each step?
2 Market Segmentation | What are the segments of this industry, and how do they differ?
3 Market Size | How large is each layer, computed from the unit that will be billed?
4 Market Behaviour | What is driving this market, what is holding it back, and what is changing?
5 Competitive Landscape | Who serves this need locally, regionally and globally — and how do they compare?
SHEET GUIDE
Sheet | Covers
1 Value Stream | Steps, stakeholders, what each holds, and where value and risk sit
2 Segmentation | Segment definition, attributes and comparison
3 Market Size | TAM / SAM / SOM with the unit, the computation and every input source
4 Market Behaviour | Challenges, drivers and trends, at macro and micro level
5 Landscape | Local, regional and global comparables · overview · comparison matrix · analysis
Conclusion | Summary of the whole assessment
Data Sources & Logic | Source and deduction requirements for every figure

## 1 Value Stream

1 · VALUE STREAM & STAKEHOLDERS
How this industry works, step by step, and who holds what at each step.
PURPOSE
Before a market can be segmented or sized it has to be understood as a process. The value stream shows how the product or service moves from origin to end user, who touches it, where money changes hands, and where risk transfers. Most opportunities sit at a transfer point that nobody currently owns.
FIELDS PER STEP
Field | Required | Notes
step_id | yes | vs_01 …
step_name | yes | Named as the industry names it
what_happens | yes | One sentence
who_performs | yes | The stakeholder role
who_owns_risk | yes | Which party carries the loss if this step fails. Often different from who performs it.
value_captured | yes | What is charged at this step, by whom, and roughly how much
what_is_measured | yes | What data exists at this step today
transfer_point | yes | yes / no — does custody, liability or ownership change hands here
gap | where present | What is not measured, not owned, or not recorded at this step
FIELDS PER STAKEHOLDER
Field | Required | Notes
stakeholder_id | yes | sh_01 …
role | yes | As the industry names it
steps_involved | yes | Which value stream steps they touch
what_they_hold | yes | Product, liability, budget, data, relationship — whichever applies
what_they_want | yes | Their objective, in their terms
what_they_fear | yes | The outcome they are avoiding
budget_authority | yes | What they can approve, and what needs escalation
influence | yes | high / medium / low over a purchase decision
WHAT TO LOOK FOR
Signal | Why it matters
A transfer point with no measurement | Where responsibility moves and nothing is recorded is where disputes and losses originate
A step where risk and performance sit with different parties | The party who suffers cannot fix it, and the party who can has no incentive
A step where value is captured but nothing is measured | Money moves on trust. Usually a pricing opportunity.
A stakeholder with influence but no budget | They can block a purchase and cannot approve one. Must be sold to differently.

## 2 Segmentation

2 · MARKET SEGMENTATION
What the segments of this industry are, and how they differ from each other.
SEGMENTATION BASIS
Segments are defined by something that changes how the buyer behaves, not by something that is merely easy to count. Size, geography and sector describe an organisation. Behaviour, budget authority and the shape of the problem determine whether they buy. State the basis used and why.
Basis | Use when | Caution
Operational scale | Behaviour changes materially with size | Two operators of the same size can behave completely differently
Role in the value stream | Different steps mean different problems | The most reliable basis in an industry with clear stages
Budget authority structure | Purchase process differs fundamentally | Often the strongest predictor of sales cycle
Regulatory exposure | Compliance obligation differs | Creates genuinely different willingness to pay
Geography | Access, language or regulation differ | Weak on its own — usually a filter, not a segment
FIELDS PER SEGMENT
Field | Required | Notes
segment_id | yes | seg_01 …
name | yes | —
definition | yes | The countable boundary. Someone else must be able to apply it and get the same list.
count | yes | Number of organisations, with source
value_stream_role | yes | Which steps they perform
problem_exposure | yes | Which of the selected problems they experience
owns_the_fix | yes | Can they act on the problem, or only receive it
budget_authority | yes | Who approves, and up to what
buying_process | yes | Stages, participants and typical duration
current_solution | yes | What they use today
growth | where known | Is this segment growing, flat or contracting
priority | yes | primary / secondary / deferred / excluded, with the reason
SEGMENT COMPARISON
Segments are shown side by side on the same attributes so the founder can see what actually differs. A segmentation where every segment scores the same on every attribute is not a segmentation.
Segments arrive named, and uncounted, from Orientation (market.target_definition). This sub-section writes each one's countable definition and count. A segment validation has contradicted is retired with its reason, not carried.

## 3 Market Size

3 · MARKET SIZE
Every layer computed from the unit that will actually be billed, with the arithmetic shown.
THE UNIT COMES FIRST
Sizing is computed from the billable unit — whatever the customer is charged for. Where the concept and the commercial model define a unit, that unit is used. Where they do not, sizing is at organisation level and is labelled indicative. The unit is stated before any figure appears.
Field | Required | Notes
unit | yes | What is counted and billed. One line.
unit_rationale | yes | Why this unit and not another
unit_price_basis | yes | Where the price comes from, and its confidence
LAYERS
Layer | Definition | Must show
TAM | Every organisation that could use this, across all segments, including those not served | The count per segment, units per organisation, and the multiplication
SAM | Segments actually served, at the current boundary | Same, restricted to served segments. The excluded segments are named.
SOM | Realistically obtainable within a stated horizon | The share assumption, the horizon, and why that share is defensible
REQUIRED PER INPUT
Input | Must state
Organisation count | Source, date, and the filter applied
Units per organisation | How many were primary-grade, how many interpolated, and the method for each
Unit price | Its basis and confidence level
Share assumption | Why that share, over what horizon, and what would change it
Every layer | The full computation, written out: count × units × price × period
RULES
Rule | Reason
Bottom-up only | A percentage of a published total is not a market size
Primary-grade and interpolated inputs counted separately | A figure that is 60% interpolated must say so
SOM becomes a hard cap | A downstream projection above it is recorded inside the financial model while the founder works, and blocks every artefact that leaves the model until corrected at source (D6)
A small answer is reported plainly | Sizing exists to find the truth, not to reach a number
Never presented as a revision of an earlier figure | Different granularity is stated as method

## 4 Market Behaviour

4 · MARKET BEHAVIOUR
What drives this market, what holds it back, and what is changing — at macro and micro level.
TWO LEVELS
Level | Means | Examples of what belongs here
Macro | Forces outside the industry that act on it | Regulation, currency, import policy, economic conditions, infrastructure, demographics
Micro | Forces inside the industry and its buying behaviour | Buyer sophistication, consolidation, competitive intensity, procurement norms, switching costs
Every entry is placed at one level or the other. An entry that could sit at either is usually stated too vaguely.
THREE CATEGORIES
Category | Definition | Field requirements
Challenge | Something that makes this market harder to enter or serve | Severity · who it affects · whether it can be mitigated · how
Driver | Something creating or growing demand | Strength · whether it is durable or temporary · what would reverse it
Trend | Something changing direction over time | Direction · timing · confidence · what it changes for this venture
FIELDS PER ENTRY
Field | Required | Notes
entry_id | yes | mb_01 …
level | yes | macro / micro
category | yes | challenge / driver / trend
statement | yes | One sentence
evidence | yes | What supports it — source and date
effect_on_venture | yes | THE KEY FIELD. What it changes for this specific venture. An entry with no stated effect is background reading.
timing | trends only | Already here / 12–24 months / longer / unknown
confidence | yes | primary / supported / interview / estimated / gap (F_03K)
action | where applicable | What the venture should do about it, if anything
RULES
Rule | Reason
Between 4 and 10 entries total | More becomes an industry report nobody reads
Every entry states its effect on this venture | Generic industry commentary is not market behaviour
At least one challenge and one driver | A market with only drivers has not been examined
A trend with no source is an assumption | And is labelled as one

## 5 Landscape

5 · COMPETITIVE LANDSCAPE & GLOBAL COMPARABLES
Who serves this need locally, regionally and globally — with a comparison matrix and an analysis.
THREE TIERS
Tier | Definition | Count | Why it is examined
Local | Operating in the venture's own market | 4–8 | What the buyer can choose today. Sets the pricing floor and the switching argument.
Regional | Operating in neighbouring or comparable markets | 3–6 | The most likely entrants. Similar conditions, further along.
Global | Operating in mature markets, same problem | 3–6 | What a mature solution looks like. Primary reference for capability and positioning.
OVERVIEW — PER PLAYER
Company facts. Where a figure is not publicly available it is recorded as "not available" — never estimated, never left blank.
Field | Required | Notes
player_name | yes | —
tier | yes | local / regional / global
founded | yes | Year
headquarters | yes | —
markets_served | yes | —
size | yes | Headcount, customers or revenue — state which
total_funding | yes or "not available" | Amount and currency, with the source and date
valuation | yes or "not available" | Last known, with the round and date it was set
investment_stage | yes or "not available" | Pre-seed / Seed / Series A–D / Growth / Public / Bootstrapped / Subsidiary
last_round | where available | Round, amount and date
key_offering | yes | What they sell, in one sentence
target_segment | yes | Who they sell it to
pricing_model | where public | How they charge, and roughly how much
data_source | yes | Named source and date for the funding and valuation figures specifically
COMPARISON MATRIX
All players on one axis, capabilities on the other, so the founder can see the gap rather than read about it. The venture appears as a row alongside them. Capabilities are chosen from what the concept claims and what the market expects — not from any single competitor's feature list.
Rule | Detail
Capabilities are rows or columns consistently | Between 6 and 12. More becomes unreadable.
Three states only | Offered · partial · not offered. No scores, no stars.
The venture is included | Its own claims marked with their evidence status
Table stakes are separated from differentiators | A capability every player offers is a requirement, not an advantage
Unverified claims are marked | A capability the venture claims but has not built is marked as claimed, not offered
Wide matrices scroll, never squeeze | See FOUNDATION_07
ANALYSIS — REQUIRED AFTER THE MATRIX
A matrix shows what exists. The analysis says what it means. Required, and never replaced by the matrix.
Element | Required | Notes
table_stakes | yes | Capabilities every player offers. Building them does not differentiate; not building them disqualifies.
genuine_gaps | yes | Capabilities nobody offers, with whether that is because it is hard or because it is not wanted
the_real_alternative | yes | What the buyer actually uses today, which is often not a company
most_likely_entrant | yes | Who could add this fastest, and what would stop them
what_the_global_tier_shows | yes | What a mature version of this market looks like, and what does not transfer to this one
positioning_implication | yes | Where this venture can credibly stand, given all of the above
pricing_implication | yes | What the landscape says about the achievable price band

## Conclusion

CONCLUSION
A summary of the whole market assessment. Required. Renders at the end of the section.
PURPOSE
Five sub-sections examined the market from five angles. The conclusion states what they establish together. It is written last, from the five, and introduces no evidence that does not appear in them.
FIELDS
Field | Required | Notes
market_summary | yes | 3–5 paragraphs of prose. How this industry works, who is in it, how large it is, what is driving it, and where this venture can stand.
how_it_works | yes | One line from the value stream — the structural fact that matters most
who_it_serves | yes | One line from segmentation — the segment and why
how_large | yes | One line from sizing — the layer that constrains, with the unit
what_is_changing | yes | One line from behaviour — the strongest driver or trend
where_we_stand | yes | One line from the landscape — the defensible position
strongest_finding | yes | The single result that most supports proceeding
weakest_input | yes | The figure or assumption most likely to be wrong
binding_constraint | where present | What caps the outcome regardless of execution
what_this_sets_up | yes | Which downstream decisions now have what they need
RULES
Rule | Reason
Prose, not bullets | A conclusion is an argument
No new evidence | Everything referenced appears in one of the five sub-sections
Name the weakest input explicitly | A conclusion that only summarises strengths is marketing
State the constraint even where uncomfortable | Particularly where uncomfortable
Sizing stated once | This is the only sizing; there is no earlier figure to compare against

## Data Sources & Logic

DATA SOURCES & DEDUCTION LOGIC
Every figure carries where it came from and how it was reached.
THE RULE
No number is written without a source and a stated deduction. A figure whose origin cannot be shown is recorded as a gap, not estimated. The founder must be able to check any figure without asking how it was produced.
Field group | Source type | Must state
Value stream steps | Interview / observation / published process | Who described it, and how many independent confirmations
Stakeholder roles | Interview / org data | Whether observed or inferred
Segment counts | Directory / registry / filings | Source name, date accessed, and the filter applied
Units per organisation | Filings / site visit / interpolation | Which method, and for how many of the total
Unit price | Real validation (F_04V) / published price | Number of observations behind it. Simulated willingness to pay is never a price basis.
Behaviour entries | Published report / regulator / interview | Publisher and date. No source means it is an assumption.
Funding and valuation | Public filings / funding databases / announcements | Source and date, per figure. "Not available" where not public.
Comparison matrix cells | Product documentation / demo / interview | How each capability was checked
RELIABILITY
Rating | Means | Effect on confidence
primary | Primary document, checkable by a third party | Full weight
supported | Two or more independent secondary sources agreeing | High weight
interview | Stated by a named participant | Medium — number of observations required
estimated | Derived by the agent from other figures | Low — deduction shown in full
not available | Sought and not publicly obtainable | Recorded as such. Never estimated to fill a column.
gap | Not sought or not found | No weight. Recorded, never estimated silently.

## Method

METHOD
Step | Action | Output | Rule
1 | Load Orientation's boundary and named segments, F_03B's opportunities, F_03C's comparables, the AI validation result and any real results from F_04V. Identify what validation contradicted. | Delta list | Anything validation contradicted is retired, not carried.
2 | Write the market definition at depth inside Orientation's boundary — including what is explicitly outside it. | market.definition | Exclusions are mandatory. No sizing before this exists. The boundary itself is not re-opened.
3 | Retire segments that did not survive validation, with reasons. | market.segments | Recorded, never silently dropped.
4 | Give surviving segments a countable definition and a count with source, then deepen them across all 13 fields. | market.segments | Max 6. One primary. Counting moves here from F_03A.
5 | Score segment attractiveness against the six criteria. | market.segments[].attractiveness | Accessibility weighted equal to size.
6 | Size with at least two methods, one bottom-up, per segment and in total. | market.sizing | Venture's own price. Capacity-checked. Method, source and assumptions on every figure.
7 | Reconcile the methods. | registers.conflicts | More than 2× apart: investigate. Never average divergent methods.
8 | Establish drivers, trends and challenges at macro and micro level. | market.demand | Each names its mechanism. Max 6 per type.
9 | Establish seasonality, cyclicality and lead time. | market.demand.seasonality | Feeds cashflow and capacity directly.
10 | Map the industry value stream, 6–12 stages, with margin captured per stage. | market.value_stream | Industry-wide. Name where value leaks.
11 | Derive the stakeholder map, with posture. | market.stakeholder_map | Posture matters more than influence.
12 | Assess market structure — concentration, the five forces, barriers both directions, timing. | market.structure | Name which force actually binds. Usually one or two.
13 | Establish the regulatory landscape for every market in scope. | market.regulatory | Anything that could invalidate the model escalates immediately.
14 | Build the competitive landscape workbook — three tiers, seven categories, scored. The global tier starts from F_03C's comparables. | market.landscape.matrix | The venture appears as a column. 'Not stated' distinct from 'No'.
15 | Compute coverage, whitespace, crowded aspects and the venture's unique set. | market.landscape.analysis | Differentiation is usually a combination, not a single aspect.
15b | Re-check the concept's differentiator against the landscape. | concept.market_reference status | A player found offering it raises a CONTRADICT against concept.differentiator. The founder decides.
16 | Assess threat per relevant competitor, with an early-warning signal each. | market.landscape.threats | Every threat level needs an observable trigger.
17 | Extract the introduction shortlist from the global tier. | market.landscape.global_learnings | Validated ideas to sequence, not a feature gap list.
18 | Derive positioning axes from validation findings and thin-coverage capabilities. | market.positioning_map | Never price × quality. Interrogate the empty space.
19 | Form the attractiveness judgement across the seven dimensions. | market.attractiveness | A paragraph, not a score.
20 | Build three scenarios, each with its trigger. | market.scenarios | A scenario without a trigger is a mood.
21 | State the three to five key uncertainties. | registers.assumptions | Each with what would resolve it and at what cost.
22 | Assemble the document — opening summary first, conclusion last. | market.document | Headline answer stated before the evidence.
FINAL STEP — CONCLUSION
Step | Action
Last | Write the conclusion from the five sub-sections. Prose, 3–5 paragraphs, one line drawn from each angle, then the strongest finding, the weakest input and the binding constraint.
Never | Restate a market figure from anywhere else. This framework is the only sizing; others reference it.


## Step Map

STEP MAP · ROUND 2 (FOUNDATION_04, Agent Build Standard)
Each method step marked code (rules are enough, run deterministically), single call (one model call), agent (judgement over several steps) or person (a human gate). First classification by the founding team, for the CTO to confirm when the agent is built.
Step | Action | Runs as
1 | Load Orientation's boundary and named segments, F_03B's opportunities, F_03C's comparables, the AI validation result and any real results fr | code
2 | Write the market definition at depth inside Orientation's boundary — including what is explicitly outside it. | single call
3 | Retire segments that did not survive validation, with reasons. | agent
4 | Give surviving segments a countable definition and a count with source, then deepen them across all 13 fields. | agent
5 | Score segment attractiveness against the six criteria. | agent
6 | Size with at least two methods, one bottom-up, per segment and in total. | agent
7 | Reconcile the methods. | agent
8 | Establish drivers, trends and challenges at macro and micro level. | agent
9 | Establish seasonality, cyclicality and lead time. | agent
10 | Map the industry value stream, 6–12 stages, with margin captured per stage. | single call
11 | Derive the stakeholder map, with posture. | single call
12 | Assess market structure — concentration, the five forces, barriers both directions, timing. | agent
13 | Establish the regulatory landscape for every market in scope. | agent
14 | Build the competitive landscape workbook — three tiers, seven categories, scored. The global tier starts from F_03C's comparables. | agent
15 | Compute coverage, whitespace, crowded aspects and the venture's unique set. | code
15b | Re-check the concept's differentiator against the landscape. | person
16 | Assess threat per relevant competitor, with an early-warning signal each. | agent
17 | Extract the introduction shortlist from the global tier. | single call
18 | Derive positioning axes from validation findings and thin-coverage capabilities. | single call
19 | Form the attractiveness judgement across the seven dimensions. | agent
20 | Build three scenarios, each with its trigger. | agent
21 | State the three to five key uncertainties. | agent
22 | Assemble the document — opening summary first, conclusion last. | single call

## Elicitation

ELICITATION
F_04A · Build › Validation · market assessment
PURPOSE
Market assessment is almost entirely analytical. The agent counts, maps and compares; it stops only where a stated figure conflicts with a counted one, or where a claim of advantage needs founder knowledge to test.
PAUSE POINTS
After step | What the founder decides | The question asked | Options offered | If they choose otherwise
After value stream | Whether the map is right | Confirm the value stream before I segment against it. Have I missed a step, or misread one? | Confirmed · add a step · question a step | Amended and re-confirmed. The transfer points drive the whole opportunity, so an error here propagates.
After sizing | Whether a computed figure replaces a stated one | Counted from source it is X, not Y. Replace it everywhere it appears? | Replace · show the count · keep both | Both recorded and the discrepancy flagged to the assessment as a corrected or disputed claim.
After landscape | Whether an advantage claim survives | No local player offers this. Is that consistent with what you see in deals? | Consistent · I have seen otherwise | A founder contradiction is treated as evidence and sent back into the landscape, not dismissed.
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
The market size | It is counted. Asking invites the number the founder wants.
Who the competitors are, before research | It produces the competitors they already worry about, not the ones that matter.

## Session

SESSION
F 04A Market Assessment · the working session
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
1 Value Stream | The stream with transfer points named | market.value_stream · 4.1
2 Segmentation | Segments on identical attributes | market.segments · 4.2
3 Market Size | TAM, SAM and SOM with the arithmetic written out and the method disclosed | market.sizing · 4.3
4 Market Behaviour | Trends, each with its effect on this venture stated | market.behaviour · 4.4
5 Landscape | The competitor matrix, the venture appearing as a row | market.landscape · 4.5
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
This framework writes to: Section 04 · Market Context, six sub-sections

## Decision Rules

DECISION RULES
Rule | Threshold | Action | Rationale
Definition before sizing | No number produced before boundaries exist | Block | Most sizing is wrong because the market was never defined.
Exclusions mandatory | At least 2 explicit exclusions | Block | Without them, sizing inflates to everything adjacent.
Sizing precedence | Bottom-up supersedes any top-down figure | Mark earlier value superseded | Bottom-up is built from the venture's actual offering.
Method divergence | Two methods more than 2× apart | Investigate; never average | Divergence means one method's inputs are wrong, and it matters which.
SOM caps projection | financial.revenue.projection ≤ SOM | Enforced by engine | The most common way plans become fiction.
Capacity check | SOM must be deliverable at planned capacity | Reduce SOM or flag | A SOM above delivery capacity is not obtainable.
Spend vs fee | Where the venture charges a fee on spend, both shown | Block if conflated | Confusing them overstates by an order of magnitude.
Segment cap | Max 6 carried, 1 primary | Cut lowest attractiveness | Two primaries is a strategy problem.
Alternative named | Every segment names its current alternative | Block | A segment with no alternative named hasn't been researched.
Mechanism required | Every driver, trend and challenge names its mechanism | Cut those without one | 'Rising wealth' is a fact, not a driver.
Value stream scope | 6–12 stages, industry-wide | Merge or split | Fewer isn't a map, more is a process diagram.
Challenge reconciliation | Every value stream challenge maps to a problem or a gap | Record which | Non-overlap is itself a finding.
Force identification | Name which force actually binds | Block a flat five-way rating | In most markets only one or two matter.
Barriers both ways | Every barrier assessed against and for the venture | Block one-directional | The second determines durability.
Regulatory escalation | Anything that could invalidate the model | Escalate immediately | Cheap to find here, expensive later.
Landscape tiers | All three tiers present | Block | The global tier starts from F_03C's comparables — the cheapest research available.
Venture in the grid | Scored by the same rules, including zeros | Block if absent or flattered | A matrix without honest self-placement is marketing.
Not-stated distinct | Never merged with No | Enforced | Stops the analysis overclaiming.
Non-exhaustive stated | Claims made about players reviewed only | Enforced | Never 'nobody in the market does X'.
Combination differentiation | State which player matches on which aspect | Block 'nobody does what we do' | Single-aspect differentiation is rare and fragile.
Differentiator re-check | A landscape player matches the concept's differentiator | Raise CONTRADICT against concept.differentiator | Ideation checked it against what was known; the landscape is where it is tested.
Segment counted | Every carried segment has a count with source | Flag uncounted; never estimate | Counting moved here from F_03A. A segment that cannot be counted cannot be sized.
Threat needs a trigger | Every threat level has an observable early warning | Block | A threat with no trigger is a worry, not a plan.
Axes from buyers | Never price × quality | Reject and re-derive | Both are outcomes. The map teaches nothing.
Empty space interrogated | Why is it empty? | Block an unexplained claim | It is either an opportunity or a graveyard.
Scenario triggers | Each scenario names its observable trigger | Block | Otherwise it cannot be acted on.
Uncertainties stated | 3–5, each with resolution cost | Block if absent | An assessment with none is trivial or dishonest.
Summary first | Headline answer in section 00 | Block | Burying the conclusion is the most common failure.
Conclusion decides | Every conclusion changes a downstream decision | Cut those that don't | Description is half the work.

## Output Contract

OUTPUT CONTRACT
Field path | Type | Max | Confidence | Notes
market.definition | object | — | founder + agent | Boundaries, inclusions, exclusions, maturity
market.segments | array | 6 | validated where possible | 13 fields each + attractiveness score
market.sizing.tam / sam / som | money | — | indicative min | Method and basis mandatory on each
market.sizing.by_segment | array | 6 | indicative | Per-segment SAM and SOM
market.demand.drivers / trends / challenges | array | 6 each | indicative | Mechanism mandatory
market.demand.seasonality | object | — | indicative | Feeds cashflow and capacity
market.value_stream | array | 12 | agent_inferred | Includes margin captured and venture position
market.stakeholder_map | array | — | agent_inferred | Influence and posture
market.structure | object | — | indicative | Concentration, forces, barriers, timing
market.regulatory | array | — | must cite source | Per market where multi-market
market.landscape.matrix | object | — | external_source | 3 tiers × 7 categories, scored
market.landscape.analysis | object | — | computed | Coverage, whitespace, unique set
market.landscape.threats | array | — | agent_inferred | Each with early-warning signal
market.landscape.global_learnings | array | — | external_source | The introduction shortlist
market.positioning_map | object | — | agent_inferred | Axes derived from validation
market.attractiveness | object | — | agent_inferred | Seven dimensions + verdict
market.scenarios | array | 3 | assumption | Each with trigger
market.document | object | — | — | 12 sections, summary first, conclusion last
registers.assumptions | array | 5 | — | Key uncertainties with resolution cost
FIELDS
Field path | Type | Max | Confidence expected | Notes
market.value_stream | array<step> | 12 | per evidence | Each with who_owns_risk, transfer_point and gap
market.stakeholders | array<stakeholder> | 10 | per evidence | what_they_hold · budget_authority · influence
market.segmentation | array<segment> | 8 | per evidence | Full attribute set per segment, compared on the same axes
market.sizing.unit | string | — | — | Stated before any figure
market.sizing.tam / sam / som | money | — | indicative | Computation shown in full per layer
market.sizing.som | money | — | indicative | HARD CAP on downstream revenue projections
market.behaviour | array<entry> | 10 | per evidence | level · category · effect_on_venture required on every entry
market.landscape | array<player> | 20 | per evidence | Three tiers. total_funding · valuation · investment_stage required or "not available".
market.landscape_matrix | object | — | per evidence | Capabilities × players, three states, venture included
market.landscape_analysis | object | — | indicative | Seven required elements — see sheet 5
market.conclusion | object | — | indicative | See Conclusion sheet
registers.assumptions | array | — | — | Every unevidenced figure
registers.gaps | array | — | — | Every "not available" and every unsought input

## Quality & Anti-Patterns

QUALITY BAR & ANTI-PATTERNS
PASS CRITERIA
1 | Market defined with at least two explicit exclusions before any sizing
2 | SOM built bottom-up from the venture's own price and capacity-checked
3 | Sizing built with at least two methods, one bottom-up, reconciled; divergence over 2× investigated
4 | Every segment carries its current alternative and its decision-maker
5 | Every driver, trend and challenge names its mechanism and its source
6 | Seasonality established and passed to cashflow
7 | Value stream 6–12 stages with margin captured, and the leak named
8 | The binding force identified, not a flat five-way rating
9 | Barriers assessed in both directions
10 | Regulatory landscape established per market, sourced
11 | Landscape workbook complete — 3 tiers, 7 categories, scored, venture included
12 | Whitespace and crowded aspects computed, not asserted
13 | Differentiation stated as a combination with the matching players named
14 | Every threat carries an observable early-warning signal
15 | Positioning axes derived from validation, empty space interrogated
16 | Three scenarios, each with a trigger
17 | Three to five key uncertainties with resolution cost
18 | Document opens with the headline answer and closes with decisions
ANTI-PATTERNS
Anti-pattern | Example | Why it fails
Sizing before defining | A TAM produced before the market boundary exists | The number will be whatever the widest reading allows.
The 1% fallacy | "We only need 1% of a $2bn market" | Not a calculation. A wish expressed as arithmetic.
Global TAM, local business | Quoting a worldwide category figure for a city operation | Overstates by three orders of magnitude.
Spend-as-revenue | Sizing the market a fee is charged on, then treating it as revenue | Overstates by the inverse of the take rate.
Averaging sources | Two providers disagree, so the midpoint is used | Their category definitions differ. The midpoint means nothing.
Facts as drivers | "Rising global wealth" with no mechanism | Background reading, not analysis.
Omitting seasonality | A flat revenue assumption in a seasonal market | Determines survival more often than the annual total.
Flat force rating | All five forces rated 3 | No analysis has happened. Name what binds.
One-way barriers | Only what keeps the venture out | The second direction determines whether it lasts.
Descriptive matrix | A grid of text with no scoring or analysis | A description is not an assessment.
Flattering self-placement | The venture scoring 2 everywhere | Destroys the credibility of the whole exercise.
Overclaiming absence | "Nobody in the market offers this" | The set is non-exhaustive. Say what was reviewed.
Price × quality axes | The default positioning map | Both are outcomes. Teaches nothing.
Unexplained whitespace | Claiming an empty quadrant without asking why it's empty | It is as often a graveyard as an opportunity.
Feature-gap global tier | Treating global players as a checklist of what's missing | They are a sequencing library, not a scorecard.
Buried conclusion | The answer appears on page nine | The founder needs it before the evidence, not after.
Conclusion as summary | Restating what was already said | A conclusion decides something. A summary repeats.
Anti-pattern | Instead
A second sizing elsewhere in the venture file | Reference market.sizing. This framework is the only sizing.
A landscape entry with a blank funding or valuation column | Write "not available". A blank reads as an oversight.
A comparison matrix with no analysis after it | The matrix shows what exists; the analysis says what it means
Behaviour entries that describe the industry rather than affect the venture | Every entry states effect_on_venture
Segments that score the same on every attribute | That is not a segmentation
A value stream with no transfer points identified | The transfer points are usually the opportunity
Ending the section without a conclusion | Required. Summarises all five angles.