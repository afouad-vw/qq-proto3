# FOUNDATION_06_Output_Artifacts

> **Round 2 · 16 December 2026.** Updated by the founding team from the prototype review (Framework and Agent Updates v1.3; Prototype Gap List v2.8); for Fouad's review. Governing product set: Product Story v3.9, Stage Anatomy v3.10, Roster and Orchestration v1.9, Entity and Data Model Brief v5.9, The Product Scope: Round One v5.5, My Product Decisions for the Extended Scope (16 December 2026).
> **Changed in this version:** performance.* paths moved to assessment.performance.* (FC18).


## Overview

OUTPUT & ARTIFACTS
Two output types, one source of truth. What agents write, and what founders take away.
WHY THIS EXISTS
Requirement | Value
The requirement | Output must update the founder profile, the venture record and the investment data room — AND be extractable as Word or PDF documents.
Why one document | Two output paths built independently diverge. The exported document becomes a second source of truth, gets edited, and the edits never return.
The rule | There is ONE source of truth: venture state. A document is a RENDER of state at a moment, never a parallel record.
THE TWO OUTPUT TYPES
TYPE 1 — State write | TYPE 2 — Document export
What it is | Structured, typed fields written into the venture record | A formatted file rendered from those fields on request
Produced by | Every agent, on every substantive action | The render layer, never an agent
Frequency | Continuously | On demand, or at a stage boundary
Authoritative | YES — this is the record | NO — a snapshot, stamped and versioned
Editable | By the owning agent, or by the founder (which sets founder_locked) | Downloadable and editable outside the system, and those edits do not return
Format | JSON against the field envelope | DOCX, PDF, XLSX for the financial model
An agent never writes a document. It writes state, and state renders. This is the same separation as the deterministic boundary in the financial model, applied to prose: the agent decides what is true, and a deterministic layer decides how it looks.  The practical consequence is that a founder who exports a pitch deck, edits three slides and re-exports gets their edits overwritten — which is correct, and is stated on the cover page of every export.
THREE STATE DESTINATIONS
Destination | Namespaces | Owner | What it holds
Founder profile | principal.* | Identity Agent | The person and the team: background, skills, mindset, direction, constraints, roster, alignment
Venture record | meta · market · problem · concept · validation · business_model · strategy · brand · product · commercial · growth · operations · legal · org · intelligence · financial · brand_assets · product_build | Build Agent (+ engine) | Everything the venture is and everything built for it
Investment data room | investment.* · assessment.* · registers.* | Build › Investment readiness / Assessment; Deal Flow grants access through Permissions | What a third party would be shown: scores, evidence, artifacts, the document index, open items
The three are views over one object, not three databases. A single field appears in only one namespace and is referenced from wherever else it is needed — the deck's team slide is a reference to principal.team, not a copy of it, which is why updating a founder's role updates the deck.
SHEET GUIDE
State Output | The shape of a Type 1 write, and the four closing blocks
Document Catalogue | Every exportable document, its sections, and what state it renders from
Document Structure | The section pattern every exported document follows
Rendering Rules | How state becomes prose without becoming vague
Export Gates | What may be exported at what confidence, and what carries a watermark

## Artifact Lifecycle

