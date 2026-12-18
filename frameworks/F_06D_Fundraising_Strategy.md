# F_06D_Fundraising_Strategy

> **Round 2 · 16 December 2026.** Updated by the founding team from the prototype review (Framework and Agent Updates v1.3; Prototype Gap List v2.8); for Fouad's review. Governing product set: Product Story v3.9, Stage Anatomy v3.10, Roster and Orchestration v1.9, Entity and Data Model Brief v5.9, The Product Scope: Round One v5.5, My Product Decisions for the Extended Scope (16 December 2026).
> **Changed in this version:** adds a step map: each method step marked code, single call, agent or person (FC13; X22). writes investment.target_list only, never investment.investor_pipeline or pipeline.* (FC3); investor research rule D3 (organisations first, partners in their professional role from published sources only); USD beside local currency (FC10; D9); gate read from F_06E's gate table (FC16).
> **Tracked regulatory questions** (Licence Decision Record and Register v1, routed to the Regulatory and Compliance workstream; nothing here changes until it rules): R-10.



## Overview

F_06D — FUNDRAISING STRATEGY
Build › Investment readiness · Venture Development · venture file Section 11
IDENTITY
Attribute | Value
framework_id | F_06D_FUNDRAISING
Group | Stage 6 · Investment Readiness
Owner | Build › Investment readiness (owns the strategy) · Deal Flow runs it against real investors
Writes to | investment.fundraising_strategy · investment.target_list (handed to Deal Flow as Scouting Contacts)
Reads | financial.capital_requirements · .cashflow · strategy.phases · principal.thesis · investment.valuation
Gate to enter | Read from F_06E's gate table: financial.capital_requirements computed · the teaser gate passed
THE TIMING CONSTRAINT THAT GOVERNS EVERYTHING
Fundraising takes 3–6 months from first contact to money in the bank, and longer in thinner markets. A founder who starts raising with 4 months of runway is negotiating from weakness, and investors can see it in the terms they can extract.  The framework computes the latest defensible start date from financial.cashflow.runway_months and treats it as a hard planning constraint. If that date has already passed, that is the finding — surfaced immediately, ahead of any strategy content.
WHAT THIS MODE PRODUCES
1 | A staged roadmap — what is raised when, against which milestones
2 | A targeted investor list, not a channel plan
3 | Push and pull tactics, sequenced
4 | A process discipline the founder can actually run alongside operating the business
December 2026 update: Build owns the strategy — the roadmap, sizing, the target list and the tactics. Deal Flow runs it against real investors in F_06F: it turns the target list into Scouting Contacts, records every movement, grants Permissions and drafts one-to-one messages. Where a deal stands is never held here; it is read from pipeline.*.

## Roadmap

FUNDRAISING ROADMAP
Your roadmap fields, preserved. Phased against strategy, not against ambition.
Field | Definition | Rule
funding_stage | Pre-seed · seed · Series A · bridge · revenue-based · grant | Match to business_stage. Raising ahead of stage produces terms that reflect it.
phase_duration | How long this round's capital must last | Must exceed the strategy phase it funds, plus the next raise cycle
amount | How much | From financial.capital_requirements, not from a market convention
use_of_funds | Allocation across categories | Mapped to named milestones — not to expense categories
key_milestones | What this capital buys | From strategy.phases exit criteria · these are what unlock the next round
target_investors | Named investor organisations or clearly defined profiles | Organisations first. Partners appear only in their professional role, from what their firm itself publishes (website, press releases): name, role and stated focus, each with its source. No personal profiling. The founder approves the list; the notice applies on contact; removal requests are honoured; nothing is pooled across ventures (D3; regulatory register).
Currency | Every figure in USD with local currency beside it and the conversion date | D9
target_valuation | Range from F_06B | Range, never a point
equity_release | Expected dilution | Cumulative across rounds must be modelled, not just this one
latest_start_date | When the raise must begin | ADDED FIELD · computed from runway minus 6 months
SEQUENCING RULES
1 | Each round must fund a strategy phase to its exit criteria, plus the next raise cycle. A round that runs out mid-phase forces a raise with nothing to show.
2 | Milestones must be the ones the NEXT investor will care about, not the ones the founder finds interesting.
3 | Total dilution across the planned roadmap must be modelled. Founders discover their exit position too late by default.
4 | Raising ahead of stage is possible and expensive. If proposed, state the cost in terms, not just in valuation.
5 | Include the no-raise path where one exists. A venture that can reach profitability without external capital has real negotiating leverage.
THE 25% RULE OF THUMB
Across a typical venture path, founders give up roughly 15–25% per priced round. Three rounds at 20% leaves founders with under half the company before any option pool. This is normal, not alarming — but it should be modelled at the start rather than discovered at the third round, because it changes how much a founder should raise early and at what valuation.

