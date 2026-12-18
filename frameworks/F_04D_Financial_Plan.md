# F_04D_Financial_Plan

> **Round 2 · 16 December 2026.** Updated by the founding team from the prototype review (Framework and Agent Updates v1.3; Prototype Gap List v2.8); for Fouad's review. Governing product set: Product Story v3.9, Stage Anatomy v3.10, Roster and Orchestration v1.9, Entity and Data Model Brief v5.9, The Product Scope: Round One v5.5, My Product Decisions for the Extended Scope (16 December 2026).
> **Changed in this version:** the rule-sets this framework names are written down in FOUNDATION_08 Rule Sets and read from there (FC15). adds a step map: each method step marked code, single call, agent or person (FC13; X22). SOM rule decided (D6): recorded inside the model while the founder works, blocking every outgoing artefact while revenue exceeds SOM, corrected at source; adds the 2026 investor lens with the burn multiple, gross margin, payback and downside runway in USD beside local currency (FC4, FC10; C13, X18).
> **One model (FC1).** The Method, Decision Rules and Output Contract govern this framework. Where a domain sheet differs from them, they apply, and the sheet is rewritten to them in one namespace when the workbook is next regenerated.



## Overview

F_04D — FINANCIAL PLAN
Build › Financial plan · Venture Development · venture file Section 07
PURPOSE
Build the financial model of the business from the detail defined in the tactical plan. The model is a tool for simulating the financial feasibility of the plan and of the tactical decisions taken — not a forecast to be defended. Its value is in what changes when an assumption is edited.
Attribute | Value
framework_id | F_04D_FINANCIAL
Deliverable | A working spreadsheet model with live formulas and editable assumptions
Horizon | 3 years, monthly and annual
Reads | commercial.* · operations.tasks · org.positions · product.roadmap · market.sizing · strategy.phases
Feeds | investment.* · valuation.* · strategy revisit triggers
THE MODEL IS A SIMULATOR, NOT A FORECAST
Principle | Means
Every number traces to an assumption | No figure is typed into a calculation. It is referenced from the assumptions sheet.
The user can change any assumption | And every downstream number recalculates. That is the point of the model.
Formulas, never hardcoded results | A model that does not recalculate is a picture of a spreadsheet
The plan as written is shown honestly | Including where it does not work. A model tuned to reach a number is worthless.
Scenarios are built by editing assumptions | Not by maintaining parallel sets of numbers
THE NINE SECTIONS
# | Section | Contains
1 | How to Read | A short guide to navigating and editing the model
2 | Assumptions | Every input that controls the model — revenue, prices, expenses, conversions, growth, capital
3 | Revenue Build-up | 3-year revenue and sales breakdown per product and service, monthly and annual
4 | Expenses | 3-year breakdown across direct costs, operating expenses, G&A and fixed assets
5 | HR Expenses | 3-year breakdown per position — start month, salary, headcount, annual growth
6 | Income Statement | Revenue · direct costs · gross profit · opex and G&A · EBITDA · EBIT · net profit
7 | Cashflow | Cash in · cash out · net position
8 | Balance Sheet | Assets · liabilities · equity
9 | KPIs & Analysis | Sales, unit economics, customer, profitability, cash and capital, team
ORDER
Assumptions first, always. Revenue and expenses build from them, the three statements build from those, and the KPI section reads the statements. Any figure appearing in a statement that cannot be traced back to the assumptions sheet is an error in the model, not a rounding difference.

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
FROM THE MODEL
The model computes net burn, the burn multiple, gross margin and CAC payback, and runway in base and downside cases, in USD with local currency beside it.

## 1 How to Read

1 · HOW TO READ
A short guide so a founder can navigate and edit the model without breaking it.
WHAT THIS SECTION CONTAINS
Element | Required | Notes
purpose | yes | What the model is for, in two lines
navigation | yes | What each sheet does and the order to read them in
colour_legend | yes | Which cells are editable and which are calculated
how_to_simulate | yes | How to change an assumption and what to look at afterwards
units_and_conventions | yes | Currency, period, sign convention, what a blank means
what_not_to_edit | yes | Formula cells, and what happens if they are overwritten
key_outputs | yes | The three or four numbers to look at first
known_limitations | yes | What the model does not do
COLOUR CONVENTION
Colour | Means | Editable
Blue text | A hardcoded input or scenario lever | Yes — this is where the user works
Yellow fill | A key assumption worth attention | Yes
Black text | A calculated formula | No — editing breaks the chain
Green text | A link to another sheet in the model | No
RULES
Rule | Reason
Every editable cell is visually distinct | A founder must be able to see where they may type
State the three numbers to look at first | A model with no entry point is not read
State the limitations plainly | A model presented as complete will be trusted beyond what it supports
One page, no jargon | If the guide needs a guide, the model is too complex for the stage

