# F_04C3_Commercial_Services

> **Round 2 · 16 December 2026.** Updated by the founding team from the prototype review (Framework and Agent Updates v1.3; Prototype Gap List v2.8); for Fouad's review. Governing product set: Product Story v3.9, Stage Anatomy v3.10, Roster and Orchestration v1.9, Entity and Data Model Brief v5.9, The Product Scope: Round One v5.5, My Product Decisions for the Extended Scope (16 December 2026).
> **Changed in this version:** the rule-sets this framework names are written down in FOUNDATION_08 Rule Sets and read from there (FC15). adds a step map: each method step marked code, single call, agent or person (FC13; X22). removed the line describing QuidQuo's own model as outcome-priced; QuidQuo is priced as a team plan with metered capacity (FC3).
> **One model (FC1).** The Method, Decision Rules and Output Contract govern this framework. Where a domain sheet differs from them, they apply, and the sheet is rewritten to them in one namespace when the workbook is next regenerated.



## Overview

F_04C3 — COMMERCIAL
Build › Tactical plan · Venture Development · venture file Section 06
PURPOSE
Define the commercial approach: how the business model is turned into things a customer can buy, what each one contains, what it costs to deliver, and what it is priced at. The business model established what is offered; this establishes how it is sold.
SHEET GUIDE
Sheet | Covers
1 Commercial Architecture | How the business model becomes things a customer can buy.
2 Product & Service Details | Every commercial item, described in full. The same fields for each, so they can be compared.
3 Pricing Modes | Six revenue models, including outcome and task based
4 Pricing Model | The model, the logic, and the tiering.
5 Benchmarks | What comparable offerings charge. Every figure with a source.
Conclusion | Summary
Method | Order of work
Elicitation | Where the founder is asked
Session | The working loop and what each step commits
Decision Rules | How judgements are made
Output Contract | Fields written to state
Quality & Anti-Patterns | What failure looks like

## 1 Commercial Architecture

1 · COMMERCIAL ARCHITECTURE
How the business model becomes things a customer can buy.
THE LOGIC
The business model states what is offered and to whom. Commercial architecture decides how those offerings are grouped, named, sequenced and sold. The same offerings can be productised several ways, and the choice changes the sales conversation, the expansion path and the revenue shape.
Field | Required | Notes
architecture_type | yes | See types below
architecture_logic | yes | Prose. Why this structure and not another, in terms of how the customer buys.
entry_point | yes | What a new customer buys first, and why that is the easiest yes
expansion_path | yes | How spend grows without a new sale
what_is_never_unbundled | yes | What must stay together, and why separating it would break the value
ARCHITECTURE TYPES
Type | Means | Suits
Single product, usage-scaled | One thing, priced on a unit that grows with the customer | A model with a natural unit and an expansion path
Tiered | Feature or volume tiers | Segments with materially different needs and budgets
Core plus services | A recurring core with discrete paid engagements | Where analysis or advice carries real value alongside a product
Modular | Independently purchasable components | Mature markets where buyers know what they want
Platform plus marketplace | Third parties transact on the infrastructure | Later-stage, needs both sides
State the type and justify it against the buying process from the business model, not against what is common in the category.
THE COMMERCIAL ITEMS
Field | Required | Notes
item_id | yes | ci_01 …
item_name | yes | As it appears on a quote or invoice
contains | yes | Which model offerings it packages
role | yes | entry / core / expansion / retention
sold_to | yes | Which segments
sold_when | yes | At entry, at expansion, or on a trigger

## 2 Product & Service Details

