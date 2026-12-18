# FOUNDATION_01_Venture_State_Schema

> **Round 2 · 16 December 2026.** Updated by the founding team from the prototype review (Framework and Agent Updates v1.3; Prototype Gap List v2.8); for Fouad's review. Governing product set: Product Story v3.9, Stage Anatomy v3.10, Roster and Orchestration v1.9, Entity and Data Model Brief v5.9, The Product Scope: Round One v5.5, My Product Decisions for the Extended Scope (16 December 2026).
> **Changed in this version:** investors and holders outside the platform are Parties with a counterparty role (PL_03); assessment.performance.* and assessment.readiness_gate in Assessment's namespace; subscription.recommendation.* replaces package.*; registers.conflicts typed (D7); five platform namespaces added for the new Release 1 frameworks (rhythm, relationships, capacity, seal, credentials); one dilution engine; the twin as a view (FC5, FC16, FC18).


## Overview

VENTURE STATE SCHEMA
The canonical object. Every agent reads and writes here.
WHY THIS EXISTS
Requirement | "Major edits in one step should affect the steps before as well"
Why prompting fails | No amount of instruction makes an agent remember what a change invalidated three stages ago.
The solution | Every piece of venture knowledge lives in one addressable place with enough metadata to know what depends on it.
FOUR GOVERNING RULES
# | Rule
1 | Single writer per field. Exactly one agent owns each field. No agent writes outside its namespace.
2 | Nothing is a blob. If it will be referenced, compared, scored, or invalidated, it is a typed field.
3 | Every field carries its own history. Value alone is insufficient — provenance, confidence, actor and lineage travel with it.
4 | Every run is scoped to one principal. A shared senior or specialist reads only that venture's space plus explicit Permissions, enforced at retrieval, not in prompts.
SHEET GUIDE
Organisation Mode | Party and Membership — the Release 1 entity model. Single venture or organisation, and a venture in formation.
Assessment Rubric | Four dimensions, fourteen sub-pillars, 128 measures; assessment depth, capability need, team preview
Field Envelope | The metadata wrapper every leaf field carries, including actor and evidence origin
Confidence Ladder | The four levels and what each permits
assessment.analysis | The Phase 1 analysis layer, the gated Finding, and the terms that keep them apart
Namespace Map | All 40 namespaces and who owns them
Field Reference | Key fields per namespace — root fields and computed fields marked
Platform Records | Records that sit beside venture state, not in it: runs, Human–Machine Index events, the Seal, support cases, the Licence Decision Record
Structural Rules | The rules that keep the object consistent
SCOPE OF THIS REVISION
Founder side, Release 1, as set by the founding team's decisions of 27 November 2026. Investor-side records (vehicle, thesis, screening, the investor's Position) and the Release 3–4 records (rooms, Confirmation, holders, transfers, tenders, price marks) are named where a founder field must leave room for them, and specified in their own passes.

## Organisation Mode

