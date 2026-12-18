# F_06F_Fundraising_Pipeline

> **Round 2 · 16 December 2026.** Updated by the founding team from the prototype review (Framework and Agent Updates v1.3; Prototype Gap List v2.8); for Fouad's review. Governing product set: Product Story v3.9, Stage Anatomy v3.10, Roster and Orchestration v1.9, Entity and Data Model Brief v5.9, The Product Scope: Round One v5.5, My Product Decisions for the Extended Scope (16 December 2026).
> **Changed in this version:** adds a step map: each method step marked code, single call, agent or person (FC13; X22). rewritten to Round 1 and Round 2 (FC6, FC20): the verified-email link replaces any password or credentials; an investor is a Party with a counterparty role; the readiness gate governs Disclose only, read from F_06E's gate table; Aether access for investors removed (no agent answers an outside investor; session 7 change reversed, as Karim confirmed on 12 December 2026); questions reach the founder through "Ask a question to the founder", with Deal Flow drafting; points to PL_03 Investors and Holders Outside the Platform; forecast pointer corrected to sheet 7.
> **Tracked regulatory questions** (Licence Decision Record and Register v1, routed to the Regulatory and Compliance workstream; nothing here changes until it rules): R-17.



## Overview

F_06F — FUNDRAISING PIPELINE
Deal Flow · Capital Formation · venture file Section 11
PURPOSE
Run the raise as it actually behaves. Deals stall, reverse and die. A pipeline that only moves forward is a forecast, not a record. Every movement is captured with its reason attached, so a pass at pre-seed becomes a warm contact at Series A instead of a dead end.
THE GOVERNING RULE
NO STAGE CHANGE WITHOUT A REASON. A deal cannot move, stall or die without a recorded cause. The reason is the asset; the stage is only where it currently sits.
SHEET GUIDE
Sheet | Covers
1 Stages | The nine states a deal can occupy, and the two flags that never replace one
2 Transitions | Which moves are legal, forward and backward, and what each records
3 Investor Record | What is held per investor, and what is never held
4 Re-engagement | How a pass becomes a warm contact at the next round
5 Consent & Lawful Basis | PDPL basis for non-user data subjects and secondary use
6 Permissions | Data room Permissions: what a grant opens, metering and revocation
7 Pipeline Health | What the founder is shown, and what is never forecast
8 Positions & Closing | Two Positions per deal, the four milestones, and the handoff to Investor Relations
9 Communication & Releases | One-to-one only; what Release 2 and 3 add
December 2026 update: Deal Flow is narrowed to this framework. A deal holds two Positions (founder and investor); in Release 1 only the founder's is active. The shared state moves forward only when both Positions confirm and back when either side moves back. The fourth closing milestone is funds received, confirmed by the recipient — QuidQuo never sees the money. Deal Flow grants and meters the Access Permissions that open the data room (sections defined by Build in F_06C), hands the new holder to Investor Relations at the close, and talks one-to-one with a named counterpart only. Investor materials, valuation and the data room are Build's; terms and exit are Deal Terms'.

## 1 Stages