2 · PRODUCT & SERVICE DETAILS
Every commercial item, described in full. The same fields for each, so they can be compared.
REQUIRED PER ITEM
Field | Required | Notes
description | yes | What the customer receives, in one paragraph, in their language
key_features | yes | What it actually includes. From the product features matrix — no new features invented here.
target_customers | yes | Which segments, and which role within them signs
value_propositions | yes | What it does for them. From the brand and the business model.
usp | yes | What only this can claim. Checkable against the competitive landscape.
required_resources | yes | What must exist to deliver it. From the business model upstream and the product architecture.
revenue_model | yes | Recurring, one-off, usage-based or included. With commitment and payment timing.
unit_economics | yes | Unit · revenue · direct cost · contribution · margin · cash timing
price | yes | The number, the currency, and what it is charged per
payment_plan | yes | Terms, billing frequency, invoicing point, and what happens on non-payment
UNIT ECONOMICS RULES
Rule | Reason
Direct cost traces to a resource or activity | A cost not traced to something in the model is a guess
Contribution shown in currency and percentage | Percentage alone hides scale; currency alone hides efficiency
Cash timing stated | Two items with the same margin and opposite cash timing are different businesses
Every input carries a confidence | validated / indicative / assumption, per input, not per item
Cost is recomputed at realistic scale | A cost that only works at one customer is not a unit cost
PAYMENT PLAN FIELDS
Field | Required | Notes
terms | yes | Net days, or on delivery
billing_frequency | yes | Monthly, quarterly, annual, per engagement
invoicing_point | yes | In advance or in arrears — this is a cash decision, not an admin one
commitment | yes | Minimum term and notice period
setup_or_deposit | where applicable | What is charged up front, and what it covers
non_payment | yes | What happens, and at what point service is affected
segment_variation | where applicable | Where terms differ by segment, and why

## 3 Pricing Modes

3 · PRICING MODES
Six revenue models, including outcome and task based
Added as a named option for ventures whose value lands as discrete outcomes. It is an option, not a default: most ventures should not use it. (QuidQuo itself is priced as a team plan with metered capacity, never on outcomes.)
Revenue model | Charged on | Use when | Do not use when
Recurring | Time | Value accrues continuously and usage is steady | Value is lumpy and the customer notices paying between outcomes
One-off | Delivery | A discrete thing is handed over | The relationship is the product
Usage-based | Volume | Cost scales with volume and the customer controls it | The customer cannot predict their own volume
Included | Nothing, bundled | It exists to make something else sellable | It is the thing being bought
Outcome-based | A result the customer can verify | The outcome is attributable, measurable and agreed in advance | Attribution is contested, or the customer controls the inputs
Task-based | A unit of work completed | Work is discrete, repeatable and countable | Work varies so much that a unit price cannot be set honestly
PRICING BASIS, UNCHANGED
Basis | Notes
Cost-plus | Floor only. Never the answer on its own.
Value-based | Requires a quantified customer value. Without one it is a guess with a margin.
Competitive | Requires the comparison to be real, not asserted.
Substitution | What they do today, costed. Usually the strongest basis early.
THE OUTCOME-PRICING TEST
Question | If the answer is no
Can the outcome be measured without dispute? | Do not price on it. Price on the task instead.
Is it attributable to us rather than to the customer’s own effort? | Do not price on it. The first contested invoice ends the relationship.
Is the measurement agreed in writing before work starts? | Do not start. Agreeing it afterwards is a negotiation you lose.
Can the venture survive a quarter where the outcome does not land? | Do not price on it yet. Outcome pricing transfers risk onto the seller.

## 4 Pricing Model

4 · PRICING MODEL
The model, the logic, and the tiering.
MODEL SELECTION
Field | Required | Notes
model | yes | See options below
charging_unit | yes | What is counted. Must be something the customer already counts.
why_this_unit | yes | Why this and not another. A unit the customer does not track is a unit they will dispute.
basis | yes | Cost-plus, value-based, competitive, or substitution — see below
basis_logic | yes | Prose. What the price is actually anchored to.
floor | yes | The price below which contribution fails, computed
ceiling | yes | The price above which the buyer's payback exceeds their tolerance, computed
Basis | Anchored to | Use when
Substitution | What the customer already spends on the current method | An incumbent spend exists — the strongest position available
Value-based | A share of the value created | The value is measurable and attributable
Competitive | What the landscape charges | A close comparable exists in the same market
Cost-plus | Delivery cost plus a margin | Weakest. Only where nothing else is available.
TIERING
Rule | Reason
Test the tier boundaries for cliffs | A flat tier makes the customer just above a boundary pay the same as one far below it
Marginal pricing above the boundary | Avoids the cliff and rewards expansion
Every tier states who it is for | A tier with no customer shape is a pricing page decoration
Check contribution at every tier | Volume discounts that break contribution are a route to scaled losses
PAYBACK CHECK
For each segment, compute what the buyer's payback period is at the proposed price, and compare it against the tolerance stated in validation. A price that fails the payback ceiling will not close, regardless of how well it is justified internally.

