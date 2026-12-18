# F_06H_Terms_Conversion

> **Round 2 · 16 December 2026.** Updated by the founding team from the prototype review (Framework and Agent Updates v1.3; Prototype Gap List v2.8); for Fouad's review. Governing product set: Product Story v3.9, Stage Anatomy v3.10, Roster and Orchestration v1.9, Entity and Data Model Brief v5.9, The Product Scope: Round One v5.5, My Product Decisions for the Extended Scope (16 December 2026).
> **Changed in this version:** adds a step map: each method step marked code, single call, agent or person (FC13; X22). citations brought to the current product set (1) (FC9). the waterfall runs at F_06G's four exits (was three; FC12); proposals reach investors outside the platform only through the founder, by the verified-email link (PL_03; FC20).
> **Tracked regulatory questions** (Licence Decision Record and Register v1, routed to the Regulatory and Compliance workstream; nothing here changes until it rules): R-24.



## Overview

F_06H — TERMS & CONVERSION
Deal Terms · Capital Formation · venture file Section 11
PURPOSE
Own what is being agreed. Analyse and benchmark a term sheet, including the valuation offered against F_06B's case; model what the terms do to ownership, this round and the next; model how agreements and notes convert; prepare drafts only from counsel-cleared templates. Every proposal, every document sent or signed, and every term outside the benchmark range is escalated. Built from the terms half of F_06C.
IDENTITY
Attribute | Value
framework_id | F_06H_TERMS
Owner | Deal Terms Agent
Platform stage | Capital Formation
Writes to | terms.term_sheet · terms.benchmarks · terms.ownership_model · terms.conversion · terms.drafts
Reads | valuation.* (F_06B) · legal.cap_table, or holdings.cap_table after the first close · pipeline.deals[] (read only) · financial.capital_requirements · terms.exit.* (F_06G)
Gate to enter | A term sheet received or being prepared in a live deal (Deal Flow → Deal Terms, named handoff 3)
Feeds | F_06G waterfall · F_06D (what was agreed) · Investor Relations at close (the terms of the ownership event) · the memo's terms section
Source | carry/F_06H_from_F_06C_terms_half.md — F_06C's former sheet 3, term-sheet steps, rules and fields
THE GOVERNING RULE
EXPLAIN AND MODEL; NEVER ADVISE. Deal Terms says what each term means, how it compares with the market and what it does to ownership. It never recommends accepting or rejecting. NOT LEGAL ADVICE appears on every rendering, and every actual term sheet goes to a qualified lawyer in the operating jurisdiction.
SHEET GUIDE
Sheet | Covers
1 Standard Terms | The terms by stage and what each means (from F_06C)
2 Term Sheet Analysis | Parsing a received term sheet, benchmarks and the valuation offered
3 Ownership & Conversion | Ownership modelling, conversion of agreements and notes, and post-round views
Method | Order of work
Elicitation | Where the founder is asked, and what is never asked
Session | The working loop and what each step commits
Decision Rules | How judgements are made
Output Contract | Fields written to state, and who reads them
Quality & Anti-Patterns | What passing and failing look like
Worked Example | One complete example, fictional, in EGP

## 1 Standard Terms