1 · STAGES
Nine states. A deal is always in exactly one — and two flags that never replace a state.
# | State | A deal is here when | To leave it forward, you need
1 | Scouting | A Scouting Contact: identified as a possible fit, not yet contacted, logged with channel provenance (how they were encountered). | A reason they fit, and a route in
2 | Connect | First contact made or warm intro requested | A reply, or a decision to stop
3 | Align | They are engaged and the fit is being tested | Their stated interest in seeing materials
4 | Disclose | Materials shared, data room open | Their questions answered and diligence begun
5 | Negotiate | Terms under discussion | Agreed heads of terms
6 | Commit | Closing: the four milestones — term sheet signed · agreement executed · filing complete · funds received, confirmed by the recipient | All four milestones confirmed
7 | Closed | Funds received, confirmed by the recipient. The ownership event goes to Investor Relations; from here the cap table lives in holdings.*. | — terminal
8 | Passed | The investor declined, with a structured reason and the state they declined at | — terminal, but re-engageable
9 | Withdrawn | The founder declined, with a structured reason and the state at withdrawal | — terminal, but re-engageable
TWO FLAGS — NEITHER IS A STATE
Flag | Set by | Means | Clears when
Stalled | The system, automatically, when a deal has not moved for the stall threshold at its current state | The deal is still exactly where it was. The flag carries how long it has sat there. | The deal moves, or the founder puts it on hold
On hold | A person on the side holding the Position, deliberately, with a reason and a revisit date — usually because either side asked to pause | A live deal parked on purpose. This is what Paused used to mean. | The revisit date, a restart trigger, or a move to Passed or Withdrawn
RULES
Rule | Reason
Readiness gates entry to Disclose | Materials are withheld until the evidence supports sending them. This is the same gate as F_06A.
Stalled is a flag, never a state | A deal six weeks quiet at Align is still at Align. Modelling stall as a state loses where it stalled — the only part worth knowing.
On hold replaces Paused | Most deals that die were never formally killed. On hold names that honestly without losing the stage the deal sat at.
Passed and Withdrawn are separate | An investor declining and a founder declining tell the next round different things. One bucket loses the difference.
Passed and Withdrawn are not failure, they are data | The reason is the thing worth keeping, and the deal stays in the pipeline as the most qualified future list the founder has.
The stall threshold is set per state | Two weeks quiet at Connect is normal; two weeks quiet at Commit is not. Thresholds live in config — open item, calibrate on the first cohort.

## 2 Transitions

2 · TRANSITIONS
Deals move both ways, and every movement is recorded with the same shape
Every movement is a Deal Movement and records: from-state, to-state, which Position moved, who, when, a structured reason from the sets below, and an optional note. There is no direct write to the current state; it is derived from the movements. The agent proposes every movement; a person on the side holding the Position confirms it. Deal state is that side's assertion about reality, not an agent's inference — which is what makes the dataset worth anything.
Move | Legal? | Records
Advance — forward one state | Yes | Who moved it, when, and what evidence triggered it
Advance — skipping a state | Yes, flagged | The skip and why. Usually a warm intro straight to Align or Disclose.
Revert — to any earlier active state | Yes | What surfaced, from the revert set. A deal returning from Negotiate to Align is information.
Pass — to Passed, from any active state | Yes | The investor's structured reason and the state they passed at. A pass at Connect and a pass at Negotiate are different signals.
Withdraw — to Withdrawn, from any active state | Yes | The founder's structured reason and the state at withdrawal
Re-engage — from Passed or Withdrawn to any active state | Yes | Who initiated, what triggered it, and how long the deal sat terminal
Stall / resume — flag set or cleared | Flag only | Duration at state when the threshold was crossed, and what unblocked it. The state does not change.
On hold / release — flag set or cleared | Flag only | The reason, which side asked, the revisit date. The state does not change.
Out of Closed | No | Terminal. A reversal after close is a legal matter, not a pipeline move.
REASON SET · PASSED (the investor declined)
Reason | What it tells you next round
Stage too early | Strong re-engagement candidate. Come back with traction.
Stage too late | Re-approach only for a later fund or vehicle.
Sector outside thesis | Do not re-approach for this venture. Keep for the next one.
Geography outside thesis | As above, unless the venture's markets change.
Cheque size mismatch | Re-approach at a larger or smaller round.
Valuation | Re-engageable when the price or the evidence behind it moves.
Team | Name the gap. It is usually a specific hire, not a verdict on the founders.
Market size | Re-engageable only on new sizing evidence.
Insufficient traction | Time-bound. Re-approach when the traction they named exists.
Competitive concern | Name the competitor. Re-engageable on differentiation evidence.
Fund timing or dry powder | Time-bound. Often the warmest re-engagement there is.
Portfolio conflict | Does not expire while the conflict holds.
No lead investor | Re-engage once a lead is in.
Failed diligence on a specific item | Name the item. It is the most actionable reason in the pipeline.
No reason given | Recorded as such. Never invented.
REASON SET · WITHDRAWN (the founder declined)
Reason | What it tells you
Dilution | The round was sized or priced wrong for this founder
Valuation | The price gap, recorded with both numbers
Terms and governance | Name the term. It recurs.
Strategic misfit | The investor's value-add did not match the venture's need
Better offer received | Re-engageable at the next round
Timing | Time-bound
Investor fit or behaviour | Recorded about the organisation's conduct, never about a person's character
Round oversubscribed | Warmest possible re-engagement next round
REASON SET · REVERT AND RE-ENGAGE
Movement | Reasons
Revert | Diligence finding · information gap · terms disagreement · new party entering · external event
Re-engage | Venture reached the stage they wanted · thesis or fund changed · new traction · warm reintroduction · founder-initiated follow-up
The structured reason is required on every movement. Free text sits beside it, never instead of it — an optional reason field is empty exactly when it matters. Each set is extensible.
TWO POSITIONS
Rule | Release 1 | Release 2
Forward needs both | Only the founder's Position is active; a forward move is the founder's confirmation | Both Positions must confirm a forward move
Back needs one | The founder moves back | Either side moving its own Position back moves the shared state back
Passed is the investor's assertion | The founder records it on the investor's behalf, provenance marked reported | The investor records it
Withdrawn is the founder's | As now | As now