## 5 Benchmarks

5 · BENCHMARKS
What comparable offerings charge. Every figure with a source.
REQUIRED PER BENCHMARK
Field | Required | Notes
player | yes | From the competitive landscape where possible
tier | yes | local / regional / global
offering | yes | What is being priced
price | yes | With currency and unit
what_is_included | yes | So the comparison is like for like
charging_unit | yes | Often different from ours — state the conversion
data_source | yes | Named source and date accessed
reliability | yes | published / quoted / reported / estimated
comparability | yes | What makes it comparable, and what does not
A benchmark on a different charging unit must show the conversion. A benchmark from a different market must state what does not transfer — price levels in a mature market with a legal standard behind them are not a comparable for a market without one.
WHAT BENCHMARKS DO AND DO NOT SETTLE
They settle | They do not settle
The band a buyer will recognise as plausible | What this business should charge
Which comparison the buyer will make unprompted | Whether the value justifies the price
Where the price sits relative to alternatives | Whether the unit economics work
What has to be answered in one sentence | The floor and the ceiling — those are computed

## Conclusion

CONCLUSION
Summary of the commercial approach. Required, at the end of the sub-section.
FIELDS
Field | Required | Notes
commercial_summary | yes | 2–4 paragraphs. How this business sells, what a customer buys first, and how spend grows.
architecture_in_one_line | yes | The structure and its logic
entry_point | yes | What the first purchase is
price_and_basis | yes | The price and what it is anchored to
unit_verdict | yes | Whether the unit works, in one line
strongest_element | yes | Best supported by evidence
weakest_element | yes | Resting on the least evidence
binding_constraint | where present | What caps the commercial outcome
RULES
Rule | Reason
Prose, not bullets | A conclusion is an argument
No new evidence | Everything referenced appears in the sheets above
Name the weakest element explicitly | A summary that only states strengths is a pitch
State the binding constraint even where uncomfortable | Particularly where uncomfortable

## Method

METHOD
Step | Action | Output | Rule
1 | Build dimension 1 — service types with deliverable and pricing mechanism. | commercial.services | Buyer's language. Deliverable is tangible.
2 | Build dimension 2 — what each segment buys, with a concrete example. | commercial.segment_map | Every segment appears. One primary service each.
3 | Build dimension 3 — capability by journey stage. | commercial.journey | Same stages as operations and brand.
4 | Specify each service in full — 14 fields. | commercial.services[] | Exclusions mandatory.
5 | Test whether a retainer model is supported. | commercial.recurring | 3 of 4 conditions, or recommend against.
6 | Where supported, design tiers by frequency and derive pricing. | commercial.recurring.tiers | Check the floor case, not just the expected case.
7 | Select and state a pricing method per service. | commercial.pricing.method | One method, stated.
8 | Build the benchmark table with the 'read' column. | commercial.pricing.benchmarks | Sources named and dated.
9 | Run the seven checks on every price. | commercial.pricing | All seven pass or the price is not written.
10 | Establish payment terms and compute the cash gap per service. | commercial.cash_terms | ENGINE computes working capital.
11 | Compute unit economics per service. | commercial.unit_economics | ENGINE. Transaction fees included.
12 | Check portfolio coherence — no undercutting, no inverted tiers. | registers.conflicts | Raise rather than adjust silently.
ORDER AND FINAL STEP
Step | Action
Order | Architecture first — how the model is productised. Then item detail, then pricing, then benchmarks.
Then | Compute the floor and the ceiling. Check every tier boundary for a cliff.
Then | Run the payback check per segment against the validation tolerance.
Last | Write the conclusion.
Never | Invent a feature here. Features come from the product features matrix.
Never | State a benchmark without a named source and a date.


