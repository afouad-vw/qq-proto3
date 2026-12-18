# F_06C_Data_Room

> **Round 2 · 16 December 2026.** Updated by the founding team from the prototype review (Framework and Agent Updates v1.3; Prototype Gap List v2.8); for Fouad's review. Governing product set: Product Story v3.9, Stage Anatomy v3.10, Roster and Orchestration v1.9, Entity and Data Model Brief v5.9, The Product Scope: Round One v5.5, My Product Decisions for the Extended Scope (16 December 2026).
> **Changed in this version:** adds a step map: each method step marked code, single call, agent or person (FC13; X22). Permission scopes renamed Overview, Full and Deep so they cannot be confused with evidence tiers (FC22). post-round cap table removed from the session (moved to F_06H) (FC3); disclosed sections read their gates from F_06E's gate table (FC16).


## Overview

F_06C — DATA ROOM
Build › Investment readiness · Venture Development · venture file Section 11
PURPOSE
Assemble the data room: a route into the underlying work, a clear picture of who owns what, an honest gap analysis, and the sections an Access Permission opens. Terms — term sheet analysis, ownership modelling and conversion — move to F_06H Terms & Conversion (Deal Terms).
Sheet | Covers
1 Data Room | Assembly: navigation into the business context, evidence origin per item, gap analysis, and what a Permission opens
2 Cap Table | Ownership as recorded — the formation cap table before the first close, holdings after — shown, never modelled
December 2026 update: owner Deal Flow → Build › Investment readiness. The terms half goes to F_06H Terms & Conversion (Deal Terms); its content now lives in F_06H. Every item is tagged own material or public, so the platform can build the QuidQuo Seal's evidence summary. No agent issues or words a Seal. Deal Flow grants and meters the Access Permissions that open the sections defined here.

## 1 Data Room

1 · DATA ROOM
Not a document store. A signposted route into work that already exists.
WHAT THIS IS
The data room does not restate the business. It gives an investor a link into each context section with a short description of what is inside and what question it answers, so they can go straight to what they want to check.
SECTIONS
Section | What an investor finds | Question it answers
Market context | Value stream · segmentation · sizing with method · behaviour · competitive landscape with funding and stage | Is the market real, and how big is it actually?
Strategic context | Business model on the Magic Triangle · positioning · roadmap with phase gates | What is the business, and how does it intend to get there?
Tactical context | Brand · product and features · commercial and pricing · growth · operations · legal · organisation · business intelligence | Can they actually execute it, and have they thought it through?
Financial context | Assumptions · revenue build · expenses · HR · three statements · KPIs · scenarios | Do the numbers work, and what do they depend on?
Ownership | The cap table as recorded: formation cap table before the first close, holdings after (sheet 2) | Who owns what, and is it documented?
Venture score | The latest score from Assessment › Venture score, with confidence and what did not move | How does an independent read rate it, and on what evidence?
Performance read | Live operating figures where connected through Setup, with what is not connected | Is the business doing what the plan says?
FIELDS PER SECTION
Field | Required | Notes
section | yes | —
description | yes | Two or three lines. What is inside, in plain terms.
question_it_answers | yes | Why an investor would open it
link | yes | Direct to the section
completeness | yes | From the development readiness assessment. An investor should see what is thin.
evidence_note | where relevant | Where a section rests on assumption rather than evidence
evidence_origin | yes | own_material / public, per item. Feeds the Seal's evidence summary. Never 'verified'.
permission_scope | yes | Which Access Permission scope opens this section (see below)
RULES
Rule | Reason
Describe, do not summarise | A summary invites reading the summary instead of the work
State completeness honestly | An investor discovering a thin section themselves is worse than being told
Link directly to the section | Not to a folder
Never include material that contradicts the deck | Regenerate the deck instead
WHAT A PERMISSION OPENS
Scope | Opens | Granted by | Rule
Overview | Sections shareable without an NDA: the overview of each context, the deck, the venture score summary | The founder, on confirmation; Deal Flow records it | Most early investors will not sign at first contact
Full | Full context sections, the financial model, the cap table | The founder, typically after first meetings | Scoped to a named grantee, with an expiry
Deep | Customer lists, unit economics detail, code, employment terms | The founder, late in diligence | Early sharing costs leverage and can cause commercial harm
Any scope | — | — | Every grant lives in access.permissions[], metered and revocable. Revoking stops reads at once. Build defines the scopes; it never grants one.
THE SEAL AND THE EVIDENCE SUMMARY
Rule | Means
Tag every item | own_material or public, with source and date. Untagged items block assembly.
The platform seals, never an agent | The QuidQuo Seal is issued deterministically on every document that leaves the team. No agent issues, words or promises one.
What the Seal certifies | Origin, integrity, time and evidence origin — never merit. 'Verified' appears only on the Seal check page ('authentic and unchanged').
Evidence grades stay internal | Assessment's evidence grade 'Verified' never appears in a sealed document as QuidQuo's word. Use 'evidence on record'.

