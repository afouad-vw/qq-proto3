# F_06B_Valuation

> **Round 2 · 16 December 2026.** Updated by the founding team from the prototype review (Framework and Agent Updates v1.3; Prototype Gap List v2.8); for Fouad's review. Governing product set: Product Story v3.9, Stage Anatomy v3.10, Roster and Orchestration v1.9, Entity and Data Model Brief v5.9, The Product Scope: Round One v5.5, My Product Decisions for the Extended Scope (16 December 2026).
> **Changed in this version:** one model in one namespace: investment.valuation.* paths moved to valuation.* (11), the duplicated fields table and anti-pattern table removed (FC1; X2). adds a step map: each method step marked code, single call, agent or person (FC13; X22). gate read from F_06E's single gate table; adds the 2026 investor lens; USD beside local currency (FC10, FC16; D9).
> **One model (FC1).** The Method, Decision Rules and Output Contract govern this framework. Where a domain sheet differs from them, they apply, and the sheet is rewritten to them in one namespace when the workbook is next regenerated.



## Overview

F_06B — VALUATION
Build › Investment readiness · Venture Development · venture file Section 11
PURPOSE
Produce a defensible valuation appropriate to the venture's stage and situation — showing the methods chosen, why those methods and not others, the risk factors that adjust the figure, and a range rather than a point.
THE GOVERNING PRINCIPLE
A valuation is a negotiating position supported by method, not a fact. The framework produces a range, states what each method assumes, and names the methods it deliberately did not use. A single number with no method behind it is worse than no valuation.
SHEET GUIDE
Sheet | Covers
1 Method Selection | Which methods apply, and — equally important — which do not.
2 Methods Applied | Each method computed and shown, so the founder can defend it line by line.
3 Risk Factors | The adjustments applied, and what each is worth.
4 Range & Dilution | Pre-money, post-money, and what the round does to ownership.
Method | Order of work
Elicitation
Session
Decision Rules | How judgements are made
Output Contract | Fields written to state
Quality & Anti-Patterns | What failure looks like
December 2026 update: owner Deal Flow → Build › Investment readiness, which owns valuation.*. Deal Terms reads this range when it benchmarks the valuation offered in a term sheet (F_06H); the preference waterfall is Deal Terms' (terms.exit.waterfall, F_06G).

## 0 The 2026 Investor Lens

0 · THE 2026 INVESTOR LENS
Every metric is read the way investors read it in 2026, and always together with the founders and the market (the Know Your Venture dimensions), never on its own.
Measure | What it is | Read at
Burn multiple | Net burn ÷ net new ARR in the same period (lower is better) | Seed onward; the Series A test
Net revenue retention | Revenue this period from last period's customers ÷ their revenue last period, with logo churn and dollar churn beside it | Once there are repeat customers
LTV to CAC, gross margin and payback | Lifetime gross profit ÷ cost to acquire; months of gross profit to recover CAC | Once acquisition is paid for
Clean traction | Bookings, billings and recognised revenue kept apart, never added together | Always
Revenue per employee | Recognised revenue ÷ full-time staff; read for AI-native ventures | Seed onward
Runway with a downside case | Cash ÷ net monthly burn, in months, base and downside | Always; a vital sign on the twin
Dilution across rounds | Founder ownership after each modelled round | Every raise
BEFORE REVENUE, OTHER EVIDENCE STANDS IN
Willingness to pay (a signed pilot, a deposit, a letter of intent), pilot retention, and cost per learning milestone. Each is labelled as a stand-in.
THE BAR BY STAGE
Stage | What investors look for
Pre-seed | Founder-market fit, speed of execution, a sharp problem definition, early customer pull
Seed | Early revenue or usage, retention signals, burn against learning milestones
Series A | A repeatable go-to-market motion, net revenue retention, the burn multiple
Series B and growth | Scaling efficiency and unit economics at volume
RULES
Rule | Reason
Benchmarks are set per business model (not only B2B software) and per market (Egypt, the Gulf, the wider region), each with its source and date | A SaaS benchmark applied to a marketplace or a hardware venture misreads it
Every figure in USD, with local currency beside it and the conversion date | Investors compare in USD; founders spend in local currency (D9)
Every metric carries its source and its confidence | A figure without provenance cannot be relied on
A stand-in is never presented as the metric it stands in for | Willingness to pay is not revenue
FOR VALUATION
The range is shown in USD with local currency beside it and the conversion date; comparables are chosen by business model and market, each with source and date; the burn multiple and net revenue retention inform the risk factors where the stage makes them meaningful.