## Investor Targeting

INVESTOR TARGETING
A named list, not a channel plan. This is the difference between a raise and a hope.
Field | Definition | Rule
investor | Named firm or individual | Named. 'Seed VCs in the region' is not a target list.
type | Angel · syndicate · seed fund · corporate · family office · grant · DFI | Different processes, timelines, and expectations
fit_rationale | Why this investor for this venture | Stage · sector · geography · cheque size · thesis alignment
evidence_of_fit | A comparable investment they have made | MANDATORY · an investor with no comparable investment is a low-probability target
warm_path | Route to introduction | Named person, or explicitly cold
cheque_size | Their typical investment | Must fit the round size
stage | Pipeline position (read) | Read from Deal Flow's pipeline (F_06F, nine states). Never held here.
last_contact | Date | Drives follow-up cadence
materials_shared | Which artifacts, when | Read from access.permissions[] (Deal Flow)
feedback | What they said, particularly on passing | The most valuable data the raise produces
TARGETING RULES
1 | Minimum 30 targets for a seed round. Typical conversion from first contact to term sheet is in the low single digits.
2 | Every target needs evidence of fit — a comparable investment. Without it, the probability is close to zero regardless of quality.
3 | Rank by fit and warm-path availability. Warm introductions convert several times better than cold outreach.
4 | Do not approach the best-fit investors first. Practise on lower-priority targets, then approach the best-fit list with a refined pitch.
5 | Record every pass reason. Patterns in passes are the most reliable signal available about what is actually wrong.
WHY PASS FEEDBACK MATTERS MORE THAN ANYTHING ELSE HERE
Three investors passing for the same reason is a finding about the venture, not about the investors. Recorded systematically, pass reasons produce a diagnosis: if the recurring objection is market size, the problem is in F_04A. If it is team, it is in F_04C7. If it is traction, it is upstream of Stage 6 entirely.  This is the mechanism that feeds Stage 6 learning back into the build — and it is why pass reasons write to registers rather than sitting in a CRM note.

## Investor Fit

INVESTOR FIT
Four dimensions. Could they, and should they.
Fit is scored on four dimensions, not two. Stage, sector, geography, cheque and thesis establish whether the investor could invest. Value-add alignment and expectation alignment establish whether they should, and whether the founder would want them to.
Dimension | What it asks | Evidence required
Thesis fit | Does this venture sit inside what they say they back: stage, sector, geography, cheque size? | A public thesis statement or a portfolio pattern. Never inferred from one investment.
Evidence of fit | What specifically shows they would look at this? | Mandatory. A named portfolio company, a stated thesis line, or a partner’s public position.
Value-add alignment | What do they bring beyond the cheque, and does the venture need it? | Their stated non-cash offer, matched against the venture’s named gaps from F_02.
Expectation and timeline alignment | What return, over what horizon, and does that match the exit position? | Their fund vintage and stated hold period, against F_06G. A ten-year fund in year eight is a timing mismatch.
WHY THE LAST TWO MATTER
A venture can be a perfect thesis fit for an investor whose value-add it does not need and whose timeline it cannot meet. That deal closes and then goes wrong at the next round. Scoring only the first two dimensions finds investors who will say yes, not investors who should.
RULES
Rule | Reason
All four dimensions are scored, or the fit is incomplete | Two of four is a filter, not a fit assessment.
Value-add is matched to a named gap | "Operational support" against no operational gap is a value-add of nothing.
A timeline mismatch is stated, never quietly accepted | It is the failure that appears two rounds later.
Evidence of fit stays mandatory | An unevidenced fit is a guess with a name attached.

