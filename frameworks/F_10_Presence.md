# F_10_Presence

> **Round 2 · 16 December 2026.** Updated by the founding team from the prototype review (Framework and Agent Updates v1.3; Prototype Gap List v2.8); for Fouad's review. Governing product set: Product Story v3.9, Stage Anatomy v3.10, Roster and Orchestration v1.9, Entity and Data Model Brief v5.9, The Product Scope: Round One v5.5, My Product Decisions for the Extended Scope (16 December 2026).
> **Changed in this version:** adds a step map: each method step marked code, single call, agent or person (FC13; X22). citations brought to the current product set (2) (FC9). "Release 1, small" corrected to Release 1 (Presence is full in Release 1); publishing defined as a write ability that asks first (PL_10); feed visibility bound to the founder's Permission (FC22; FC8).
> **Tracked regulatory questions** (Licence Decision Record and Register v1, routed to the Regulatory and Compliance workstream; nothing here changes until it rules): R-06, R-20.



## Overview

F_10 — PRESENCE
Presence · across stages · venture file Section 15 · Release 1
PURPOSE
Build credibility with everyone who does not hold yet — investors, future team members and the ecosystem. Draft from work the venture has already produced, learn the founder's voice, and publish only founder-released copy under a Permission. Claims link to the record as 'evidence on record', never 'verified by QuidQuo'. Link audience to contact to outcome. Never promote the raise until the legal review says what is allowed.
IDENTITY
Attribute | Value
framework_id | F_10_PRESENCE
Owner | Presence Agent
Platform stage | Across stages: the venture's public page, items in other users' feeds, an editorial rhythm in the Command Centre
Writes to | audience.*
Reads | The venture profile · milestones · released investor updates · brand.communication (voice set in F_04C1/F_05A) · watch.items (gatherings, mentions)
Gate to enter | A venture profile exists and the founder sets an editorial rhythm
Feeds | The public page · Scouting Contacts to Deal Flow (contacts after gatherings) · media mentions linked to the record
Release 1 scope | Drafts from work already done; publishes to the founder's own channels once the founder confirms; a public founder letter adapted from investor updates; contacts after gatherings; mentions linked
THE GOVERNING RULE
NOTHING LEAVES WITHOUT THE FOUNDER. Every post, message and invitation is escalated before it leaves the platform. What is published is a founder-released copy governed by a Permission; the record stays private by default.
SHEET GUIDE
Sheet | Covers
1 Drafting & Voice | Drafting from the record and modelling the founder's voice
2 Publishing & Claims | Release, Permissions, claims linked to evidence, and the raise
3 Audience & Outcomes | Contacts after gatherings, mentions, and the audience-to-outcome link
Method | Order of work
Elicitation | Where the founder is asked, and what is never asked
Session | The working loop and what each step commits
Decision Rules | How judgements are made
Output Contract | Fields written to state, and who reads them
Quality & Anti-Patterns | What passing and failing look like
Worked Example | One complete example, fictional, in EGP

## 1 Drafting & Voice

1 · DRAFTING AND VOICE
From work already done, in the voice the founder and the brand set
DRAFT FROM
Source | Use
Venture profile | What the venture is and does
Milestones | What changed, with the evidence
Released investor updates | A public founder letter, adapted — never the update itself
Market point of view | From watch items the founder acted on
VOICE
Rule | Reason
The voice comes from brand.communication (F_04C1, F_05A) | Presence publishes in it; it never redefines it
Voice is learned from the founder's edits | Every edit to a draft is a signal
Content drafting is shared with Build › Brand | One specialty; content belongs to the venture record
Customer marketing is outside Presence's remit (F_04C4). The venture's marketing data arrives here only as evidence.

## 2 Publishing & Claims

2 · PUBLISHING AND CLAIMS
Founder-released copy, evidence on record
PER PUBLISHED ITEM
Field | Required | Notes
item | yes | Post, page section, letter, invitation
channel | yes | The venture's public page or a channel the venture owns
released_by · at | yes | A person, every time
permission | yes | The Permission governing the public copy
claims[] | where present | Each claim linked to evidence on the record, with origin own material or public
status | yes | published / withdrawn
CLAIMS
Rule | Reason
Say 'evidence on record' and link to it | Never 'verified by QuidQuo'
Documents released carry the Seal, issued by the platform | Presence never words a Seal
Any claim linking to evidence is escalated | Roster and Orchestration v1.9
Engagement is never evidence of quality | It is an audience signal
THE RAISE
Rule | Reason
No raise promotion until the legal review says what is allowed | Release 3 at the earliest, and only if the review allows it
Anything that mentions the raise is escalated | Even indirectly

## 3 Audience & Outcomes

3 · AUDIENCE AND OUTCOMES
What comes back from outside the platform
RECORDS
Record | Holds | Notes
Contact | Who, where they came from (gathering, channel) | Becomes a Scouting Contact for Deal Flow where relevant; third-party data minimised
Media mention | Source, date, link | Spotted by Market; linked to the record here
Channel result | Results for accounts the venture owns, within each platform's permissions | Audience signal only
Outcome | The link from audience to contact to deal, hire or partner | What makes Presence measurable
REVERSE PATHS
Event | Handling
Founder withdraws an item | Public copy removed; the record of what was published and when is kept
A contact asks to be removed | Honoured
A channel is disconnected | Results stop; history kept
The founder narrows what may be drafted from | Applied at once

## Method