## 2 Assumptions

2 · ASSUMPTIONS
The control panel. Every input that drives the model lives here and nowhere else.
THE RULE
No number is typed into a calculation anywhere else in the model. Every formula references a cell on this sheet. A hardcoded figure inside a revenue or expense calculation is a defect — it silently survives every scenario the user runs.
ASSUMPTION GROUPS
Group | Contains | Source
Revenue and pricing | Price per unit, tier boundaries and rates, service fees, price growth | commercial.pricing
Sales and conversion | Leads, conversion rates by stage, sales cycle length, customers added per period | growth.funnel · growth.conversions
Customer behaviour | Units per customer at entry, rollout rate, time to rollout, churn, contract length | commercial · growth · market
Direct costs | Cost per unit by component, support ratio, AI cost per unit, delivery labour | operations.tasks · commercial.unit_economics
Operating expenses | Marketing, software, travel, professional services — by month or as a rate | operations · growth
General and administrative | Rent, utilities, insurance, legal, accounting, bank charges | operations · legal
Fixed assets | Asset classes, cost, useful life, depreciation method | product.architecture · operations
HR | Positions, start month, salary, count, annual growth, loading rate | org.positions · org.by_phase
Capital and funding | Founder capital, raise amounts and timing, instrument, any debt | strategy.phases
Working capital | Payment terms in and out, stock cover, deposit and setup terms | commercial.payment_plan · operations
Macro | FX rate and movement, inflation applied to costs, tax rate | market.behaviour
FIELDS PER ASSUMPTION
Field | Required | Notes
assumption | yes | Named plainly
value | yes | The editable cell
unit | yes | Currency, percentage, months, count
source | yes | Which framework and field it comes from, or "founder input"
confidence | yes | validated / indicative / assumption
sensitivity | yes | high / medium / low — how much the model moves when this changes
notes | where useful | Anything a founder needs to know before editing it
Confidence and sensitivity together identify the dangerous inputs: an assumption-grade value with high sensitivity is where the model is most likely to be wrong and most consequential when it is.
PRE-DEFINED AND EDITABLE
Rule | Reason
Every assumption ships with a value | A model requiring setup before it runs will not be run
Every value is editable | The model exists to answer "what if"
Values default to the tactical plan as written | The base case is the plan, not an optimistic version of it
Scenarios are edits, not separate sheets | Parallel number sets diverge and nobody knows which is current

## 3 Revenue Build-up

3 · REVENUE BUILD-UP
How revenue is constructed, for three years, monthly and annually.
STRUCTURE
Layer | Shows | Note
Sales build | Leads, conversions, customers added, customers lost, closing customers | The engine. Everything else follows from it.
Unit build | Units per customer at entry, units added on rollout, total units live | Where expansion revenue appears
Revenue per product | Each product or service, priced from the assumptions | One block per commercial item
Total revenue | Monthly across 36 months, and summarised annually | Both views required
REQUIRED PER COMMERCIAL ITEM
Field | Required | Notes
item | yes | From the commercial architecture. Free items appear with zero revenue.
volume_driver | yes | What drives the count — customers, units, engagements
unit_price | yes | Referenced from assumptions, never typed
tiering_applied | where applicable | The tier logic implemented as a formula, not as an average
monthly_revenue | yes | 36 columns
annual_revenue | yes | 3 columns, summed from the monthly
share_of_total | yes | So concentration is visible
RULES
Rule | Reason
Revenue is built, never grown by a percentage | A growth rate applied to a total hides whether the customers exist
Ramp, do not switch on | A customer added in month 7 does not produce a full month of revenue in month 7
Tiering is a formula | An averaged blended rate hides the cliff the commercial framework found
Revenue is capped by the obtainable market | Inside the model, a year exceeding SOM is recorded and the founder continues working; every artefact that leaves the model (teaser, deck, memo, valuation, data room) is blocked while revenue exceeds SOM, and the figure is corrected at source so every document reads one number (D6)
Free items appear with zero | Their cost is real and appears in expenses. Omitting them hides it.