## 2 Cap Table

2 · CAP TABLE
Who owns what, today and fully diluted — shown from the record, never modelled here.
FIELDS PER HOLDER
Field | Required | Notes
holder | yes | Named
type | yes | Founder / investor / employee / advisor / option pool
shares_or_percentage | yes | —
class | yes | Ordinary, preferred, or option
vesting | yes | Schedule and cliff, or "none" — stated explicitly where absent
documented | yes | yes / no. A verbal split is recorded as undocumented.
fully_diluted | yes | Including the option pool
REQUIRED VIEWS
View | Shows
Current | Ownership as it stands today
Fully diluted | Including the option pool and any convertible instrument
Post-round (from F_06H) | Moves to F_06H Terms & Conversion (Deal Terms). Shown here only once F_06H has produced it.
OPTION POOL
Field | Required | Notes
size | yes | As a percentage
created | yes | Pre-money or post-money. This determines who is diluted by it.
allocated | yes | How much is committed to named or planned roles
unallocated | yes | —
basis | yes | What the size is derived from — the hiring plan, not a convention
RULES
Rule | Reason
An undocumented split is shown as undocumented | It is the most common finding in an early cap table and the one investors check first
Vesting stated, including where absent | No vesting is a material fact, not an omission
The pool is sized from the hiring plan | A conventional 10% with no basis is a guess that costs real equity
Every holder appears, including inactive ones | An inactive founder holding material equity is a diligence item
Source of record: legal.cap_table (the formation cap table, Build › Tactical plan, F_04C6) until the first close; from the close, holdings.* (Investor Relations), built from ownership events. This framework reads and renders; it never writes either.

## Method

METHOD
Step | Action | Output | Rule
1 | Inventory every data room category against state. | data_room.index | Classify each item generatable / producible / hard gap.
2 | Produce the gap list with estimates for producible items. | registers.gaps | Estimates make the list actionable.
3 | Produce the proactive disclosure list for hard gaps. | Disclosure list | Disclosed before the investor finds them.
4 | Set the Permission scope per document. | data_room.scoped_access | Overview shareable without an NDA.
5 | Generate Overview documents from state. | Document set | Formatted with brand templates.
6 | Hand the scopes to Deal Flow; reads are metered in access.permissions[]. | access.permissions[] (Deal Flow) | Build defines scopes; Deal Flow grants and meters them on the founder's confirmation.
7 | Tag every item own material or public, with source and date. | investment.data_room[].evidence_origin | Feeds the Seal's evidence summary. No agent issues or words a Seal.
8 | Render the cap table from the record: legal.cap_table before the first close, holdings after. | Cap table view | Read only. Post-round modelling is F_06H's.
9 | Present: the index with completeness, the gap list, the disclosure list, and the scopes. | — | Lead with what is thin.
ORDER AND FINAL STEP
Step | Action
1 | Build the data room as navigation, with honest completeness per section.
2 | Render the cap table — current and fully diluted — from the record.
3 | Tag evidence origin, and set the scope each section opens.
Last | State the gaps and the proactive disclosures before any Permission is granted.
Never | Analyse a term sheet here. That is F_06H's, with Deal Terms.
Never | Show a cap table without stating what is undocumented.


## Step Map

STEP MAP · ROUND 2 (FOUNDATION_04, Agent Build Standard)
Each method step marked code (rules are enough, run deterministically), single call (one model call), agent (judgement over several steps) or person (a human gate). First classification by the founding team, for the CTO to confirm when the agent is built.
Step | Action | Runs as
1 | Inventory every data room category against state. | single call
2 | Produce the gap list with estimates for producible items. | agent
3 | Produce the proactive disclosure list for hard gaps. | agent
4 | Set the Permission scope per document. | code
5 | Generate Overview documents from state. | single call
6 | Hand the scopes to Deal Flow; reads are metered in access.permissions[]. | code
7 | Tag every item own material or public, with source and date. | single call
8 | Render the cap table from the record: legal.cap_table before the first close, holdings after. | code
9 | Present: the index with completeness, the gap list, the disclosure list, and the scopes. | single call

## Elicitation