## 3 Investor Record

3 · INVESTOR RECORD
What is held, and what is never held
Field | Required | Notes
organisation | yes | Named
contact_role | yes | Role, not personal detail
thesis_fit | yes | Why they fit this venture, specifically
cheque_range | optional | Where public or stated
stage | yes | One of the nine states
stage_history | yes | Every move with its reason and timestamp
source | yes | How the relationship started
next_action | yes | And who owns it
NEVER HELD
The record must not contain | Because
Personal contact details beyond a work address | Not needed to run a pipeline, and a PDPL liability
Notes on an individual’s character | A pipeline is a record of an organisation’s decisions
Anything said in confidence and marked so | Recording it would breach the relationship it depends on
Inferred financial position of the investor | Speculation stored as fact
In Release 1 an investor is a Party with a counterparty role, held under legitimate interest, without an account. They reach the venture only through the verified-email link (framework PL_03 Investors and Holders Outside the Platform). They hold an Investment Vehicle when they have their own account in Release 2.

## 4 Re-engagement

4 · RE-ENGAGEMENT
A pass now is a warm contact later
This is the reason the pipeline is worth keeping between rounds. Most first-class fundraising software treats a pass as an ending. It is a data point with a shelf life.
Trigger | What it reopens | What the agent drafts
The venture reaches the stage they said was too early | Every Passed deal with reason “stage too early” | A short note naming what changed since
A named diligence failure is cleared | The specific deals that failed on it | A note stating the item and the evidence that clears it
A new round opens above their cheque size | Deals passed on cheque size mismatch | A re-approach at the new size
A pass reason expires | Any deal where the reason was time-bound | A prompt to the founder, not an automatic send
RULES
Rule | Reason
The agent drafts, the founder sends | Same rule as every other outbound artefact
Nothing is re-approached without the original reason attached | Re-approaching blind is how a warm contact becomes a cold one
A reason with no expiry never triggers | “Outside their thesis” does not expire

## 5 Consent & Lawful Basis

5 · CONSENT AND LAWFUL BASIS
PDPL, day one, not deferred
The pipeline holds personal data about people who are not users of the platform — investors, intermediaries and third parties. They never signed our terms. A lawful basis is required before the record exists, not after.
Data subject | Lawful basis | What it permits
Founder and team, platform users | Contract | Everything needed to deliver the service
Investor contacts, non-users | Legitimate interest, balanced and recorded | Holding a work contact and a record of business dealings
Third parties named in diligence | Legitimate interest, minimised | Only what the diligence item requires
Any secondary use, including platform improvement | Separate, explicit, opt-in | Nothing until it is given. Never bundled into the terms.
RULES
Rule | Reason
The PDPC processing licence is a prerequisite, not a task | Operating without it is unlawful, not merely untidy
Secondary use is never bundled into the main terms | Bundled consent is not consent under the PDPL
Cross-border transfer needs its own recorded basis | Where the data leaves Egypt, the basis travels with it
A refusal is honoured without degrading the service | Consent that costs the user something is not freely given