## 4 Expenses

4 · EXPENSES
Three-year breakdown across four categories, monthly and annually.
THE CATEGORIES
Category | Contains | Behaviour
Direct costs (COGS) | Everything that scales with a unit or a customer — hardware, connectivity, platform per unit, AI cost per use, support labour attributable to delivery | Variable. Drives gross margin.
Operating expenses | Marketing, software and subscriptions, travel, delivery tooling, training | Mostly fixed, stepping with phase
General & administrative | Rent, utilities, insurance, legal, accounting, bank and FX charges, licences | Fixed, growing slowly
Fixed assets | Equipment, devices, capitalised setup — with useful life and depreciation | Capital out now, expensed over time
HR is excluded here and has its own section, because headcount drives the largest cost line and needs to be modelled per position.
FIELDS PER LINE
Field | Required | Notes
line_item | yes | —
category | yes | One of the four
driver | yes | What it scales with — units, customers, headcount, or fixed
rate | yes | Referenced from assumptions
start_month | yes | When it begins. Not everything starts in month 1.
monthly | yes | 36 columns
annual | yes | 3 columns
notes | where useful | Particularly for anything lumpy or one-off
FIXED ASSETS
Field | Required | Notes
asset | yes | —
cost | yes | —
purchase_month | yes | Affects cash immediately
useful_life | yes | In months
depreciation | yes | Straight line unless stated otherwise
nbv | yes | Carried to the balance sheet
Fixed assets hit cash on purchase and profit over their life. Modelling them as an expense in the month of purchase understates early profit and overstates later profit — and misstates the balance sheet entirely.

## 5 HR Expenses

5 · HR EXPENSES
Per position, for three years. Usually the largest cost line in the model.
FIELDS PER POSITION
Field | Required | Notes
position | yes | From the organisation framework. Nothing is invented here.
start_month | yes | THE KEY FIELD. Driven by the trigger in the org plan, converted to a month for modelling.
count | yes | How many of this position, by period
base_salary | yes | Monthly, per person
loading | yes | Employer costs, benefits and taxes as a rate on base
fully_loaded | yes | Computed
annual_growth | yes | Applied on the anniversary, from the assumptions
category | yes | Whether this position sits in direct cost or in operating expense
monthly_cost | yes | 36 columns
annual_cost | yes | 3 columns
RULES
Rule | Reason
Start month, never a full year | A hire in month 7 costs six months in year 1, not twelve
Loading is explicit | Base salary alone understates the cost of a person by a material margin
Growth applies on the anniversary | Not evenly across the year
Delivery roles sit in direct cost | Otherwise gross margin is overstated and the unit economics are wrong
Founder salary is shown, even where unpaid | Show it as zero with a note, so the real cost of the plan is visible
AI agent running cost is not HR | It is a direct or operating cost. Agents are not employees for accounting purposes.
The org framework sets triggers as states — "8 customers, or delivery load above 130 hours". The model needs a month. Convert the trigger using the base-case build, and record which trigger produced which month, so a scenario that delays customer growth also delays the hire rather than leaving it fixed.

## 6 Income Statement

6 · INCOME STATEMENT
Standard three-year income statement, monthly and annual.
LINES
Line | From | Note
Sales and revenue | Section 3 | Split by product where material
Direct costs | Section 4 + delivery HR from section 5 | Everything that scales with delivery
Gross profit | Computed | —
Gross margin % | Computed | Shown as a percentage of revenue
Operating expenses | Section 4 + non-delivery HR | Marketing, software, travel, people
General and administrative | Section 4 | —
EBITDA | Computed | Before depreciation, interest and tax
Depreciation | Section 4 fixed assets | —
EBIT | Computed | —
Interest | Assumptions, where debt exists | —
Tax | Assumptions | Applied only to positive taxable profit
Net profit | Computed | —
RULES
Rule | Reason
Every line traces to a build sheet | A statement line typed directly is untraceable and will be wrong after any edit
Monthly and annual both shown | Annual hides the month the business runs out of cash
Tax on positive profit only | Applying a tax rate to a loss produces a fictional credit
Margin shown at every level | Gross, EBITDA and net — the shape matters more than the absolute
Loss-making months are shown plainly | A model that never shows a loss has been tuned rather than built

## 7 Cashflow