ARTIFACT LIFECYCLE
How a draft becomes a committed section of the venture file
THE PROBLEM THIS SOLVES
An agent that writes straight to the venture file gives the founder a document they did not agree to. An agent that only talks produces nothing. The working session sits between: the agent drafts the actual section, the founder reads it in the panel beside the conversation, and only approval commits it.
THE FIVE STATES
State | Meaning | Visible in Venture Context | Can be edited
draft | Produced by the agent, not yet seen or not yet accepted | No | Yes, by re-drafting
in_review | Open in the panel, the founder is responding | No | Yes, by re-drafting
approved | The founder accepted this version | Yes | No — an amendment creates a new draft
stale | Approved, but a dependency changed since | Yes, marked stale | No — re-run creates a new draft
superseded | Replaced by a later approved version | No, but reachable from history | No
TRANSITIONS
From | To | Trigger | Rule
— | draft | The agent completes a step | The draft is the full section, not a summary of it
draft | in_review | The draft opens in the panel | The founder must be able to read the work, not a description
in_review | draft | The founder asks for a change | Re-draft in place. The step does not advance.
in_review | approved | The founder approves | Written to state with who approved and when
approved | stale | FOUNDATION_02 marks a dependency changed | A flag, never an automatic rewrite
approved | superseded | A later version is approved | The earlier version stays reachable
RULES
Rule | Reason
Nothing unapproved appears in the Venture Context | A founder must be able to open their file and know every word was seen and accepted.
Approval is per step, not per framework | Nine sections approved at once are nine sections approved by nobody.
A re-run never edits an approved section in place | The founder compares and approves the change rather than discovering it.
The panel shows what changed against the approved version | A silent rewrite is the fastest way to lose trust in the file.
Superseded versions are kept | The reasoning behind a rejected version is often needed at reassessment.
A stale section stays visible, marked stale | Removing it hides that the file has drifted.
Approval carries who and when | A committed section without provenance is indistinguishable from a generated one.
WHAT THE FOUNDER CAN DO WITH A DRAFT
Action | Effect
Approve | Commits to state and to the Venture Context. The step completes.
Amend | Re-drafts this step with the change. The step does not advance.
Ask a question | Answered in the conversation. The draft stays open.
Reject | The step is recorded as declined with the reason. Downstream frameworks see it as unresolved rather than complete.
Defer | The draft is kept and the framework pauses. Nothing downstream that needs it proceeds.

## State Output

TYPE 1 — STATE OUTPUT
The default. Structured, typed, addressable.
AGENTS WRITE STATE, NOT PROSE
The default agent output is a structured state write. Prose is generated only for human-facing artifacts and short conversational responses.  An agent that returns three paragraphs describing what it wrote has failed twice: it wasted tokens, and it put content somewhere the dependency engine cannot track. A paragraph is not addressable — nothing can reference it, invalidate it, or notice when it contradicts something.
EVERY SUBSTANTIVE OUTPUT ENDS WITH FOUR BLOCKS
Block | Contains | Bound
ASSUMPTIONS MADE | What was assumed, and what breaks if it is wrong | No cap, but each must be specific
DECISIONS NEEDED | What only the founder can decide | MAX 3
WHAT THIS AFFECTS | Downstream fields now stale, from the dependency graph | No cap
CONFIDENCE | The profile of this output — what share of load-bearing claims sit at each level | One line
Nothing else. No summary of what was just done, no encouragement, no restating inputs.
THE GROUNDING RULE
Example
Bad | "Consider a freemium model to accelerate adoption."
Good | "Freemium fits: validation.simulation_results shows 4/6 personas below the $79 WTP ceiling, and growth.metrics.cac targets require self-serve acquisition."
Rule | Every recommendation cites at least one state field path. A recommendation that cannot name its basis is generic advice and must be suppressed.
DEFAULT ARRAY BOUNDS
Field class | Max | Field class | Max
Problems identified / selected | 12 / 5 | Founders on the roster | 5
Market segments | 6 | Solution candidates per problem | 10
Competitors profiled in depth | 8 | Analogues per problem | 4
Personas | 6 | Product journeys | 4
Must-have features (MVP) | 12 | Name options presented | 3
Growth tactics active per phase | 5 | Visual directions presented | 3
Strategy phases | 4 | Service lines | 6
Risks in register | 15 | Packaging tiers | 4
Recommendations in any single output | 3 | Questions per assessment round | 10
Forcing prioritisation is the point. "Here are 15 growth tactics" is not advice — it is a menu that relocates the work back onto the founder.

## Document Catalogue