## Step Map

STEP MAP · ROUND 2 (FOUNDATION_04, Agent Build Standard)
Each method step marked code (rules are enough, run deterministically), single call (one model call), agent (judgement over several steps) or person (a human gate). First classification by the founding team, for the CTO to confirm when the agent is built.
Step | Action | Runs as
1 | Build dimension 1 — service types with deliverable and pricing mechanism. | agent
2 | Build dimension 2 — what each segment buys, with a concrete example. | single call
3 | Build dimension 3 — capability by journey stage. | single call
4 | Specify each service in full — 14 fields. | agent
5 | Test whether a retainer model is supported. | agent
6 | Where supported, design tiers by frequency and derive pricing. | agent
7 | Select and state a pricing method per service. | agent
8 | Build the benchmark table with the 'read' column. | agent
9 | Run the seven checks on every price. | agent
10 | Establish payment terms and compute the cash gap per service. | code
11 | Compute unit economics per service. | code
12 | Check portfolio coherence — no undercutting, no inverted tiers. | code

## Elicitation

ELICITATION
F_04C3 · commercial architecture
PURPOSE
Pricing floor and ceiling are both derived. Where the price sits between them is a founder decision, and it is a named human gate.
PAUSE POINTS
After step | What the founder decides | The question asked | Options offered | If they choose otherwise
After floor and ceiling | Where the price sits between them | The floor is cost plus the margin the model needs. The ceiling is the buyer's single-signature limit. Where do we sit? | At the recommended point · higher · lower | Any pricing decision re-opens the business model and the financial plan. Stated at the time, not discovered later.
Where a rule is broken | Whether to accept the exception | The pilot fails your own payback tolerance, 12.4 months against 9. Accept it, because it is sold on substitution rather than return? | Accept the exception · fix the payback | Accepted exceptions are recorded as exceptions, never quietly normalised.
RULES
Rule | Reason
The agent asks only what is the founder's to decide | Selection, scope, price, risk appetite and trade-offs are founder decisions. Anything the agent can determine from evidence, it determines.
One question per pause | A pause carrying three questions gets one answer and two silent defaults.
Every question states what it changes downstream | A founder cannot weigh a decision whose consequence is hidden from them.
Options are real, and the recommended one is named | Presenting a recommendation as a neutral menu is a way of avoiding responsibility for it.
A choice against the recommendation is recorded, not argued | Once. The reasoning is already written down. The founder may know something the evidence does not carry.
The agent does not advance past an unanswered pause | A default taken silently becomes an assumption nobody remembers making.
Every answer is written to state with who gave it and when | A decision without provenance is indistinguishable from a guess later.
Pricing is escalated as a human gate every time | It cascades wider than any other single field in the system.
NEVER ASKED
The agent must not ask | Because
Anything already in state | Re-asking signals the agent did not read the file, and invites an inconsistent second answer.
Anything a connected channel or uploaded document already answers | A fact from a source outranks a fact from memory.
A question whose answer the agent will override anyway | Asking for form and then ignoring the answer is worse than not asking.
For a number the framework is meant to compute | If the agent asks the founder for the market size, the framework has failed.
What competitors charge, as the basis for price | Competitor price is an input to the ceiling, never the method.

## Session

SESSION
F 04C3 Commercial Services · the working session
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
1 Commercial Architecture | Offerings, packaging and the entry offer | commercial.architecture · 6.3
2 Product & Service Details | What is delivered per line, with the direct cost from operations | commercial.detail · 6.3
3 Pricing Model | Floor and ceiling both derived — PRICING IS A HUMAN GATE | commercial.pricing · 6.3
4 Benchmarks | Comparison against substitutes, with the source per figure | commercial.benchmarks · 6.3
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
This framework writes to: Section 06 · Tactical Context, sub-section 6.3