## 1 Method Selection

1 · METHOD SELECTION
Which methods apply, and — equally important — which do not.
METHODS BY STAGE
Method | Applies when | Do not use when
Scorecard | Pre-revenue to early revenue. Compares against funded local comparables on weighted criteria. | No local comparable data exists
Berkus | Pre-revenue. Assigns value to qualitative milestones. | Revenue exists — it understates a trading business
Risk factor summation | Early stage. Adjusts a base valuation across defined risk categories. | Used alone. It is an adjustment method, not a primary one.
Venture capital method | A credible exit and a required return can both be stated. | No comparable exit evidence exists
Revenue multiple | Recurring revenue exists and comparable multiples are obtainable. | Revenue is not yet recurring or is under a year old
Discounted cash flow | Cash flows are predictable across several years. | Almost never at early stage. The assumptions dominate the answer.
Asset-based | Tangible assets carry the value. | A software or service venture. It floors the value, it does not set it.
SELECTION RULES
Rule | Reason
Use at least two methods | One method is an assertion. Two that broadly agree is a range.
State why each method was chosen | And what it assumes
State which methods were rejected, and why | A valuation that does not say why it excluded DCF invites the question in the meeting
Never average methods that disagree materially | Investigate the disagreement. It usually means one assumption is wrong.
The market ceiling caps every method | No method may produce a valuation implying revenue above the obtainable market
FIELDS
Field | Required | Notes
method | yes | —
selected | yes | yes / no
why | yes | Required for both selected and rejected
assumes | yes | What must be true for the output to hold
inputs | yes | Every input, with its source and confidence
output | yes | The figure it produces
HEADLINE IS NOT PROCEEDS · ADDED v4.4
Every valuation produced here is a HEADLINE figure. What a founder actually receives at exit depends on the preference stack, modelled in F_06G §5 Deal Economics. Any output quoting a valuation states that the two differ and points at the waterfall.
Rule | Reason
A valuation is never presented as founder proceeds | At a 2× participating preference on a modest exit, the two are not close.
Pre-money, post-money and effective proceeds are labelled distinctly | Founders conflate all three, and so do some term sheets.
Where terms exist (F_06H, Deal Terms), link the waterfall (terms.exit.waterfall) | A valuation with known terms and no waterfall is an incomplete answer.

## 2 Methods Applied

2 · METHODS APPLIED
Each method computed and shown, so the founder can defend it line by line.
WHAT MUST BE SHOWN
Element | Required | Notes
criteria_and_weights | scorecard | Every criterion, its weight, the venture's rating, and the weighted result
comparable_basis | scorecard · multiple | What the comparison set is, how many, and where the data came from
exit_assumption | VC method | Exit value, timing, and the required return — each stated separately
discount_or_return | VC method | And why that rate for this risk profile
computation | all | Written out. A valuation the founder cannot reproduce is one they cannot defend.
confidence | all | Per input, not per method
RULES
Rule | Reason
Show the arithmetic | The founder will be asked to walk through it
Name the comparable set | "Comparable regional ventures" is not a comparable set
State where comparable data is thin | In small markets it usually is, and that widens the range rather than invalidating the method
Do not reconcile methods that disagree | Report both and explain the disagreement

## 3 Risk Factors

3 · RISK FACTORS
The adjustments applied, and what each is worth.
CATEGORIES
Risk category | What is assessed
Management | Team completeness, capability coverage, key-person dependency, founder alignment
Stage | How far from revenue, and how much is proven
Legislation and regulation | Regulatory exposure and whether the position is confirmed
Manufacturing or supply | Supply concentration, input cost exposure
Sales and marketing | Whether acquisition is proven or relationship-dependent
Funding | Whether further capital is needed and how likely it is
Competition | Intensity, and the durability of any advantage
Technology | Build risk and dependency on unproven capability
Litigation | IP ownership, contracts, disputes
International | Where relevant
Reputation | Where relevant
Exit | Whether a credible exit route exists at all
FIELDS
Field | Required | Notes
category | yes | —
assessment | yes | very low / low / neutral / high / very high risk
evidence | yes | What in the venture file supports the rating
adjustment | yes | The effect on valuation, stated
mitigable | yes | And what it would take
RULES
Rule | Reason
Every rating cites evidence from the venture file | A risk rating with no source is an opinion
Unresolved founder alignment is always a high management risk | It is the risk most often omitted and most often fatal
A ceiling constraint is a stage or exit risk, not a market one | It limits the outcome rather than the operation
State which risks are cheap to remove | Often the fastest way to move a valuation is to close two of these