TYPE 2 — DOCUMENT CATALOGUE
Every exportable document, what it renders from, and when it becomes available
ONE DOCUMENT PER ELEMENT
Each area of the venture exports as its own document with its own detailed sections. A single combined "business plan" is not offered as the default, because it is the format least likely to be read and the hardest to keep current — a founder who needs to send their financial assumptions to an accountant should not have to send eighty pages.  A combined pack exists, and it is an assembly of these documents with a contents page, not a separate render.
FOUNDER & TEAM
Document | Renders from | Available after | Formats
Founder & Team Profile | principal.* · principal.team.* | Stage 1 | DOCX · PDF
Constraint Summary | principal.derived.constraint_set · team.capacity | Stage 1 | PDF
ASSESSMENT
Document | Renders from | Available after | Formats
Venture Assessment Report | assessment.analysis · scores · classification · finding[] or generic_profile · report structure | Stage 2 | DOCX · PDF
Diligence Question List | assessment.report.diligence_question_list | Stage 2 | DOCX · PDF
Evidence Inventory | assessment.evidence · analysis.absences | Stage 2 | XLSX · PDF
Tier, Kits & Capacity Recommendation | subscription.recommended_package · coverage · kits_recommended | Stage 2B | PDF
IDEATION  (Stage 3)
Document | Renders from | Available after | Formats
Orientation Brief | market.target_definition · module map · where to start | F_03O | DOCX · PDF
Problem Definition Report | problem.statements · thesis · severity · selected_problems | F_03B | DOCX · PDF
Concept & Ideation Report | concept.analogues · candidates · solutions · articulation | F_03C | DOCX · PDF
AI Validation Report | validation.simulated.* · simulated verdict · handoff to F_04V | F_03D | DOCX · PDF
BUSINESS CONTEXT  (Stage 4)
Document | Renders from | Available after | Formats
Market Context Report | market.* (full depth) | F_04A | DOCX · PDF
Real-world Validation Report | validation.real.* · evidence_tier · verdict | F_04V | DOCX · PDF
Business Model Document | business_model.* · segment_filter · reconciliation | F_04B1 | DOCX · PDF
Strategy Document | strategy.* · positioning · objectives · phases | F_04B2 | DOCX · PDF
Brand Guidelines | brand.* · name rationale · visual brief · voice | F_04C1 | DOCX · PDF
Product Specification | product.journeys · structure · requirements · mvp · roadmap | F_04C2 | DOCX · PDF
Commercial & Pricing Document | commercial.* · pricing · packaging · unit economics | F_04C3 | DOCX · PDF
Growth & GTM Plan | growth.* · motion · engine · tactics · spirals · economics | F_04C4 | DOCX · PDF
Operations Manual | operations.* | F_04C5 | DOCX · PDF
Legal Structure Brief | legal.* | F_04C6 | DOCX · PDF
Org & Hiring Plan | org.* · headcount_plan | F_04C7 | DOCX · PDF · XLSX
KPI & Reporting Framework | intelligence.* | F_04C8 | DOCX · PDF · XLSX
Integrations Register | integrations.connections[] | F_05C | PDF · XLSX
Financial Model | financial.* — the full ten-sheet workbook | F_04D | XLSX (primary) · PDF summary
PRODUCT & BRAND DEVELOPMENT  (Stage 5)
Document | Renders from | Available after | Formats
Brand Manual & Asset Pack | brand_assets.manual — logo guidelines · graphic ingredients · applications — plus logo files in SVG, PNG and EPS and the open-items list | F_05A | PDF · asset bundle
Product Build Pack | product_build.* · UX · prototype · MVP record | F_05B | DOCX · PDF
INVESTMENT READINESS  (Stage 6)
Document | Renders from | Available after | Formats
Venture Score & Delta Report | assessment.reassessment · delta · readiness_gate · model_version | F_06E | DOCX · PDF
Teaser | concept.* · market.sizing · financial summary | F_06A · gate ≥ CONDITIONAL | PDF
Meeting deck | concept.* · assessment.People · market.context · regulatory read | F_06A · own readiness treatment, lower than the full deck | MD · PPTX · PDF
Pitch Deck | The full investment narrative | F_06A · gate = PASS | PDF · PPTX
Information Memorandum | Everything, structured for diligence | F_06A · gate ≥ CONDITIONAL | DOCX · PDF
Valuation Report | investment.valuation · dilution | F_06B · gate ≥ CONDITIONAL | DOCX · PDF · XLSX
Data Room | investment.data_room · scopes · evidence_origin · cap table (referenced: legal.cap_table, then holdings.*) · registers.gaps | F_06C | XLSX · PDF
Fundraising Strategy | investment.fundraising | F_06D · gate = PASS | DOCX · PDF
Performance Read | assessment.performance.* — tabs, executive view, gaps | F_07 | PDF
Pipeline Report | pipeline.* — states, movements, reasons, milestones (founder only, never shared) | F_06F | XLSX · PDF
Terms Analysis | terms.term_sheet · ownership_model · benchmarks | F_06H | DOCX · PDF
Exit Strategy | terms.exit.* · waterfall | F_06G | DOCX · PDF
Investor Update | holdings.* · updates | F_09 | PDF
ASSEMBLIES
Assembly | Contains
Full Business Plan | Every Stage 3–5 document, with a contents page and one cover
Investor Pack | Teaser, deck, memo, financial model, data room index
Diligence Pack | Assessment report, re-assessment, evidence inventory, data room index, register extracts
December 2026: every document that leaves a team carries the QuidQuo Seal, issued deterministically by the platform — never by an agent — and linking to a public check page. It certifies origin, integrity, time and evidence origin (own material or public), never merit. In Release 1 it starts on documents founders send investors outside the platform. 'Verified' appears only on the check page.