## Decision Rules

DECISION RULES
Rule | Threshold | Action | Rationale
Seven checks | All pass | No price is written until they do | Pricing cascades wider than any other field in the system.
Human gate on price | Any change to a written price | Surface to the founder before regeneration | It moves the financial model, the valuation and every investor artifact.
Method stated | One per service | Block | An unstated method means the number came from nowhere.
Diagnosis run | Three failure modes checked | Block the price | For a live venture it names the problem. For a new one it prevents building it in.
Value metric or a decision | Named, or flat pricing recorded with a revisit condition | Block an absence | A missing value metric produces mispricing the moment accounts vary in size.
Anchor on workaround cost | cost_of_workaround used where it exists | Enforce | Money already being spent needs no new approval. It is the easiest sale available.
No cost-plus by default | Cost-plus requires an explicit justification | Challenge | It prices the effort rather than the outcome, and the buyer does not care what it cost to make.
B2B floor | A price low enough to signal fragility is flagged | Report, do not auto-raise | Below a threshold the low price becomes the objection, and the venture never learns why it lost.
B2C simplicity | Consumer pricing structures capped at 3 visible choices | Simplify | Complexity loses more revenue to abandonment than it captures.
Tier axis | One axis, buyer-identifiable | Reject feature-gated tiers | Feature gates invite gaming and resentment.
Tier count | 2–4 | Merge | Five is a page nobody reads.
Breakeven per tier | Stated | Block | A tier a buyer cannot justify to themselves is a tier they leave.
Floor case | Margin held at minimum plausible usage | Reprice | A tier priced for the expected case loses money on every light user, and light users are the majority.
Upgrade trigger | Observable, and the buyer is told | Block | Expansion that depends on someone remembering to ask is not a model.
Ladder absences recorded | Each missing rung has an introduction condition | Block a silent absence | Four speculative tiers is worse than two evidenced ones, but an unexamined absence is worse than both.
Benchmarks sourced | Source, date, comparability and read | Reject 'market rates' | A benchmark without a read is data, not an argument.
Retainer justified | ≥3 of the 4 retainer conditions hold | Recommend against, with the reason | A membership introduced because competitors have one churns at the first renewal.
Exclusions mandatory | Every service | Block | What is not included is what disputes are made of.
Cash terms per service | Stated | Block | Identical margins with opposite cash shapes are different businesses.

## Output Contract

OUTPUT CONTRACT
Field path | Type | Max | Confidence | Notes
commercial.services | array | 6 | indicative | 14 fields each
commercial.services[].pricing | object | — | validated preferred | ROOT · human gate on change
commercial.services[].exclusions | array | — | — | Mandatory
commercial.services[].delivery_capacity | number | — | indicative | Concurrent limit
commercial.segment_map | array | 7 | indicative | Primary + secondary per segment
commercial.journey | array | 6 | indicative | Shared stage set
commercial.pricing.diagnosis | object | — | agent_inferred | Under / mis / mispackaging risk, with reasons
commercial.pricing.method | enum | — | — | One per service, stated
commercial.pricing.value_metric | object | — | indicative | The axis, or a recorded decision to price flat
commercial.pricing.benchmarks | array | — | external_source | Source, date, comparability, read
commercial.packaging.tiers | array | 4 | indicative | One axis · breakeven and upgrade trigger each
commercial.packaging.ladder_position | object | — | — | Rungs present, and conditions for the absent ones
commercial.packaging.floor_check | object | — | computed ‡ | Margin at minimum plausible usage, per tier
commercial.recurring | object | — | indicative | Tiers by frequency, with breakeven
commercial.cash_terms | object | — | indicative | Per service
commercial.working_capital_per_unit | money | — | computed ‡ | Feeds financial
commercial.unit_economics | object | — | computed ‡ | Per service and blended
FIELDS
Field path | Type | Max | Confidence expected | Notes
commercial.architecture | object | — | indicative | type · logic · entry_point · expansion_path
commercial.items | array<item> | 8 | indicative | All ten detail fields required per item
commercial.items[].unit_economics | object | — | per input | Confidence stated per input, not per item
commercial.items[].payment_plan | object | — | indicative | terms · billing · invoicing_point · commitment · non_payment
commercial.pricing | object | — | indicative | model · charging_unit · basis · floor · ceiling
commercial.pricing.tiers | array | — | indicative | Cliff check and contribution check at every tier
commercial.payback_by_segment | object | — | indicative | Against the tolerance from validation
commercial.benchmarks | array | 12 | per source | data_source and reliability required on every entry
commercial.conclusion | object | — | indicative | See Conclusion sheet

