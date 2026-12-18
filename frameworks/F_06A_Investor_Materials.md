# F_06A_Investor_Materials

> **Round 2 · 16 December 2026.** Updated by the founding team from the prototype review (Framework and Agent Updates v1.3; Prototype Gap List v2.8); for Fouad's review. Governing product set: Product Story v3.9, Stage Anatomy v3.10, Roster and Orchestration v1.9, Entity and Data Model Brief v5.9, The Product Scope: Round One v5.5, My Product Decisions for the Extended Scope (16 December 2026).
> **Changed in this version:** adds a step map: each method step marked code, single call, agent or person (FC13; X22). gate values removed and read from F_06E's single gate table (FC16); method step 3 removed: Build reads Assessment's score and never re-runs the scoring (FC17, the firewall); one deck-order rule, traction-first at the stage bar and company-first before it (O2, adopted); memo gate at the stricter value (O1, adopted).


## Overview

F_06A — INVESTOR MATERIALS
Build › Investment readiness · Venture Development · venture file Section 11
PURPOSE
Produce the teaser and the pitch deck — the two documents shared with an investor, at two different moments. Both are formatting and sequencing exercises over material that already exists.
THE DEFINING RULE
NO NUMBER ORIGINATES HERE. Every figure, claim and statement traces to a field already established in an earlier stage. This framework formats, sequences and narrates — it does not create. Where a required figure does not exist, the section is omitted and the gap reported.
Artifact | Shared at | Audience | Length
Teaser | First contact · screening phase 1 | Target investor, cold | 1 page
Pitch deck | Post-interest · screening phase 2 | Interested investor who asked for it | ~12 slides, band 9–16
SHEET GUIDE
Sheet | Covers
1 Readiness Gate | Computed before any content. Determines what may be generated.
2 Teaser | One page. Its only job is to earn a meeting — not to explain the business.
3 Pitch Deck | Ten to fifteen slides. Shared post-interest, when an investor has asked for it.
4 Meeting Deck | The fourth tier · 3–5 slides on the four Whys
5 Information Memo | The detailed case, with the working shown
6 Named Lines | Two things an investor reads first, kept visible outside the composite
7 Branding & Output | How the documents are rendered on screen and delivered as files.
8 Deck Construction | Length, order and what the evidence supports
Method | Order of work
Elicitation | Where the founder is asked
Session | The working loop and what each step commits
Decision Rules | How judgements are made
Output Contract | Fields written to state
Quality & Anti-Patterns | What failure looks like
December 2026 update: owner Deal Flow → Build › Investment readiness. Build produces the materials; Deal Flow shares them, one to one, under an Access Permission. Every claim is tagged own material or public, so the platform can build the QuidQuo Seal's evidence summary. No agent issues, words or promises a Seal; public claims link to the record as 'evidence on record', never 'verified by QuidQuo'.
EVIDENCE ORIGIN AND THE SEAL
Rule | Means
Every claim tagged | own_material (the venture's own documents and data) or public (a dated public source). An untagged claim blocks release.
The platform seals | The Seal is issued deterministically on every document that leaves the team — in Release 1, documents founders send investors outside the platform. It certifies origin, integrity, time and evidence origin, never merit.
No agent words a Seal | Materials never say 'sealed', 'certified' or 'verified by QuidQuo'. 'Verified' appears only on the Seal check page ('authentic and unchanged').
Evidence grades stay internal | Assessment's evidence grade 'Verified' is not QuidQuo's word in an investor document. Say 'evidence on record' and link to it.

## 1 Readiness Gate

1 · READINESS GATE
Computed before any content. Determines what may be generated.
REQUIREMENTS BY ARTIFACT
Read from the single gate table in F_06E (sheet 0), computed by Assessment. This framework never restates a value.
UNIVERSAL BLOCKERS
# | Condition
1 | Any input field marked stale or conflicted
2 | Any traction claim below evidenced confidence
3 | Any financial actual below evidenced confidence
4 | Market sizing with fewer than two disclosed methods
5 | Validation at Tier 1 — simulated only. Blocks everything in this stage.
6 | Any uniqueness claim not checked against the competitive landscape
7 | An unresolved founder dispute — it will surface in diligence regardless of the document
BLOCKING REPORT RULES
Rule | Reason
Every blocker states what would unblock it, and roughly what that costs | A blocker with no route is an obstruction
Always state what IS available | Even where the answer is nothing
Give the shortest path forward, ranked | —
Never soften | A founder who believes they are ready when they are not will burn an investor relationship permanently
Refuse rather than weaken | Including on founder insistence

## 2 Teaser

2 · TEASER
One page. Its only job is to earn a meeting — not to explain the business.
PURPOSE AND MOMENT
Attribute | Value
Sharing stage | First contact · screening phase 1
Audience | Target investor, cold
Job | Catch and test interest. If interest appears, the pitch deck follows.
Why it exists | A teaser is faster to read than a deck, which raises the conversion to a first conversation
THE EIGHT ELEMENTS
Element | Details | Source
Company overview | Elevator pitch (brief description) · mission statement | concept.elevator_pitch · strategy.mission
Market opportunity | Market size · target audience · target market problems | market.sizing · market.segmentation · problem.selected
Product / service overview | Core offering · value proposition (the solution) | model.offerings · concept.value_proposition
Revenue model | Revenue streams | model.offerings[].revenue_model
Traction | Milestones achieved · key metrics | assessment.evidence — EVIDENCED ONLY
Team | Founders and key team · advisors · relevant experience overview | principal.* · team.*
Funding requirements | Investment ask · use of funds | financial.funding_requirement · strategy.phases
Contact information | Name · phone · email · LinkedIn | principal.core
RULES
Rule | Reason
One page | Not a short deck and not a two-page summary
Keep it brief throughout | The format is the point. Density defeats it.
Maximum five numbers | A teaser dense with figures gets skimmed and discarded
Traction omitted entirely where nothing is evidenced | An empty traction section is worse than no section
No projections | They belong in the deck, after interest exists
Elevator pitch used verbatim from state | Not rewritten here
Leave questions deliberately unanswered | Its job is to earn a meeting, not to close one

## 3 Pitch Deck

3 · PITCH DECK
Ten to fifteen slides. Shared post-interest, when an investor has asked for it.
PURPOSE AND MOMENT
Attribute | Value
Sharing stage | Post-interest · screening phase 2
Audience | Interested investor
Prerequisite | The investor requested the deck. It is not sent cold.
Job | Give a better understanding of the opportunity
THE FOURTEEN ELEMENTS
# | Slide | Details | Rule
1 | Company information | Name and logo · website · company LinkedIn · the hook (elevator pitch) | One sentence someone repeats accurately
2 | Problem | The target market problems, in the customer's words | Maximum three. Severity evidence shown.
3 | Solution | One solution per problem, from the product's angle | 1:1 with slide 2, in the same order
4 | Product overview | Key features · user journey overview · screenshots | Real screenshots only. Never mockups presented as product.
5 | Market validation | Market size · behaviour and trends · competitive landscape | SOM leads, not TAM. Method disclosed.
6 | Business model | Revenue streams · unit economics | Contribution shown in currency and percentage
7 | Milestones & roadmap | Future milestones · timeline | Tied to the ask. What does this money buy?
8 | Traction | Milestones achieved · key metrics | Omitted entirely where nothing is evidenced
9 | Competition & moat | Competition comparison matrix · competitive edge | From the landscape matrix. The venture appears as a row.
10 | Go-to-market | GTM objectives · product and commercial · communication tactics | Motion justified against the buying process
11 | Team | Founders and key team · advisors · relevant experience | Names the capability gaps. Honesty reads as competence.
12 | Financial projections | P&L projections overview | Three years. Assumptions visible. Labelled as projections on the slide.
13 | Funding requirements | Investment ask · use of funds · funding round dynamics | Use of funds mapped to the milestones on slide 7
14 | Contact information | Name · phone · email · LinkedIn | —
RULES
Rule | Reason
~12 slides, band 9–16 | An appendix is permitted and encouraged; the main deck stays short
Concise, visually appealing, and it tells a story | The three guidelines from the structure, in that order of importance
Every number carries its confidence | Projections labelled on the slide, never in a footnote
Slides 2 and 3 are 1:1 in the same order | The most common structural error in decks
Traction is omitted, not padded | Signups are not traction unless retention is shown
Team slide names the gaps | Investors assume gaps exist; hiding them costs credibility the deck cannot recover
Use of funds maps to named milestones | "Product and marketing" is not a use of funds
The moat is checked against the landscape | A uniqueness claim that fails the matrix fails in the meeting
INVESTOR VARIANTS
Variant | Emphasis
Angel | Founder, problem and early signal. Lighter on financial detail.
Seed VC | Market size, unit economics, and the path to the next round
Strategic | Fit with the acquirer's business and integration potential
Impact | Measured impact metrics
Rule | Variants change emphasis and ordering. They never change a number or a claim.

## 4 Meeting Deck

4 · MEETING DECK
The fourth tier · 3–5 slides on the four Whys
The fourth tier. Three to five slides built on the four Whys, rendered from the venture record like every other artifact. It is not a short version of the pitch deck: it has a different spine, a different audience moment and its own readiness treatment.
Tier | Length | Audience moment | Spine
Teaser | 1 page | Before a reply | Can they see the shape of it in thirty seconds
Meeting deck | 3 – 5 slides | In the room, first meeting | The four Whys
Pitch deck | 12 – 18 slides | After interest, before diligence | The full investment case
Information memo | 8 – 15 pages | In diligence | Ranked risks first, then the plan
THE FOUR WHYS
Slide | Why | Reads from | What it must not do
1 | Why this problem | market context · validation | Open with the solution. The problem earns the next four minutes.
2 | Why this solution | business model · product | List features. It answers why this shape of solution, not what it does.
3 | Why this team | assessment · People, incl. founder-market fit and distribution | Show CVs. It answers why these people for this market.
4 | Why now | market context · regulatory read | Claim urgency without a cause. "Now" needs a named change.
5 | The ask | financial model · terms | Appear before the four Whys have landed. Optional, and last.
RULES
Rule | Reason
Rendered from state, never from the pitch deck | One source, many renders. Cutting the deck down reproduces its errors in fewer words.
Five slides is the ceiling | It is a conversation opener. A sixth slide means it has become a pitch deck.
Its own readiness treatment | A venture can be ready to have a conversation before it is ready to send a full case.
Why now needs a named change | Regulation, technology, cost, or behaviour. "The market is growing" is not a why now.
The ask is optional and last | A meeting deck that opens with the ask has skipped the part that earns it.
EXPORT
Exports md, pptx and pdf through FOUNDATION_06, from the same venture state as every other artifact.

## 5 Information Memo

5 · INFORMATION MEMO
The detailed case, with the working shown
The information memo is the pitch deck with the evidence left in. A deck makes the case in eighteen slides with one figure per claim; the memo makes the same case with the method behind every figure, for a reader who has already decided to look properly and who will read it with the founder absent. It is built from the venture record, never by expanding deck bullets.
AGAINST THE DECK
The deck | The memo
~12 slides, band 9–16 | Eight to fifteen pages
One figure per claim | The figure, its method, and its source
Risks near the end, if at all | Ranked risks before the plan
Read in a room with the founder present | Read alone, with the founder absent
Designed to persuade | Designed to withstand
STRUCTURE
# | Section | Contains | Reads from
1 | The venture in one page | What it does, for whom, and the sentence that survives a summary | concept.*
2 | Problem and evidence | The problem, with every piece of evidence and its provenance | 03 Ideation, 04 Market
3 | Market, counted | TAM, SAM and SOM with the counting method stated, not just the numbers | 04 Market
4 | Solution and product | What is built, what is designed, and what is neither | 06.2, 09 Product
5 | Model and economics | Revenue model, pricing basis, contribution per unit before any growth curve | 05 Strategic, 07 Financial
6 | Traction and performance | Live KPIs where systems are connected, stated as unavailable where not | 10 Performance
7 | Ranked risks | At least five, ranked, each with what would retire it | 02 Assessment, 12 Scoring
8 | Team | The named lines: founder-market fit, distribution capability, and the gaps | 06.7, 12 Scoring
9 | Regulatory standing | The named instruments, held or absent | 06.6 Legal
10 | The plan and what it needs | Phases with exit conditions, and the raise against them | 05 Strategic, 07 Financial
11 | Terms and exit position | What is offered, and an honest exit read | 11 Investment Assets
EXPORT
Downloads as a branded document in DOCX and PDF, rendered from state through FOUNDATION_06 and carrying the brand system built in F_05A. The download sits on the section itself, beside the deck.
RULES
Rule | Reason
Written from the record, never from the deck | Expanding slide bullets reproduces the deck’s errors at greater length.
Risks come before the plan | A memo that buries risk is a pitch, and a diligence reader treats it as one.
Every figure carries its method | The memo is where a number without a method gets found.
Unavailable performance is stated as unavailable | Omitting it implies there is nothing to show, which reads worse.
It ships only when the deck ships | Same readiness gate. Not a route around a blocked deck.

## 6 Named Lines

6 · NAMED LINES
Two things an investor reads first, kept visible outside the composite
Team and regulatory standing are both scored inside Feasibility. That is correct for the model and wrong for the reader: once inside a dimension they disappear into one number, and they are the first two things an investor checks. Both therefore appear as their own named lines in the investor materials, carrying the sub-pillar score and its evidence.
Named line | Reads from | Why it is surfaced
Team | assessment.by_sub_pillar.People | Every early-stage valuation method in F_06B — Scorecard and Berkus — leads with team. A deck that hides it behind a Feasibility score is answering a question the investor did not ask.
Regulatory standing | assessment.by_sub_pillar.Regulations | For a regulated venture this is the first check. It is also often a strength: a hard-won licence is an asset, and burying it in a composite throws that away.
THE PAIRING WITH THE CEILING
The regulated-sector ceiling in F_02 handles the downside: a venture that cannot legally operate has its composite capped. The named line handles the upside: a licence held is stated as an asset rather than averaged away. One mechanism for each direction.
RULES
Rule | Reason
A named line is a readout, never a second score | It reads the sub-pillar. It does not recompute it, and it never adds weight.
The confidence travels with it | A team score at 0.3 confidence must not appear as a bare number.
Where the sub-pillar is excluded at this stage, the line says so | Silence reads as zero.
No named line for anything else | Two is the point. A deck of named lines is just the composite again, longer.

## 7 Branding & Output

7 · BRANDING & OUTPUT
How the documents are rendered on screen and delivered as files.
TWO RENDERINGS, ONE SOURCE
Both artifacts are produced twice from the same content: rendered on screen inside the venture file, and exported as a branded file for sending. The screen rendering is the artifact itself — not a summary, an outline, or a table describing it.
Rendering | Purpose | Rule
On screen | The founder reads and approves the actual document before it leaves | Every slide and every teaser element renders in full, in order, with its real content
Branded file | What is sent to an investor | PDF for the teaser; PDF and editable deck for the pitch
SCREEN RENDERING RULES
Rule | Reason
Each slide renders as a slide | A table listing slide titles is an outline, not a deck. The founder cannot approve what they cannot see.
Slides appear in deck order, numbered | The sequence is part of the argument
Every element carries its real content | No placeholders, no "content from section 6.2"
Evidence lines shown beneath the claims they support | So the founder can see what each slide rests on
Source attribution per slide | Which framework the content came from — traceability without cluttering the slide
Evidence origin per claim | own material or public, carried into the file so the platform can build the Seal's evidence summary
The download sits above the rendering, not instead of it | The file is the export; the rendering is the document
BRANDING
Element | Source | Notes
Logo and marks | brand.symbolism | Where no logo exists, the wordmark is set in the brand typeface
Colour | brand.symbolism.visual_direction | Applied from the agreed direction
Typography | brand.symbolism.visual_direction | Heading and body per the brand spec
Tone of voice | brand.communication.tone_of_voice | Applies to every line of copy in both documents
Keywords | brand.communication.keywords | Including the words the brand does not use
HUMAN GATE
Nothing investor-facing is released without founder approval. Both renderings are watermarked as draft until then. The screen rendering exists so that approval is informed rather than nominal.

## 8 Deck Construction

8 · DECK CONSTRUCTION
Length, order and what the evidence supports
The framework previously stated deck length two ways — 10–15 in one place and 12–18 in another. It is stated once here, anchored to evidence, and the other statements are corrected to match.
LENGTH
Measure | Value | Source
Target length | ~12 slides | Papermark 2026 deck analysis (T2)
Acceptable band | 9–16 slides | Same
Below 9 | Usually missing something an investor will ask for | —
Above 16 | Reading drops off, and the later slides are the ones not read | Same
ORDER · TRACTION-FIRST AT THE STAGE BAR, COMPANY-FIRST BEFORE IT
Position | What goes here | Why
1–3 | Traction, or the closest thing to it | The evidence says the first three slides decide whether the rest is read. A venture with no traction leads with the strongest evidence it does have, and says so plainly.
4–6 | Problem and market, counted | By this point the reader is deciding whether the market is worth the time.
7–9 | Solution, model and economics | —
10–12 | Team, then the ask | The team slide stays prominent. It is one of the most-read slides in the deck.
RULES
Rule | Reason
Deck length is stated once, here | Two numbers in one framework is how a generated deck ends up at neither.
The source and its caveat travel together | The sample is Western — US 33%, UK 9%, DE 8%. It is the best available, and it is not MENA.
No MENA reading-behaviour figure is asserted | None exists that is credible. QuidQuo's own share_events will fill this over time, read only from ventures that gave the improvement permission.
One order rule (O2, adopted) | Traction-first when the venture has traction evidence at its stage bar; company-first before that. The deck says which applies. The prototype's mismatch (C19) is closed by this one rule.
Name what is missing | Whatever the order, name what is missing rather than hiding it at slide 11.

## Method

METHOD
Step | Action | Output | Rule
1 | Compute the readiness gate for the requested artifact. | assessment.readiness_gate | Always first. Before any content work.
2 | If blocked, produce the blocking report and stop. | Blocking report | Never generate a weakened artifact instead.
4 | Collect source fields for every section of the artifact. | Field map | Every section names its sources.
5 | Verify confidence on every field against the evidence requirements. | Confidence audit | Any shortfall blocks or forces a projection label.
6 | Draft the artifact, formatting and sequencing only. | Draft | No number originates here.
7 | Apply brand_assets templates. | Formatted artifact | From F_05A document templates.
8 | Attach the confidence profile. | artifact.confidence_profile | Proportion of claims at each confidence level.
9 | Run the artifact-specific quality bar. | Pass or rework | See Quality sheet.
10 | Record the state snapshot that produced it. | artifact.state_snapshot | Any artifact must be traceable to its source state.
11 | Present to the founder for approval before it leaves the system. | — | Mandatory human gate. Nothing auto-publishes.
ORDER AND FINAL STEP
Step | Action
1 | Compute the readiness gate before generating any content.
2 | Where blocked, produce the blocking report with the route and the cost.
3 | Teaser first — eight elements, one page.
4 | Pitch deck second, and only where the gate passes — fourteen elements.
5 | Apply branding, produce both files, watermark as draft.
Last | Founder approval before release.
Never | Create a number. Every figure traces to state.
Never | Weaken an artifact to get it through the gate.


## Step Map

STEP MAP · ROUND 2 (FOUNDATION_04, Agent Build Standard)
Each method step marked code (rules are enough, run deterministically), single call (one model call), agent (judgement over several steps) or person (a human gate). First classification by the founding team, for the CTO to confirm when the agent is built.
Step | Action | Runs as
1 | Compute the readiness gate for the requested artifact. | code
2 | If blocked, produce the blocking report and stop. | single call
4 | Collect source fields for every section of the artifact. | single call
5 | Verify confidence on every field against the evidence requirements. | code
6 | Draft the artifact, formatting and sequencing only. | single call
7 | Apply brand_assets templates. | agent
8 | Attach the confidence profile. | agent
9 | Run the artifact-specific quality bar. | agent
10 | Record the state snapshot that produced it. | code
11 | Present to the founder for approval before it leaves the system. | person

## Elicitation

ELICITATION
F_06A · Build › Investment readiness · teaser and deck
PURPOSE
No number originates here. The agent formats and sequences existing state. The founder approves release, because the document goes out under their name.
PAUSE POINTS
After step | What the founder decides | The question asked | Options offered | If they choose otherwise
At the gate | Nothing. The gate is computed. | If the gate fails, here is what is blocking and what it would take to clear it. | N/A | The agent refuses to weaken an artifact to get it through, including on founder insistence.
After draft | Which variant, and any correction | Here is the deck. Every figure traces to state. Anything wrong? | Approve · correct a figure · change the variant | A corrected figure is corrected at source, in the framework that owns it, never only on the slide.
Before release | Approval to send | Nothing goes out until you approve it. It carries your name, not mine. | Approve · hold | Watermarked draft until approved.
RULES
Rule | Reason
The agent asks only what is the founder's to decide | Selection, scope, price, risk appetite and trade-offs are founder decisions. Anything the agent can determine from evidence, it determines.
One question per pause | A pause carrying three questions gets one answer and two silent defaults.
Every question states what it changes downstream | A founder cannot weigh a decision whose consequence is hidden from them.
Options are real, and the recommended one is named | Presenting a recommendation as a neutral menu is a way of avoiding responsibility for it.
A choice against the recommendation is recorded, not argued | Once. The reasoning is already written down. The founder may know something the evidence does not carry.
The agent does not advance past an unanswered pause | A default taken silently becomes an assumption nobody remembers making.
Every answer is written to state with who gave it and when | A decision without provenance is indistinguishable from a guess later.
A correction is made at source, never on the slide alone | Two versions of one number circulating in a small market is unrecoverable.
The agent refuses rather than weakens | A weak deck to a real investor is permanent. That investor does not look again.
NEVER ASKED
The agent must not ask | Because
Anything already in state | Re-asking signals the agent did not read the file, and invites an inconsistent second answer.
Anything a connected channel or uploaded document already answers | A fact from a source outranks a fact from memory.
A question whose answer the agent will override anyway | Asking for form and then ignoring the answer is worse than not asking.
For a number the framework is meant to compute | If the agent asks the founder for the market size, the framework has failed.
The founder for a number | Every figure traces to a framework. Asking means the state is incomplete, and that is a gap to record.

## Session

SESSION
F 06A Investor Materials · the working session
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
1 Readiness Gate | The computed gate, and what blocks it if it fails | assessment.readiness_gate
2 Teaser | Eight elements, one page, maximum five numbers | investment.teaser · 11.1
3 Pitch Deck | Fourteen slides rendered in full, not an outline | investment.pitch_deck · 11.2
4 Branding & Output | Branded files, watermarked draft until approved — FOUNDER APPROVES RELEASE | investment.artifacts · 11.1–11.2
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
This framework writes to: Section 11 · Investment Assets, sub-sections 11.1 and 11.2

## Decision Rules

DECISION RULES
Rule | Threshold | Action | Rationale
No origination | Zero numbers created by this agent | Reject any artifact containing one | Every figure must be traceable and defensible.
Gate precedence | Readiness gate computed before content | Always | Prevents wasted generation and weak output.
Refusal over weakness | Blocked → blocking report, never a weakened artifact | No exception, including on founder insistence | A weak deck to a real investor is a permanent cost.
Stale input | Any stale or conflicted input blocks | Regenerate upstream first | Artifacts built on stale state contradict each other.
Traction evidence | Evidenced only | Omit the section otherwise | Unevidenced traction is the fastest credibility loss in diligence.
Projection labelling | Visible on the slide or page, not in a footnote | Rework | Footnoted projections read as concealment.
Tier 1 block | Simulated-only validation blocks all artifacts | Report the path to Tier 2 | Simulated evidence cannot support investor claims.
Problem–solution parity | Slides 2 and 3 are 1:1 in the same order | Rework | Most common structural error in decks.
Gap disclosure | Team slide names capability gaps | Rework if hidden | Investors assume gaps. Hiding them costs more than having them.
Use of funds specificity | Mapped to named milestones | Rework | 'Product and marketing' is not a use of funds.
Named acquirers | Where an exit slide is included (only when F_06G sets terms.exit.slide_permitted), it names companies | Rework | Categories say nothing. The standard deck has no exit slide.
Memo risk section | ≥5 ranked risks with mitigations | Block without it | A memo without risks is not credible.
Variant integrity | Variants change emphasis, never numbers or claims | Reject divergent variants | Two versions of a number in the market.
Human gate | Founder approval before any artifact leaves | Mandatory | Nothing investor-facing auto-publishes.
Evidence origin | Every claim | Block release if untagged | The Seal summary is built from it.
No agent seals | Any copy | Reject 'sealed', 'certified', 'verified by QuidQuo' | The platform issues the Seal; agents never word one.
Shared by Deal Flow | Any send | Through an Access Permission, one to one | Build produces; Deal Flow shares on the founder's confirmation.

## Output Contract

OUTPUT CONTRACT
Field path | Type | Gate | Confidence | Notes
assessment.readiness_gate | object | — | computed | Always computed first
assessment.venture_score | object | — | read | Read from Assessment (F_06E); Build never scores
investment.teaser | object + file_ref | ≥40 · 0.40 · Tier 2 | — | 1 page · max 5 numbers
investment.pitch_deck | object + file_ref | ≥55 · 0.60 · Tier 2 | — | ~12 slides, band 9–16 + optional appendix
investment.pitch_deck.investor_variant | enum | — | — | Emphasis only
investment.info_memo | object + file_ref | ≥55 · 0.70 · Tier 3 | — | BUILT FROM SCRATCH · 8–15 pages · prose
<artifact>.confidence_profile | object | — | computed | Share of claims at each confidence level
<artifact>.state_snapshot | reference | — | — | Traceability · mandatory
FIELDS
Field path | Type | Max | Confidence expected | Notes
assessment.readiness_gate | object | — | computed | Always computed first
investment.teaser | object + file_ref | ≥40 · 0.40 · Tier 2 | — | 8 elements · 1 page · max 5 numbers
investment.pitch_deck | object + file_ref | ≥55 · 0.60 · Tier 2 | — | 14 elements · ~12 slides, band 9–16
investment.pitch_deck.variant | enum | — | — | Emphasis only, never a different number
<artifact>.confidence_profile | object | — | computed | Share of claims at each confidence level
<artifact>.state_snapshot | reference | — | — | Traceability · mandatory
<artifact>.approved_by_founder | bool | — | — | False blocks release
<artifact>.claims[].evidence_origin | enum | — | — | own_material / public, with source and date. Feeds the Seal's evidence summary.

## Quality & Anti-Patterns

QUALITY BAR & ANTI-PATTERNS
PASS CRITERIA
1 | Readiness gate computed before any content generation
2 | No number originates in the agent — every figure traces to state
3 | No stale or conflicted input used
4 | Traction claims evidenced, or the section omitted
5 | Projections labelled visibly on the slide or page
6 | Teaser is one page with ≤5 numbers
7 | Deck is ~12 slides, band 9–16 with problem and solution 1:1
8 | Team slide names capability gaps
9 | Use of funds mapped to named milestones
10 | Any exit slide, where permitted by F_06G, names actual companies
11 | Memo includes ≥5 ranked risks and the assumption register
12 | Memo includes the conservative financial case
13 | Confidence profile attached to every artifact
14 | State snapshot recorded
15 | Founder approved before release
ANTI-PATTERNS
Anti-pattern | Example | Why it fails
Generating through the gate | Producing a deck anyway because the founder insisted | A weak deck to a real investor is permanent. That investor does not look again.
Inventing a number | Filling a missing metric with a plausible figure | The single most damaging failure this system can produce.
Padded traction | '2,400 signups' with no retention data | Experienced investors read this as an absence of traction.
Footnoted projections | Projections presented as figures with a small disclaimer | Reads as concealment. Costs more credibility than the numbers gain.
TAM-led market slide | Opening with a $47B TAM | Signals the founder does not understand their own market.
Mockups as product | Design renders presented as screenshots | Discovered in the demo. Unrecoverable.
Hidden gaps | Team slide implying full coverage | Investors assume gaps. Concealment costs more than the gap.
Vague use of funds | 'Product development and marketing' | Suggests the ask was reverse-engineered from a target, not built up.
Category acquirers | 'Strategic players in the sector' | Says nothing. Signals no exit thinking has happened.
Salesy memo | Memo with no risk section | Signals naivety or concealment. Both are discounted.
Divergent variants | Different numbers in the angel and VC decks | Two versions of one truth circulating in a small market.
Auto-publish | Artifact released without founder approval | The founder owns what goes out under their name.
Anti-pattern | Instead
Generating through the gate | A weak deck to a real investor is permanent. That investor does not look again.
Inventing a number | The single most damaging failure this system can produce
Padded traction | Signups with no retention read as an absence of traction
Footnoted projections | Reads as concealment. Costs more credibility than the figures gain.
TAM-led market slide | Signals the founder does not understand their own market
Mockups presented as screenshots | Discovered in the demo. Unrecoverable.
Hidden capability gaps | Investors assume gaps. Concealment costs more than the gap.
Vague use of funds | Suggests the ask was reverse-engineered from a target
A teaser with more than five numbers | It gets skimmed and discarded
A teaser sent as a short deck | Different document, different job
Divergent variants | Two versions of one number circulating in a small market
Release without founder approval | The founder owns what goes out under their name
A slide saying 'verified by QuidQuo' | Use 'evidence on record' and link to it. The Seal is the platform's, not the copy's.