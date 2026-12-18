# F_09_Investor_Relations

> **Round 2 · 16 December 2026.** Updated by the founding team from the prototype review (Framework and Agent Updates v1.3; Prototype Gap List v2.8); for Fouad's review. Governing product set: Product Story v3.9, Stage Anatomy v3.10, Roster and Orchestration v1.9, Entity and Data Model Brief v5.9, The Product Scope: Round One v5.5, My Product Decisions for the Extended Scope (16 December 2026).
> **Changed in this version:** adds a step map: each method step marked code, single call, agent or person (FC13; X22). performance.* paths moved to assessment.performance.* (FC18). updates are fed by Aether's monthly recap and the year in review, carry the 2026 investor lens with source and confidence on every figure, and go to holders only; holders outside the platform are reached by the verified-email link and ask through the founder (PL_03); citation updated (FC12, FC20, FC9).
> **Tracked regulatory questions** (Licence Decision Record and Register v1, routed to the Regulatory and Compliance workstream; nothing here changes until it rules): R-21.



## Overview

F_09 — INVESTOR RELATIONS
Investor Relations · Investor Relations (Stage 7) · venture file Section 13
PURPOSE
Run the relationships after the close. Keep holdings as timestamped ownership events and compute the cap table from them, including employees with equity and holders of agreements and notes before conversion. Draft updates on a cadence; answer information requests from material already shared; record governance actions; correct by compensating event, never by edit; and hand back to Deal Flow when a holder shows interest in a follow-on. Reporting to limited partners is a separate investor framework (F_09B).
IDENTITY
Attribute | Value
framework_id | F_09_IR
Owner | Investor Relations Agent
Platform stage | Investor Relations (Stage 7) · live in Release 1; founders record their own closed rounds
Writes to | holdings.*
Reads | pipeline.deals[] (closed) · terms.* (agreed) · legal.cap_table (formation) · integrations feeds · assessment.performance.* · access.permissions[]
Gate to enter | A deal reaches Closed (funds received, confirmed by the recipient) and Aether hands it from Deal Flow — or the founder records an earlier closed round
Feeds | legal.cap_table (reads from holdings after the first close) · terms.ownership_model · Deal Flow (follow-on interest) · F_06C cap table section
Does not do | No fund accounting, capital calls or distributions
THE GOVERNING RULE
OWNERSHIP IS A HISTORY, NOT A BALANCE. Every change in ownership is an event with its date and terms. The cap table is computed from events. A register error is corrected by a compensating event, never an edit.
SHEET GUIDE
Sheet | Covers
1 Holdings | Ownership events, the cap table, and who counts as a holder
2 Updates & Requests | Updates and cadence, information requests, deteriorating relationships
3 Governance | Governance actions and how they are formalised
Method | Order of work
Elicitation | Where the founder is asked, and what is never asked
Session | The working loop and what each step commits
Decision Rules | How judgements are made
Output Contract | Fields written to state, and who reads them
Quality & Anti-Patterns | What passing and failing look like
Worked Example | One complete example, fictional, in EGP

## 1 Holdings

1 · HOLDINGS AND THE CAP TABLE
Events are the truth; the cap table is computed
OWNERSHIP EVENT
Field | Required | Notes
event_id · date | yes | Timestamped
kind | yes | issue · transfer · conversion · grant · vest · exercise · buyback · write-down · compensating
holder | yes | A Party: investor, founder, employee with equity, holder of an agreement or note
instrument · class | yes | Ordinary, preferred, option, SAFE, note
quantity · price · terms_ref | yes | terms_ref points to terms.* for the agreed terms
source | yes | The deal, document or decision that caused it
corrects | compensating only | The event it corrects, and why
WHO IS A HOLDER
Holder | Why included
Investors | The obvious case
Founders | Their shares, vesting and any transfers
Employees with equity | Options and grants; the origin of secondaries in Release 4
Holders before conversion | SAFE and note holders are holders before they convert
From the first close, holdings.cap_table is the cap table and legal.cap_table reads from it. Before then, the formation cap table lives in legal (F_04C6).

## 2 Updates & Requests

