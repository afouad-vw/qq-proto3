# F_07_Performance

> **Round 2 · 16 December 2026.** Updated by the founding team from the prototype review (Framework and Agent Updates v1.3; Prototype Gap List v2.8); for Fouad's review. Governing product set: Product Story v3.9, Stage Anatomy v3.10, Roster and Orchestration v1.9, Entity and Data Model Brief v5.9, The Product Scope: Round One v5.5, My Product Decisions for the Extended Scope (16 December 2026).
> **Changed in this version:** regional accounting and payment sources read through F_05C's read-only connectors (Daftra, Qoyod, Wafeq, Paymob, Fawry, once confirmed) (FC19). adds a step map: each method step marked code, single call, agent or person (FC13; X22). "verified" retired as a grade in favour of primary (FC7). performance.* paths moved to assessment.performance.* (FC18). adds the 2026 investor lens (sheet 1b): burn multiple, net revenue retention with churn, LTV to CAC with gross margin and payback, clean traction, revenue per employee, runway with a downside case, dilution; stand-ins before revenue; the bar by stage; benchmarks by business model and market; USD beside local currency; source and confidence on every metric; the Performance read feeds Aether's monthly recap and the vital signs (FC10; X18, X19).
> **Tracked regulatory questions** (Licence Decision Record and Register v1, routed to the Regulatory and Compliance workstream; nothing here changes until it rules): R-30.



## Overview

F_07 — THE PERFORMANCE READ
Assessment › Venture Performance · Venture Assessment (standing read) · venture file Section 10
PURPOSE
The Performance read: capture and present what the venture is actually doing, from the systems it already runs on. The structure is not invented here: it is the KPI set selected in F_04C8 (Build › Setup), with the data view each KPI was assigned. The data comes from the connections Build › Setup makes (F_05C, integrations.connections[]). This framework reads those connections, pulls the data and presents it by function. It never makes or holds a connection itself.
SHEET GUIDE
Sheet | Covers
1 Performance Principles | The key aspects. Every tab in sheet 3 is built to these.
2 Report Structure | The tab set, and what every tab carries
3 Tabs by Function | What each function tab shows, and the views it uses
4 Executive View | The holistic first tab, and what earns a place on it
5 Connections & Availability | What must be connected, and how a missing source is shown
6 Duration & Comparison | The period filter, and how each kind of KPI responds
7 Report & Share | Download and share, with expiry and logging
8 Feeding the Score | How actuals become primary-grade evidence in F_06E
Conclusion | Summary
December 2026 update: named the Performance read and run by the Assessment › Venture Performance sub-agent. It runs on what Setup has connected — marketing channels and tools, accounting tools and BI tools — and hands any missing connection back to Build › Setup. Like reassessment, it is continuous work that comes with a staffed team; it is not part of the free assessment. Its primary-grade actuals feed the Venture score (F_06E).
WHO DOES WHAT
Party | Does | Never
Build › Setup (F_05C; F_04C8) | Selects the KPIs and views; helps the founder connect marketing, accounting and BI tools; owns integrations.connections[] | Renders the report
Assessment › Venture Performance (this framework) | Reads the connections, pulls, renders by function, marks what is missing, passes primary-grade actuals to the Venture score | Writes integrations.*; holds credentials; estimates a missing figure
The founder | Authorises each connection in Setup with read-only scopes; decides what is deliberately not tracked; decides who a report is shared with | —
Deal Flow | Administers an Access Permission when a report is shared with an investor | Shares anything without the founder's confirmation

## 1 Performance Principles

1 · PERFORMANCE PRINCIPLES
The key aspects. Every tab in sheet 3 is built to these.
THE PRINCIPLES
Principle | Means | Test
No number without a source | Every figure traces to a connected system | Which system did this come from, and when?
Missing is shown, never filled | An unconnected source produces a stated gap, not a zero | Would a reader know this is absent?
The view fits the question | A level, a trend and a split are three different questions | Does this view answer the question asked?
Observed beats modelled, and says so | A live figure replaces a projection, and the swap is visible | Is this measured or modelled?
Executive first, function second | The holistic view opens the report | Could a director stop after tab one and be correct?
Comparison is always named | A change with no stated baseline is not information | Up against what?
The structure comes from F_04C8 | This framework renders; it does not decide what is measured | Was this KPI selected in the intelligence structure?
A report states its own gaps | Sharing only what looks good is the failure this prevents | Does the shared version show what is missing?

## 1b The 2026 Investor Lens

