# F_03K_Knowledge_Curation

> **Round 2 · 16 December 2026.** Updated by the founding team from the prototype review (Framework and Agent Updates v1.3; Prototype Gap List v2.8); for Fouad's review. Governing product set: Product Story v3.9, Stage Anatomy v3.10, Roster and Orchestration v1.9, Entity and Data Model Brief v5.9, The Product Scope: Round One v5.5, My Product Decisions for the Extended Scope (16 December 2026).
> **Changed in this version:** adds a step map: each method step marked code, single call, agent or person (FC13; X22). this scale is now the single reliability scale everywhere (FC7).


## Overview

F_03K — KNOWLEDGE CURATION
Build › Idea · Venture Development · venture file Section 03 · framework 2 of 5
PURPOSE
Keep the venture's knowledge base: seeded at assessment, enriched through development, read by every senior. Take in each new document, record what it changed in the case, grade the reliability and provenance of every figure (from F_03A's source discipline), set which agents may read which folders, name the gaps the case still needs, and keep private material out of agent reach.
IDENTITY
Attribute | Value
framework_id | F_03K_KNOWLEDGE
Owner | Build Agent › Idea sub-agent (Knowledge curation specialty)
Platform stage | Venture Development · standing; runs on every new document
Writes to | knowledge.*
Reads | assessment.evidence · extraction records · every framework's declared inputs · membership[].access
Gate to enter | None. The knowledge base exists from the first upload at assessment.
Feeds | Every senior's reads · F_03O stale work · F_06C data room gaps · Assessment at reassessment
Does not run | Never scores; never deletes a superseded document (erasure obligations aside)
THE GOVERNING RULE
EVERY FIGURE KNOWS WHERE IT CAME FROM. A number in the knowledge base carries its document, version, page or cell, date and reliability grade. A figure whose origin cannot be shown is a gap, not an estimate.
SHEET GUIDE
Sheet | Covers
1 Intake | Taking in each document and recording what it changed
2 Reliability | Source reliability and provenance per figure (from F_03A)
3 Access & Gaps | Folder access per agent, private material, and gaps the case still needs
Method | Order of work
Elicitation | Where the founder is asked, and what is never asked
Session | The working loop and what each step commits
Decision Rules | How judgements are made
Output Contract | Fields written to state, and who reads them
Quality & Anti-Patterns | What passing and failing look like
Worked Example | One complete example, fictional, in EGP

## 1 Intake

1 · INTAKE
Each document, what it is, and what it changed in the case
PER DOCUMENT
Field | Required | Notes
document_id · version | yes | Superseded versions are retained so an old score stays explicable
kind | yes | deck · financials · market study · contract · board notes · other
uploaded_by · at | yes | Member and time
extracted | yes | Which fields were extracted, each pointing at page or cell
what_it_changed | yes | Fields it added, contradicted or superseded, by path. 'Nothing new' is a valid answer.
conflicts_raised | where present | Two sources disagreeing go to registers.conflicts; never resolved here
folder | yes | Where it sits, which decides who may read it (sheet 3)
RULES
Rule | Reason
Superseded, never deleted | A score must stay explicable after its document is replaced (Entity Brief 2.5)
A contradiction is surfaced, not chosen | The founder or the owning framework resolves it at source
What changed is stated per field | So FOUNDATION_02 can mark exactly the right work stale

## 2 Reliability

2 · RELIABILITY AND PROVENANCE
Every figure graded. Taken over from F_03A's data-source discipline.
GRADES
Grade | Means | Effect on confidence
primary | A primary document checkable by a third party — a filing, a bank record, a signed contract | Full weight
supported | Two or more independent secondary sources agreeing | High weight
interview | Stated by a named participant | Medium weight — count of observations required
estimated | Derived from other figures | Low weight — deduction shown in full
gap | No data | No weight. Recorded, never estimated silently.
PER FIGURE
Field | Required | Notes
source | yes | Document and version, or public source with URL
location | yes | Page, cell or paragraph
date | yes | Of the figure, and of access
origin | yes | own_material / public — feeds the Seal's evidence summary
grade | yes | From the table above
deduction | estimated only | The arithmetic, in full
This is the single reliability scale for every framework (Round 2). "Verified" is never a grade; it appears only on the Seal check page and in the verified-email link.

## 3 Access & Gaps

3 · ACCESS AND GAPS
Who may read what, what stays private, and what is still missing
FOLDER ACCESS
Folder | Read by | Notes
Case documents | Every senior working this venture | The default for uploads
Finance | Assessment · Build (Financial plan, Investment readiness) · Deal Terms | Narrowed by default
People | Identity · Assessment · Build (Tactical plan › Org) | Employment terms and personal data
Private | No agent | The founder's own notes. Out of agent reach entirely, enforced at retrieval.
RULES
Rule | Reason
Access is enforced at retrieval, never in prompts | A prompt instruction is not a control (FOUNDATION_01 rule 4)
Changing folder access is a founder decision | Escalated like any access change
Nothing here is shared outside the venture | Investors read only through a Permission on the data room (F_06C), never the knowledge base
GAPS THE CASE STILL NEEDS
Field | Notes
gap | What is missing, by field path
needed_by | Which framework or measure needs it
cheapest_source | The document or action most likely to fill it
status | open / requested / filled

## Method

