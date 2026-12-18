# F_05C_Business_Setup_Integrations

> **Round 2 · 16 December 2026.** Updated by the founding team from the prototype review (Framework and Agent Updates v1.3; Prototype Gap List v2.8); for Fouad's review. Governing product set: Product Story v3.9, Stage Anatomy v3.10, Roster and Orchestration v1.9, Entity and Data Model Brief v5.9, The Product Scope: Round One v5.5, My Product Decisions for the Extended Scope (16 December 2026).
> **Changed in this version:** regional accounting and payment tools (Daftra, Qoyod, Wafeq, Paymob, Fawry), read-only only, each API to be confirmed before its connector (FC19). adds a step map: each method step marked code, single call, agent or person (FC13; X22). citations brought to the current product set (2) (FC9). performance.* paths moved to assessment.performance.* (FC18).
> **Tracked regulatory questions** (Licence Decision Record and Register v1, routed to the Regulatory and Compliance workstream; nothing here changes until it rules): R-31.



## Overview

F_05C — BUSINESS SETUP & INTEGRATIONS
Build › Setup · Venture Development · venture file Section 06 · beside F_04C8 Business Intelligence
PURPOSE
Connect the venture's marketing channels and tools, accounting tools and business intelligence tools, so its data room stays current rather than a frozen copy and reporting becomes a byproduct rather than a task (The Product Scope: Round One v5.5). Record what each connection feeds — the data room, the Performance read, Investor Relations reporting — with refresh and staleness rules, for both product paths.
IDENTITY
Attribute | Value
framework_id | F_05C_SETUP
Owner | Build Agent › Setup sub-agent
Platform stage | Venture Development · then standing
Writes to | integrations.*
Reads | intelligence.tools[] (category, feeds, phase) from F_04C8 · intelligence.kpis[] · product path (F_05B) · investment.data_room scopes
Gate to enter | F_04C8 has handed the tool chain, or the founder asks to connect a tool
Feeds | F_07 Performance read · F_06C data room freshness · F_09 Investor Relations reporting · F_04C8 instrumentation status
Does not run | Never decides what is measured (F_04C8); never holds credentials; never requests write access
THE GOVERNING RULE
THE FOUNDER CONNECTS, READ-ONLY. Every connection is authorised by the founder through the provider, with read-only scopes. The agent receives data, never keys. A disconnected source marks what it fed as stale, never as wrong.
SHEET GUIDE
Sheet | Covers
1 Three Kinds | Marketing, accounting and BI tools: what each kind connects and feeds
2 Connections | The connection record, refresh and staleness
3 Product Paths | How setup differs for an existing product and a venture starting from scratch
Method | Order of work
Elicitation | Where the founder is asked, and what is never asked
Session | The working loop and what each step commits
Decision Rules | How judgements are made
Output Contract | Fields written to state, and who reads them
Quality & Anti-Patterns | What passing and failing look like
Worked Example | One complete example, fictional, in EGP

## 1 Three Kinds

1 · THREE KINDS OF TOOL
What Setup connects, and why each kind matters to the case
KINDS
Kind | Typical tools | Feeds | Why it matters
Marketing channels & tools | Analytics, ad platforms, email platform, social accounts the venture owns, CRM | Performance read (Marketing, Sales tabs) · growth assumptions check | Acquisition evidence for the data room; customer marketing stays Build's
Accounting tools | Accounting software, bank feed, billing; in Egypt and the Gulf, tools ventures use include Daftra, Qoyod and Wafeq for accounting and Paymob and Fawry for payments, each connected only through a read-only API, confirmed before its connector is built (DATA NEEDED: the API check, from the CTO) | Performance read (Executive, Financial) · data room financials · Investor Relations reports | Numbers go stale between first meeting and close without it
BI tools | Product analytics, spreadsheets with an owner, BI platforms | Performance read (Product, Operations, Customer) · intelligence instrumentation | What makes usage and retention evidence exist
Which tool plays which role, and when it is introduced, is decided in F_04C8 sheet 11. A tool ahead of its phase is not connected.

## 2 Connections

