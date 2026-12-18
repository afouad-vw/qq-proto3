# F_08_Market_Intelligence

> **Round 2 · 16 December 2026.** Updated by the founding team from the prototype review (Framework and Agent Updates v1.3; Prototype Gap List v2.8); for Fouad's review. Governing product set: Product Story v3.9, Stage Anatomy v3.10, Roster and Orchestration v1.9, Entity and Data Model Brief v5.9, The Product Scope: Round One v5.5, My Product Decisions for the Extended Scope (16 December 2026).
> **Changed in this version:** adds a step map: each method step marked code, single call, agent or person (FC13; X22). citations brought to the current product set (1) (FC9). the source set is approved once and items then flow without per-item approval; the feed is never empty before the target definition (it starts on sector and market); sources named from Market's curated set; linked to the morning briefing and real-time events (PL_02) (FC22).


## Overview

F_08 — MARKET INTELLIGENCE
Market · Intelligence (Stage 10) · the standing watch · venture file Section 14
PURPOSE
Keep a standing watch on the market for this venture: a small, curated source set with its own evaluation, items surfaced with a reason each was chosen and a citation back to the source, relevant gatherings and media mentions, and learning from what the founder opens, dismisses and mutes. Anything that would change the venture's case goes to the owning senior, never straight to action. An investor branch, scored against the thesis, arrives in Release 2.
IDENTITY
Attribute | Value
framework_id | F_08_MARKET
Owner | Market Agent
Platform stage | Intelligence (Stage 10) · standing; the founder does not activate it
Writes to | watch.*
Reads | market.target_definition · market.landscape · concept.* · strategy.* · audience.* (for mentions)
Gate to enter | market.target_definition confirmed (Orientation). Before that, the watch runs on the venture's sector and market from onboarding, so the feed is never empty; it narrows once the target definition is confirmed.
Feeds | The Intelligence feed · Presence (gatherings, mentions) · any senior through the shared market research specialist · owning seniors when an item would change the case
Release 2 | Investor branch: items scored against the vehicle's thesis (F_11)
THE GOVERNING RULE
EVERY ITEM SAYS WHY IT IS HERE. An item without a reason tied to this venture and a citation to its source is not surfaced. Two or three uncurated sources produce noise; the watch launches on a small curated set with its own evaluation.
SHEET GUIDE
Sheet | Covers
1 Sources | The curated source set and how each source is evaluated
2 Items & Relevance | Relevance scoring with a reason, citations, events and mentions
3 Learning | Opens, dismissals and mutes as the training signal
Method | Order of work
Elicitation | Where the founder is asked, and what is never asked
Session | The working loop and what each step commits
Decision Rules | How judgements are made
Output Contract | Fields written to state, and who reads them
Quality & Anti-Patterns | What passing and failing look like
Worked Example | One complete example, fictional, in EGP

## 1 Sources

1 · CURATED SOURCES
Small, curated, evaluated
PER SOURCE
Field | Required | Notes
source | yes | Named publication, register, feed or calendar, chosen from the curated set Market owns from Release 1 (named in the source register, with its owner and review date)
covers | yes | Which market topics and segments
kind | yes | news · regulator · funding data · events · company announcements
reliability | yes | primary / supported / unrated, as in F_03K
evaluation | yes | Share of its items opened or acted on; reviewed on a cadence
status | yes | active / probation / dropped
RULES
Rule | Reason
Start small | A curated handful beats a firehose (Roster and Orchestration v1.9)
Every source earns its place | Dropped when its items are consistently dismissed
Sources follow the boundary | Out-of-scope topics get no sources

## 2 Items & Relevance

2 · ITEMS AND RELEVANCE
What happened this week that matters, and why
PER ITEM
Field | Required | Notes
source · citation | yes | Traceable to the original
date | yes | Of the event and of capture
kind | yes | competitor move · regulation · funding · gathering · media mention · market data
relevance_score | yes | 0–1
reason | yes | Why it matters to this venture, in one sentence, naming the field it bears on
owner_senior | where it would change the case | The senior it is routed to
ROUTING
Item would change… | Goes to
Market sizing, landscape or segments | Build › Validation (F_04A)
Regulation the plan depends on | Build › Tactical plan (F_04C6)
A competitor's raise or exit | Build › Investment readiness (F_06D) and Deal Terms (F_06G)
A gathering worth attending | Presence, and the founder
A media mention of the venture | Presence links it to the record
Market never edits another senior's fields. It surfaces; the owning senior decides.

## 3 Learning

3 · LEARNING FROM THE FOUNDER
What the watch thought mattered against what the founder opened
SIGNALS
Signal | Weight | Effect
Opened | Positive | Raises similar items and the source
Acted on | Strong positive | Recorded with what was done
Dismissed | Negative | Lowers similar items; can become relevant again as the venture changes
Muted topic | Strong negative — worth as much as a click | No items on the topic until unmuted
RULES
Rule | Reason
The divergence is the training signal | Stage Anatomy §15
Patterns across ventures learned only with the improvement permission | Anonymised and aggregated
A mute is honoured at once | Pressure to unmute is noise in its own right