## Stage Reference

STAGE REFERENCE
Per-round reference ranges, MENA-sourced, never constants
Reference ranges, not constants. Nothing on this sheet is ever used in a computation. It exists so a founder can see whether their round is normal for their stage in this region, and every figure is an editable range with a source and a date.
Round | Typical raise | Dilution | Pre-money | Investor mix | Time to close
Pre-seed | USD 150K – 500K | 10 – 20% | USD 1.0M – 3.0M | Angels, micro-funds, accelerators | 3 – 6 months
Seed | USD 500K – 2.0M | 15 – 25% | USD 3.0M – 10M | Regional seed funds, strategic angels | 4 – 8 months
Series A | USD 3.0M – 8.0M | 15 – 25% | USD 12M – 35M | Regional VCs, one international lead | 6 – 9 months
Series B | USD 8.0M – 20M | 12 – 20% | USD 40M – 100M | International VCs, regional follow-on | 6 – 12 months
SOURCES AND HANDLING
Field | Value
Sources | MAGNiTT MENA venture reports · Wamda · PitchBook MENA · Crunchbase regional cuts
Geography | MENA. US and European benchmarks are blocked by F_06B unless explicitly adjusted and labelled.
Status | Reference. Editable. Never a computed constant.
Refresh | Restate the source date whenever a range is shown. A two-year-old range is labelled as such.
THE TWO LADDERS ARE DIFFERENT AXES
The funding-round ladder (pre-seed → Series B) and the eight-stage venture path (Idea → Corporate) are separate. A venture at MVP may raise pre-seed or seed depending on the market and the team. Mapping one onto the other as if they were the same scale is a category error, and this sheet never does it.
RULES
Rule | Reason
Every figure is a range, never a point | A point estimate reads as a target and founders anchor to it.
Every range carries its source and date | An unsourced benchmark is a rumour in a table.
Nothing here feeds a calculation | The moment a reference becomes a constant, the model inherits someone else’s market.
Regional by default | A US seed benchmark applied to Cairo produces a valuation nobody will pay.
GLOBAL TIER · ADDED v4.4 · STRUCTURE ONLY
The regional and local tiers carry MENA figures from MAGNiTT and Wamda. A global tier is added here with the same five dimensions so a founder benchmarking against a global round has a place to put it. THE NUMBERS ARE HELD. No global figure is published until a tier-one source (PitchBook or Crunchbase) is in hand; the infographic that prompted this is T3 and US-skewed.
Dimension | Regional (MENA) | Global | Source state
Raise size | Carried, sourced | — held | Needs a T1 source
Dilution | Carried, sourced | — held | Needs a T1 source
Pre-money | Carried, sourced | — held | Needs a T1 source
Investor mix | Carried, sourced | — held | Needs a T1 source
Time to close | Carried, sourced | — held | Needs a T1 source
FUND-LIFECYCLE READ · EXPECTATION AND TIMELINE DIMENSION
The Expectation/Timeline dimension of investor fit now reads where the investor’s own fund is in its life. A fund in year eight behaves differently from one in year two, and it changes both the fit score and the exit timing in F_06G.
Fund stage | What it means for this venture | Effect on fit
Formation | Raising their own fund. Cannot commit yet. | Interest is real, timing is not. Do not count it as pipeline.
Fundraising | Closing its limited partners and backers. May soft-circle. | Slow. Expect a long time to close.
Investing | Deploying actively. The best window. | Highest fit. This is who to prioritise.
Exit / harvest | Late in the fund. Looking for liquidity, not new positions. | Poor fit for a seed round. Good fit as an acquirer introduction.
RULES
Rule | Reason
The two ladders remain different axes | Funding rounds describe a raise. The eight venture stages describe the venture. Never map one onto the other.
A held figure is shown as held, never estimated | An invented global median is worse than a visible gap, because it will be quoted externally.
Fund lifecycle is read, not asked | It comes from the investor record and public fund data, not from asking the investor how old their fund is.