METHOD
Order of work
STEPS
Step | Action | Output | Rule
1 | Set the editorial rhythm with the founder. | audience.rhythm | The founder sets it.
2 | Draft from the record in the brand voice. | audience.drafts[] | Only from work already done.
3 | Link each claim to evidence on the record. | claims[] | 'Evidence on record', never 'verified'.
4 | Escalate; the founder releases. | audience.published[] | HUMAN GATE, every item. Publishing is a write ability that asks first (PL_10): one scoped credential per run, and the founder's confirmation recorded before the post leaves.
5 | Capture contacts after gatherings with provenance. | audience.contacts[] | Third-party data minimised.
6 | Link mentions and channel results to the record. | audience.outcomes[] | Audience signal, never evidence.
NEVER
Never | Because
Promote the raise | Not until the legal review allows it.
Run customer marketing | Build › Tactical plan's.


## Step Map

STEP MAP · ROUND 2 (FOUNDATION_04, Agent Build Standard)
Each method step marked code (rules are enough, run deterministically), single call (one model call), agent (judgement over several steps) or person (a human gate). First classification by the founding team, for the CTO to confirm when the agent is built.
Step | Action | Runs as
1 | Set the editorial rhythm with the founder. | code
2 | Draft from the record in the brand voice. | single call
3 | Link each claim to evidence on the record. | agent
4 | Escalate; the founder releases. | person
5 | Capture contacts after gatherings with provenance. | agent
6 | Link mentions and channel results to the record. | agent

## Elicitation

ELICITATION
F_10 · Presence · the public voice
PAUSE POINTS
After step | What the founder decides | The question asked | Options offered | If they choose otherwise
After step 3 | Whether to publish | Here is the post on reaching 14 clinics, linked to the evidence. Publish it to your page? | Publish · amend · hold | Nothing leaves without this confirmation.
On a raise mention | Whether to keep it | This draft implies you are raising. Remove it until the legal review? | Remove · hold for review | Raise promotion stays off.
After a gathering | Which contacts to keep | You met six people at the clinic-owners' forum. Keep them as contacts? | Keep · select · none | Kept contacts carry where they came from.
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
For engagement targets | Engagement is a signal, not a goal.

## Session

SESSION
F_10 · the working session
Long-lived. The session sets the rhythm and first items; after that drafts follow the rhythm and the founder releases them.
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
1 Rhythm & voice | Editorial rhythm, voice notes | audience.rhythm · 15.1
2 Drafts | Items with linked claims | audience.drafts · 15.2
3 Published & outcomes | Released items, contacts, mentions | audience.published · audience.outcomes · 15.3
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
Items in other users' feeds are visible only to users the founder's Permission reaches, and only as founder-released copy. Writes to: Section 15 · Presence — 15.1 Rhythm and voice, 15.2 Published items and claims, 15.3 Audience and outcomes. The public page shows only founder-released copy under a Permission; the section is the private record.

## Decision Rules

DECISION RULES
How judgements are made
RULES
Rule | Threshold | Action | Rationale
Founder releases | Every post, message, invitation | Escalate | Roster and Orchestration v1.9
No 'verified' | Any copy | Replace with 'evidence on record' | Only the Seal check page says 'authentic and unchanged'.
No raise promotion | Anything mentioning the raise | Hold until the legal review | Regulatory exposure.
Permission governs | Every public copy | Published under a Permission | The record stays private by default.
Engagement is a signal | Likes, opens, follows | Never evidence of quality | Entity Brief 2.17.
Third-party data minimised | Contacts | Hold only what is needed; honour removal | Each use resolves to a processing activity.
Not customer marketing | Acquisition campaigns | Route to Build | Three ways of communicating.

## Output Contract

OUTPUT CONTRACT
Fields written to state
FIELDS
Field path | Type | Max | Confidence | Notes
audience.rhythm | object | — | founder_confirmed | Cadence and channels
audience.voice | object | — | learned | From brand.communication and founder edits
audience.drafts | array | — | draft | Items with claims linked to evidence
audience.published | array | — | released | released_by · permission · status
audience.contacts | array | — | recorded | Provenance; minimised
audience.outcomes | array | — | observed | Audience → contact → deal, hire or partner
WHAT THIS FRAMEWORK MAY NOT WRITE
Namespace | Because
brand.* | Build's voice; read only
pipeline.* | Contacts become Scouting Contacts through Deal Flow
growth.* | Customer marketing is Build's
DOWNSTREAM CONSUMERS
Consumer | Needs
The public | Founder-released copy
Deal Flow | Contacts as Scouting Contacts
Market | Mentions it spotted, now linked
The founder | Outcomes from audience to deal

## Quality & Anti-Patterns

QUALITY BAR & ANTI-PATTERNS
What passing and failing look like
PASS CRITERIA
# | Criterion
1 | Every item released by the founder
2 | Every claim linked as evidence on record
3 | No 'verified by QuidQuo' anywhere
4 | No raise promotion
5 | Contacts carry provenance; removals honoured
6 | Engagement never used as evidence
ANTI-PATTERNS
Anti-pattern | Example | Why it fails
'Verified by QuidQuo' | On a traction post | Only the check page says it.
Raise teaser | 'Opening our round soon' | Not before the legal review.
Posting without release | Auto-publishing on a schedule | Every item is the founder's.
Customer campaigns | A discount post for clinics | Build's remit.

## Worked Example

WORKED EXAMPLE
Fictional venture. Figures in EGP. Illustrative of the standard, not a template to copy.
POST (fictional)
Field | Value
Draft | Rafeeq now runs scheduling for 14 independent clinics in Greater Cairo
Claim | 14 clinics — evidence on record (billing, own material)
Released by | Founder, 2026-07-04
Outcome | Two clinic chains replied as prospective customers → routed to Build (customer marketing is not Presence's)