7 · CASHFLOW
Standard three-year cashflow. The statement that decides whether the plan is survivable.
STRUCTURE
Section | Contains
Cash in | Collections from customers · capital raised · founder capital · any debt drawn
Cash out | Payments to suppliers · direct costs · payroll · opex and G&A · fixed asset purchases · tax · loan repayments
Net movement | Cash in less cash out, by month
Opening and closing position | Running balance, by month
Lowest point | The trough, and the month it occurs — the number that sets the funding requirement
WORKING CAPITAL
Driver | Effect | Required
Customer payment terms | Revenue recognised before cash arrives | Days, from commercial.payment_plan
Supplier payment terms | Cash out before or after the cost is incurred | Days
Stock held | Cash tied up in hardware before a customer pays | Months of cover
Setup fees and deposits | Cash in ahead of delivery | From the payment plan
Upfront asset purchase | Cash out in full at purchase | From the fixed asset schedule
Where hardware is bought before a subscription is collected, growth consumes cash. Acquiring faster makes the cash position worse before it makes it better, and the model must show this — a business can be profitable on the income statement and still fail here.
RULES
Rule | Reason
Cash is not profit | They differ by working capital, capital expenditure and financing. The model shows both.
The trough sets the funding requirement | Not the cumulative loss
A buffer is stated separately | Funding at exactly the trough leaves no margin for a single late payment
Closing cash below zero is a failure, not a negative number | Flag the month it happens

## 8 Balance Sheet

8 · BALANCE SHEET
Standard three-year balance sheet, annual with monthly where useful.
LINES
Section | Contains | From
Current assets | Cash · receivables · stock · prepayments | Cashflow · revenue · assumptions
Non-current assets | Fixed assets at net book value · any capitalised intangibles | Fixed asset schedule
Current liabilities | Payables · accruals · deferred revenue · tax payable | Expenses · payment terms
Non-current liabilities | Loans beyond twelve months | Assumptions
Equity | Share capital · investment received · retained earnings | Assumptions · income statement
RULES
Rule | Reason
It must balance | Assets equal liabilities plus equity, in every period. A check row shows the difference.
Retained earnings accumulate net profit | Including losses, which reduce equity
Deferred revenue where paid in advance | Cash received for service not yet delivered is a liability, not revenue
Cash ties exactly to the cashflow | A difference means one of the two is wrong
At this stage the balance sheet matters less for what it says than for what it proves: if it balances, the revenue, cost, cash and asset schedules are internally consistent. If it does not, one of them is wrong.

## 9 KPIs & Analysis

9 · KPIs & ANALYSIS
What the model says, grouped so a founder can act on it.
SALES AND REVENUE
KPI | Note
Revenue by year, and growth rate | Both, since a large percentage on a small base means little
Revenue by product | Concentration is a risk, not a strength
Customers at each year end | —
Average revenue per customer | And how it moves as customers roll out
Revenue against the obtainable market | Any year approaching SOM is flagged
UNIT ECONOMICS
KPI | Note
Revenue, direct cost and contribution per unit | In currency and percentage
Contribution at each pricing tier | Where tiering exists
Customer acquisition cost | Fully loaded, including the sales time that produced it
Lifetime value | Against a stated retention assumption, not an optimistic one
LTV to CAC ratio | With the assumption behind it named
Payback period on acquisition cost | The number that decides whether growth is affordable
CUSTOMER
KPI | Note
Customers added and lost per period | —
Retention and churn rate | —
Expansion rate | Share reaching full rollout, and how long it takes
Net revenue retention | Whether the base grows without new customers
Concentration | Share of revenue from the largest customer
PROFITABILITY
KPI | Note
Gross, EBITDA and net margin by year | The shape of the margin over time matters more than any single year
Breakeven month | On EBITDA and on net, stated separately
Operating leverage | Whether cost grows slower than revenue
Cost per unit of revenue by category | Where the money actually goes
CASH AND CAPITAL
KPI | Note
Peak funding requirement | The trough, plus a stated buffer
Month of the trough | When the money is needed
Runway at each point | Months of cash at the current burn
Cash conversion | How long from delivering to being paid
Capital efficiency | Revenue produced per unit of capital consumed
TEAM
KPI | Note
Headcount by period | People and AI positions counted separately
Revenue per employee | And how it moves — the test of whether the model scales
Cost per employee, fully loaded | —
HR cost as a share of revenue | —
Customers per delivery employee | The operational ratio the org plan rests on
THE ANALYSIS
Numbers alone are not analysis. This section states, in prose: whether the plan works as written, what the funding requirement actually is, which assumption the outcome is most sensitive to, and where the model contradicts another framework. A model that agrees with every other document has probably not been built independently.
Element | Required | Notes
does_the_plan_work | yes | Stated plainly, including where the answer is no
funding_requirement | yes | Trough plus buffer, and the month
breakeven | yes | Month, or a statement that it is not reached within the horizon
most_sensitive_assumption | yes | Which single input moves the outcome most
contradictions_found | yes | Where the model disagrees with another framework, and which is wrong
scenarios_run | yes | Base, downside and upside — each described by which assumptions were changed