2 · CONNECTIONS, REFRESH AND STALENESS
integrations.connections[]
PER CONNECTION
Field | Required | Notes
tool | yes | Named, never a category
category | yes | marketing / accounting / bi
status | yes | proposed / connected / sync_failed / disconnected / not_tracked
scopes | yes | Read-only, listed
feeds | yes | KPI ids (from F_04C8) and destinations: data_room · performance · ir_reporting
last_refresh | yes | Time of the last successful pull
stale_after | yes | From the KPI frequency: daily, weekly, monthly
authorised_by · at | yes | The founder or an admin, through the provider
STALENESS
Event | Effect
Refresh older than stale_after | Every figure it fed is marked stale in the data room and the Performance read; never hidden
Sync failed | Last good value shown with its time; retry offered
Disconnected | What it fed is marked stale, not wrong (FOUNDATION_02 SOFT edge); history kept
Not tracked | A recorded decision, shown as such, never as a gap

## 3 Product Paths

3 · BOTH PRODUCT PATHS
The Product Scope: Round One v5.5
PATHS
Path | What Setup does first | Evidence it makes possible
Existing product | Connect accounting and product analytics immediately — its performance data is its evidence | Usage, retention and growth pulled live into the data room
Starting from scratch | Connect accounting from the first transaction; instrument the beta and landing page | Validation run against the beta; the venture grows into full setup
Transition | When a from-scratch venture ships a real product, it moves to the existing-product path | Handled as a change, not a new framework
WHAT SETUP IS NOT
Not | Because
Operations for its own sake | It is in scope because it keeps the capital-formation record true
A place to estimate missing numbers | Missing is shown as missing
Customer marketing | Build › Tactical plan runs marketing; Setup connects its data

## Method

METHOD
Order of work
STEPS
Step | Action | Output | Rule
1 | Read the tool chain from F_04C8: tool, category, phase, feeds. | — | Only tools whose phase has arrived.
2 | Propose connections, each with read-only scopes and what it will feed. | integrations.connections[] (proposed) | Named tools only.
3 | Founder authorises each through the provider. | status = connected | HUMAN GATE. The agent never holds credentials.
4 | Set refresh and stale_after from each KPI's frequency. | integrations.connections[].stale_after | Faster than the decision is noise.
5 | Confirm the first pull; mark what did not arrive. | status · last_refresh | Missing is a state, never a zero.
6 | Publish feeds to the data room, the Performance read and IR reporting. | feeds[] | By reference; Setup never renders reports.
7 | Standing: watch refresh; mark stale; offer retry or reconnect. | — | Stale is flagged, never hidden.
NEVER
Never | Because
Ask for a password or API key in chat | Connections go through the provider.
Request write access | A reporting connection never needs it.


## Step Map

STEP MAP · ROUND 2 (FOUNDATION_04, Agent Build Standard)
Each method step marked code (rules are enough, run deterministically), single call (one model call), agent (judgement over several steps) or person (a human gate). First classification by the founding team, for the CTO to confirm when the agent is built.
Step | Action | Runs as
1 | Read the tool chain from F_04C8: tool, category, phase, feeds. | agent
2 | Propose connections, each with read-only scopes and what it will feed. | agent
3 | Founder authorises each through the provider. | person
4 | Set refresh and stale_after from each KPI's frequency. | agent
5 | Confirm the first pull; mark what did not arrive. | agent
6 | Publish feeds to the data room, the Performance read and IR reporting. | code
7 | Standing: watch refresh; mark stale; offer retry or reconnect. | agent

## Elicitation

ELICITATION
F_05C · Build › Setup · connections
PAUSE POINTS
After step | What the founder decides | The question asked | Options offered | If they choose otherwise
After step 2 | Which tools to connect | Connecting your accounting and analytics would keep the data room current. Connect now? | Connect · later · not tracked | 'Not tracked' is a recorded decision.
On sync failure | Retry or reconnect | The bank feed has not synced since Monday. Reconnect? | Reconnect · leave stale | Figures stay marked stale.
Source vs model disagree | Which stands | Billing shows EGP 42,000; the model assumed EGP 61,000. Which is right? | Source · investigate | The source stands for the actual; the model is marked stale.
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
For credentials of any kind | The founder authorises through the provider.
To type a figure a connection could supply | That is how the record goes stale.

## Session