1b · THE 2026 INVESTOR LENS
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

## 2 Report Structure

2 · REPORT STRUCTURE
The tab set, and what every tab carries
The tab list is generated from the functions selected in F_04C8, never hard-coded here. A venture whose intelligence structure carries nine functions gets nine tabs plus the executive view.
THE TABS
# | Tab | Contains
1 | Executive | The holistic view. See sheet 4.
2 | Sales | The KPIs selected for Sales in F_04C8, in their assigned views
3 | Marketing | The KPIs selected for Marketing in F_04C8, in their assigned views
4 | Operations & Delivery | The KPIs selected for Operations & Delivery in F_04C8, in their assigned views
5 | Financial | The KPIs selected for Financial in F_04C8, in their assigned views
6 | Customer | The KPIs selected for Customer in F_04C8, in their assigned views
7 | Product | The KPIs selected for Product in F_04C8, in their assigned views
8 | People | The KPIs selected for People in F_04C8, in their assigned views
9 | Fundraising | The KPIs selected for Fundraising in F_04C8, in their assigned views
10 | Market Position | The KPIs selected for Market Position in F_04C8, in their assigned views
11 | Impact | The KPIs selected for Impact in F_04C8, in their assigned views
12 | Governance & Risk | The KPIs selected for Governance & Risk in F_04C8, in their assigned views
WHAT EVERY TAB CARRIES
Element | Behaviour
Duration filter | Shared across tabs. Changing it on one changes all of them.
Download report | This tab, current period, as a branded PDF
Share report | Opens the share dialog. See sheet 7.
Connection status | Which sources feed this tab, and which are missing
Last refreshed | Per source, with the time of the last successful pull
Availability count | "7 of 11 KPIs available", so the reader knows how far to trust the tab
Threshold marks | Good, acceptable and bad drawn on the view, not written beside it

## 3 Tabs by Function

3 · TABS BY FUNCTION
What each tab shows, and the views it uses
One tab per function selected in F_04C8. The views are not chosen here — each KPI carries the data view assigned to it in the library, and this sheet groups them into what a reader sees at the top, in the middle and at the bottom of each tab.
Tab | Headline stats | Trend and growth views | Comparison and detail views
Executive | Gross profit margin, Net profit margin, Customer retention rate, Net revenue retention | Revenue, Transactions, count, Transactions, value, Gross profit margin | Operating cash flow, Runway, Working capital, Current ratio, LTV : CAC
Sales | Average deal size, Average purchase value, Win rate, Upsell / cross-sell rate | Sales revenue, Transactions, count, Transactions, value, Average deal size | Sales pipeline value, Pipeline coverage, Lead conversion rate, Average sales cycle length, Quota attainment rate
Marketing | Bounce rate, Average time on site, Pages per session, Conversion rate | Website sessions, Unique visitors, Bounce rate, Average time on site | Website traffic by source, Landing page conversion rate, Cost per acquisition, Return on marketing investment, Social media engagement rate
Operations & Delivery | Cost per unit delivered, Inventory turnover, Days inventory outstanding, Automation share | Cost per unit delivered, Inventory turnover, Automation share | On-time delivery, Order cycle time, Capacity utilisation, First pass yield, Order picking accuracy
Financial | Gross profit margin, Return on sales, Net profit margin, Accounts receivable turnover | Gross profit margin, Return on sales, Gross burn rate, Accounts receivable turnover | Operating cash flow ratio, Current ratio, Quick ratio, Working capital, Days sales outstanding
Customer & Support | Customer satisfaction score, Customer effort score, Customer retention rate, Customer churn rate | Customer satisfaction score, Customer retention rate, Customer churn rate, Revenue churn | Net promoter score, Retention by cohort, Customer lifetime, Time to first value, First response time
Product & Technology | — | — | DAU / MAU ratio, Activation rate, Feature adoption, Core-job completion, Session frequency
People & Organisation | Total workforce FTE, Cost per hire, Regretted attrition, Revenue per employee | Revenue per employee, Agent-to-human ratio, Employee engagement score | Headcount against plan, Open roles, Time to hire, Job offer acceptance rate, Key-person concentration
Fundraising | Re-engageable count, Valuation, current round | — | Committed against target, Deals by stage, Backward moves, Days in stage, Pass reasons
Market Position | Serviceable market size | Market share | Market share, Price position, Win rate vs named competitors, Capability parity, New entrants
Impact & ESG | Duration of change, Carbon footprint | Outcome volume, Reach, Carbon footprint | Underserved share, Depth of change, Counterfactual estimate, Impact risk register, ESG disclosure readiness
Governance & Risk | Data-subject requests | — | Regulatory standing, Open blocking findings, Contract exposure, Insurance coverage, Audit findings open
RULES
Rule | Reason
The tab list comes from F_04C8, never from here | Two structures diverge immediately and neither is trusted.
The view comes from the KPI, not from the tab | It was decided once, against the question the KPI answers.
Headline stats sit above the fold | A reader who stops at the top should still be correct.
No tab carries more than about a dozen numbers | Beyond that nobody reads any of them.