## Conclusion

CONCLUSION
Summary of the financial model. Required, at the end of the sub-section.
FIELDS
Field | Required | Notes
financial_summary | yes | 3–5 paragraphs. Whether the plan works, what it costs, and what it depends on.
does_it_work | yes | One line, honest
funding_requirement | yes | Amount, month, and buffer
breakeven | yes | Month, or not within the horizon
most_sensitive_assumption | yes | The input that moves the outcome most
strongest_element | yes | The best-evidenced part of the model
weakest_element | yes | The assumption most likely to be wrong
binding_constraint | where present | What limits the financial outcome regardless of execution
RULES
Rule | Reason
Prose, not bullets | A conclusion is an argument
No new evidence | Everything referenced appears in the sheets above
Name the weakest element explicitly | A summary that only states strengths is a pitch
State the binding constraint even where uncomfortable | Particularly where uncomfortable

## Method

METHOD
Step | Action | Who | Rule
1 | Design the model structure — which sheets, which line items, which drivers. | Agent | Structure follows the business, not a template.
2 | Establish every assumption with its source framework. | Agent | One place only. Sourced or marked as an estimate.
3 | Specify the revenue build chain from the growth funnel. | Agent | Volume × price. Never a growth percentage.
4 | State whether the venture earns full value or a fee on a larger flow. | Agent | Both modelled where a fee. Stated explicitly where not.
5 | Pull direct cost from operations and headcount from org. | Agent | Never re-estimated. Discrepancies are contradictions.
6 | Reconcile marketing cost to the growth tactic list. | Agent | No untracked spend.
7 | Establish collection and payment timing per service. | Agent | From commercial.cash_terms.
8 | Build the model. | ENGINE | Every number. No exceptions.
9 | Run all eight mandatory checks. | ENGINE | Each visible in the model, reading zero.
10 | Run sensitivity on every major assumption. | ENGINE | Rank by impact. Top three are the critical drivers.
11 | Build base, downside and upside scenarios. | ENGINE | Downside sizes the funding need. Upside finds what breaks.
12 | Produce the required outputs. | ENGINE | Trough, breakeven, funding requirement, runway, unit economics.
13 | Check revenue against SOM and phase costs against strategy. | ENGINE | Any breach raises a contradiction.
14 | Interpret — state what the model shows and what it depends on. | Agent | The agent explains. It does not adjust the numbers.
ORDER AND FINAL STEP
Step | Action
Order | Assumptions first. Revenue and expenses build from them; the statements build from those; KPIs read the statements.
Then | Run the three scenarios by editing assumptions, never by maintaining parallel numbers.
Then | Check the balance sheet balances in every period, and that cash ties to the cashflow.
Then | Check every revenue year against the obtainable market cap.
Last | Write the analysis and the conclusion, stating plainly whether the plan works.
Never | Hardcode a number inside a calculation. Every formula references the assumptions sheet.
Never | Tune an assumption to reach a desired output. Report what the plan produces.


## Step Map

STEP MAP · ROUND 2 (FOUNDATION_04, Agent Build Standard)
Each method step marked code (rules are enough, run deterministically), single call (one model call), agent (judgement over several steps) or person (a human gate). First classification by the founding team, for the CTO to confirm when the agent is built.
Step | Action | Runs as
1 | Design the model structure — which sheets, which line items, which drivers. | agent
2 | Establish every assumption with its source framework. | agent
3 | Specify the revenue build chain from the growth funnel. | single call
4 | State whether the venture earns full value or a fee on a larger flow. | agent
5 | Pull direct cost from operations and headcount from org. | agent
6 | Reconcile marketing cost to the growth tactic list. | agent
7 | Establish collection and payment timing per service. | agent
8 | Build the model. | code
9 | Run all eight mandatory checks. | code
10 | Run sensitivity on every major assumption. | code
11 | Build base, downside and upside scenarios. | code
12 | Produce the required outputs. | code
13 | Check revenue against SOM and phase costs against strategy. | code
14 | Interpret — state what the model shows and what it depends on. | agent