2 · UPDATES AND REQUESTS
Talking to people who already hold
UPDATES
Field | Required | Notes
cadence | yes | As agreed in information rights (terms.*), or set by the founder
content | yes | Drafted from the record, fed by Aether's monthly recap: performance on the 2026 investor lens for the venture's stage (F_07), milestones, runway in USD with its downside case, asks
sources | yes | Live figures through Setup integrations; stale figures marked; every figure with its source and confidence
audience | yes | Holders only, never prospects. In Release 1 a holder outside the platform receives it through the verified-email link, with its notice, and replies through "Ask a question to the founder" (PL_03); no agent answers them.
released_by · at | yes | Every update is escalated and released by a person
sealed | platform | Updates that leave the team carry the Seal; no agent words it
version | yes | Corrections versioned, never overwritten
INFORMATION REQUESTS
Request | Handling
Answerable from material already shared | Answer, citing the shared material
Needs material not yet shared | Escalate: sharing needs the founder and a Permission
From a holder outside the platform | Arrives through "Ask a question to the founder" on the verified-email link; Investor Relations drafts, the founder sends (PL_03)
Unresolved | Tracked to resolution with dates
RELATIONSHIP
Signal | Recorded as
Missed reporting cycle | Caught up, never skipped
A disengaged holder | A signal about the next round, captured as carefully as a pass
Follow-on interest | Handed back to Deal Flow as a new deal with the follow-on marker

## 3 Governance

3 · GOVERNANCE ACTIONS
Approvals, consents and votes with holders
PER ACTION
Field | Required | Notes
action | yes | approval · consent · vote
matter | yes | What is being decided
holders_asked | yes | Who, by class
result | yes | With each response recorded
escalated_to | yes | Every governance action is escalated and confirmed
formalised_outside | yes | Until counsel confirms an action on QuidQuo binds the company, each is also formalised outside it
From Release 3 this runs through the Shareholder room; from Release 4 the register, right of first refusal and tender administration are added (with F_14).

## Method

METHOD
Order of work
STEPS
Step | Action | Output | Rule
1 | Take the close from Deal Flow: the ownership event and the new holder. | holdings.events[] | Or record an earlier round the founder closed.
2 | Compute the cap table from events. | holdings.cap_table | ENGINE. Never edited directly.
3 | Set the reporting cadence from information rights. | holdings.cadence | From terms.*, or the founder.
4 | Draft each update from the monthly recap, the record and live figures. | holdings.updates[] (draft) | Stale figures marked. The year in review feeds the annual update.
5 | Escalate; a person releases. | holdings.updates[].released_by | HUMAN GATE.
6 | Answer requests from material already shared; escalate the rest. | holdings.requests[] | Never share new material on its own.
7 | Record governance actions; escalate each. | holdings.governance_actions[] | Formalised outside too, until counsel confirms.
8 | Correct errors by compensating event. | holdings.events[] | Never edit history.
9 | Hand follow-on interest back to Deal Flow. | — | FOUNDATION_02 NOTIFY.
NEVER
Never | Because
Edit an ownership event | History must reconstruct any point in time.
Talk to prospects | Presence and Deal Flow do.


## Step Map

STEP MAP · ROUND 2 (FOUNDATION_04, Agent Build Standard)
Each method step marked code (rules are enough, run deterministically), single call (one model call), agent (judgement over several steps) or person (a human gate). First classification by the founding team, for the CTO to confirm when the agent is built.
Step | Action | Runs as
1 | Take the close from Deal Flow: the ownership event and the new holder. | agent
2 | Compute the cap table from events. | code
3 | Set the reporting cadence from information rights. | code
4 | Draft each update from the monthly recap, the record and live figures. | single call
5 | Escalate; a person releases. | person
6 | Answer requests from material already shared; escalate the rest. | agent
7 | Record governance actions; escalate each. | code
8 | Correct errors by compensating event. | agent
9 | Hand follow-on interest back to Deal Flow. | code

## Elicitation