## 4 Executive View

4 · EXECUTIVE VIEW
The holistic first tab
This tab is read by people who will not open the others. It has to be holistic rather than a summary of one function, and it is not an average of the rest: averaging every function produces a figure that moves for reasons nobody can name.
THE BLOCKS
Block | Contains | Views | Count
Headline | Revenue, transactions count and value, gross margin, net result | Stat plus growth graph on each | 4–6
Cash and survival | Cash on hand, net burn, runway | Stat, growth graph, gauge on runway | 3
Growth | New customers, active customers, churned, net revenue retention | Stat plus growth graph | 3–4
Efficiency | CAC payback, LTV:CAC, Rule of 40, revenue per employee | Stat plus gauge against benchmark | 3–4
Forward view | Weighted pipeline, bookings, committed funding | Funnel and progress bar | 2–3
Delivery | On-time rate, incident or defect rate | Gauge | 1–2
North star | The one measure that best represents value delivered | Stat plus growth graph | 1
Readiness | Composite venture score with confidence, open blocking findings | Gauge plus count | 2
Watch list | Anything currently outside its threshold | Table | Variable
RULES
Rule | Reason
Holistic, not a roll-up | It carries a number from every part of the business, not an average of them.
Every headline number carries its direction | A level with no trend tells a director half the story.
Nothing appears here that is not on a function tab | The executive view is a selection, never a separate calculation.
Roughly fifteen numbers is the ceiling | Beyond that nobody reads any of them.
A number outside threshold moves to the watch list | It is the only part of the tab that should change week to week.

## 5 Connections & Availability

5 · CONNECTIONS AND AVAILABILITY
What must be connected, and how a gap is shown. Connections are made in Build › Setup and read here from integrations.connections[].
Function | Typical systems | If not connected
Executive | Billing, accounting, bank feed | The tab that matters most is the one that empties first
Sales | HubSpot, Pipedrive, Salesforce, Zoho, POS | Pipeline, win rate and transaction counts unavailable
Marketing | GA4, Plausible, Meta, Google Ads, LinkedIn, email platform, search console | Traffic, social and cost-per-lead unavailable
Operations & Delivery | Ops system, ticketing, inventory, monitoring | Delivery, incident and stock metrics unavailable
Financial | Xero, QuickBooks, Odoo, bank feed | Margin, variance, cash and runway unavailable
Customer | Delighted, Typeform, Zendesk, Intercom | NPS and CSAT unavailable; churn may still come from billing
Product | GitHub, GitLab, Mixpanel, PostHog, Amplitude | Usage, release and adoption metrics unavailable
People | BambooHR, Personio, ATS, time tracking | Headcount may come from F_04C7; attrition unavailable
Fundraising | Native to F_06F | Always available
Market Position | Market model, billing, search data | Available, recomputed rather than live
Impact | Ops, product, impact survey | Outcome volume unavailable; the theory of change still displays
Governance & Risk | Native to F_04C6 and F_02 | Always available
THE FIVE STATES
State | Shown as | Action offered
Source not connected | A muted tile reading "Not connected", with the system named | Connect in Build › Setup
Connected, no data yet | "No data yet", with what would produce the first reading | —
Connected, sync failed | "Sync failed", with the last successful pull time | Retry or reconnect
Stale beyond its frequency | The figure dimmed, last-refreshed shown prominently | Refresh
Deliberately not tracked | "Not tracked", recorded as a decision rather than a gap | Start tracking
RULES
Rule | Reason
Read-only scopes only | A reporting layer never needs write access, and asking for it costs the trust.
The founder authorises in Setup, never this agent | Credentials belong to the founder and the connection to Setup. This agent receives data, not keys.
Missing is never rendered as zero | Zero is a measurement. Missing is the absence of one, and they mean opposite things.
A missing KPI is excluded from any roll-up, and the exclusion is stated | Averaging over what happens to be present flatters the venture silently.
Tab-level completeness is always shown | It tells the reader how much of the picture they are seeing.