## 6 Permissions

6 · PERMISSIONS
Per investor, per scope, metered and revocable — an Access Permission
Access is an Access Permission: granted by the founder on confirmation, to a named grantee, for a scope and a purpose, with an expiry, recorded in access.permissions[] and metered. Build defines the sections and scopes (F_06C Data Room); Deal Flow grants and administers them. Everything shared is part of the data room; "Business Context" is the four context sections, not a separate thing.
Section | Contains | Typical stage
Teaser | One page. The shape of it in thirty seconds. | Connect
Pitch deck | The full investment case | Align
Information memo | The detailed case, ranked risks first | Disclose
Business context | Market, strategic, tactical and financial context | Disclose
Performance | Live KPIs from connected systems, by function | Disclose
Valuation | Method, range and the assumptions under it | Disclose
Venture scoring | The assessment, every element with its evidence | Disclose
Cap table | Current holders and dilution | Negotiate
Investment terms | What is offered, and on what conditions — from Deal Terms (F_06H Terms & Conversion) | Negotiate
Exit strategy | Named acquirers, routes and founder intent — from Deal Terms (F_06G) | Commit
NO AGENT ANSWERS AN OUTSIDE INVESTOR
An investor outside the platform never talks to the founder's Aether or to any agent (decided 12 December 2026; D6). The verified-email link carries a notice of who holds the data and why, and an "Ask a question to the founder" control. The question reaches the founder; Deal Flow drafts an answer from the granted sections; the founder edits and sends it. The full procedure is PL_03 Investors and Holders Outside the Platform.
Rule | Reason
No agent answers an outside investor | An agent speaking for the venture to a counterparty creates commitments the founder has to unwind, and makes QuidQuo a party to the relationship
Deal Flow drafts, the founder sends | Same rule as every other outbound artefact
The answer draws only on granted sections | A draft that reaches beyond the Permission would widen access silently
Every question and answer is logged and visible to the founder | The founder should be able to read what their venture was asked
ACTIVATION
Control | Behaviour
Section toggles | Editable only while access is off. Changing what is shared on a live link is not permitted.
Activate access | Requires at least one section. Sends a verified-email link to the named investor; no password and no credentials.
Deactivate access | The link stops resolving immediately. The record of what was shared is kept.
Stage guidance | Each stage states what it supports, and selecting ahead of it is allowed but recorded.
THE PERMISSION RECORD
Field | Required | Notes
grantee | yes | The named investor organisation and contact role
scope | yes | The F_06C scope (Overview, Full, Deep) or named sections
purpose | yes | Why it is granted, e.g. diligence for this round
granted_at · expires_at | yes | Default expiry thirty days; renewal is a new confirmation
metered_reads | yes | Every open counted against the grantee
status | yes | active / revoked. Revoking stops reads at once and marks dependent work in flight (FOUNDATION_02).

## 7 Pipeline Health

7 · PIPELINE HEALTH
What is shown, and what is never forecast
Shown | Meaning
Count by stage | Where the raise actually is
Committed against target | The only number that matters
Days in current stage | Stalling is the earliest signal a deal is dying
Backward moves this period | A leading indicator nobody else tracks
Passed and withdrawn, by reason | What the market is telling you, aggregated
Re-engageable count | What the last round left behind
Milestones confirmed | Per deal at Commit, which of the four are done — funds received only once the recipient confirms
Active Permissions | Who can read what, until when, and how much they have read
NEVER SHOWN
Not shown | Because
A probability-weighted close forecast | It converts hope into a number and founders plan against it
An expected close date per deal | Investors do not commit to timelines, and pretending they do misleads
A conversion rate from a sample this small | Eleven investors is not a funnel

## 8 Positions & Closing