## Tactics & Process

TACTICS & PROCESS
Your push/pull framing and process guidelines, preserved and sharpened
PUSH TACTICS
Tactic | When it works | Rule
Warm introduction | Always the first choice | Convert several times better than cold. Exhaust these first.
LinkedIn outreach | Where no warm path exists | Personalised, referencing a specific comparable investment
Email | Where an address is obtainable | Teaser attached · 5 sentences maximum · one clear ask
Application forms | Funds with open processes | Low conversion but low cost · batch them
Accelerators and programmes | Pre-seed and seed | Provides network as well as capital
PULL TACTICS
Tactic | When it works | Rule
Content and thought leadership | Founder has genuine domain insight | Slow. Start before the raise, not during.
Networking and events | Ecosystem-dense markets | Relationship building, not pitching. Different mode.
Ecosystem visibility | Awards · press · community presence | Compounds over time · low direct conversion
Customer traction as signal | Any stage with real customers | The strongest pull tactic. Investors notice growth.
PROCESS DISCIPLINE
Phase | Discipline
Preparation | Materials ready before first contact · pitch practised · data room Tier 1 assembled · know each investor's portfolio
Initial contact | Right channel per investor · personalised · teaser only · one clear ask
First meeting | Deck-led · 20 minutes of content, 20 of questions · never run past time
Follow-up | Within 48 hours · answer every open question · include what was promised
Diligence | Fast, complete, organised responses · hard gaps disclosed proactively
Negotiation | Deal Terms analyses the term sheet and models the waterfall before responding · counsel engaged · never negotiate live
Close | Legal review complete · all conditions understood
TWO PROCESS RULES THAT MATTER MOST
1 | Run the raise in a concentrated window, not continuously. Parallel conversations create genuine competitive tension and a real deadline; sequential conversations take a year and signal that nobody else is interested.
2 | Never negotiate terms in a live conversation. Take the term sheet away, model the waterfall, consult counsel, and respond in writing. Founders concede materially more when responding in real time.

## Method

METHOD
Step | Action | Output | Rule
1 | Compute the latest defensible start date from runway. | roadmap.latest_start_date | If it has passed, surface that first, before anything else.
2 | Determine round size from financial.capital_requirements. | roadmap.amount | From requirement, not market convention.
3 | Map use of funds to named strategy milestones. | roadmap.use_of_funds | Milestones, not expense categories.
4 | Identify the milestones the NEXT investor will require. | roadmap.key_milestones | Not the ones the founder finds interesting.
5 | Sequence rounds so each funds a phase to its exit criteria plus the next raise. | roadmap | A round ending mid-phase forces a weak raise.
6 | Model cumulative dilution across the full roadmap. | COMPUTED | ENGINE · founder exit position.
7 | Build the target list, minimum 30 for seed. | investment.target_list | Named organisations first. Evidence of fit mandatory.
8 | Identify warm paths and rank by fit × warmth. | Ranked list | Do not approach best-fit targets first.
9 | Select push and pull tactics. | fundraising_strategy.tactics | Warm introductions exhausted before cold outreach.
10 | Define the concentrated raise window. | Process plan | Parallel, not sequential.
11 | Set process discipline across all seven phases. | process_guidelines | Especially the two critical rules.
12 | Hand the target list to Deal Flow; read pass reasons back from pipeline.*. | Handoff · feedback loop | Pass patterns diagnose the venture.
13 | Present: latest start date, round size, top 10 targets with warm paths, dilution at exit. | — | Lead with the start date.