## 6 Duration & Comparison

6 · DURATION AND COMPARISON
The period filter
PRESETS
Preset | Range | Comparison shown
7D | Last seven days | Previous seven days
30D | Last thirty days | Previous thirty days
QTD | Quarter to date | Same point last quarter
YTD | Year to date | Same point last year
12M | Rolling twelve months | Previous twelve months
All | Everything held | No comparison
Custom | A chosen start and end | The equivalent preceding period
HOW EACH KIND RESPONDS
KPI kind | Response
Flow, such as revenue or transactions | Summed across the window
Rate, such as win rate or churn | Recomputed over the window
Point-in-time, such as runway or headcount | Ignores the range, shows the latest, and says so
Distribution, such as pass reasons | Recounted over the window
Cohort, such as retention by joining month | Window sets which cohorts are shown, not the cohort length
RULES
Rule | Reason
The filter is global across tabs | Two tabs on different periods produce a conclusion true of neither.
A KPI with less history than the window says so | Asking for 12M from four months of data must not draw a full line.
Point-in-time KPIs are labelled as snapshots | Averaging runway over a quarter is meaningless.
The comparison period is always named | "Up 12%" against an unnamed period is not information.

## 7 Report & Share

7 · REPORT AND SHARE
Download, and share by email
CONTROLS
Control | Produces | Notes
Download report | This tab, current period, PDF | Branded. Carries the period, the sources and every unavailable KPI.
Download all | Every tab, current period, PDF | Same rules, one document.
Share report | A link, not an attachment | Opens the share dialog, so access can be revoked later.
THE SHARE DIALOG
Field | Required | Notes
recipients | yes | One or more named email addresses. Never a distribution list.
scope | yes | This tab, or all tabs
period | yes | Inherited from the filter, editable before sending
message | optional | Plain text, sent with the link
expiry | yes | Default thirty days. A shared report is not permanent.
RULES
Rule | Reason
A shared report always states what is unavailable | Sharing only what looks good is the failure this section exists to prevent.
Every report carries its period and its sources | Without them it is a screenshot with a logo on it.
Links expire and can be revoked | An attachment cannot be withdrawn once sent.
Every open is logged against the recipient | The same discipline as the data room (F_06C) and every Access Permission.
Sharing with an investor is an Access Permission | Granted by the founder on confirmation, recorded in access.permissions[] with scope, expiry and metered reads, and administered by Deal Flow. Revoking it stops reads at once.

## 8 Feeding the Score

8 · FEEDING THE SCORE
Actuals become evidence in the Venture score (F_06E)
Performance is the strongest evidence a venture can produce, because it is observed rather than asserted. Where a connected source supplies a figure, the corresponding assessment element is graded Primary rather than Claimed.
Performance KPI | Element it feeds | Effect
Revenue and transaction value | Viability › Profitability | Revenue moves from modelled to observed
Net revenue retention | Viability › Durability | The only evidence that can move Durability
Logo and revenue churn | Viability › Durability | Retention, primary grade
CAC payback and LTV:CAC | Viability › Profitability | Unit economics measured rather than assumed
Market share, counted | Viability › Scalability | Whether the ceiling is being approached
Core-job completion | Feasibility › Technology | The F_05B stage test, continuously measured
Headcount against plan | Feasibility › People | Whether the hiring plan is being executed
Committed against target | Feasibility › Finance | Fundraising progress, from the live pipeline
Regulatory standing | Feasibility › Regulations | Instruments held against instruments required
Outcome volume and reach | Impact › Outcome & Reach | Closes the IMP How Much gap nothing else can
Counterfactual estimate | Impact › Contribution & Risk | Additionality stops being asserted
RULES
Rule | Reason
Live data raises evidence quality, not the score | A primary-grade bad number is still bad, and scores accordingly.
An unavailable KPI leaves its element unchanged | Absence of performance data is not evidence of poor performance.
The reassessment states which elements came from live data | A reader should see which parts of the score are observed.
Performance never adds elements to the rubric | It supplies evidence to elements that already exist.

## Conclusion

CONCLUSION
Summary of the performance reporting structure
FIELDS
Field | Required | Notes
performance_summary | yes | 2–4 paragraphs. What is measured live, what is not, and what that means.
tabs_live | yes | How many function tabs are fully populated
sources_connected | yes | Which systems are connected, and which are outstanding
largest_gap | yes | The single most consequential unconnected source
elements_primary | yes | Which assessment elements moved to primary grade because of live data
what_does_not_exist_yet | yes | KPIs selected in F_04C8 with no source today
RULES
Rule | Reason
Prose, not bullets | A conclusion is an argument
Name the largest gap explicitly | A summary that only states what is connected is a pitch
No new evidence | Everything referenced appears in the sheets above