PARTY, MEMBERSHIP AND ORGANISATION
Party and Membership are the Release 1 model. principal.* and organisation.mode migrate into them.
THE MODEL
A person or an organisation is a Party. A Party relates to a venture through a Membership, which carries its role, its access and when it started and ended. Access is never inferred from who signed up: it derives from the Membership. One Party can be a founder in one venture and, from Release 2, an investor elsewhere, without a second account.  The venture is the asset everything hangs off: subscription, roster, capacity, knowledge base, pipeline and holdings attach to the venture, never to a Party.
FIELDS
Field | Type | Owner | Notes
party.id | id | Identity | Stable. A founder captured by proxy keeps the same id when they join directly.
party.kind | enum | Identity | person / organisation
party.profile | object | Identity | For a person: the six onboarding sections (principal.*). For an organisation: name, type, headquarters, founded.
membership[] | array | Identity | {party_id, venture_id, role, access, started_at, ended_at, captured_by}. Every change is an event; ended memberships are kept.
membership[].role | enum | Identity | founder · admin · member · advisor · decision_maker (organisation). Investor roles arrive in Release 2.
membership[].access | object | Identity | What the member can see and do. Any change is escalated and confirmed (FOUNDATION_04, Human Gates).
venture.status | enum | Identity | in_formation / active. A venture in formation exists for someone with no idea yet, so the readiness assessment has somewhere to live.
organisation.mode | enum · derived | Engine | single / portfolio. Derived: portfolio when an organisation Party holds memberships in two or more ventures. No longer captured as a field.
organisation.decision_rights | object | Identity | Who signs off capital. Decides who a blocked venture escalates to.
organisation.accounts | array | Identity | Connected at organisation level. Every venture inherits unless scoped otherwise.
organisation.subscription | object | Staffing | The organisation ladder: roll-up, central billing, pooled capacity, governance layer. Banded by venture count.
MIGRATION FROM principal / venture
Today | Becomes | Why it is cheap
principal.team.founders[] | A Party each, with a founder Membership | Each record already has a stable id: a mapping, not a re-capture
principal.* (the six sections) | party.profile for each founder; venture-level fields stay venture-scoped | Profile data was always about the person
organisation.mode (captured) | Derived from memberships | Nothing downstream needs it as an input
meta.permissions.* | meta.improvement_permission.* | Rename only. 'Permissions' now means the Access Permission in access.*
Investors and holders outside the platform | A Party with a counterparty role from Release 1, held under its own lawful basis, without an account; reached only through the verified-email link (PL_03) | They hold an Investment Vehicle when they have their own account (Release 2)
RULES
Rule | Reason
No portfolio-level score is ever produced | Averaging three ventures hides the one in trouble.
Venture state never crosses between ventures | A finding in one venture is not evidence in another.
Organisation accounts are inherited, not copied | One connection, revocable in one place.
The decision maker gets a full founder record | An organisation record is not a substitute for one.
Conflicting instructions from two members are surfaced, never resolved | Authority comes from each person's role in their membership.
Switching venture switches the entire workspace | A half-switched workspace produces cross-contaminated advice.

## Assessment Rubric