## Elicitation

ELICITATION
F_04D · Build agent · the financial model
PURPOSE
The model is built by the engine. Every number is computed. The founder is asked only to set risk appetite, to resolve contradictions between the model and other frameworks, and to accept the funding requirement.
PAUSE POINTS
After step | What the founder decides | The question asked | Options offered | If they choose otherwise
After assumptions | Whether the assumed inputs are acceptable | The two most sensitive inputs have no baseline. Build on these, or set them lower? | Build on these · lower the conversion · show the sensitivity | Recorded with the basis marked. Every revenue figure downstream inherits the uncertainty and says so.
After statements | Which figure is right where two frameworks disagree | Your strategy says X, the model says Y. Year 3 revenue is above your own obtainable market. Decide, or record and continue? | Record and continue · fix the figure · recheck the source | Both retained as an open contradiction, visible on the venture file until resolved. The agent does not pick one.
After scenarios | Whether the funding requirement is accepted | Peak funding is X. The downside case needs Y. Which are you raising against? | Base · downside · staged | Recorded. The valuation and cap table frameworks read this figure, so it is a gate not a note.
RULES
Rule | Reason
The agent asks only what is the founder's to decide | Selection, scope, price, risk appetite and trade-offs are founder decisions. Anything the agent can determine from evidence, it determines.
One question per pause | A pause carrying three questions gets one answer and two silent defaults.
Every question states what it changes downstream | A founder cannot weigh a decision whose consequence is hidden from them.
Options are real, and the recommended one is named | Presenting a recommendation as a neutral menu is a way of avoiding responsibility for it.
A choice against the recommendation is recorded, not argued | Once. The reasoning is already written down. The founder may know something the evidence does not carry.
The agent does not advance past an unanswered pause | A default taken silently becomes an assumption nobody remembers making.
Every answer is written to state with who gave it and when | A decision without provenance is indistinguishable from a guess later.
The agent never resolves a contradiction between frameworks | Which one is wrong changes different things downstream. That judgement is the founder's.
Assumptions without a baseline are marked at every appearance | Not in an appendix. At the point the number is used.
NEVER ASKED
The agent must not ask | Because
Anything already in state | Re-asking signals the agent did not read the file, and invites an inconsistent second answer.
Anything a connected channel or uploaded document already answers | A fact from a source outranks a fact from memory.
A question whose answer the agent will override anyway | Asking for form and then ignoring the answer is worse than not asking.
For a number the framework is meant to compute | If the agent asks the founder for the market size, the framework has failed.
For a revenue forecast | The model builds it from the funnel. A founder forecast is a wish with a spreadsheet around it.
What margin they want | Margin is an output of price and cost, both of which are derived elsewhere.
NOTE
The two contradictions this framework surfaces for the worked example, the raise figure and revenue against SOM, are the reference example of a pause the agent must not resolve on the founder's behalf.

## Session

SESSION
F 04D Financial Plan · the working session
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
1 How to Read | The reading guide that ships with the model | financial.guide · 7.1
2 Assumptions | All assumptions with their basis marked: derived, quoted or assumed | financial.assumptions · 7.1
3 Revenue Build-up | Volume × price from the funnel, never a growth percentage | financial.revenue · 7.1
4 Expenses | From the operations task list, never re-estimated | financial.expenses · 7.1
5 HR Expenses | From the hiring plan, by position and start month | financial.hr · 7.1
6 Income Statement | Monthly across 36 months | financial.pnl · 7.1
7 Cashflow | With the trough and the funding requirement — HUMAN GATE | financial.cashflow · 7.1
8 Balance Sheet | Completing the three statements | financial.balance · 7.1
9 KPIs & Analysis | Scenarios, sensitivity, and any contradiction against other frameworks | financial.analysis · 7.1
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
This framework writes to: Section 07 · Financial Model, plus the downloadable model

## Decision Rules