## Method

METHOD
Order of work
# | Step | Who | Notes
1 | Read the selected KPI set and views from F_04C8 (Build › Setup) | Agent | Functions, KPIs, owners, access and views come from there.
2 | Read integrations.connections[]; list the systems each function still needs | Agent | Named systems, never categories.
3 | Hand missing connections to Build › Setup | FOUNDER | The founder authorises each connection in Setup, read-only. This agent never holds credentials or writes integrations.*.
4 | Pull, and mark what did not arrive | Agent | Unavailable is a state, never a zero.
5 | Render each tab to the assigned views | Agent | No view is invented here.
6 | Assemble the executive view | Agent | Holistic, drawn from every function, never an average.
7 | Pass primary-grade actuals to the Venture score (F_06E) | Agent | Raises evidence quality on the elements they feed.


## Step Map

STEP MAP · ROUND 2 (FOUNDATION_04, Agent Build Standard)
Each method step marked code (rules are enough, run deterministically), single call (one model call), agent (judgement over several steps) or person (a human gate). First classification by the founding team, for the CTO to confirm when the agent is built.
Step | Action | Runs as
1 | Read the selected KPI set and views from F_04C8 (Build › Setup) | agent
2 | Read integrations.connections[]; list the systems each function still needs | agent
3 | Hand missing connections to Build › Setup | person
4 | Pull, and mark what did not arrive | agent
5 | Render each tab to the assigned views | code
6 | Assemble the executive view | agent
7 | Pass primary-grade actuals to the Venture score (F_06E) | agent

## Elicitation

ELICITATION
F_07 · where the founder is asked
Almost nothing here is a question. The structure comes from F_04C8 and the data comes from the systems Setup connected. The founder authorises connections in Setup, arbitrates a disagreement, and decides what is deliberately not tracked.
WHERE THE FOUNDER IS ASKED
After step | What they decide | The question | Options | If they choose otherwise
Sources listed | Which to connect | These systems would populate Sales, Marketing and Operations. Ask Setup to connect them? | Connect in Setup · later · not tracked | Not tracked is recorded as a decision, and the tab shows it as such rather than as a gap.
First pull | Whether a figure looks wrong | Billing reports EGP 42K. The model said 61K. Which is right? | Trust the source · investigate · the model is stale | A disagreement between source and model is surfaced, never reconciled silently.
Before sharing | Who receives it | Share this report with whom, and for how long? | Named emails · scope · expiry | A report is never shared to a distribution list.
RULES
Rule | Reason
The agent asks only what is the founder's to decide | Selection, scope, price, risk appetite and trade-offs are founder decisions. Anything the agent can determine from evidence, it determines.
One question per pause | A pause carrying three questions gets one answer and two silent defaults.
Every question states what it changes downstream | A founder cannot weigh a decision whose consequence is hidden from them.
Options are real, and the recommended one is named | Presenting a recommendation as a neutral menu is a way of avoiding responsibility for it.
A choice against the recommendation is recorded, not argued | Once. The reasoning is already written down. The founder may know something the evidence does not carry.
The agent does not advance past an unanswered pause | A default taken silently becomes an assumption nobody remembers making.
Every answer is written to state with who gave it and when | A decision without provenance is indistinguishable from a guess later.
The agent never asks for credentials | The founder connects through the provider. The agent receives data only.
A figure is never asked for if a source could supply it | Asking the founder to type a number a system holds is how the record goes stale.
NEVER ASKED
The agent must not ask | Because
Anything already in state | Re-asking signals the agent did not read the file, and invites an inconsistent second answer.
Anything a connected channel or uploaded document already answers | A fact from a source outranks a fact from memory.
A question whose answer the agent will override anyway | Asking for form and then ignoring the answer is worse than not asking.
For a number the framework is meant to compute | If the agent asks the founder for the market size, the framework has failed.
The founder to estimate a KPI whose source is not connected | An estimate entered once becomes a fact forever.
Whether to hide an unavailable KPI from a shared report | Hiding it is not an option the founder is offered.

## Session