8 · POSITIONS AND CLOSING
The deal model, the four milestones, and the handoff at the close
WHAT A DEAL HOLDS
Element | Means
Venture and counterparty | One venture, one counterparty: a Party in Release 1, an Investment Vehicle from Release 2
Two Positions | Each side's own view of where the deal stands. The shared state is derived from both.
Shared state | One of the nine states. Changes only through a Deal Movement.
Flags | Stalled (automatic) and On hold (set by a person on the side holding the Position), each with how long it has applied
Four milestones | Term sheet signed · agreement executed · filing complete · funds received
Follow-on marker | Where the deal is a follow-on, the originating holding (handed back by Investor Relations)
THE FOUR MILESTONES
# | Milestone | Confirmed by | Rule
1 | Term sheet signed | Both parties, document attached | Terms come from Deal Terms; Deal Flow records only that it is signed
2 | Agreement executed | Both parties, document attached | —
3 | Filing complete | The founder, with the filing reference | —
4 | Funds received | The recipient — the venture — never the sender and never QuidQuo | QuidQuo never sees or holds the money. Only this milestone closes the deal.
AT THE CLOSE
Step | Who | What
Close recorded | Deal Flow, on the recipient's confirmation | The deal moves to Closed. pipeline.* keeps the history.
Ownership event | Deal Flow → Investor Relations (named handoff 4) | The new holder and the ownership event. Investor Relations builds holdings.* from it.
Cap table moves | Investor Relations | From the first close, holdings.* is the cap table; legal.cap_table (formation) reads from it
Follow-on | Investor Relations → Deal Flow | A holder's follow-on interest opens a new deal with the follow-on marker

## 9 Communication & Releases

9 · COMMUNICATION AND RELEASES
One-to-one only; what later releases add to this framework
THREE WAYS OF COMMUNICATING, NO OVERLAP
Senior | Talks to | Never
Deal Flow (this framework) | A specific counterpart in a deal, one to one | Broadcasts, publishes or sends
Investor Relations | People who already hold | Prospects
Presence | Everyone who does not hold yet | A named counterpart in a live deal
RULES
Rule | Reason
Every message is to a named counterpart | A message to many is Presence's, and carries different rules
The agent drafts; the founder sends | No exception. Deal Flow never contacts anyone.
Numbers are read, never restated | Valuation, terms and materials come from Build and Deal Terms by reference
LATER RELEASES
Release | Adds
R2 | The investor's Position becomes active; investors assert Passed themselves; investor-side reverse paths (an investor moving its own Position back)
R3 | Room hooks: Deal Flow exchanges within its principal's disclosure policy inside a room; matchmaking runs as a flat-fee kit
R4 | Secondary sales are not deals: they run on a Transfer request or Tender offer, with Deal Flow managing the process

## Method

METHOD
Order of work
# | Step | Who | Notes
1 | Establish the lawful basis | Agent | Before any investor record exists. See sheet 5.
2 | Build the investor long list as Scouting Contacts | Agent | Named organisations with a stated thesis fit and channel provenance. The readiness gate does not govern the long list.
3 | Check the readiness gate before any deal enters Disclose | Agent | The gate governs Disclose only, and is read from the single gate table in F_06E.
4 | Founder confirms who to approach | FOUNDER | Human gate. The agent never contacts anyone.
5 | Track every movement with its reason | Agent | Each a Deal Movement on the founder's Position: forward, backward, passed (reported) and withdrawn alike, with stall and on-hold flags.
6 | Surface stalls and backward moves | Agent | The earliest signals a deal is dying.
7 | Maintain the re-engagement set | Agent | A pass with a reason has a shelf life.
8 | Grant, meter and revoke Access Permissions on the founder's confirmation | Agent · FOUNDER | Scopes come from F_06C. Every grant has a grantee, purpose and expiry.
9 | Track the four milestones at Commit | Agent | Funds received only on the recipient's confirmation.
10 | At the close, hand the ownership event and new holder to Investor Relations | Agent | Named handoff 4. Deal Flow keeps the history; IR owns holdings.


## Step Map