ELICITATION
F_09 · Investor Relations · after the close
PAUSE POINTS
After step | What the founder decides | The question asked | Options offered | If they choose otherwise
After step 4 | Whether to release the update | Here is the quarterly update, figures from your accounting as of Sunday. Release it to your four holders? | Release · amend · hold | Nothing leaves without this confirmation.
On a request for unshared material | Whether to share it | A holder asked for the customer list. It has not been shared. Share it under a Permission? | Share · decline | Declining is recorded; the holder is told plainly.
On a governance action | Whether to put it to holders | Issuing the new option pool needs holder consent. Ask them? | Ask · hold | Also formalised outside QuidQuo.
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
For a cap table number the events already produce | Computed, never typed.

## Session

SESSION
F_09 · the working session
Standing work, run at a different pace from the raise. The session sets the holdings and cadence; after that updates and requests flow.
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
1 Holdings | Events and the computed cap table | holdings.events · cap_table · 13.1
2 Updates | Drafts and releases on cadence | holdings.updates · 13.2
3 Governance | Actions with responses | holdings.governance_actions · 13.3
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
Writes to: Section 13 · Investor Relations — 13.1 Holdings and cap table, 13.2 Updates and requests, 13.3 Governance actions. The cap table also renders in F_06C's ownership section.

## Decision Rules

DECISION RULES
How judgements are made
RULES
Rule | Threshold | Action | Rationale
Events, not balances | Every ownership change | Record as an event | A balance cannot reconstruct a history.
Compensating corrections | A register error | New compensating event | Edits destroy the audit trail.
Computed cap table | holdings.cap_table | ENGINE only | Highest-stakes numbers.
Every release escalates | Updates, reports, corrections | A person releases | Roster and Orchestration v1.9.
Shared material only | Information requests | Escalate anything not already shared | Sharing is the founder's decision.
Governance formalised outside | Every action | Until counsel confirms binding | Entity Brief 2.10.
Holders only | Audience | Never prospects | Three ways of communicating.
No fund mechanics | Capital calls, distributions | Out of scope | Reports only on the investor side.

## Output Contract

OUTPUT CONTRACT
Fields written to state
FIELDS
Field path | Type | Max | Confidence | Notes
holdings.events | array | — | recorded | Ownership events; compensating events reference what they correct
holdings.cap_table | array | — | computed ‡ | From events, after the first close
holdings.cadence | object | — | founder_confirmed | From information rights
holdings.updates | array | — | released | Versioned; released_by; sealed by the platform
holdings.requests | array | — | recorded | Request, source material, status
holdings.governance_actions | array | — | recorded | Each escalated and confirmed; formalised outside
WHAT THIS FRAMEWORK MAY NOT WRITE
Namespace | Because
pipeline.* | Deal Flow's; follow-ons are handed back
terms.* | Deal Terms'; read only
audience.* | Presence's
DOWNSTREAM CONSUMERS
Consumer | Needs
legal.cap_table · F_06C | The cap table after the first close
Deal Terms | Current ownership for modelling
Deal Flow | Follow-on interest
Holders | Released updates under a Permission

## Quality & Anti-Patterns

QUALITY BAR & ANTI-PATTERNS
What passing and failing look like
PASS CRITERIA
# | Criterion
1 | Every ownership change recorded as an event
2 | Cap table computed from events
3 | Employees and pre-conversion holders included
4 | Every update released by a person; corrections versioned
5 | Requests answered only from shared material
6 | Governance actions escalated and formalised outside
7 | Follow-on interest handed back to Deal Flow
ANTI-PATTERNS
Anti-pattern | Example | Why it fails
Editing the register | Fixing a share count in place | History can no longer be trusted.
Investors only | Leaving option holders off | Breaks the cap table and Release 4.
Skipping a missed cycle | Next quarter's update ignores the last | Holders notice; trust falls.
Answering with new material | Sending the customer list on request | Sharing is the founder's decision.

## Worked Example

WORKED EXAMPLE
Fictional venture. Figures in EGP. Illustrative of the standard, not a template to copy.
EVENTS (fictional)
Date | Event | Holder | Effect
2026-03-02 | Issue — seed, EGP 12m at EGP 60m pre | Angel syndicate | 16.7% post
2026-04-10 | Compensating — share count error | Angel syndicate | Corrects 03-02 by −1,200 shares
2026-06-30 | Grant — options | Senior engineer | 0.8% fully diluted