DECISION RULES
Rule | Threshold | Action | Rationale
Deterministic boundary | No number generated by the model | Enforced absolutely | AI numbers look right and don't reconcile.
Single input location | Every assumption entered once | Block duplicates | A number typed twice will diverge.
Colour convention | Input / local formula / cross-sheet | Enforced | Makes the model auditable by someone who didn't build it.
Range subtotals | Every subtotal sums a range | Reject cell lists | Otherwise the model breaks when a row is deleted.
Revenue from volume | Volume × price, never a growth % | Reject percentage growth | A growth rate is an output, not an input.
Spend vs revenue | Both modelled where the venture earns a fee | Block conflation | Overstates by the inverse of the take rate.
Direct cost inherited | From operations, built not percentaged | Reject estimates | A percentage assumption compounds everywhere.
Headcount inherited | org.headcount_plan is authoritative | Contradiction if they differ | Two headcount figures is two plans.
Marketing reconciled | Sums to the growth tactic list | Block | Untracked spend appears as an unexplained variance.
Transaction fees | Mandatory line | Block if absent | The most commonly omitted cost.
Collection timing | Separate from recognition | Block | Profitable businesses fail on timing.
Eight checks visible | Each reading zero in the model | Block | An unchecked model contains an error nobody has found.
SOM ceiling | Revenue ≤ market SOM | Contradiction | The commonest way plans become fiction.
Seasonality applied | Where the market is seasonal | Reject flat assumptions | Determines survival more than the annual total.
Trough identified | Lowest cash and its month | Block if absent | This is the funding requirement, not the annual loss.
Three scenarios | Base, downside, upside | Block if fewer | Upside is skipped and is often more useful.
Critical drivers named | Top three by sensitivity | Block | Most assumptions don't matter. Knowing which three do is the point.
Eleven metrics required | All addressed | Report not_applicable with a reason, never omit | An absent metric is read as an oversight; a stated exclusion is read as judgement.
CAC fully loaded | Includes the salary of whoever sells or markets | Reject a spend-only figure | Understates by 2–5× and every downstream ratio inherits the error.
LTV on contribution | Never on revenue | Reject | Revenue-based LTV inflates the ratio by the gross margin.
Lifespan basis stated | Observed or assumed, named | Block | An assumed lifespan presented as observed is the commonest LTV inflation.
Unit defined | One explicit unit per service | Block | "Per customer" is not a unit where customers buy different amounts.
Churn split | Customer and revenue churn reported separately | Block | Losing five small accounts and losing one large one are different events with the same customer churn.
Burn split | Gross and net both reported | Block | Net burn alone flatters and collapses when revenue slips.
Runway on current burn | Not on an average that assumes plan revenue | Enforce | Averaging borrows optimism from months that have not happened.
Working capital modelled | Always, where any payment gap exists | Block | It is the reason profitable ventures run out of money while growing.
Breakeven sustained | Three consecutive positive EBITDA months | Reject a single month | A one-off positive month reverses and the narrative built on it does not.
ROI qualified | Base and horizon stated | Reject a bare percentage | Without both it is not a number.
Upside scenario mandatory | Always modelled | Block | Growth consumes cash. A venture hitting its optimistic case without planning for it runs out while succeeding.

## Output Contract

OUTPUT CONTRACT
Field path | Type | Source | Confidence | Notes
financial.assumptions | array | Agent | indicative | Each with source framework
financial.revenue.build | object | ENGINE ‡ | computed | Lead → booking → spend → revenue
financial.revenue.gross_spend | money | ENGINE ‡ | computed | Where the venture earns a fee
financial.revenue.projection | money | ENGINE ‡ | computed | Capped by market SOM
financial.costs.direct | object | ENGINE ‡ | computed | From operations
financial.costs.opex | object | ENGINE ‡ | computed | By category, each traceable
financial.personnel | object | ENGINE ‡ | computed | From org.headcount_plan
financial.pnl | object | ENGINE ‡ | computed | Monthly, 36 months
financial.cashflow | object | ENGINE ‡ | computed | With collection timing
financial.balance_sheet | object | ENGINE ‡ | computed | With balance check
financial.breakeven | object | ENGINE ‡ | computed | First sustained positive EBITDA
financial.cash_trough | object | ENGINE ‡ | computed | Value and month
financial.capital_requirements | money | ENGINE ‡ | computed | Trough plus buffer
financial.sensitivity | array | ENGINE ‡ | computed | Ranked by impact
financial.critical_drivers | array | ENGINE ‡ | computed | Top three
financial.scenarios | array | ENGINE ‡ | computed | Base, downside, upside
financial.unit_economics_by_service | object | ENGINE ‡ | computed | Per service per year
financial.checks | object | ENGINE ‡ | computed | Eight, each reading zero
FIELDS
Field path | Type | Max | Confidence expected | Notes
financial.model_file | file | — | — | A working spreadsheet with live formulas
financial.assumptions | array<assumption> | 120 | per source | value · unit · source · confidence · sensitivity
financial.revenue | object | — | indicative | Built from volume and price, monthly and annual, per item
financial.expenses | object | — | indicative | Four categories: direct · opex · G&A · fixed assets
financial.hr | array<position> | 25 | indicative | start_month · count · salary · loading · growth
financial.income_statement | object | — | indicative | Monthly and annual, all twelve lines
financial.cashflow | object | — | indicative | In · out · net · running position · trough
financial.balance_sheet | object | — | indicative | Must balance every period, with a check row
financial.kpis | object | — | indicative | Six groups — sales · unit · customer · profitability · cash · team
financial.funding_requirement | money | — | indicative | Trough plus buffer, with the month
financial.breakeven_month | integer | — | indicative | Or null where not reached in the horizon
financial.scenarios | array | 3 | indicative | Base · downside · upside, each defined by assumption edits
financial.conclusion | object | — | indicative | See Conclusion sheet