STEP MAP · ROUND 2 (FOUNDATION_04, Agent Build Standard)
Each method step marked code (rules are enough, run deterministically), single call (one model call), agent (judgement over several steps) or person (a human gate). First classification by the founding team, for the CTO to confirm when the agent is built.
Step | Action | Runs as
1 | Establish the lawful basis | agent
2 | Build the investor long list as Scouting Contacts | agent
3 | Check the readiness gate before any deal enters Disclose | code
4 | Founder confirms who to approach | person
5 | Track every movement with its reason | agent
6 | Surface stalls and backward moves | agent
7 | Maintain the re-engagement set | agent
8 | Grant, meter and revoke Access Permissions on the founder's confirmation | code
9 | Track the four milestones at Commit | code
10 | At the close, hand the ownership event and new holder to Investor Relations | agent

## Elicitation

ELICITATION
F_06F · where the founder is asked
The research is the agent’s. Who to approach and what to send are the founder’s, always.
After step | What the founder decides | The question asked | Options | If they choose otherwise
Long list built | Who to approach | These organisations fit your thesis. Which do you want to approach, and in what order? | Approve all · select · reorder | A named exclusion is recorded with its reason, and never re-suggested.
Materials ready | Whether to send | Deal is ready to move to Disclose. Send the materials? | Send · hold · amend first | HUMAN GATE. The agent drafts; it never sends.
A pass received | How to record it | They passed. What reason did they give? | A reason from the Passed set · no reason given | “No reason given” is recorded as such and never inferred.
Re-engagement triggered | Whether to re-approach | Their reason was “too early” and that has changed. Re-approach? | Draft a note · not yet · never again | Never again removes them permanently, with the reason kept.
Access requested | Whether to grant a Permission | They asked for the financial model. Grant Tier 2 to them for thirty days? | Grant · narrower scope · not yet | Nothing is shared without this confirmation. The grant is recorded and metered.
At milestone 4 | Whether funds have arrived | Has the money reached the venture's account? | Received · not yet | Only the recipient confirms. The deal does not close on the sender's word.
RULES
Rule | Reason
The agent asks only what is the founder's to decide | Selection, scope, price, risk appetite and trade-offs are founder decisions. Anything the agent can determine from evidence, it determines.
One question per pause | A pause carrying three questions gets one answer and two silent defaults.
Every question states what it changes downstream | A founder cannot weigh a decision whose consequence is hidden from them.
Options are real, and the recommended one is named | Presenting a recommendation as a neutral menu is a way of avoiding responsibility for it.
A choice against the recommendation is recorded, not argued | Once. The reasoning is already written down. The founder may know something the evidence does not carry.
The agent does not advance past an unanswered pause | A default taken silently becomes an assumption nobody remembers making.
Every answer is written to state with who gave it and when | A decision without provenance is indistinguishable from a guess later.
The agent never initiates contact | It drafts. The founder sends. No exception.
A reason is asked for, never assumed | An invented pass reason poisons the re-engagement set.
NEVER ASKED
The agent must not ask | Because
Anything already in state | Re-asking signals the agent did not read the file, and invites an inconsistent second answer.
Anything a connected channel or uploaded document already answers | A fact from a source outranks a fact from memory.
A question whose answer the agent will override anyway | Asking for form and then ignoring the answer is worse than not asking.
For a number the framework is meant to compute | If the agent asks the founder for the market size, the framework has failed.
How likely the founder thinks a deal is to close | It produces a forecast, and founders plan against forecasts.
Personal information about an investor contact | A pipeline records organisations and their decisions.

## Session

SESSION
F_06F · the working session
The pipeline is long-lived rather than drafted once. The session establishes it; after that the founder works it directly and the agent maintains the record.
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
1 Lawful basis | The recorded basis per data-subject class | pipeline.basis · 11.9
2 Investor long list | Named organisations with thesis fit | pipeline.investors · 11.9
3 Stage board | The nine-state board, populated, with stall and on-hold flags | pipeline.board · 11.9
4 Re-engagement set | Prior passes with reasons and triggers | pipeline.reengage · 11.9
5 Permissions | Active grants with scope, expiry and reads | access.permissions[] · 11.9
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
Writes to: Section 11 · Investment Assets, sub-section 11.9 Fundraising Pipeline

## Decision Rules