1 · STANDARD TERMS
What is standard at this stage, and what each term means. Not advice, and not a term sheet.
TERMS BY STAGE
Stage | Typical instrument | Notes
Pre-seed | SAFE or convertible note | Priced round is unusual. Valuation cap and discount are the negotiated points.
Seed | SAFE, note, or a priced round | Priced rounds become common once there is revenue
Series A onward | Priced equity round | Full term sheet with governance and protective provisions
THE TERMS
Term | What it means | Standard at early stage
Instrument | Equity, SAFE or convertible note | SAFE or note pre-seed; priced equity from seed with revenue
Valuation cap | The maximum valuation at which the instrument converts | Common on SAFEs and notes. The main negotiated point.
Discount | The discount to the next round price | 15–25% typical
Pre-money valuation | Value before the investment | Set by method — from F_06B, compared with the offer
Round size | Total being raised | Sized from the cash trough in the financial model, plus a buffer
Investor share | Post-round ownership | Typically 15–25% at an early priced round. Above a third is unusual and signals a mismatch.
Liquidation preference | What the investor receives first on an exit | 1× non-participating is standard. Participating or a multiple is not.
Anti-dilution | Protection if a later round prices lower | Broad-based weighted average is standard. Full ratchet is not.
Board composition | Who sits on the board | Founder majority is normal at early stage. One investor seat is common.
Protective provisions | Decisions requiring investor consent | Reserved matters — issuing shares, taking debt, selling the company
Pro-rata rights | The right to maintain ownership in later rounds | Standard
Information rights | Reporting the investor receives | Quarterly accounts and an annual plan is typical
Founder vesting | Founder shares earned over time | 4 years with a 1-year cliff is standard, and investors will require it
Drag-along | Majority can compel a minority to sell | Standard. Interacts with founder exit intent — see below.
Tag-along | Minority can join a majority sale | Standard, and protects the founders
Option pool | Reserved for employees | Usually created pre-money, which dilutes founders rather than investors
WHAT TO FLAG TO A FOUNDER
Item | Why
Option pool created pre-money | The founders bear the dilution, not the incoming investor. Frequently unnoticed.
Liquidation preference above 1× or participating | Materially changes founder proceeds at a moderate exit
Full ratchet anti-dilution | Severe in a down round
Drag-along where founders disagree on exit | It resolves the disagreement in favour of whoever holds the majority
Investor share above a third at an early round | Signals the raise is too large for the valuation, or the valuation too low for the raise
Founder vesting with no credit for time served | Founders usually negotiate credit for the period already worked
NOT LEGAL ADVICE. This section explains what terms mean and what is standard. Any actual term sheet requires review by a qualified lawyer in the operating jurisdiction.

## 2 Term Sheet Analysis

2 · TERM SHEET ANALYSIS
Every provision mapped, benchmarked and explained
PER PROVISION
Field | Required | Notes
provision | yes | Every provision, protective provisions enumerated one by one
as_offered | yes | The text or value in the term sheet
benchmark | yes | Market range for this stage and region, with source and date
in_range | yes | yes / no — outside the range escalates
plain_meaning | yes | What it does, in one or two sentences
counsel_question | where non-standard | A structured question for the lawyer
THE VALUATION OFFERED
Check | Shows
Offer vs F_06B range | Where the offered pre-money sits inside, above or below Build's defended range
Headline vs effective | The headline valuation beside founder proceeds from the waterfall (F_06G)
Dilution | This round and the next, from the ownership model
Benchmarks are regional by default and carry a source and date; a two-year-old range is labelled as such. A benchmark never becomes a constant in a calculation.

## 3 Ownership & Conversion

3 · OWNERSHIP AND CONVERSION
Engine-computed. The agent explains; it never does the arithmetic.
VIEWS
View | Shows | Source
Current | Ownership as recorded | legal.cap_table before the first close; holdings.cap_table after
Post-round | Per valuation scenario, including the option pool and its timing | terms.ownership_model (moved here from F_06C)
Next round | Dilution and control at the following round | terms.ownership_model
Control | Board composition and who can replace the CEO, this round and the next | terms.ownership_model.control
CONVERSION OF AGREEMENTS AND NOTES
Field | Required | Notes
instrument | yes | SAFE · convertible note · other agreement
holder | yes | Named; holders before conversion are holders (FOUNDATION_01)
cap · discount · interest | where present | As signed
trigger | yes | The event that converts it
converted_shares | computed | ENGINE, per scenario
DRAFTS
Rule | Reason
Only from counsel-cleared templates | Deal Terms never drafts outside them
Every draft escalates before it reaches the other side | A proposal is the founder's, not the agent's. In Release 1 the founder sends it to an investor outside the platform through the verified-email link (PL_03).
Reconcile signed documents against agreed terms | A signed document that differs from the agreed terms is flagged before close