## Document Structure

DOCUMENT STRUCTURE
The section pattern every exported document follows. Detailed and navigable, never a wall of prose.
THE SEVEN-PART PATTERN
# | Section | Contains | Length
1 | Cover | Venture name · document title · version · generated date · confidence profile · the "rendered from state" notice | 1 page
2 | Contents | Every section and sub-section, with page numbers. Generated, never hand-listed. | 1 page
3 | Summary | What this document concludes, in the fewest words that survive. Written last. | ≤1 page
4 | Decisions | Every decision this area records, each with its justification and the state paths it cites. A table, not prose. | 1–2 pages
5 | Detail | The substance, one sub-section per element, in the framework's own order | As long as the content requires
6 | Basis | Assumptions with what breaks if wrong · gaps · open decisions · confidence by claim | 1–2 pages
7 | Appendix | Reference tables, working, rejected options with their scores, source list | As required
Sections 4 and 6 are what make these documents different from a generated report. Section 4 puts every decision and its reasoning in one scannable table, so a reader can disagree with a specific choice rather than with the document. Section 6 puts everything the document is NOT sure about in one place, which is the first thing any competent reader looks for and the thing generated documents most reliably bury.
THE DETAIL SECTION — one sub-section per element
Section 5 is structured by the elements of the area, not by narrative flow. A Commercial document has a sub-section per service; a Product document has one per journey and one per capability group; a Growth document has one per funnel stage and one per tactic.  Each sub-section carries the same internal shape:
Element sub-section | Contains
Heading | The element name, numbered so it can be referenced in a conversation
What it is | 2–3 sentences. The decision, stated plainly.
Specification | The structured fields, as a table. This is the substance and it is not prose.
Why | The justification, citing the state paths it rests on
Depends on / affects | What this element reads from and what breaks if it changes
Confidence | The level, and what would raise it
FORMATTING RULES
1 | Structured fields render as tables. A specification written as paragraphs is unnavigable and unverifiable.
2 | Every section and sub-section is numbered. A reader must be able to say "section 5.3 is wrong".
3 | Nothing is duplicated between documents. Where the Growth document needs the pricing, it references the Commercial document's section number.
4 | No section is padded to look complete. An empty element renders as "Not yet defined" with the framework that would define it.
5 | Every number carries its unit and its source. A currency figure without a currency is a defect.
6 | Every claim at assumption confidence is visibly marked in the body, not only in section 6.
7 | Page count is never a quality target. A four-page document that says everything beats a forty-page one that says it three times.

## Rendering Rules