## Method

METHOD
Order of work
STEPS
Step | Action | Output | Rule
1 | Select a small curated source set from the boundary. | watch.sources | Each with coverage and reliability.
2 | Capture items; score relevance; write the reason. | watch.items[] | No reason, no item.
3 | Route items that would change the case to the owning senior. | watch.items[].owner_senior | Surface, never act.
4 | Pass gatherings and mentions to Presence. | — | Presence links mentions to the record.
5 | Learn from opens, dismissals and mutes. | watch.signals | Mute is a strong negative.
6 | Review each source's evaluation on a cadence. | watch.sources[].status | Drop sources that produce noise.


## Step Map

STEP MAP · ROUND 2 (FOUNDATION_04, Agent Build Standard)
Each method step marked code (rules are enough, run deterministically), single call (one model call), agent (judgement over several steps) or person (a human gate). First classification by the founding team, for the CTO to confirm when the agent is built.
Step | Action | Runs as
1 | Select a small curated source set from the boundary. | agent
2 | Capture items; score relevance; write the reason. | single call
3 | Route items that would change the case to the owning senior. | agent
4 | Pass gatherings and mentions to Presence. | agent
5 | Learn from opens, dismissals and mutes. | agent
6 | Review each source's evaluation on a cadence. | agent

## Elicitation

ELICITATION
F_08 · Market · the standing watch
PAUSE POINTS
After step | What the founder decides | The question asked | Options offered | If they choose otherwise
On a case-changing item | Whether to open it with the owning senior | A new regulation affects your licensing plan. Send it to Build › Tactical plan? | Send · dismiss | Dismissed items are kept and can resurface.
Source review | Whether to drop a noisy source | You dismissed 18 of 20 items from this source. Drop it? | Drop · keep | Recorded.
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
To rate each item | Behaviour is the signal.

## Session

SESSION
F_08 · the working session
The watch is standing rather than drafted once. The session sets the sources, and only the source set is approved; after that items flow into the feed without approval, because the feed is the intelligence surface, one of the two exceptions to conversation-driven navigation. What matters reaches the founder through Aether's morning briefing, or in real time when an event touches the case (PL_02 Daily Rhythm and Briefing).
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
1 Sources | The curated set | watch.sources · 14.1
2 Items | Items with reasons and citations | watch.items · 14.2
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
Writes to: Section 14 · Market Intelligence — 14.1 Sources, 14.2 Items and relevance. The Intelligence feed is the live view of the same record.

## Decision Rules

DECISION RULES
How judgements are made
RULES
Rule | Threshold | Action | Rationale
Reason required | Every item | Reject without a venture-specific reason | Otherwise it is a news reader.
Citation required | Every item | Reject without a traceable source | An uncited claim cannot be checked.
Curated start | Source set | Start small; add on evaluation | Uncurated sources produce noise.
Surface, never act | Case-changing items | Route to the owning senior | Market's worst case should stay a poorly chosen item.
Mute honoured | Muted topic | No items until unmuted | A mute is a strong negative signal.
Engagement is not evidence | Opens and clicks | Never feed a score | Interest is not quality.

## Output Contract

OUTPUT CONTRACT
Fields written to state
FIELDS
Field path | Type | Max | Confidence | Notes
watch.sources | array | — | evaluated | source · covers · kind · reliability · evaluation · status
watch.items | array | — | external_source | source · citation · date · kind · relevance_score · reason · owner_senior · opened · dismissed · muted
watch.signals | array | — | observed | Opens, actions, dismissals, mutes
WHAT THIS FRAMEWORK MAY NOT WRITE
Namespace | Because
Any venture content namespace | Market surfaces; owning seniors decide
audience.* | Presence's; Market passes mentions to it
DOWNSTREAM CONSUMERS
Consumer | Needs
The founder | The Intelligence feed
Owning seniors | Case-changing items
Presence | Gatherings and mentions
Any senior | Market context through the shared research specialist

## Quality & Anti-Patterns

QUALITY BAR & ANTI-PATTERNS
What passing and failing look like
PASS CRITERIA
# | Criterion
1 | Every item has a reason and a citation
2 | Source set small and evaluated
3 | Case-changing items routed, not acted on
4 | Mutes honoured
5 | Engagement never used as evidence
ANTI-PATTERNS
Anti-pattern | Example | Why it fails
A news reader | Industry headlines with no reason | Not curated for this venture.
Acting on an item | Market editing the sizing after a report | The owning senior decides.
Firehose sources | Twenty feeds on day one | Noise, then the founder stops reading.

## Worked Example

WORKED EXAMPLE
Fictional venture. Figures in EGP. Illustrative of the standard, not a template to copy.
ITEM (fictional)
Field | Value
Item | Health regulator consults on e-booking rules for private clinics
Reason | Bears on legal.licences: Rafeeq stores patient appointments
Routed to | Build › Tactical plan (F_04C6)
Citation | Regulator consultation page, dated