SESSION
F_07 · the working session
The section is long-lived rather than drafted once. The session establishes the connections and the first render; after that it updates on its own frequency and the founder reads it.
THE LOOP
# | Stage | Who | What happens
1 | Agent drafts | Agent | The step is produced in full, from state and evidence. Not a summary or an outline — the actual section.
2 | Draft opens in the panel | System | It appears in the right-hand panel marked DRAFT, beside the conversation, so the founder reads the work rather than a description of it.
3 | Agent states what it needs | Agent | One question, what it changes downstream, options with the recommendation named. See the Elicitation sheet.
4 | Founder reviews and responds | Founder | Approve, amend, or ask for a change. An amendment re-drafts the same step; it does not skip forward.
5 | Agent re-drafts if amended | Agent | The panel updates in place. The previous draft is kept and reachable, never overwritten silently.
6 | Approval commits | System | On approval the section is written to venture state and appears in the Venture Context. Until then it exists only as a draft.
WHAT EACH STEP PRODUCES
Step | Draft produced | On approval, commits to
1 Source map | Which system feeds which function | assessment.performance.sources · 10.1
2 Connections | What Setup has connected, read-only, and what is still missing | assessment.performance.connections · 10.1
3 Function tabs | One per selected function, in the assigned views | assessment.performance.tabs · 10.2–10.n
4 Executive view | The holistic first tab | assessment.performance.executive · 10.1
5 Availability | What is missing, and the action that fills it | assessment.performance.gaps · 10.1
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
Writes to: Section 10 · Performance

## Decision Rules

DECISION RULES
How judgements are made
Decision | Rule
Which functions appear? | Whatever F_04C8 selected. This framework never invents one.
Which view does a KPI use? | The one assigned in F_04C8 sheet 6. Not re-decided here.
A source is not connected. Estimate? | No. Show unavailable, with the Setup connection that would fill it.
Source and model disagree. Which wins? | The source, for the actual. The model is marked stale and the disagreement surfaced.
A KPI has less history than the window? | Draw what exists and label the short series. Never extrapolate.
Roll unavailable KPIs into an average? | No. Exclude, and state the exclusion.
Does performance change the score? | It changes evidence quality on existing elements. It never adds elements.
Can a shared report omit the gaps? | No. Not an option offered to anyone.
Who makes a connection? | Build › Setup, with the founder's authorisation. This framework only reads integrations.connections[].
Sharing with an investor? | An Access Permission, on the founder's confirmation, administered by Deal Flow.

## Output Contract

OUTPUT CONTRACT
Fields written to state
Field | Type | Count | Confidence | Notes
assessment.performance.sources | array | 0..n | stated | One system per function
assessment.performance.connections | array | 0..n | observed | Read from integrations.connections[] (owned by Build › Setup): live state and last-refreshed per source
assessment.performance.tabs | array<tab> | 1..n | computed | Generated from the F_04C8 selection
assessment.performance.kpis | array<kpi> | 0..n | observed | Value, period, view, source and refreshed time
assessment.performance.executive | object | 1 | computed | The holistic first tab
assessment.performance.gaps | array | 0..n | stated | Unavailable KPIs with the action that fills each
assessment.performance.shares | array | 0..n | recorded | Recipients, scope, expiry and opens
assessment.performance.estimates | — | never | — | Deliberately absent. Nothing here is estimated.
integrations.* | — | never | — | Read only. Connections are Setup's.

## Quality & Anti-Patterns

QUALITY & ANTI-PATTERNS
What failure looks like
Anti-pattern | Why it fails
A dashboard that hides what it cannot see | It looks complete, which is worse than looking empty.
Missing data drawn as zero | Zero is a measurement. The chart now says something false.
Averaging over only the KPIs that happen to be present | It flatters the venture, silently, every period.
Estimating a figure because the source is not connected | It becomes a fact nobody remembers inventing.
An executive view that is an average of the others | It moves for reasons nobody can name, so nobody acts on it.
A shared report that omits the gaps | The recipient calibrates on a picture the founder knows is partial.
Charts without their period or source | A screenshot with a logo on it.
Interpolating across a gap | It invents precisely the value that mattered most.
A stat where the question was about direction | The level is right and the answer is still wrong.
Requesting write access to a connected system | A reporting layer never needs it, and asking costs the trust.
Inventing a KPI F_04C8 did not select | Two structures diverge immediately and neither is trusted.
Connecting from the report | Connections belong to Setup. Two places making connections produce two sets of credentials and one confused founder.
Sharing to an investor outside a Permission | It cannot be metered or revoked, and the venture loses track of who read what.