## Method

METHOD
Order of work
STEPS
Step | Action | Output | Rule
1 | Receive the deal from Deal Flow (handoff 3). | — | Deal Flow keeps where the deal stands.
2 | Parse and map every provision. | terms.term_sheet | Enumerate protective provisions explicitly.
3 | Benchmark each provision; flag anything outside the range. | terms.benchmarks | Source and date on every comparison.
4 | Compare the valuation offered with F_06B's range. | terms.term_sheet.valuation_check | Range, never a point.
5 | Model dilution and control at this round and the next; model conversions. | terms.ownership_model · terms.conversion | ENGINE.
6 | Run the waterfall at the four exits of F_06G (Low, Modest, Target, Strong). | terms.exit.waterfall | ENGINE. Headline and effective side by side.
7 | Explain every non-standard provision in plain language. | Founder brief | Explain, do not advise.
8 | Produce the negotiation question list for counsel. | Counsel brief | Structured questions.
9 | Draft from cleared templates where asked; escalate before anything is sent or signed. | terms.drafts | HUMAN GATE.
10 | Present: waterfall at four exits, control position, top 3 provisions to raise, counsel questions. | — | Lead with the waterfall. Label for legal review.
NEVER
Never | Because
Recommend accepting or rejecting | Not advice; the founder bears a multi-year consequence.
Write pipeline.* | Deal Flow owns where the deal stands.


## Step Map

STEP MAP · ROUND 2 (FOUNDATION_04, Agent Build Standard)
Each method step marked code (rules are enough, run deterministically), single call (one model call), agent (judgement over several steps) or person (a human gate). First classification by the founding team, for the CTO to confirm when the agent is built.
Step | Action | Runs as
1 | Receive the deal from Deal Flow (handoff 3). | agent
2 | Parse and map every provision. | single call
3 | Benchmark each provision; flag anything outside the range. | agent
4 | Compare the valuation offered with F_06B's range. | agent
5 | Model dilution and control at this round and the next; model conversions. | code
6 | Run the waterfall at the four exits of F_06G (Low, Modest, Target, Strong). | code
7 | Explain every non-standard provision in plain language. | agent
8 | Produce the negotiation question list for counsel. | agent
9 | Draft from cleared templates where asked; escalate before anything is sent or signed. | person
10 | Present: waterfall at four exits, control position, top 3 provisions to raise, counsel questions. | single call

## Elicitation

ELICITATION
F_06H · Deal Terms · what is agreed
PAUSE POINTS
After step | What the founder decides | The question asked | Options offered | If they choose otherwise
After step 3 | Nothing. This is not advice. | Here is what each term means, what is standard, and what is not. A qualified lawyer negotiates it. | N/A | NOT LEGAL ADVICE on every rendering, without exception.
Before a proposal | Whether to send it | Here is the counter-proposal drafted from the cleared template. Send it to the investor? | Send · amend · hold | Nothing reaches the other side without this confirmation.
Out-of-range term | How to proceed | Full-ratchet anti-dilution is outside the range. Raise it with counsel? | Raise with counsel · accept knowingly | Recorded as the founder's decision with the explanation beside it.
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
The founder to confirm a term is fair | They are asking because they do not know. That is what the lawyer is for.

## Session

SESSION
F_06H · the working session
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
1 Standard terms | Terms for the stage with meaning | terms.standard · 11.7
2 Analysis | Provisions, benchmarks, valuation check | terms.term_sheet · terms.benchmarks · 11.7
3 Ownership | Post-round, next round, control, conversion | terms.ownership_model · terms.conversion · 11.7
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
Writes to: Section 11 · Investment Assets, sub-section 11.7 Terms (moved from F_06C).

## Decision Rules