ELICITATION
F_06C · Build › Investment readiness · data room
PURPOSE
The cap table is read from the record and never written here. The founder confirms what is disclosed, what is documented, and which sections each Permission scope opens.
PAUSE POINTS
After step | What the founder decides | The question asked | Options offered | If they choose otherwise
At the cap table | Whether an undocumented holding is shown as undocumented | This split is verbal, with no vesting. I will show it as undocumented. Confirm? | Confirm · it is documented, here it is | A claim of documentation without the document is recorded as asserted, not accepted.
At the data room | What is disclosed | This section is thin. Include it with completeness stated, or hold it back? | Include with completeness · hold it back | Holding back is permitted. Nothing is ever presented as more complete than it is.
At the scopes | Which sections each scope opens | Overview opens these sections without an NDA. Keep it that way? | Confirm · move a section to a later scope | Scopes are definitions; a grant to a named investor is a separate confirmation, through Deal Flow.
RULES
Rule | Reason
The agent asks only what is the founder's to decide | Selection, scope, price, risk appetite and trade-offs are founder decisions. Anything the agent can determine from evidence, it determines.
One question per pause | A pause carrying three questions gets one answer and two silent defaults.
Every question states what it changes downstream | A founder cannot weigh a decision whose consequence is hidden from them.
Options are real, and the recommended one is named | Presenting a recommendation as a neutral menu is a way of avoiding responsibility for it.
A choice against the recommendation is recorded, not argued | Once. The reasoning is already written down. The founder may know something the evidence does not carry.
The agent does not advance past an unanswered pause | A default taken silently becomes an assumption nobody remembers making.
Every answer is written to state with who gave it and when | A decision without provenance is indistinguishable from a guess later.
Undocumented is shown as undocumented, whatever the founder says | It is the first thing an investor checks, and being caught is worse than disclosing.
NEVER ASKED
The agent must not ask | Because
Anything already in state | Re-asking signals the agent did not read the file, and invites an inconsistent second answer.
Anything a connected channel or uploaded document already answers | A fact from a source outranks a fact from memory.
A question whose answer the agent will override anyway | Asking for form and then ignoring the answer is worse than not asking.
For a number the framework is meant to compute | If the agent asks the founder for the market size, the framework has failed.

## Session

SESSION
F 06C Data Room · the working session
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
1 Data Room | Navigation with honest completeness per section | investment.data_room · 11.4
2 Cap Table | Current and fully diluted, READ from legal.cap_table, never written here; post-round modelling is F_06H's | 11.6 · reference only
3 Scopes | Which sections each Permission scope opens, with evidence origin per item | investment.data_room.scopes · 11.4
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
This framework writes to: Section 11 · Investment Assets, sub-section 11.4 (11.6 is a rendered view). Terms (11.7) move to F_06H.

## Decision Rules

DECISION RULES
Rule | Threshold | Action | Rationale
No legal advice | Describe and link only | No view on terms here; F_06H explains them | Not qualified · the founder bears a multi-year consequence.
Gap classification | Every index item classified | Block incomplete index | An unclassified gap is discovered by the investor.
Proactive disclosure | Hard gaps disclosed before diligence | Always surface to founder | Discovery reads as concealment even when it is disorganisation.
Overview NDA-free | Overview shareable without an NDA | Re-scope if not | Most early investors will not sign at first contact.
Sensitive scoping | Customer lists, unit economics, code, employment terms → Deep | Enforce | Early sharing costs leverage and can cause commercial harm.
Evidence origin | Every item tagged own_material / public | Block assembly if untagged | The Seal's evidence summary is built from it.
No agent seals | Any text about the Seal | Reject agent wording of a Seal or a certification | The platform issues it deterministically.
'Verified' kept out | Sealed documents | Replace with 'evidence on record' | Only the check page says 'authentic and unchanged'.
Scopes, not grants | Build defines scopes | Grants go through Deal Flow on the founder's confirmation | Who sees what is the owner's decision.
Cap table read only | legal.cap_table · holdings.* | Never write; post-round is F_06H's | One record of ownership.

## Output Contract

OUTPUT CONTRACT
Rebuilt for the revised framework structure.
FIELDS
Field path | Type | Max | Confidence expected | Notes
investment.data_room | array<section> | 6 | — | description · question_it_answers · link · completeness
investment.data_room[].evidence_origin | enum | — | — | own_material / public, with source and date
investment.data_room.scopes | array | — | — | Tier → sections. Read by Deal Flow when it grants a Permission.
investment.data_room.gaps | array | — | — | Generatable / producible / hard gap, with estimates and the disclosure list
legal.cap_table.current | array<holder> | 20 | — | READ + RENDER ONLY. The formation cap table, owned by Build › Tactical plan (F_04C6), until the first close; after it, holdings.* (Investor Relations). Never written here.
legal.cap_table.fully_diluted | array | — | computed | Including the option pool
legal.cap_table.option_pool | object | — | indicative | size · created pre/post · basis

## Quality & Anti-Patterns

QUALITY & ANTI-PATTERNS
Rebuilt for the revised framework structure.
Anti-pattern | Instead
A data room that restates the business | Describe and link. A summary invites reading the summary.
Completeness hidden | An investor discovering a thin section themselves is worse than being told
An undocumented equity split shown as settled | It is the first thing an investor checks
Vesting omitted where there is none | No vesting is a material fact
A conventional 10% option pool with no basis | It is real equity. Size it from the hiring plan.
An inactive holder left off the cap table | A diligence item, not a tidying decision
An item with no evidence origin | Tag own material or public. The Seal summary cannot be built without it.
An agent describing a document as sealed or verified | The platform seals. Agents say 'evidence on record'.
Granting access from the data room | Build defines scopes. Deal Flow grants, on the founder's confirmation.
Term sheet analysis here | F_06H Terms & Conversion, with Deal Terms.