ASSESSMENT RUBRIC
The deployed model. Four dimensions, fourteen sub-pillars, 128 measures.
This sheet describes what the scoring engine actually runs. Where any other document disagrees with it, that document is the defect. The engine is the truth.
Dimension | Sub-pillars | Count | What it answers
Desirability | Attractiveness · Competitiveness | 2 | Do people want this, and can you win them?
Viability | Profitability · Scalability · Durability · Defensibility | 4 | Does the money work, and keep working as you grow?
Feasibility | People · Finance · Technology · Regulations · Cultural fit · Market access | 6 | Can you build and run this, here, legally, with these people?
Impact | Outcome & Reach · Contribution & Risk | 2 | What does it change, and would it have happened anyway?
CANONICAL COUNTS
Quantity | Value | Note
Dimensions | 4 | Institutional context and team live inside Feasibility. A fifth would double-count.
Sub-pillars | 14 | Two, four, six, two.
Distinct measures | 128 | The engine total. Any other figure in any document is stale.
Impact anchor | IMP / IRIS+ / Theory of Change | ESG-disclosure readiness sits in Feasibility › Regulations, not here.
MEASURES IN SCOPE BY STAGE
The canonical per-stage schedule. A founder is never asked for all 128; the stage decides which are meaningful, and the rest are excluded rather than scored zero.
Stage | Measures in scope
1- Idea | 31
2- Business Plan | 37
3- Prototype | 42
4- MVP | 47
5- Early Traction (Pre-Revenue) | 60
6- Revenue Generation | 64
7- Profitability | 68
8- Corporate | 90
STATE FIELDS
Field | Type | Owner | Notes
assessment.rubric_version | string | Assessment | Bumped only when the rubric itself changes.
assessment.stage | enum | Assessment | One of eight. Decides which measures are in scope.
assessment.by_dimension | object | Assessment | Four dimensions.
assessment.by_sub_pillar | object | Assessment | All fourteen. A dimension score that hides a failing sub-pillar is a summary, not an assessment.
assessment.ceiling | object | Assessment | The regulated-sector cap, if one is in force, with its reason.
assessment.measures_in_scope | int | Assessment | Of 128, filtered by stage.
assessment.measures_excluded | array | Assessment | Named, not just counted.
assessment.confidence | float | Assessment | 0–1, never separated from the composite.
STATE FIELDS ADDED · DECEMBER 2026
Field | Type | Owner | Notes
assessment.depth | enum | Assessment | readiness (no idea yet: the conversation) · idea (conversation + public sources) · building (KYV on what exists) · full (raising: the venture's documents). Recorded with the evidence the run rested on.
assessment.model_version | string | Assessment | The model that produced the score and the Finding. The same judge for free and paying users.
assessment.capability_need | object | Assessment | {missing_roles[], skills_gaps[]}. Identified, never acted on: no job posts, recruiting or training. Team level; visible to the venture's admins only; the person aware.
assessment.team_preview[] | array | Assessment | {senior, tasks[≤3], status: proposed}. Drafted from the capability need and Staffing's draft recommendation. Proposals owned by each senior, never runs; none runs until the founder pays.
assessment.free_cap | object | Assessment | One free assessment per venture, with a cap on document volume. Reassessment is part of a staffed team.
Depth changes what is read, never who judges. A readiness or idea-stage assessment uses fewer measures because fewer are meaningful; excluded measures are named, not scored zero.

## Field Envelope

FIELD ENVELOPE
Every leaf field uses this wrapper. This is what makes cascade, audit, and defensibility possible.
Key | Purpose | Required
value | The content. Typed, never a wall of prose. | Yes
type | string / number / enum / array / object / money / percent / date | Yes
status | empty · draft · confirmed · stale · conflicted · locked | Yes
provenance | founder_stated · document_extracted · agent_inferred · external_source · computed · simulated · real_world (F_04V results) | Yes
confidence | assumption · indicative · validated · evidenced | Yes
source_refs | Document IDs, URLs, interview IDs | If extracted or external
derived_from | Field paths this value was reasoned from. THE CASCADE ENGINE WALKS THIS. | Yes
version | Increments on every value change. Enables diffing. | Yes
updated_at / updated_by | Timestamp and writing agent | Yes
founder_locked | Founder has explicitly decided. Agents may flag conflict, not overwrite. | Default false
actor | {type: person | agent, id, version}. Who wrote it — what a founder asserted versus what an agent inferred. | Yes
run_id / principal_id | The run that wrote it and the venture it acted for. Shared seniors and specialists serve both sides; this keeps each side behind its own walls. | Yes
evidence_origin | own_material · market_public · combined. Set on every claim, so the QuidQuo Seal's evidence summary can be built from the record. | If a claim
note | Short agent annotation, max 200 chars. Not for analysis. | Optional
KEY DISTINCTIONS
simulated ≠ validated | Persona simulation output must never be presentable as customer evidence.
stale is automatic | Set by the dependency engine only, never by an agent's judgment.
conflicted blocks | Two sources disagree. A human must resolve before progress continues.
derived_from is mandatory | An agent that cannot name its inputs should not be writing the field.

## Confidence Ladder

CONFIDENCE LADDER
Four levels, applied identically across every stage
Level | Definition | May be used to | May NOT be used to
assumption | Stated without support. Founder belief or agent inference. | Populate drafts, drive scenarios | Appear unqualified in any Stage 6 artifact
indicative | Supported by analogy, benchmark, or secondary desk research | Justify direction, size a market roughly | Support a valuation input or traction claim
validated | Tested against real signal — interviews, pilot data, live metrics | Anchor a business model, support a deck claim | Substitute for audited financials
evidenced | Documentary proof exists in state | Anything | —
OPERATIONAL RULES
1 | Confidence never exceeds its weakest input.
2 | Confidence degrades with age — market data >12 months drops one level; benchmarks >24 months drop one.
3 | Confidence is never raised by regeneration. Only new evidence raises it.
4 | Every artifact carries a confidence profile — what share of load-bearing claims sit at each level.
HARD RULE
Any figure in the teaser, pitch deck, information memo, or valuation must be validated or evidenced — or visibly labelled as a projection with its assumption set attached. Build › Investment readiness enforces this and refuses to generate otherwise. Simulated results (validation.simulated.*) never support a figure in an investor-facing artifact.

## assessment.analysis

assessment.analysis
The analysis layer produced by the assessment before it scores. Renamed from assessment.findings (October 2026) so it cannot be confused with the Finding.
WHY IT EXISTS
Scoring compresses a data room into 128 measures rated 1–10. The analysis preserves what that compression throws away: what the business actually is, what each document shows and omits, what the metrics are when computed rather than claimed, and where documents contradict each other.  Scores are then derived FROM analysis. Every score cites an item from it, which makes the whole assessment traceable.
Field | Type | Produced by | Notes
analysis.profile | object | F_02 Phase 1 step 5 | The business reconstructed from evidence — not the founder's description
analysis.absences | array<{expected_doc, why_expected, implication}> | step 4 | Expected-but-missing documents. Never omitted, even when empty.
analysis.derived_metrics | array<derived_metric> | step 6 | {metric, computed_value, claimed_value, variance, source_docs[], method, confidence}
analysis.reconciliation | array<{check, doc_a, value_a, doc_b, value_b, variance, classification, status}> | step 7 | classification: definition / timing / error / unexplained
analysis.anomalies | array<{flag, trigger, severity, explanation, status}> | step 8 | High severity auto-generates a Phase 2 question
analysis.questions | array<question> | Phase 2 | {id, type, question, why_asked, unblocks[], accepts, source_item, status}
PROVENANCE RULES
1 | Every analysis item names its source documents. An item with no source is not evidence.
2 | Document reliability caps the confidence of any fact drawn from it.
3 | derived_metrics are ENGINE-computed. The agent supplies inputs and states the method.
4 | Unresolved reconciliations and anomalies also write to registers.conflicts / registers.risks.
5 | Question status drives what happens next — but never blocks the assessment.
THE SECOND OUTPUT — THE FINDING
On the extraction path the assessment also writes a Finding: a claim specific to this venture that could only have come from its own material. It is gated — written only when real, specific evidence supports a claim the agent can stand behind. Defined in F_02 sheet 11; gathered through the loop in F_02 sheet 12.
Field | Type | Produced by | Notes
assessment.output_path | enum | F_02 Phase 3 | extraction / no_document
assessment.finding_gate | object | F_02 step 24b | result · the five tests · what satisfied or failed each
assessment.finding[] | array<finding>, max 3 | F_02 step 24c | {finding_id, claim, why_it_matters, evidence[], provenance, provenance_split, gate, confidence, bears_on, what_would_change_it}
assessment.generic_profile | object | F_02 step 24c | Only when no Finding. {generic_label, reason, what_documents_would_surface[2–4]}
assessment.intake | object | F_02 Phase 2 | {log[], open_requests[], closed_reason}
TERMS
Term | Means | Never means
The analysis | assessment.analysis.* — profile, absences, recalculated metrics, reconciliations, anomalies, questions. What scores are built from. | A claim presented to the founder as venture-specific insight
A Finding | assessment.finding[] — a gated, evidenced claim specific to this venture, report section 21 | Any recalculated figure, anomaly or reconciliation. Those are analysis items.
Provenance | own_material (this venture's documents) / market_public (knowledge base, registers, research) / combined | A tag added after the fact. It is a condition of the Finding being shown.

## Namespace Map

NAMESPACE MAP
40 namespaces · single writer each · founder side, Release 1 (Round 2 adds five platform namespaces at the end of the map)
Namespace | Stage | Owner | Contains
meta | — | Aether | Venture identity, stage pointer, currency, operating markets · improvement_permission.* (written by Identity at onboarding)
party | Onboarding | Identity | People and organisations, with profiles
membership | Onboarding | Identity | Who belongs to the venture, in what role, with what access, from when to when
principal | Onboarding | Identity | Founder profile, thesis, capabilities, constraint set — each founder's party.profile, kept under this name for the frameworks that read it
assessment | Assessment | Assessment | Evidence, ANALYSIS, the gated FINDING, four-dimension scores, stage classification, depth, capability need, team preview, the Performance read (assessment.performance.*), the Venture score, the readiness gate (assessment.readiness_gate, moved from investment.*), the vital signs read by the twin
subscription | Purchase | Staffing | Plan (Team, Full team, Organisation), seniors staffed, kits, the credit pool, entitlements, gap → agent / kit / person map, the recommendation (subscription.recommendation.*, formerly package.*)
orientation | Build › Idea | Build | What the case needs, where to start, the module map, which completed work is stale (Orientation)
knowledge | Build › Idea | Build | Knowledge base intake, what each document changed, source reliability, folder access per agent (Knowledge Curation)
market | Build › Idea + Validation | Build | target_definition and named segments (Orientation) · sizing, behaviour, competition, value stream (F_04A)
problem | Build › Idea | Build | Problem statements, prioritisation, selected set
concept | Build › Idea | Build | Solutions, integrated concept, elevator pitch, positioning, analogues
validation | Build › Idea + Validation | Build | simulated.* — personas, questionnaire, simulation, the AI validation verdict (F_03D) · real.* — test plan, participants, results, the real verdict, evidence tier (F_04V)
business_model | Build | Build | WHO / WHAT / HOW / WHY
strategy | Build | Build | Mission, vision, objectives, phases
brand | Build › Brand | Build | Personality, behaviour, communication
product | Build › Product | Build | Requirements, prioritisation, journeys, roadmap
commercial | Build › Tactical plan | Build | Services, pricing, unit economics
growth | Build › Tactical plan | Build | Funnels, tactics, GTM, metrics. Customer marketing only — not Presence.
operations | Build › Tactical plan | Build | Functions, workflows, tasks, resources, risks
legal | Build › Tactical plan | Build | Entity structure, jurisdictions, compliance, IP, the formation cap table
org | Build › Tactical plan | Build | Functions, structure, teams, board, HR, headcount plan
intelligence | Build › Setup | Build | Business intelligence: KPI tree, instrumentation, reporting, governance (F_04C8). Not the market watch.
integrations | Build › Setup | Build | Connections to marketing channels and tools, accounting and BI tools: what each feeds, refresh, staleness (F_05C)
financial | Build › Financial plan | Build + Engine | Revenue, expenses, scenarios, P&L, cashflow, breakeven
brand_assets | Build › Brand | Build | Logo, palette, typography, visual language, applications, the brand manual
product_build | Build › Product | Build | UX foundation, build plan and architecture, prototype, MVP, build kit
investment | Build › Investment readiness | Build | Teaser, deck, memo, data room, fundraising strategy, target list. The readiness gate is read from assessment.readiness_gate, never written here. Cap table is REFERENCED, never copied. (Owner moved from Deal Flow.)
valuation | Build › Investment readiness | Build | Methods, comparables, the pre-money range (F_06B)
pipeline | Capital Formation | Deal Flow | Deals, the founder's Position, states, flags, milestones, closing checklist, counterparties, pass and withdrawal reasons
access | Capital Formation | Deal Flow | Access Permissions: owner-granted, scoped, metered, revocable. Data-room reads, released reports, and what Presence publishes.
terms | Capital Formation | Deal Terms | Term sheet, benchmarks, ownership modelling, conversion of agreements and notes, exit and the preference waterfall
holdings | Investor Relations | Investor Relations | Ownership events, the cap table after the first close, updates and cadence, information requests, governance actions
audience | Across stages | Presence | Published content, voice model, audience and Outcome records, media mentions linked back
watch | Intelligence | Market | The standing market watch: sources, items with reasons, events, mentions, open and dismiss signals
registers | all | all | Assumptions, risks, gaps, decisions, conflicts, change log. registers.conflicts carries a type: data (blocks investor materials), founder dispute (a divergence that blocks a required agreement, the founders' agreement, the raise or an exit, and is unresolved; blocks investor materials) or operational (members' disagreements; blocks nothing) (D7)
rhythm | Daily rhythm | Aether | The morning briefing, the monthly recap and the year in review, rhythm settings per agent and per event on each membership, the stood-down weekly note (PL_02)
relationships | All stages | Identity | The relationships the venture carries (the fourth moat), each as a record with its source and consent (PL_07)
capacity | All stages | Control Plane (metering) | The monthly credit pool, usage by task, scheduled and immediate runs, the three choices at the limit, tags by venture and cohort (PL_08)
seal | All stages | Platform | Seal records: origin, integrity, time and evidence for every document that leaves a team; issued by the platform, never by an agent (PL_04)
credentials | All stages | Control Plane (trust and safety) | One short-lived, scoped credential per agent and run; ask-first write abilities and their confirmations (PL_10)
OWNERSHIP RULES ADDED · DECEMBER 2026
Rule | Why
legal.cap_table is the record until the first close; from then holdings.* is, and legal.cap_table reads from it | One cap table at any moment. Ownership changes only through ownership events after the close.
The market watch is watch.*, not intelligence.* | intelligence.* already holds F_04C8's KPI tree. Two meanings of one namespace would drift.
Deal Flow writes access.* only on the founder's confirmation | A Permission is the owner's grant. Deal Flow administers its scope and metering.
terms.* and pipeline.* never write into each other | Deal Flow owns where the deal stands; Deal Terms owns what is agreed.
Dilution is computed by one engine | F_06B, F_06D and F_06H all call it; none computes dilution itself (FC18)
The venture twin is a view over the record, never a store | Its six vital signs each point to a source field; visibility follows Membership; investors never see it

## Field Reference

KEY FIELD REFERENCE
† = ROOT FIELD (wide cascade) ‡ = COMPUTED by engine, never LLM-generated
Namespace | Field | Type | Flag | Notes
meta | business_stage | enum 1–8 | † | Drives which scoring metrics apply and which artifacts are appropriate
meta | operating_markets | array | † | Cascades to sizing, legal, financial
meta | improvement_permission.platform_improvement | object | Per venture, per purpose. Asked once at onboarding (F_01 sheet 12). Off by default, refusable without loss of service. Every improvement pipeline checks it before reading. Grant and withdrawal are events.
principal | thesis.industry_focus / geo_focus / business_model_focus | array | † | Constrains all Stage 3 ideation
principal | thesis.exit_strategy | enum | † | Determines Stage 6 valuation method
principal | derived.constraint_set | object | † | Hard filters on idea generation
principal | derived.founder_assessment | object | 8-dimension operator rubric
assessment | classification.readiness_baseline | number | ‡ | Composite score
assessment | classification.confidence_factor | number | ‡ | Share of applicable metrics populated
assessment | output_path | enum | extraction / no_document. Decides whether section 21 is a Finding or the generic-profile notice.
assessment | finding[] | array ≤3 | Gated. Written only when all five gate tests pass. Provenance per evidence item. Never moves a score. Records the model version.
assessment | generic_profile | object | Only when no Finding. Labelled generic, with what supplying documents would surface.
subscription | entitlements | object | † | Resolved from packages.json (tiers, kits, plans) at read time. A plan never unlocks a capability.
subscription | priority_modules | array | † | Max 5, ranked by gap severity
market | segments | array | † | Max 6 · cascades to concept, BM, brand, product, growth
market | sizing.som | money | † | Ceiling on the financial projection
market | competition.players | array | † | Max 8 direct + 3 out-of-market
problem | selected_problems | array | † | ROOT FIELD #1 — widest cascade in the system. Max 5.
concept | integrated_concept | object | † | Cascades to all of Stage 4 and 5
concept | elevator_pitch | string ≤60w | † | Used verbatim in teaser and deck
validation | simulated.verdict | enum | The AI validation verdict (F_03D). Opens real-world validation; never the gate into the business model.
validation | real.evidence_tier | enum 1–3 | † | Raised only by real results (F_04V). Caps confidence on all business model and plan output.
business_model | why.revenue_streams | array | † | Shares sum to 100
business_model | why.unit_economics | object | † | contribution_margin is ‡
strategy | phases | array | † | Max 4 · drives growth, org, product, financial phasing
commercial | services[].pricing | object | † | ROOT #5 · human gate on change
commercial | services[].unit_economics.contribution_margin | money | ‡ | Engine computes
product | prioritization | array | † | MoSCoW + computed priority score
growth | metrics.cac | money | † | Per tactic and blended
growth | metrics.ltv_cac_ratio | number | ‡ | Engine computes
org | headcount_plan | array | † | IS the financial personnel line — never re-estimated
legal | cap_table | array | ‡ | All dilution math computed. SOLE OWNER — investment.* references it and must never hold a second copy.
financial | pnl / cashflow / breakeven / capital_requirements | object | ‡ | All engine-computed
financial | sensitivity | array | ‡ | Identifies critical drivers
investment | readiness_gate | object | ‡ | Computed first, always. Read by every Investment readiness framework (Build).
investment | valuation.pre_money | range | ‡ | Range, never a point
registers | gaps / risks / assumptions / decisions / conflicts / change_log | array | Written by every agent
principal.* — six onboarding sections
Namespace | Field | Type | Flag | Notes
principal | profile | object | Section 1 — identity, location, language, links
principal | background | object | Section 2 — career history, scope managed, what they shipped, prior ventures
principal | skills | object | Section 3 — strengths, hands-on distinction, acknowledged gaps, literacy answers
principal | mindset | object | Section 4 — 4–6 behavioural instances plus observed attribution patterns. No ratings, no scores.
principal | interests | object | Section 5 — recurring problems, sources followed, customer contact
principal | direction | object | † | Section 6 — ROOT fields: markets, industry, sector, niche, customer type, model category, exit intent
principal | sources | array | Connected accounts and uploaded documents, with scope and consent recorded
principal
principal | derived.constraint_set | object | † | Eight constraints including outcome shape — filters all Stage 3 ideation
principal | derived.communication_profile | object | Output format only, never substance
principal | derived.founder_assessment | object | WRITTEN BY F_02 in Feasibility > People. Onboarding produces no score.
brand_assets | logo.concepts | array | Rendered options, each scored against criteria inherited from brand.visual_brief
brand_assets | logo.selected | reference | † | Human gate — see FOUNDATION_04. Agent recommends, founder selects.
brand_assets | palette.options | array | Three, each with the full range and the selected logo applied
brand_assets | palette.selected | reference | † | Human gate. Cannot be set before logo.selected.
brand_assets | manual | object | Three sections. Renders the Brand Manual export.
brand_assets | manual.open_items | array | Carried from brand.symbolism — e.g. an unrun trademark search. Never omitted.
investment | cap_table | reference | POINTER to legal.cap_table. Not a field.
KEY FIELDS ADDED · DECEMBER 2026
Namespace | Field | Type | Flag | Notes
validation | real.verdict | enum | † | Kill / pivot / proceed on real results. Human gate. The gate into the business model.
validation | real.results[] | array | Structured interview entries, partial answers allowed. Reported beside the simulated result; the real result governs.
market | target_definition | object | † | Region, industry, market topics, named segments, confirmation gate (Orientation). Segments are named here and counted in F_04A.
orientation | module_map | object | Which modules the case needs, in what order, and what depends on what
orientation | stale_work[] | array | Completed work a later change has made stale. Set by the dependency engine, explained by Orientation.
knowledge | intake[] | array | Each document added: what it changed in the case, its reliability, who may read it
integrations | connections[] | array | {tool, category: marketing | accounting | bi, status, feeds[], last_refresh, stale_after}
pipeline | deals[].positions | object | {founder, investor}. Release 1: the founder's Position is active. Forward needs both; back needs one.
pipeline | deals[].state | enum | Nine states. Stalled and On hold are flags, never states: stalled set automatically, on_hold set by a person.
pipeline | deals[].milestones | array of 4 | Four closing milestones; the fourth is funds_received, confirmed by the recipient.
access | permissions[] | array | {grantee, scope, purpose, granted_at, expires_at, metered_reads, status: active | revoked}. Granted by the owner on confirmation.
terms | term_sheet | object | Analysed and benchmarked; every comparison carries a source and date.
terms | ownership_model | object | ‡ | Effect of terms on ownership, including conversion of agreements and notes. Engine-computed.
terms | exit.waterfall | object | ‡ | The preference waterfall (F_06G). Engine-computed.
holdings | events[] | array | Ownership events. Corrections by compensating event, never by editing history.
holdings | cap_table | array | ‡ | Computed from events after the first close.
holdings | governance_actions[] | array | Each escalated and confirmed.
audience | outcomes[] | array | Contacts and results linked to where they came from. Engagement is an audience signal, never evidence.
watch | items[] | array | {source, reason, citation, opened, dismissed, muted}
subscription | plan | object | Plan for the venture: tier, kits, committed capacity. Founding-member terms apply to the plan, never to capacity.
product_build | build_kit.context / prompts / architecture / evals / testing / mode | object · array · enum | Written by F_05B (added v4.4; moved here from Organisation Mode). mode: A (hand out) / B (build inside QuidQuo).

## Platform Records

PLATFORM RECORDS
Records that sit beside a venture's state, not in it. Written by the platform or the Control Plane, never by a senior.
Record | Release | Written by | What it holds
Run | R1 | Platform | Agent and version, principal, sub-agent and framework, inputs and outputs, tools called, tokens, cost, latency, status. Addressable while in flight, with its dependencies.
Human–Machine Index event | R1 | Platform | For each piece of work: whether an agent prepared it and a person confirmed, corrected or rejected it. Read in three circles. The formula comes from closed-beta data.
ALTI Score reading | R1 | Impact steward | Market impact, computed from structured fields. Reported beside the Index, never inside it.
Seal and Seal Check | R1 | Platform (deterministic) | Issued on every document that leaves a team. Certifies origin, integrity, time and evidence (own material or public sources), never merit. A public check page; 'verified' appears only there.
Support Case | R1 | Support (Control Plane) | Opened from Aether's handoff or from help-centre chat, email or a call. Closed only when the user confirms.
Licence Decision Record | R1 | Platform | Per capability, per market: off · beta only · released. Every framework that touches a regulated capability checks it.
Confirmation | R3 | Platform | One record per step two sides confirm; the confirmation signature and steward notices are rendered from it. Specified in the rooms pass.
Holder, Transfer request, Tender offer, Price mark | R4 | Platform | The secondaries market. Specified in the Release 4 pass.
No agent writes as QuidQuo. The Seal and the Confirmation are rendered by the platform from the record.

## Structural Rules

STRUCTURAL RULES
Ten rules that keep the object consistent
# | Rule | Why
1 | No duplication. mission lives in strategy; brand references it. | Duplicated fields drift. Drift is what produces a deck contradicting the plan.
2 | IDs are stable and referenced. Never renumber. | A problem_id created in Stage 3 must still resolve in the Stage 6 deck.
3 | Arrays are bounded. Every array has a max in its framework spec. | The primary defence against overwhelming output.
4 | Computed fields are read-only to agents. | An agent wanting to change a ‡ field changes its inputs instead.
5 | simulated never becomes validated by regeneration. | Only real-world data upgrades it.
6 | Every write updates derived_from. | An agent that cannot name its inputs should not be writing the field.
7 | Every write records its actor and its principal. | Shared seniors serve both sides. The principal on every run keeps each side behind its own walls; the actor separates what a founder asserted from what an agent inferred.
8 | Ownership changes only through ownership events. | A cap table edited in place cannot be audited. Corrections are compensating events.
9 | Simulated and real validation never share a field. | validation.simulated.* and validation.real.* are separate. Only real results raise the evidence tier.
10 | No agent writes as QuidQuo. | The Seal and the Confirmation are rendered by the platform from the record, identical for every party.