## 4 Range & Dilution

4 · RANGE & DILUTION
Pre-money, post-money, and what the round does to ownership.
THE RANGE
Field | Required | Notes
low · midpoint · high | yes | Pre-money. A range, never a point.
what_sets_the_low | yes | Which method and which risk factors
what_sets_the_high | yes | Same
post_money | yes | Pre-money plus the round size, per scenario
implied_investor_share | yes | Computed, per scenario
sanity_check | yes | Against the obtainable market and the financial model. A valuation implying impossible revenue is rejected.
DILUTION
Field | Required | Notes
pre_round_cap_table | yes | From the cap table framework
option_pool | yes | Size, and whether created pre- or post-money — this materially changes founder dilution
post_round_ownership | yes | Every holder, before and after
founder_dilution | yes | Per founder, stated plainly
headroom_for_next_round | yes | Whether the founders retain enough for a further round
THE CHECK THAT MATTERS MOST
Where the funding requirement from the financial model divided by the valuation implies an investor share above roughly a third at an early round, the framework reports it as a tension rather than a result. Either the raise is too large for the valuation, or the valuation is too low for the raise — and the founder should see the arithmetic before a term sheet does.

## Method

METHOD
Step | Action | By | Rule
1 | Read the gate from F_06E's gate table (valuation: stage ≥5, pnl populated, confidence ≥0.70, composite ≥55). | Agent | Below stage 5 → BLOCK and report what is premature.
2 | Source regional comparables from meta.operating_markets. | Agent | Source, date, sample size recorded. Never use US benchmarks silently. Regional reference ranges live in F_06D · Stage Reference, and are reference only.
3 | Select methods per the stage table. Minimum two. | Agent | Method must match the evidence that exists.
4 | Assemble inputs for each method, every one citing a state field. | Agent | No input originates in the agent.
5 | Compute each method. | ENGINE | All arithmetic. No exception.
6 | Compare method outputs. Investigate divergence above 2×. | Agent | Do not average divergent methods without explanation.
7 | Produce a range: low, base, high, with the spread driver named. | ENGINE + Agent | Never a single point.
8 | Run sensitivity on the two or three inputs that move the result most. | ENGINE | This is the most useful output for negotiation.
9 | Model dilution: this round, next two rounds, position at exit. | ENGINE | Option pool placement stated and costed.
10 | Write the rationale: methods, comparables, key assumptions, what would change it. | Agent | Must be defensible line by line in a negotiation.
11 | Present: range, method agreement, top 3 sensitivities, founder position at exit. | Agent | Lead with the range and its spread driver, never a single figure.
ORDER AND FINAL STEP
Step | Action
1 | Select methods by stage. Record why each was chosen or rejected.
2 | Apply at least two. Show the arithmetic in full.
3 | Assess all applicable risk categories against the venture file.
4 | Produce a range, then post-money and dilution per scenario.
Last | Run the sanity check against the obtainable market and the funding requirement.
Never | Produce a single point valuation.
Never | Average two methods that disagree materially. Investigate instead.


## Step Map

STEP MAP · ROUND 2 (FOUNDATION_04, Agent Build Standard)
Each method step marked code (rules are enough, run deterministically), single call (one model call), agent (judgement over several steps) or person (a human gate). First classification by the founding team, for the CTO to confirm when the agent is built.
Step | Action | Runs as
1 | Read the gate from F_06E's gate table (valuation: stage ≥5, pnl populated, confidence ≥0.70, composite ≥55). | single call
2 | Source regional comparables from meta.operating_markets. | single call
3 | Select methods per the stage table. Minimum two. | single call
4 | Assemble inputs for each method, every one citing a state field. | agent
5 | Compute each method. | code
6 | Compare method outputs. Investigate divergence above 2×. | agent
7 | Produce a range: low, base, high, with the spread driver named. | code
8 | Run sensitivity on the two or three inputs that move the result most. | code
9 | Model dilution: this round, next two rounds, position at exit. | code
10 | Write the rationale: methods, comparables, key assumptions, what would change it. | single call
11 | Present: range, method agreement, top 3 sensitivities, founder position at exit. | single call