## Step Map

STEP MAP · ROUND 2 (FOUNDATION_04, Agent Build Standard)
Each method step marked code (rules are enough, run deterministically), single call (one model call), agent (judgement over several steps) or person (a human gate). First classification by the founding team, for the CTO to confirm when the agent is built.
Step | Action | Runs as
1 | Compute the latest defensible start date from runway. | code
2 | Determine round size from financial.capital_requirements. | agent
3 | Map use of funds to named strategy milestones. | single call
4 | Identify the milestones the NEXT investor will require. | agent
5 | Sequence rounds so each funds a phase to its exit criteria plus the next raise. | single call
6 | Model cumulative dilution across the full roadmap. | code
7 | Build the target list, minimum 30 for seed. | agent
8 | Identify warm paths and rank by fit × warmth. | single call
9 | Select push and pull tactics. | agent
10 | Define the concentrated raise window. | agent
11 | Set process discipline across all seven phases. | agent
12 | Hand the target list to Deal Flow; read pass reasons back from pipeline.*. | code
13 | Present: latest start date, round size, top 10 targets with warm paths, dilution at exit. | single call

## Elicitation

ELICITATION
F_06D · Build › Investment readiness · the raise
PURPOSE
Targeting and sequencing are analytical. How much to raise, from whom, and on what terms are founder decisions with consequences they live with for years.
PAUSE POINTS
After step | What the founder decides | The question asked | Options offered | If they choose otherwise
After sizing | How much to raise | The model says X for the full plan, Y staged to the next gate. Which? | Full · staged · another figure | Recorded. The valuation and cap table frameworks read this, so it is a gate.
After targeting | Which investors to approach, and in what order | Here is the list and the order, weakest-fit first to rehearse on. Approve? | Approve · reorder · remove a name | Removals are recorded with the reason, which matters when a name resurfaces later.
Before contact | Nothing is sent by the agent | I will draft it. You send it. | N/A | The agent never contacts an investor. Ever.
RULES
Rule | Reason
The agent asks only what is the founder's to decide | Selection, scope, price, risk appetite and trade-offs are founder decisions. Anything the agent can determine from evidence, it determines.
One question per pause | A pause carrying three questions gets one answer and two silent defaults.
Every question states what it changes downstream | A founder cannot weigh a decision whose consequence is hidden from them.
Options are real, and the recommended one is named | Presenting a recommendation as a neutral menu is a way of avoiding responsibility for it.
A choice against the recommendation is recorded, not argued | Once. The reasoning is already written down. The founder may know something the evidence does not carry.
The agent does not advance past an unanswered pause | A default taken silently becomes an assumption nobody remembers making.
Every answer is written to state with who gave it and when | A decision without provenance is indistinguishable from a guess later.
The agent drafts and never sends | An outbound message from an agent under a founder's name is a relationship they cannot repair.
NEVER ASKED
The agent must not ask | Because
Anything already in state | Re-asking signals the agent did not read the file, and invites an inconsistent second answer.
Anything a connected channel or uploaded document already answers | A fact from a source outranks a fact from memory.
A question whose answer the agent will override anyway | Asking for form and then ignoring the answer is worse than not asking.
For a number the framework is meant to compute | If the agent asks the founder for the market size, the framework has failed.
Who the founder knows, as a substitute for research | It produces the warm list and misses the right list. Ask after targeting, not before.

## Session

SESSION
F 06D Fundraising Strategy · the working session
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
1 Raise Sizing | How much, from the model, staged or full — HUMAN GATE | investment.raise
2 Investor Targeting | The list with fit reasoning, weakest-fit first | investment.targets · pipeline
3 Sequencing | Order of approach, and why | investment.sequence · pipeline
4 Outreach Drafts | Drafted, never sent. The founder sends. | investment.outreach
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
This framework writes to: Section 11 · Investment Assets, feeding the pipeline

## Decision Rules