SESSION
F_05C · the working session
THE LOOP — REPEATED ONCE PER STEP
# | Stage | Who | What happens
1 | Agent drafts | Agent | The step is produced in full, from state and evidence. Not a summary or an outline — the actual section.
2 | Draft opens in the panel | System | It appears in the right-hand panel marked DRAFT, beside the conversation, so the founder reads the work rather than a description of it.
3 | Agent states what it needs | Agent | One question, what it changes downstream, options with the recommendation named. See the Elicitation sheet.
4 | Founder reviews and responds | Founder | Approve, amend, or ask for a change. An amendment re-drafts the same step; it does not skip forward.
5 | Agent re-drafts if amended | Agent | The panel updates in place. The previous draft is kept and reachable, never overwritten silently.
6 | Approval commits | System | On approval the section is written to state and appears in the venture's record. Until then it exists only as a draft.
WHAT EACH STEP PRODUCES AND WHERE IT LANDS
Step | Draft produced | On approval, commits to
1 Connection plan | Tools, scopes, feeds | integrations.plan · 6.9
2 Connections | Authorised, read-only, with first pull | integrations.connections · 6.9
3 Feeds | What each connection feeds, and staleness | integrations.connections[].feeds · 6.9
APPROVAL RULES
Rule | Reason
Nothing reaches the record unapproved | A founder must be able to open their venture file and know every word in it was seen and accepted.
A draft is visible but clearly marked | Hiding the draft makes the conversation abstract. Presenting it as final makes approval meaningless.
Approval is per step, not per framework | A founder who must approve nine sections at once approves none of them.
Superseded drafts are kept and reachable | The reasoning behind a rejected version is often needed later.
Approval is recorded with who and when | A committed section without provenance is indistinguishable from a generated one.
RE-RUN AND STALENESS
Rule | Reason
Re-running produces a new draft, never an in-place edit | The founder compares old against new and approves the change, rather than discovering it.
A dependency change marks the section stale, it does not rewrite it | FOUNDATION_02 decides what goes stale. Staleness is a flag, not an instruction to act.
A stale section stays visible, marked stale | Removing it hides the fact that the record has drifted.
VENTURE FILE TARGET
Writes to: Section 06 · Tactical Context, sub-section 6.9 Business setup and integrations (beside 6.8 Business intelligence).

## Decision Rules

DECISION RULES
How judgements are made
RULES
Rule | Threshold | Action | Rationale
Read-only | Every scope | Reject write scopes | Reporting never needs write access.
Founder authorises | Every connection | Through the provider only | Credentials belong to the founder.
Phase-appropriate | F_04C8 phase | Do not connect ahead of phase | A stack ahead of the business is a cost.
Stale shown | Refresh older than stale_after | Mark every fed figure stale | A frozen copy presented as current is wrong.
Missing is not zero | No data arrived | Show as missing | Zero is a measurement.
One place connects | Any other framework wanting a connection | Route to Setup | Two places, two credential sets.
Named tools | Every connection | Reject categories | A category cannot be connected.

## Output Contract

OUTPUT CONTRACT
Fields written to state
FIELDS
Field path | Type | Max | Confidence | Notes
integrations.plan | array | — | agent_inferred | Proposed tools with scopes, feeds, phase
integrations.connections | array | — | observed | tool · category · status · scopes · feeds · last_refresh · stale_after · authorised_by
integrations.decisions | array | — | founder_stated | Not-tracked decisions with reason
WHAT THIS FRAMEWORK MAY NOT WRITE
Namespace | Because
intelligence.* | F_04C8 decides what is measured
assessment.performance.* | The Performance read renders
Any credential | Never held by any agent
DOWNSTREAM CONSUMERS
Consumer | Needs
F_07 Performance read | Connections and freshness
F_06C Data Room | Freshness of financial and performance sections
F_09 Investor Relations | Live figures for reports
F_04C8 | Which KPIs now have a source

## Quality & Anti-Patterns

QUALITY BAR & ANTI-PATTERNS
What passing and failing look like
PASS CRITERIA
# | Criterion
1 | Every connection named, categorised, read-only
2 | Every connection authorised by a person through the provider
3 | Refresh and stale_after set per KPI frequency
4 | Missing and stale shown, never zero or hidden
5 | Feeds recorded for data room, Performance read and IR
6 | No connection ahead of its F_04C8 phase
ANTI-PATTERNS
Anti-pattern | Example | Why it fails
Credentials in chat | 'Paste your API key here' | The agent must never hold keys.
A frozen data room | Financials uploaded once in March | Wrong by the close.
Write access | Requesting edit rights to the CRM | Costs trust; never needed.
Zeros for missing | No marketing data shown as 0 leads | Says something false.

## Worked Example

WORKED EXAMPLE
Fictional venture. Figures in EGP. Illustrative of the standard, not a template to copy.
CONNECTIONS
Tool (fictional) | Category | Feeds | Status
Ledgerly accounting | accounting | Revenue, margin, runway → data room, Performance, IR | connected · weekly
Clinic app analytics | bi | Activation, weekly active clinics → Performance | connected · daily
Email platform | marketing | Reminder open rate → Performance | not tracked — founder decision