METHOD
Order of work
STEPS
Step | Action | Output | Rule
1 | On upload: register the document and version; place it in a folder. | knowledge.intake[] | Default folder: case documents.
2 | Extract figures with location; grade each. | knowledge.figures[] | No figure without source and grade.
3 | Compare against state; record what changed, by field. | knowledge.intake[].what_it_changed | Contradictions to registers.conflicts.
4 | Hand changed fields to FOUNDATION_02; Orientation explains the stale work. | — | Staleness is the engine's.
5 | Refresh the gap list against every framework's declared inputs. | knowledge.gaps[] | Cheapest source named.
6 | Apply folder access at retrieval. | knowledge.access | Private is out of reach for every agent.


## Step Map

STEP MAP · ROUND 2 (FOUNDATION_04, Agent Build Standard)
Each method step marked code (rules are enough, run deterministically), single call (one model call), agent (judgement over several steps) or person (a human gate). First classification by the founding team, for the CTO to confirm when the agent is built.
Step | Action | Runs as
1 | On upload: register the document and version; place it in a folder. | agent
2 | Extract figures with location; grade each. | single call
3 | Compare against state; record what changed, by field. | agent
4 | Hand changed fields to FOUNDATION_02; Orientation explains the stale work. | code
5 | Refresh the gap list against every framework's declared inputs. | agent
6 | Apply folder access at retrieval. | agent

## Elicitation

ELICITATION
F_03K · Build › Idea · the knowledge base
PAUSE POINTS
After step | What the founder decides | The question asked | Options offered | If they choose otherwise
After step 3 | Which value stands where sources disagree | The deck says 38 clinics; the billing export says 14. Which is right? | Billing · deck · investigate | Both kept; the conflict stays open until resolved at source.
On upload | Folder for a sensitive document | This looks like employment contracts. Put it in People? | People · Private · Case | Recorded; access follows the folder.
On gaps | Whether to supply a missing document | A signed customer contract would move three measures. Can you upload one? | Upload · not available | 'Not available' is recorded; the gap stays.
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
For a figure a document already holds | Read it.
To rate how reliable their own document is | The grade follows the source type.

## Session

SESSION
F_03K · the working session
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
1 Intake | Document register with what each changed | knowledge.intake · 3.5
2 Reliability | Figures with source, location, grade | knowledge.figures · 3.5
3 Access & gaps | Folders, readers, open gaps | knowledge.access · knowledge.gaps · 3.5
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
Writes to: Section 03 · Ideation, sub-section 3.5 Knowledge base (a living sub-section, read by every section).

## Decision Rules

DECISION RULES
How judgements are made
RULES
Rule | Threshold | Action | Rationale
Provenance | Every figure | Reject without source, location, date, grade | An unsourced figure becomes a fact nobody can check.
Superseded retained | Any replaced document | Mark superseded; never delete (erasure aside) | Scores must stay explicable.
Conflicts open | Two sources disagree | registers.conflicts; no averaging | A third number in no source is worse than two.
Private out of reach | Private folder | Blocked at retrieval for every agent | The founder's own notes are not inputs.
Access changes escalate | Folder access | Founder confirms | Who reads what is never an agent's call.
Estimated shows its working | Grade = estimated | Block without deduction | A derived number must be checkable.

## Output Contract

OUTPUT CONTRACT
Fields written to state
FIELDS
Field path | Type | Max | Confidence | Notes
knowledge.intake | array | — | recorded | document · version · kind · by · at · extracted · what_it_changed · folder
knowledge.figures | array | — | per grade | value · source · location · date · origin · grade · deduction
knowledge.access | object | — | founder_confirmed | folder → readers
knowledge.gaps | array | — | computed | gap · needed_by · cheapest_source · status
WHAT THIS FRAMEWORK MAY NOT WRITE
Namespace | Because
assessment.* | Assessment scores; this curates its evidence
Any content namespace | Figures flow to owning frameworks by reference
access.* | Investor access is a Permission, granted through Deal Flow
DOWNSTREAM CONSUMERS
Consumer | Needs
Every senior | Sourced, graded figures within their folders
F_03O Orientation | What changed, to explain stale work
F_06C Data Room | Gap list and evidence origin
Assessment › Venture score | The full evidence base at reassessment

## Quality & Anti-Patterns

QUALITY BAR & ANTI-PATTERNS
What passing and failing look like
PASS CRITERIA
# | Criterion
1 | Every document registered with version
2 | Every figure sourced, located, dated, graded
3 | What each document changed recorded per field
4 | Contradictions open in registers.conflicts
5 | Private folder unreachable by agents
6 | Gap list current, with cheapest source
ANTI-PATTERNS
Anti-pattern | Example | Why it fails
Averaging sources | Deck 38, billing 14, recorded 26 | A number from no source.
Deleting the old deck | Replacing v1 with v2 | The first score can no longer be explained.
Prompt-level privacy | 'Do not read the private folder' in a prompt | Not a control. Enforce at retrieval.
Silent estimates | A market figure with no deduction | Uncheckable, and quoted later as fact.

## Worked Example

WORKED EXAMPLE
Fictional venture. Figures in EGP. Illustrative of the standard, not a template to copy.
UPLOAD
Item | Result
Document | Rafeeq billing export, March (fictional)
Extracted | 14 paying clinics · EGP 38,000 monthly revenue · 2 churned
What it changed | Contradicts deck (38 clinics, a pipeline figure) → registers.conflicts; adds churn, previously a gap
Grade | primary · own_material
Gap closed | Logo churn (Viability › Durability)