## Elicitation

ELICITATION
F_06B · Build › Investment readiness · valuation
PURPOSE
Methods and risk factors are analytical. The range is produced by the agent. What the founder decides is what they are willing to accept, which is a negotiating position rather than a calculation.
PAUSE POINTS
After step | What the founder decides | The question asked | Options offered | If they choose otherwise
After methods | Nothing. Method selection is evidential. | Here are the methods used and the four rejected, with reasons for both. | N/A | A founder may dispute a rejection. It is answered with the evidence, not accommodated.
After the range | Which point in the range to open at | The range is X to Y. Where do you open, and what is your floor? | Midpoint · high · a stated figure | Recorded as a negotiating position, distinct from the computed range, and never presented as the valuation.
At the tension | How to resolve raise against valuation | Your model needs X, which at this valuation is Z per cent of the company. Stage the raise, or accept the dilution? | Stage it · accept · raise the valuation | Raising the valuation without new evidence is recorded as a position the evidence does not support.
RULES
Rule | Reason
The agent asks only what is the founder's to decide | Selection, scope, price, risk appetite and trade-offs are founder decisions. Anything the agent can determine from evidence, it determines.
One question per pause | A pause carrying three questions gets one answer and two silent defaults.
Every question states what it changes downstream | A founder cannot weigh a decision whose consequence is hidden from them.
Options are real, and the recommended one is named | Presenting a recommendation as a neutral menu is a way of avoiding responsibility for it.
A choice against the recommendation is recorded, not argued | Once. The reasoning is already written down. The founder may know something the evidence does not carry.
The agent does not advance past an unanswered pause | A default taken silently becomes an assumption nobody remembers making.
Every answer is written to state with who gave it and when | A decision without provenance is indistinguishable from a guess later.
The computed range and the founder's position are stored separately | Conflating them lets a hoped-for number become a reported one.
NEVER ASKED
The agent must not ask | Because
Anything already in state | Re-asking signals the agent did not read the file, and invites an inconsistent second answer.
Anything a connected channel or uploaded document already answers | A fact from a source outranks a fact from memory.
A question whose answer the agent will override anyway | Asking for form and then ignoring the answer is worse than not asking.
For a number the framework is meant to compute | If the agent asks the founder for the market size, the framework has failed.
What the founder thinks the company is worth | It anchors the analysis on the answer.

## Session

SESSION
F 06B Valuation · the working session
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
1 Method Selection | Methods used and methods rejected, both with reasons | valuation.methods · 11.5
2 Methods Applied | Each method computed with the arithmetic shown | valuation.applied · 11.5
3 Risk Factors | Twelve categories, each citing the venture file | valuation.risk_factors · 11.5
4 Range & Dilution | The range, post-money and dilution per scenario, and any raise-versus-valuation tension | valuation.range · 11.5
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
This framework writes to: Section 11 · Investment Assets, sub-section 11.5

## Decision Rules

DECISION RULES
Rule | Threshold | Action | Rationale
Stage gate | business_stage ≥5 | BLOCK below · report what is premature | Nothing to value. A number does active harm.
Confidence gate | ≥0.70 confidence factor | BLOCK below | Valuing a venture that is 50% unmeasured is guesswork with decimals.
Method count | ≥2 triangulated | BLOCK single-method valuations | One method is an assertion.
Method fit | Only methods listed for the stage | Reject others | DCF at Stage 5 is spurious precision.
Regional calibration | Comparables sourced from operating markets | BLOCK unadjusted US benchmarks Regional reference ranges live in F_06D · Stage Reference, and are reference only. | Overstates by 2–4× in most emerging markets.
Comparable freshness | ≤24 months preferred · >36 months excluded | Flag or exclude | Valuation environments shift fast.
Comparable count | ≥3 for any comparables-based method | Block below | Two comparables is anecdote.
Range mandatory | Low, base, high with named spread driver | Reject single-point output | A point valuation misrepresents the exercise.
Divergence | Methods within 2× | Investigate and explain above | Do not average away a real disagreement.
No agent arithmetic | Zero computed values from the agent | Reject the return | Numbers that look right and do not add up.
Sensitivity mandatory | Top 3 drivers identified | Block without it | The most useful output for the negotiation.
Dilution modelled | Through the next 2 rounds to exit | Block without it | Founder exit position matters more than headline pre-money.
Pool placement | Pre or post-money stated and costed | Block without it | Negotiable, material, and usually unknown to the founder.
Rationale required | Methods, comparables, assumptions, sensitivities | Block without it | Must survive line-by-line challenge.