DECISION RULES
Rule | Threshold | Action | Rationale
Start date | Runway minus 6 months | Surface immediately if passed | Raising under 4 months of runway is negotiating from weakness.
Round sizing | From capital_requirements | Reject convention-based sizing | Raising a round number rather than a requirement invites the wrong questions.
Phase coverage | Each round funds a phase to exit criteria plus the next raise cycle | Re-size | A round ending mid-phase forces a raise with nothing to show.
Milestone relevance | Milestones the next investor requires | Rework | Founder-interesting milestones do not unlock the next round.
Target count | ≥30 for seed | Expand the list | Conversion from contact to term sheet is low single digits.
Evidence of fit | Every target has a comparable investment | Remove targets without one | Probability is near zero regardless of venture quality.
Warm path priority | Exhaust warm introductions before cold | Reorder | Warm converts several times better.
Practice sequencing | Best-fit targets not approached first | Reorder | First pitches are always the weakest.
Concentrated window | Parallel conversations, not sequential | Restructure | Creates real tension and a real deadline.
No live negotiation | Terms taken away, modelled, counsel-reviewed | Always | Founders concede materially more in real time.
Dilution modelling | Cumulative across the full roadmap | Block without it | Exit position is discovered far too late by default.
Pass capture | Every pass reason recorded | Mandatory | Pass patterns are the most reliable diagnosis available.
No-raise path | Included where it exists | Always surface | Ability to reach profitability without capital is real leverage.
Strategy, not pipeline | Deal state | Read from pipeline.*; never written here | Deal Flow owns where a deal stands; Build owns the plan.
Terms elsewhere | A received term sheet | Route to Deal Terms (F_06H) | Deal Terms owns what is agreed.

## Output & Quality

OUTPUT CONTRACT & QUALITY BAR
OUTPUT CONTRACT
Field path | Type | Max | Confidence | Notes
investment.fundraising_strategy.roadmap | array | 3 rounds | assumption | Each funds a phase to exit criteria
…roadmap[].latest_start_date | date | — | computed | ADDED FIELD · runway minus 6 months
…roadmap[].key_milestones | array | — | assumption | What the NEXT investor requires
…cumulative_dilution | object | — | computed | ENGINE · founder position at exit
investment.fundraising_strategy.tactics | object | — | agent_inferred | Push and pull, sequenced
investment.fundraising_strategy.process_guidelines | object | — | agent_inferred | Seven phases
investment.target_list | array | — | external_source | ≥30 for seed · evidence of fit mandatory
investment.target_list[].feedback | array | — | founder_stated | Read back from pipeline.* (Deal Flow); never written to pipeline.*
PASS CRITERIA
1 | Latest start date computed and surfaced first
2 | Round size derived from capital requirements
3 | Use of funds mapped to named milestones
4 | Each round funds a phase to exit criteria plus the next raise cycle
5 | Cumulative dilution modelled to exit
6 | ≥30 named targets for a seed round
7 | Every target has evidence of fit
8 | Warm paths identified and prioritised
9 | Concentrated raise window defined
10 | Pass-reason capture configured into registers
11 | No-raise path surfaced where it exists
ANTI-PATTERNS
Anti-pattern | Why it fails
Raising too late | Under 4 months of runway is negotiating from weakness · investors price it in
Round-number sizing | 'We're raising $1M' with no requirement behind it invites the wrong questions
Category targets | 'Seed VCs in the region' is not a list · nothing can be executed from it
No evidence of fit | Targeting investors who have never made a comparable investment
Best targets first | The first pitches are always the weakest · burns the highest-probability conversations
Sequential raising | Takes a year · signals nobody else is interested · no deadline pressure
Live negotiation | Founders concede materially more in real time than in writing
Vague use of funds | Expense categories instead of milestones · suggests the ask was reverse-engineered
Single-round thinking | Not modelling cumulative dilution · exit position discovered at round three
Discarded passes | Pass reasons are the most reliable diagnosis the venture will ever receive