DECISION RULES
How judgements are made
RULES
Rule | Threshold | Action | Rationale
No legal advice | Explain and model only | Never recommend accepting or rejecting | Not qualified; the founder bears a multi-year consequence.
Review label | Every term sheet output | Non-removable | Provisions surface years later.
Waterfall mandatory | Four exit values (F_06G) | Block analysis without it | Founders under-weight preference structure systematically.
Control modelling | This round and the next | Block without it | Board control decides who can replace the CEO.
Provision enumeration | Every protective provision | Block summaries | A long consent list can block ordinary operations.
Non-standard flagged | Outside the benchmark range | Explain plainly and escalate | Founders cannot negotiate what they do not recognise.
Engine computation | All waterfall, dilution and conversion math | Reject agent arithmetic | Highest-stakes numbers in the system.
Cleared templates only | Any draft | Reject drafts outside them | Counsel cleared them for a reason.
Escalate every proposal | Proposal, counter-proposal, signature | Founder confirms | Roster and Orchestration v1.9
Terms and pipeline apart | pipeline.* | Never written | Deal Flow owns where the deal stands.

## Output Contract

OUTPUT CONTRACT
Fields written to state
FIELDS
Field path | Type | Max | Confidence | Notes
terms.standard | array | 16 | reference | term · meaning · standard_at_stage
terms.term_sheet | object | — | analysed | provisions[] · as_offered · benchmark · in_range · plain_meaning · valuation_check
terms.benchmarks | array | — | external_source | Each with source and date
terms.ownership_model | object | — | computed ‡ | Current, post-round, next round, control. ENGINE.
terms.conversion | array | — | computed ‡ | Instrument, holder, cap, discount, trigger, converted shares
terms.drafts | array | — | draft | From cleared templates; escalated
terms.disclaimer | string | — | — | NOT LEGAL ADVICE — required on every rendering
WHAT THIS FRAMEWORK MAY NOT WRITE
Namespace | Because
pipeline.* | Deal Flow's
valuation.* | Build's (F_06B); read only
holdings.* | Investor Relations'
DOWNSTREAM CONSUMERS
Consumer | Needs
F_06G Exit Strategy | Clause terms for the waterfall
Deal Flow | That terms are agreed (milestone 1), never their content
Investor Relations | The terms of the ownership event at close
F_06A memo | The agreed terms section, by reference

## Quality & Anti-Patterns

QUALITY BAR & ANTI-PATTERNS
What passing and failing look like
PASS CRITERIA
# | Criterion
1 | Every provision mapped; protective provisions enumerated
2 | Every provision benchmarked with source and date
3 | Valuation offered compared with F_06B's range
4 | Waterfall at four exits and control this round and next
5 | All arithmetic engine-computed
6 | Drafts only from cleared templates, each escalated
7 | NOT LEGAL ADVICE on every rendering
ANTI-PATTERNS
Anti-pattern | Example | Why it fails
Terms presented as advice | 'You should accept this' | Explain what is standard. A lawyer negotiates.
Option pool timing not flagged | Pre-money pool unremarked | Founders bear the dilution and frequently do not notice.
Summary of protective provisions | 'Standard investor protections' | A long consent list can block ordinary operations.
Live negotiation support | Drafting a reply in real time | Founders concede more in real time; take it away, model, consult.

## Worked Example

WORKED EXAMPLE
Fictional venture. Figures in EGP. Illustrative of the standard, not a template to copy.
OFFER (fictional)
Provision | As offered | Benchmark | Flag
Pre-money | EGP 60m | F_06B range EGP 55–80m | Inside range
Liquidation preference | 1.5× participating | 1× non-participating | Outside range — escalate
Option pool | 12% pre-money | Sized from hiring plan: 8% | Founders bear 4 points extra dilution
WATERFALL
Exit | Headline | Founders receive | Read
Low | EGP 90m | EGP 31m | Preference takes the top
Target | EGP 400m | EGP 205m | Participation still bites
Strong | EGP 1.2bn | EGP 690m | Converts; preference stops mattering