## Output Contract

OUTPUT CONTRACT
Field path | Type | By | Confidence | Notes
valuation.methods_used | array | Agent | agent_inferred | ≥2 · stage-appropriate
valuation.comparables | array | Agent | external_source | ≥3 · regional · sourced and dated
valuation.inputs | object | Agent | inherited | Every input cites a state field
valuation.pre_money | range | ENGINE | computed | Low / base / high · never a point
valuation.post_money | range | ENGINE | computed
valuation.method_results | array | ENGINE | computed | Per method · divergence flagged
valuation.sensitivity | array | ENGINE | computed | Top 3 drivers
valuation.dilution_model | object | ENGINE | computed | This round + 2 future · exit position
valuation.option_pool | object | Agent + ENGINE | computed | Placement stated · founder cost computed
valuation.rationale | string | Agent | agent_inferred | Defensible line by line
valuation.spread_driver | string | Agent | agent_inferred | What causes the range width
FIELDS
Field path | Type | Max | Confidence expected | Notes
valuation.methods | array<method> | 7 | — | selected · why · assumes — required for rejected methods too
valuation.applied | array | — | per input | Full computation shown per method
valuation.risk_factors | array | 12 | per evidence | Every rating cites the venture file
valuation.range | object | — | indicative | low · midpoint · high, pre-money
valuation.post_money | object | — | computed | Per round scenario
valuation.dilution | object | — | computed | Per holder, before and after
valuation.tension | object | where present | — | Where the raise and the valuation are incompatible
## Quality & Anti-Patterns

QUALITY BAR & ANTI-PATTERNS
PASS CRITERIA
1 | Stage, confidence, and composite gates all passed
2 | Comparables sourced regionally with date and sample size
3 | ≥2 stage-appropriate methods used
4 | ≥3 comparables for any comparables-based method
5 | Every input cites a state field
6 | All computation performed by the engine
7 | Output is a range with a named spread driver
8 | Method divergence above 2× investigated and explained
9 | Sensitivity computed, top 3 drivers identified
10 | Dilution modelled through two future rounds to exit
11 | Option pool placement stated and its founder cost computed
12 | Rationale defensible line by line
ANTI-PATTERNS
Anti-pattern | Example | Why it fails
Valuing an idea | Producing a number at Stage 1 | Anchors the founder to an indefensible figure. Costs credibility in the first call.
US benchmarks unadjusted Regional reference ranges live in F_06D · Stage Reference, and are reference only. | Applying US seed medians in an emerging market | Overstates by 2–4×. The valuation meets no actual investor.
Single point | 'Pre-money: $4.2M' | Misrepresents the nature of the exercise. Invites a challenge the founder cannot answer.
Single method | Scorecard only | An assertion, not a triangulation.
DCF too early | Discounted cash flow at Stage 5 | Spurious precision from assumption-grade projections. Investors attack it immediately.
Averaging divergence | Two methods 4× apart, averaged | Hides a real disagreement that signals something is wrong upstream.
Stale comparables | Transactions from four years ago | Valuation environments shift fast. The reference is meaningless.
No dilution model | Headline pre-money with no ownership projection | The founder optimises the wrong number entirely.
Silent pool placement | Not stating pre or post-money | Costs founders several percentage points they did not know were negotiable.
Maximising the number | Pushing for the highest defensible valuation | Creates down-round risk and harsher terms. Higher is not better.
Agent arithmetic | Model computes the valuation | Numbers that look right and do not add up, in the highest-stakes document.
Unexplainable rationale | A number the founder cannot defend | Fails in the first negotiation, and damages everything else in the deck.
Anti-pattern | Instead
A single number with no range | A valuation is a position supported by method, not a fact
One method only | An assertion rather than a range
Rejected methods not named | The question gets asked in the meeting instead
DCF at early stage | The assumptions dominate the answer entirely
Averaging methods that disagree materially | Hides that one assumption is wrong
Risk ratings with no evidence | Opinions dressed as analysis
Founder alignment omitted from management risk | The risk most often omitted and most often fatal
Dilution shown in aggregate only | Show it per founder. They will compute it anyway.
Option pool timing unstated | Pre- or post-money changes founder dilution materially
A valuation implying revenue above the obtainable market | Rejected, not warned about