## Quality & Anti-Patterns

QUALITY BAR & ANTI-PATTERNS
PASS CRITERIA
1 | The three pricing failure modes checked, and the diagnosis recorded
2 | A value metric named and tested against all four checks, or flat pricing recorded with a revisit condition
3 | All seven pricing checks passed before any number was written
4 | Pricing method stated per service, with cost-plus explicitly justified where used
5 | cost_of_workaround used as the value anchor wherever it exists
6 | B2B / B2C psychology applied — no fragility-signalling price, no over-engineered consumer structure
7 | Benchmarks carry source, date, comparability and the read
8 | Tiers built on one buyer-identifiable axis, 2–4 of them
9 | Breakeven and upgrade trigger stated per tier
10 | Floor case checked: margin held at minimum plausible usage
11 | Ladder rungs present or absent with a stated introduction condition
12 | Retainer recommended only where ≥3 of the 4 conditions hold
13 | Exclusions and cash terms recorded per service
ANTI-PATTERNS
Anti-pattern | Example | Why it fails
Pricing from cost | "It costs us $40 to deliver, so we charge $120" | The buyer does not care what it costs to make. Prices the effort rather than the outcome.
Founder-anchored pricing | "I wouldn't pay more than $50 for this" | The founder is not the buyer, and is usually poorer and more sceptical than the buyer.
Underpricing in B2B | A $19 price on a service that saves a finance team four days a month | Reads as fragility. The buyers who would have paid properly filtered themselves out at the website.
Flat price, variable value | One price for a customer using it monthly and one using it hourly | Mispricing by construction. The largest accounts become the least profitable.
Feature-gated tiers | The export button locked behind the tier above | Buyers game it or resent it. Neither produces expansion.
Tier priced off the tier above | "Pro is $99, so Team is $199" | The number has no relationship to what the buyer receives, and cannot be defended once asked.
Expected-case tiers | A tier priced for the average user | Loses money on every light user, and light users are always the majority.
Four tiers at eleven customers | A full ladder built before any evidence exists | A guess presented as a structure. Two evidenced rungs beat four speculative ones.
Discount as a habit | Every deal closed 20% below list | The list price is fiction, and the venture is running underpricing without having decided to.
'Market rates' | A benchmark with no source or date | Unverifiable, and the inference it supports is invisible.
Retainer by imitation | A membership tier because competitors have one | Churns at the first renewal, because usage never supported it.
Price before checks | A number written while a check is failing | It cascades into the financial model, the valuation and the deck before anyone notices.
Anti-pattern | Instead
New features invented at commercial stage | They come from the product features matrix
Flat tiers with an untested boundary | Check for the cliff — the customer just above it pays the same as one far below
A charging unit the customer does not already count | It will be disputed at every invoice
Cost-plus pricing where an incumbent spend exists | Substitution is a far stronger basis
Benchmarks without sources | Unusable, and indefensible in a first meeting
A benchmark from a different market with no transfer note | Price levels do not travel across regulatory contexts
Contribution shown only as a percentage | Show currency too — percentage hides scale
Cash timing omitted | It is the difference between two identical-looking models