## Quality & Anti-Patterns

QUALITY BAR & ANTI-PATTERNS
PASS CRITERIA
1 | No number generated by the language model
2 | Every assumption entered once, with its source framework named
3 | Colour convention applied throughout
4 | Every subtotal sums a range, so rows can be added or deleted
5 | Revenue built from volume × price, per service, with start months
6 | Gross client spend and venture revenue both shown where a fee is earned
7 | Direct cost from operations, headcount from org — neither re-estimated
8 | Marketing cost reconciles to the growth tactic list
9 | Payment processing present as a line
10 | Collection timing separate from revenue recognition
11 | All eight checks visible in the model and reading zero
12 | Revenue within market SOM
13 | Seasonality applied where the market is seasonal
14 | Cash trough identified with its month
15 | Three scenarios built, critical drivers named
16 | Every required output produced
ANTI-PATTERNS
Anti-pattern | Example | Why it fails
Model-generated numbers | Letting the agent write the projections | They look plausible and do not reconcile.
Growth-rate revenue | "20% month on month" | Growth is an output of volume and price, not an input.
Spend reported as revenue | Reporting client spend as the venture's revenue | Overstates by the inverse of the take rate.
Duplicated assumptions | The same rate typed on three sheets | They diverge, and nobody notices which is right.
Cell-list subtotals | =B5+B6+B7+B8 | Breaks the moment anyone deletes a row.
Percentage direct cost | "Cost of sales is 35%" | An assumption compounding through every derived number.
Re-estimated headcount | Financial disagrees with org | Two plans, and no way to tell which is the plan.
Missing transaction fees | Cost excluding payment processing | Silently removes 2–4 points of margin.
Revenue as cash | No collection lag | Profitable businesses fail on timing, not on margin.
No visible checks | A model that looks right | It contains an error, and an investor will find it.
Annual view only | Yearly summary with no monthly detail | Hides the cash trough, which is the funding requirement.
Flat seasonal assumption | Even monthly revenue in a seasonal business | Misses the months where the business actually fails.
No upside scenario | Base and downside only | Growth consumes cash. Succeeding can break the plan.
Revenue above SOM | Projection exceeding the obtainable market | The plan is fiction and the market work said so.
Anti-pattern | Instead
Hardcoded numbers inside calculations | Reference the assumptions sheet — otherwise scenarios silently do nothing
Revenue grown by a percentage | Build it from customers and units. A growth rate hides whether the customers exist.
Customers switched on at full revenue | Ramp them. A customer added in month 7 does not bill a full month in month 7.
A blended average rate where tiering exists | Implement the tier logic as a formula
HR modelled as an annual cost | Use start months. A month-7 hire costs six months in year 1.
Founder salary omitted entirely | Show it, at zero if unpaid, with a note. Otherwise the plan looks cheaper than it is.
Fixed assets expensed at purchase | They hit cash now and profit over their life
Tax applied to a loss | Produces a fictional credit
Funding requirement taken from cumulative loss | It is the cash trough, plus a buffer
A balance sheet that does not balance | One of the schedules is wrong. Add a check row and find it.
Revenue exceeding the obtainable market | Blocked, not warned about
A model with no loss-making months | It has been tuned rather than built