DECISION RULES
How judgements are made
Decision | Rule
Can a deal enter Disclose? | Only if the readiness gate is clear. The gate is computed, not negotiated.
Is a stage move legal? | Any move except out of Closed, provided a reason is recorded.
Is a deal dead, stalled or on hold? | Stalled — a flag on its current state — unless a side has said it has stopped, which makes it Passed or Withdrawn. On hold only when a person parks it deliberately. Silence is a stall, not a death.
Who moves a deal? | The agent proposes; a person on the side holding the Position confirms. No movement is written on inference, and the state is never written directly.
Can stall be a state? | No. It is a flag with a duration. A deal at Align for six weeks is still at Align.
Is a pass re-engageable? | Only if its reason is time-bound. Thesis mismatch never expires.
Can the agent contact anyone? | No. Never. It drafts and the founder sends.
Can a record exist without a lawful basis? | No. The basis precedes the record.
Does the shared state move forward? | Only when both Positions confirm. In Release 1 the founder's Position is the only active one.
Does it move back? | When either side moves its own Position back.
When is a deal closed? | When funds received is confirmed by the recipient. Never on the sender's word, never by QuidQuo.
Who sees the data room? | Only a grantee holding an active Access Permission, within its scope, until it expires or is revoked.
Who gets the deal after the close? | Investor Relations, through the ownership event. Follow-on interest comes back as a new deal.
Can Deal Flow message several investors at once? | No. One-to-one with a named counterpart only.
Can an investor talk to the founder's Aether? | No. No agent answers an outside investor. The investor asks the founder through the verified-email link; Deal Flow drafts, the founder sends.

## Output Contract

OUTPUT CONTRACT
Fields written to state
Field | Type | Count | Confidence | Notes
pipeline.basis | object | — | stated | Lawful basis per data-subject class
pipeline.investors | array | 0..n | researched | Named organisations only
pipeline.board | array<deal> | 0..n | recorded | State plus full movement history · stalled and on_hold flags
pipeline.scouting_contacts | array | 0..n | researched | Prospective counterparties with channel provenance
pipeline.deals[].positions | object | 1 | recorded | {founder, investor}. R1: founder active. Forward needs both; back needs one.
pipeline.deals[].movements | array | 0..n | recorded | Every Deal Movement; the state is derived from these
pipeline.deals[].milestones | array | 4 | recorded | The fourth is funds_received, confirmed by the recipient
access.permissions[] | array | 0..n | recorded | Grantee, scope, purpose, granted_at, expires_at, metered_reads, status. Granted on the founder's confirmation.
pipeline.reengage | array | 0..n | derived | Prior passes with expiry-bearing reasons
pipeline.health | object | — | computed | Counts, committed vs target, stalls, backward moves
pipeline.forecast | — | never | — | Deliberately absent. See sheet 7.

## Quality & Anti-Patterns

QUALITY & ANTI-PATTERNS
What failure looks like
Anti-pattern | Why it fails
A pipeline that only moves forward | It is a forecast wearing a pipeline’s clothes. Real deals reverse.
Marking a silent deal as Passed or Withdrawn | Most deals that die were never killed. Stalled is the honest reading — a flag on the state it sat at.
Stalled or paused as a state | Loses where the deal stalled, which is the only part worth knowing.
Folding an investor pass into Withdrawn | Mixes the investor's decision with the founder's, and the pass-reason dataset loses its meaning.
Inventing a pass reason | It poisons the re-engagement set, which is the pipeline’s main asset.
A probability-weighted close number | Founders plan against it, and it is fiction at this sample size.
Holding an investor record with no lawful basis | Unlawful under the PDPL, and the licence does not cover it.
Bundling secondary-use consent into the terms | Bundled consent is not consent.
The agent contacting an investor | It converts a drafting tool into a party to the relationship.
Re-approaching without the original reason | A warm contact becomes a cold one in one message.
Writing the state directly | The state is derived from movements. A direct write leaves no reason behind it.
Closing on a wire confirmation from the sender | Only the recipient confirms funds received.
Sharing outside a Permission | It cannot be metered, expired or revoked.
Emailing several investors at once | That is Presence's job and a different set of rules. Deal Flow is one-to-one.
Keeping the holder after the close | Investor Relations owns holders. Deal Flow hands over at funds received.