RENDERING RULES
How state becomes a document without becoming vague
THE RENDER LAYER IS DETERMINISTIC
A document is assembled from state by code, using templates. The agent does not write it.  This is the same principle as the financial model's deterministic boundary. Where an agent generates a document, three things happen: it re-words fields (so the document and the state say slightly different things), it fills gaps with plausible connective prose (so absences become invisible), and it produces a different document each time from identical state (so nothing is reproducible).  Where prose is genuinely required — an executive summary, a narrative section of a memo — the agent writes it INTO STATE as a field, and the render layer places it. The prose is then versioned, cascadable and auditable like anything else.
WHAT THE RENDER LAYER MAY AND MAY NOT DO
May | May not
Select which fields appear in which document | Change a field's value or wording
Order, group and number sections | Fill an empty field with anything but the standard empty marker
Format numbers, dates and currencies to convention | Round in a way that changes meaning
Generate contents pages, cross-references and page numbers | Summarise or paraphrase a field
Apply brand assets where they exist | Omit a confidence marker to improve the look of a page
Insert the standard notices, watermarks and stamps | Produce a document the export gate has blocked
EMPTY FIELDS
An unpopulated field renders as "Not yet defined — produced by F_XXXX", never as blank space and never as a sentence written around the absence.  This is the single most important rendering rule. A document that quietly omits what it does not know reads as complete, and the founder discovers the gap when an investor asks. A document that names its own gaps is more useful and more credible, and it doubles as a to-do list.
VERSIONING & STAMPING
Element | Rule
Document version | Incremented on every export. Shown on the cover and in the footer of every page.
State snapshot id | The state version each document was rendered from. Enables an exact reproduction later.
Generated date | On the cover and in every footer
Staleness notice | Where any source field has gone stale since the export, the next export says which and when
Edit notice | On every cover: this document is generated from the venture record. Edits made to the file do not return to the system and will be lost on the next export.

## Export Gates

EXPORT GATES
What may leave the system, at what confidence, and with what marking
THREE GATES
Gate | Applies to | Condition | If unmet
Entitlement | Every document | The producing mode is in subscription.entitlements | The document is not offered. Never a degraded version of it.
Completeness | Every document | The framework that owns it has run and passed its quality bar | Export permitted, with every unpopulated field marked and a completeness percentage on the cover
Readiness | Stage 6 investor-facing documents only | assessment.readiness_gate at the required level | Blocked. The blocking report exports instead.
Only the readiness gate blocks outright, and only for investor-facing artifacts. Everything else exports at whatever completeness exists — a half-finished product specification is useful to the founder, and marking it honestly is better than withholding it.
CONFIDENCE MARKING
Confidence of the claim | How it renders
evidenced | Plain, with the source cited in the appendix
validated | Plain, with the validation basis cited inline
indicative | Marked as indicative at first use in each section, with the basis named
assumption | Marked at every occurrence, with the assumption listed in section 6
simulated | Marked at every occurrence AND explicitly labelled as simulated, never as tested or validated
HARD RULE, from the confidence ladder. Any figure in the teaser, pitch deck, information memorandum or valuation must be validated or evidenced — or visibly labelled as a projection with its assumption set attached. Build › Investment readiness enforces this and refuses to generate otherwise.  The rule applies to the render layer as well as to the agent: a document assembled from state cannot drop a confidence marker, and a template that has no place to put one is a defective template.
WATERMARKS
Condition | Watermark
Completeness below 70% | DRAFT — INCOMPLETE, with the percentage on the cover
Any source field stale | CONTAINS STALE DATA, with the fields listed in the appendix
evidence_tier = 1 on an investor document | PROJECTIONS BASED ON SIMULATED VALIDATION
Readiness gate CONDITIONAL | The gate status and its restrictions stated on the cover
Exported by a free-tier user | No watermark. The free assessment is identical to the paid one.
The last row matters. Watermarking a free user's assessment to make the paid one look better would break the commercial firewall the whole assessment layer depends on. Watermarks describe the state of the venture, never the state of the subscription.