# Framework update — December 2026 (founder side)

Applies *QuidQuo Product Update — Summary & Framework Impact* (27 November documents) to the founder-side frameworks.
Workbooks are edited in place with the `fw_style.py` conventions. Investor-side content is left for the investor pass.

---

## Session 1 · Update · the three Foundation files

### FOUNDATION_04 Agent Contracts

| Sheet | Change |
|---|---|
| Overview | Rewritten: Aether + 9 founder-side seniors, the three levels (senior, sub-agent, specialist), every run scoped to its principal, scope note for the investor pass. |
| Agents | Roster 6 → 10 with Serves, Release and tier · exposure · autonomy. New: Deal Terms, Investor Relations, Presence, Market. Build owns `investment.*` and `valuation.*`; Deal Flow narrows to `pipeline.*` and `access.*`; Deal Terms owns `terms.*` (incl. exit); Investor Relations `holdings.*`; Presence `audience.*`; Market `watch.*`. Firewall and change log updated. |
| Sub-agents | **New, parsed by the generator.** Every sub-agent and the frameworks it runs; planned frameworks marked; F_03A maps to nothing (retired). |
| Personas | Assessment, Staffing, Aether and Deal Flow attributes updated (tier/kit vocabulary, Deal Flow as pipeline owner). Build gains the investor-materials refusal rules. **Proposed** personas for Deal Terms, Investor Relations, Presence, Market — for Product to confirm. |
| Contract Template | 11 → 15 elements: Serves, Tier, Exposure, Autonomy posture added. |
| Aether Orchestration | Sub-agent dispatch, principal in the scoped brief, six named handoffs on the founder side (incl. Support), routing rules. |
| Human Gates | Rewritten as 18 gates with owners plus the 8 escalation thresholds from Roster v1.7 §6. `validation.real.verdict` replaces `validation_verdict`; the AI verdict opens real-world validation and decides nothing. |
| Elicitation Policy, Modes, Two Doors | Vocabulary (tier, kits, plan), new seniors, organisation as a Party. |
| Control Plane | **New.** The eleven Control Plane agents with release, tier · exposure · autonomy, may / never, owner (TBC); the five rules. |

### FOUNDATION_01 Venture State Schema

| Sheet | Change |
|---|---|
| Overview | Fourth governing rule: every run scoped to one principal. Sheet guide updated. |
| Organisation Mode | Rewritten as Party, Membership and Organisation — the Release 1 model — with the migration from `principal` / `organisation.mode` and `venture.status = in_formation`. The build-kit table moved to Field Reference. |
| Assessment Rubric | Added `assessment.depth`, `model_version`, `capability_need`, `team_preview[]`, `free_cap`. |
| Field Envelope | Added `actor`, `run_id / principal_id`, `evidence_origin` (for the Seal); `real_world` provenance. |
| Confidence Ladder | The hard rule is enforced by Build › Investment readiness; simulated results never support an investor-facing figure. |
| Namespace Map | 23 → 35 namespaces. New: party, membership, orientation, knowledge, integrations, valuation, pipeline, access, terms, holdings, audience, watch. `investment` owner Deal Flow → Build. Ownership rules for the cap table and the watch. |
| Field Reference | `meta.permissions` → `meta.improvement_permission`; `validation.simulated.verdict` / `validation.real.*`; key fields for the new namespaces (Positions, flags, four milestones, Permissions, terms, holdings events, audience, watch, plan). |
| Platform Records | **New.** Run, Human–Machine Index event, ALTI reading, Seal and Seal Check, Support Case, Licence Decision Record; Confirmation (R3) and the secondaries records (R4) named only. |
| Structural Rules | Rules 7–10: actor and principal on every write; ownership only through events; simulated and real never share a field; no agent writes as QuidQuo. |

### FOUNDATION_02 Dependency Graph

| Sheet | Change |
|---|---|
| Root Fields | Added `market.target_definition` and `validation.real.verdict`; segments named in Orientation, counted in F_04A. |
| Downward Edges | Section names follow the sub-agents; validation edges split; 13 new edges: Orientation, real results, depth, capability need, integrations, Permission revoked, Venture score → grantees, funds received → holdings, follow-on → pipeline, agreed terms, shared or sealed material changing. |
| Contradiction Channels | Real results contradicting the concept go back to Idea pre-filled; Performance actuals vs plan; superseded Finding evidence. |
| Entitlement Gating | Tier, kits and plan; commercial rules that touch dispatch (plans never unlock, priority is compute only, founding-member terms, the free-assessment cap). |
| Change Protocol | Step 10: notify holders of shared or sealed material. |

### Generator · `build/build_agent_prompts.py`

Builds one prompt per sub-agent (`build/prompts/subagents/*.md`) from the new Sub-agents sheet, plus one per senior. Ten agents; planned frameworks are reported, not loaded. Fixed: change-log rows on the Agents sheet could overwrite a senior's mandate.

### Decisions taken that need a yes

| # | Decision | Why |
|---|---|---|
| 1 | The market watch is `watch.*`, not `intelligence.*` | `intelligence.*` already holds F_04C8's KPI tree. |
| 2 | Deal Flow owns `access.*` and writes it only on the founder's confirmation | The Roster gives Deal Flow the scope and metering of Permissions granted in a deal. |
| 3 | `legal.cap_table` is the record until the first close; `holdings.cap_table` after | One cap table at any moment. |
| 4 | Personas for Deal Terms, Investor Relations, Presence and Market | Written from their remits in Roster v1.7; no persona exists in the documents. |
| 5 | The AI validation verdict is an elicitation pause, not a gate; the real verdict is the gate | Summary part 3: the simulated verdict opens the Validation sub-agent. |

---

## Session 2 · Update · the Idea frameworks (Build › Idea)

### F_03B Problem Definition

| Sheet | Change |
|---|---|
| Overview | Build › Idea, framework 3 of 5. Reads `market.target_definition` (named segments, Orientation), the knowledge base and the Finding instead of F_03A's segments and landscape. Gate: target definition confirmed. Writes `problem.opportunities`. Sheet guide labels fixed. |
| 1 Problem Sources | Derived problems come from opportunities, named segments, the assessment analysis and the knowledge base. **New block: Market opportunities, taken over from F_03A** — 3–8, each with dated evidence tagged market_public and an accessibility note; every derived problem cites its source. |
| 3 Scoring & Shortlist | Reach is a share of the named segment; counts arrive in F_04A, so Reach is indicative until then. |
| Method | Step 1 loads the target definition; new step 1b finds the opportunities; anti-fantasy sources dated and tagged; unknowns go to F_03D, and those needing real people to F_04V. |
| Decision Rules · Output Contract · Quality | Opportunity count and evidence rules, named-segment rule; `problem.opportunities`, `derivation_basis`; consumers point at `validation.simulated.*`; new pass criterion and anti-pattern. |

### F_03C Ideation

| Sheet | Change |
|---|---|
| Overview | Build › Idea, framework 4 of 5. Reads named segments, current alternatives and the knowledge base; no landscape. Step 1 is now comparables and analogue search. |
| 1 Solution Sources | **New block: Global comparables, taken over from F_03A** — 2–4, with what transfers and the mandatory what_does_not_transfer, source and date. Direct players are mapped later in F_04A. |
| 3 Concept Definition · Conclusion | market_reference and the differentiator are checked against current alternatives and comparables and stay provisional until F_04A's landscape; a player found offering the differentiator there raises a contradiction. |
| Method · Decision Rules · Output Contract · Quality | Comparables step and rule; `concept.global_comparables`; riskiest assumption is the test target for F_03D and F_04V. |

### F_03D Validation → F_03D AI Validation (file renamed `F_03D_AI_Validation.xlsx`)

| Sheet | Change |
|---|---|
| Overview | Writes `validation.simulated.*` only. Controls no gate: its verdict opens Build › Validation. |
| 1 Personas | 4–6 (was inconsistent 4–8); segments named in Orientation. |
| 5 Real Interviews | **Removed** — moves to F_04V Real-world Validation. |
| 5 Analysis & Handoff (was 6) | Simulated-only analysis, labelled; **new handoff block** to F_04V: aspects ranked riskiest first with pass and fail conditions, the questionnaire, the simulated column, who to speak to. |
| Method · Elicitation · Session | Simulated verdict is mechanical: proceed_to_real_world / revise_concept / return_to_problem — never kill, never the gate. The verdict pause moves to F_04V. Evidence tier stays at 1. |
| Decision Rules · Output Contract · Quality | All paths under `validation.simulated.*`; real-world plan, results and evidence tier removed; handoff completeness and no-kill rules. |

FOUNDATION_04 (Sub-agents) and the generated Build agent now reference `F_03D_AI_Validation`.

### For the add pass

F_04V Real-world Validation must take: the handoff from F_03D, the real interview routes (structured entry, upload, partial), participant fields, two-column reporting where the real result governs, the evidence tier, the real-world test plan with fail criteria, and the kill / pivot / proceed gate.

---

## Session 3 · Update · F_04A, F_04B1, F_02

### Correction to sessions 1 and 2

openpyxl does not move merged section rows when rows are inserted. Where a row was inserted above a merged section heading, the heading stayed put and hid the data row that moved under it (e.g. a Method step lost its text). The insert routine now shifts merged ranges, every workbook was rebuilt from the October originals, and a check confirmed that every pristine string is either present or deliberately replaced. **Use the session 3 copies of the session 1 and 2 files.** FOUNDATION_02 also gains one edge: an F_04A landscape player offering the concept's differentiator → CONTRADICT.

### F_04A Market Assessment

| Sheet | Change |
|---|---|
| Overview | Build › Validation, beside F_04V. Entry gate: AI validation verdict recorded, concept confirmed. Reads the target definition, opportunities, comparables, and simulated and real validation. "Relationship to Market Targeting" replaced by "Relationship to Orientation and the Idea sub-agent": single sizing, segments counted here, boundary fixed, comparables extended not re-researched. The "never framed as a correction" and granularity rules are removed. |
| 2 Segmentation | Segments arrive named, uncounted; counted here with source. |
| Data Sources | Unit price from real validation or published price; simulated willingness to pay is never a price basis. |
| Method | Load step reads Orientation, F_03B, F_03C and validation; definition inside Orientation's boundary; counting moves here; two sizing methods, one bottom-up, reconciled (>2× investigated); global tier starts from F_03C; new step 15b re-checks the differentiator → CONTRADICT. |
| Conclusion · Decision Rules · Quality | "Never compare against Stage 3" removed; method-divergence, differentiator re-check and segment-counted rules; anti-pattern: a second sizing elsewhere. |

### F_04B1 Business Model

| Sheet | Change |
|---|---|
| Overview | Build › Business model & strategy. Reads validation.real (governs) and validation.simulated (labelled) separately. New rows: gate to enter (`validation.real.verdict = proceed`) and the evidence rule. |
| Method · Decision Rules · Output Contract | Two-column validation load; "simulated is not evidence" and "real governs" rules; why_worth_it prefers real validation, never simulated alone. |

### F_02 Venture Assessment

| Sheet | Change |
|---|---|
| Overview | Assessment › Initial assessment. Reads public sources through the shared market research specialist. **New blocks: depth by stage** (readiness, idea, building, full) and **rules of the free assessment** (depth recorded, same judge with model version, one per venture with a document cap, capped and tagged public sources, ends in the team preview). |
| 4 What To Do Next | **New: 17B Capability need** (missing roles, skills gaps; never acted on; admins only; named-person gaps at team level) and **Team preview** (≤3 proposed tasks per recommended senior; none runs before payment). |
| 11 The Finding | "A more capable senior … sold as a capability tier" replaced: payment buys a staffed team, never a stronger judge; the free Finding comes from the same model. |
| Method | Step 0 sets depth (and starts a venture in formation); 2a public-source read; 24d capability need; 26 records the model version; 27 drafts the team preview. |
| Modes · Decision Rules · Output Contract · Quality | Memberships instead of organisation.mode; six new rules; fields `assessment.depth`, `model_version`, `evidence.public_sources`, `capability_need`, `team_preview`, `free_cap`; five new anti-patterns. "Package" → tier, kits and capacity throughout. |

## Session 4 — Staffing and the Assessment read (founder side)

Files renamed: `F_02B_Package_Recommendation` → **`F_02B_Tier_Kits_Capacity`**; `F_06E_Venture_Reassessment` → **`F_06E_Venture_Score`**. References updated in FOUNDATION_04 (Sub-agents) and F_02 (Overview, "Paired with"). Old files deleted. Text references in 00_MASTER_GUIDE, FOUNDATION_06 and FOUNDATION_07_Output_UX_QuidQuo are left for the outputs pass.

### F_02B Tier, Kits & Capacity (was Package Recommendation)

| Sheet | Change |
|---|---|
| Overview | Retitled; mode `tier_recommendation`; framework_id `F_02B_TIER`. Purpose now covers agent, kit or person per gap. Reads the capability need (17B), the team preview and the plans in packages.json. Sheet guide gains sheets 5 and 6. |
| 1 Selection Logic | Inputs gain capability need and assessment depth. Derivation picks the **smallest fitting tier and kits**; plan shown only after. Mapping gains missing role → agent/kit/person, sector norms → context kit, no connected data → Build › Setup. |
| 2 Section 19 Output | New elements: kits (each names what it equips), who_covers_each_gap, capacity, how_a_plan_packages_it (optional, never "unlocks"). Payment buys a staffed team, never a stronger judge. |
| 3 Gate Rules | A kit not yet released (rehearsal R2, matchmaking R3, secondaries R4) is named as unavailable, never sold ahead. |
| 4 What A Tier Buys | Vocabulary gains **plan**. "A more capable senior" replaced by a staffed team (same judge). Never sold: a stronger model, a better place in matching, privacy/residency. New blocks: **flat-fee kits** (matchmaking R3, secondaries R4; never % of deal value, ticket size or capital raised) and **kits named so far** (founder rehearsal kit for the committee panel, R2; depth control; sector context). |
| **5 Agent, Kit or Person** (new) | The three answers, rules (say where agents would not help; adding people is free; never act on it), fields `subscription.coverage[]`, `kits_recommended[]`. |
| **6 Plans & Founding Members** (new) | Two ladders (free entry, base tier, top plan; organisation with governance layer), the lines that hold (priority = compute only; early access = released kits and open betas; privacy never a plan feature; no "QuidQuo" in plan names), founding-member pricing (plan only, never capacity). |
| Method · Elicitation · Decision Rules · Output Contract · Quality | Steps 7b (agent/kit/person) and 12b (plan after the recommendation); six new rules; fields `coverage`, `kits_recommended`, `capacity_estimate`, `plan_note`; three anti-patterns (plan as unlock, agents for everything, discounting capacity). |

### build/packages.json

- `upsell_boundary.payment_buys`: "a more capable senior…" replaced by a staffed team; `payment_never_buys` adds a stronger judge, match position, privacy/residency.
- Paywall gains `free_depth_by_stage`, `same_judge`, `free_limits`; free includes capability need and team preview. Diagnostic: reassessments 0, one assessment per venture.
- `mode_to_framework` rebuilt: market_targeting removed; `validation` → `ai_validation` + `real_world_validation`; `package_recommendation` → `tier_recommendation`; `venture_reassessment` → `venture_score`; adds performance, fundraising_pipeline, exit_strategy and the planned frameworks (marked planned). Tier mode lists and stage groups follow.
- New `plans` section (two ladders, lines that hold, founding-member rules); vocabulary `plan`; kits gain `equips_rule`, `flat_fee`, `catalogue_entry_schema`, `candidates`.
- **Prices:** USD placeholders moved to `$placeholder_usd`; `price` null, currency EGP, display "Price open" — prices and names are open (decisions 5 and 6).

### F_06E Venture Score (was Venture Reassessment)

| Sheet | Change |
|---|---|
| Overview | Assessment › Venture score. New blocks: **when it runs** (investment readiness, before F_06A–D; on request with a staffed team; after a material change) and **same judge · who is told** (model version recorded; a change of judge named in the delta; investors holding a Permission notified through Deal Flow, their findings on old material marked stale; Assessment never writes access.*). |
| 3 Performance Evidence | Reads the Performance read; connections via Build › Setup. |
| 4 Delta Report | Section 19 replaces the tier, kits and capacity slot; new fields model_version_then · now, permission_notice. |
| Method · Decision Rules · Output Contract · Quality | Steps 4b (strongest model, version recorded) and 13 (notice via Deal Flow); rules: same judge, model change named, permission notice, not free; fields `reassessment.model_version`, `trigger`; investors as a downstream consumer. `validation.evidence_tier` → `validation.real.evidence_tier`. |

### F_07 Performance → the Performance read

| Sheet | Change |
|---|---|
| Overview | Retitled "The Performance read", Assessment › Venture Performance. Runs on what Build › Setup connected (F_05C, `integrations.connections[]`); never makes a connection. Continuous, staffed work, not part of the free assessment. New block: who does what (Setup, this sub-agent, founder, Deal Flow). |
| 5 Connections | Connections read from integrations.connections[]; action "Connect in Build › Setup"; founder authorises in Setup. |
| 7 Report & Share | Sharing with an investor is an Access Permission administered by Deal Flow; data room reference moved to F_06C. |
| Method · Elicitation · Session · Decision Rules · Output Contract · Quality | Missing connections handed to Setup; `integrations.*` read-only; two rules and two anti-patterns. |

### Flagged for Karim
- USD placeholder prices removed from display pending decisions 5 and 6. Restore numbers in EGP when set.
- The secondaries kit "gives a room or an agent" the capability to run a tender or transfer; which senior it equips (Investor Relations or Deal Terms) is not stated in the documents.
- Organisation-ladder banding for founders uses venture count (from FOUNDATION_04 Modes); the Scope gives no band sizes.

## Session 5 — Onboarding, Setup BI and the Data Room (founder side)

### Header convention applied
Every framework touched so far now opens with the summary doc's header form: **Agent › Sub-agent · Platform stage**, keeping the venture file section, e.g. "Build › Setup · Venture Development · venture file Section 06". Applied to F_01, F_02, F_02B, F_03B, F_03C, F_03D, F_04A, F_04B1, F_04C8, F_06C, F_06E, F_07 (header line only for the ones from earlier sessions). The rest get it in their own update or the header-only pass.

### F_01 Founder Onboarding

| Sheet | Change |
|---|---|
| Overview | Header "Identity · Onboarding". Writes party.*, membership[], venture.status, meta.improvement_permission.*. New blocks: **Membership** (party_id stable proxy → direct, role, access escalated, start/end as events, captured_by), **A venture in formation** (no idea yet → in_formation; readiness depth in F_02; same record becomes the venture), **Conflicting instructions** (surfaced to both, never resolved; authority from the membership; registers.conflicts). |
| 9 Venture Direction | stage_today gains "none yet (a venture in formation)"; description records problem spaces when in formation. |
| 10 Team View | memberships and open_instruction_conflicts fields. |
| 12 Improvement Permission (was 12 Permissions) | Renamed; note separating it from the Access Permission (access.*, Deal Flow). `meta.permissions.*` → `meta.improvement_permission.*` throughout. |
| Method · Elicitation · Modes | Steps for Party/Membership, 17b conflicting instructions, 25 members joining later; pauses for a member joining and for conflicting instructions; Modes read the organisation's memberships; a founder in two ventures is one Party with two Memberships. |
| Decision Rules · Output Contract · Quality | Beyond five founders → members through Membership; five new rules (every person a Party, access escalates, conflicts surfaced, in formation not refused, two meanings of "Permission" kept apart); fields party.*, membership[], venture.status; three pass criteria, two anti-patterns. |

### F_04C8 Business Intelligence

| Sheet | Change |
|---|---|
| Overview | Build › Setup (moved from the tactical group), beside F_05C. Purpose: F_05C connects, the Performance read populates. Update note on Setup's three tool kinds. |
| 11 Tools & Consolidation | Specifies the chain, never builds it. **New handoff block to F_05C** (tool, category marketing/accounting/bi, feeds[], KPIs with no source) and a who-does-what block. |
| Method · Elicitation · Decision Rules · Output Contract · Quality | Step 12 hands the chain to F_05C; "Instrument (Setup connects it)"; rules "specify, never connect" and "every tool categorised"; fields `intelligence.tools[].category`, `feeds`; anti-pattern "connecting from the plan". |
| Flag | The venture file target stays Section 06.8 (tactical context). If Setup gets its own venture-file section, this moves with it. |

### F_06C → Data Room (file renamed `F_06C_Data_Room`)

| Sheet | Change |
|---|---|
| Overview | Owner Deal Flow → Build › Investment readiness. Purpose: assembly, gap analysis and the sections a Permission opens. Terms move to F_06H. |
| 1 Data Room | New sections Ownership, Venture score, Performance read; fields evidence_origin (own_material / public) and permission_scope. **New blocks: what a Permission opens** (tiers as scopes; Build defines, Deal Flow grants and meters) and **the Seal and the evidence summary** (platform seals, never an agent; "verified" only on the check page; evidence grades stay internal). |
| 2 Cap Table | Shown from the record: legal.cap_table before the first close, holdings.* after. Post-round view moves to F_06H. |
| 3 Investment Terms | **Removed** — moves to F_06H. Carried verbatim in `carry/F_06H_from_F_06C_terms_half.md` with the term-sheet method steps, rules, fields, pause and anti-patterns. |
| Method · Elicitation · Session · Decision Rules · Output Contract · Quality | Term-sheet steps 7–12 replaced by evidence tagging, cap table render, present; scope pause; Session step 3 = scopes; terms rules removed (carried); new rules evidence origin, no agent seals, "verified" kept out, scopes not grants, cap table read only; fields evidence_origin, scopes, gaps. |

### Other
- packages.json: mode `dataroom_terms` → `data_room` (F_06C_Data_Room).
- FOUNDATION_04 Sub-agents reference updated.
- New folder `carry/`: content removed from a framework and waiting for the new one. `F_06H_from_F_06C_terms_half.md` (this session) and `F_04V_from_F_03D_real_interviews.md` (from Session 2, recovered from the pre-update F_03D so it does not depend on a temporary copy).

### Flagged for Karim
- "Verified" as an evidence grade (48 uses across F_01, F_02, F_04A, F_06E, F_07) is kept inside the frameworks; F_06C now forbids it in sealed documents. Renaming the grade itself (e.g. "Corroborated") is a separate decision.
- Tier 1/2/3 data-room tiers are kept as the Permission scopes; the documents don't define scope units.

## Session 6 — all remaining founder-side updates

With this session every founder-side "update" item in part 3 of the summary doc is done. What remains is the add pass (new frameworks) and the retire pass (F_03A).

### F_06F Fundraising Pipeline (heavy)

| Sheet | Change |
|---|---|
| Overview | Header "Deal Flow · Capital Formation". Sheet guide corrected and extended. Update note: two Positions, funds received, Permissions, handoff to IR, one-to-one only. |
| 1 Stages | Scouting = Scouting Contact with channel provenance; Commit lists the four milestones; Closed = funds received confirmed by the recipient, ownership event to IR, cap table in holdings.*; On hold set by a person on the side holding the Position. |
| 2 Transitions | Every movement is a Deal Movement; no direct write to state. **New block: two Positions** (forward needs both, back needs one; R1 founder only; Passed recorded on the investor's behalf as reported). |
| 3 Investor Record | Investors are counterparty records in R1, Parties with a vehicle from R2. |
| 6 Permissions (was Data Room Access) | Access is an Access Permission (grantee, scope, purpose, expiry, metered, revocable); scopes come from F_06C; terms from F_06H, exit from F_06G. **New block: the Permission record.** Aether-for-investors flagged open against the one-face rule. |
| 7 Pipeline Health | Milestones confirmed; active Permissions. |
| **8 Positions & Closing** (new) | What a deal holds; the four milestones with who confirms each; the close and handoff to IR; follow-on back to Deal Flow. |
| **9 Communication & Releases** (new) | Three ways of communicating; one-to-one rules; R2 investor Position and reverse paths, R3 room hooks, R4 secondaries outside deals. |
| Method · Elicitation · Session · Decision Rules · Output Contract · Quality | Steps 8–10 (Permissions, milestones, handoff); pauses for an access request and milestone 4; Session step 5; six rules; fields scouting_contacts, positions, movements, milestones, access.permissions[]; five anti-patterns. |

### F_06A Investor Materials · F_06B Valuation · F_06D Fundraising Strategy (owner Deal Flow → Build › Investment readiness)
- **F_06A:** header; **evidence origin and the Seal** block (every claim tagged own material or public; the platform seals; no agent words a Seal; "evidence on record", never "verified by QuidQuo"); evidence origin per claim in the file; three rules; field `claims[].evidence_origin`; one anti-pattern.
- **F_06B:** header; note that Deal Terms reads the range when benchmarking an offer; waterfall link now to terms.exit.waterfall (F_06H/F_06G).
- **F_06D:** header and owner ("Build owns the strategy; Deal Flow runs it against real investors"); writes `investment.target_list` (handed to Deal Flow as Scouting Contacts) instead of `investment.investor_pipeline`; deal stage and materials shared are read from pipeline.* and access.permissions[]; negotiation phase points to Deal Terms; "LPs" → limited partners and backers; two rules.

### F_06G Exit Strategy (owner Deal Flow → Deal Terms)
Header "Deal Terms · Capital Formation"; `exit.*` → `terms.exit.*` throughout (FOUNDATION_01 places exit and the waterfall in terms.*); clause terms read from terms.term_sheet (F_06H), not F_06C; update note.

### Boundary notes
- **F_04C4 Growth Marketing:** boundary with Presence — customer marketing stays with Build; Presence talks to everyone who does not hold yet; content drafting shared; three ways of communicating.
- **F_05A Brand Development:** content drafting is a specialty shared with Presence; Presence publishes in the voice set here.
- **F_04C6 Legal** (beyond header-only, for consistency with FOUNDATION_01): the formation cap table until the first close, then holdings; terms are Deal Terms'.

### Header-only
F_04B2, F_04C1, F_04C2, F_04C3, F_04C5, F_04C7, F_04D, F_05B — header line to "Agent › Sub-agent · Platform stage · venture file Section NN". Every framework except F_03A now follows the convention.

### FOUNDATION_06 · FOUNDATION_07 · Master Guide
- **FOUNDATION_06:** catalogue — Tier, Kits & Capacity Recommendation; Market Targeting Brief → Orientation Brief (F_03O); AI Validation Report; Real-world Validation Report (F_04V); Integrations Register (F_05C); Venture Score & Delta Report; Data Room; Performance Read, Pipeline Report, Terms Analysis (F_06H), Exit Strategy, Investor Update (F_09) added; data room owner line; the Seal rule; the confidence-ladder enforcement moves to Build.
- **FOUNDATION_07 (QuidQuo and legacy):** section contents — Assessment & Tier; Idea's five frameworks; real-world validation in 04; setup in 06; terms out of 09; output-section writers updated; note on the new seniors' sections.
- **Master Guide:** journey rows (2, 2B, 3, 6); document index — new names, agent › sub-agent, platform stage (column renamed), planned frameworks row, four new agent files; build steps 3.1, 3.2, 4.4–4.6, 4.9 and new 4.10–4.11; open decisions 4–6 and 8 updated; **December 2026 block E1–E5** (roster, entity model, vocabulary, idea and validation, "verified").

### Eval set (new)
`build/seed/evals.json` — 30 seed cases `{input · good answer · failing answer}`, trajectory and cross-side leak cases for Aether, every senior and every new sub-agent, each citing the framework rule it tests.

### Flagged for Karim
- The investor conversation with the founder's Aether (F_06F sheet 6) predates the one-face rule; kept off by default in R1, future open.
- Product (F_04C2, F_05B) got the header only, per the summary doc. Your prototype note (build plan & architecture · prototype · MVP) is not yet reflected in the frameworks — say if you want it in.

## Session 7 — the new founder-side frameworks (add pass)

### Decisions applied
- **Investors and the founder's Aether:** Release 1 only, off by default, dropped by Release 2 (one-face rule). F_06F sheet 6 section retitled, rule and decision row added; Master Guide E6.
- **Product's three parts:** frameworks unchanged (F_04C2, F_05B). Master Guide E7.

### Eight new frameworks (Release 1)
All follow the FOUNDATION_05 template: Overview (purpose, identity, governing rule, sheet guide), content sheets, Method, Elicitation, Session, Decision Rules, Output Contract (with may-not-write and downstream consumers), Quality & Anti-Patterns, and a Worked Example (fictional venture, EGP).

| Framework | Agent › sub-agent | Writes | Venture file | Built from |
|---|---|---|---|---|
| **F_03O Orientation** | Build › Idea (1 of 5) | orientation.* · market.target_definition | 3.1 (F_03A's slot) | F_03A sheet 1 (target market, confirmation gate); Product Scope §6; FOUNDATION_01/02 |
| **F_03K Knowledge Curation** | Build › Idea (2 of 5) | knowledge.* | 3.5 Knowledge base | F_03A data-source and reliability discipline (grade "verified" renamed "primary"); Entity Brief 2.5 |
| **F_04V Real-world Validation** | Build › Validation | validation.real.* | 4.7 | carry/F_04V (F_03D's real interviews and verdict gate); tier thresholds 5 / 10 real conversations as working default (Master Guide decision 4) |
| **F_05C Business Setup & Integrations** | Build › Setup | integrations.* | 6.9 | Product Scope §6.2–6.3; F_04C8 sheet 11 handoff |
| **F_06H Terms & Conversion** | Deal Terms | terms.* (with F_06G's terms.exit.*) | 11.7 | carry/F_06H (F_06C's terms half, verbatim tables); Roster §3.6 |
| **F_08 Market Intelligence** | Market | watch.* | Intelligence feed | Roster §3.8; Stage Anatomy §15 |
| **F_09 Investor Relations** | Investor Relations | holdings.* | Holdings view | Roster §3.7; Stage Anatomy §12; Entity Brief 2.10 |
| **F_10 Presence** | Presence | audience.* | Public page | Roster §3.9; Stage Anatomy §17; Entity Brief 2.17, 2.20 |

### Registration
- "(planned)" removed wherever these eight are named: FOUNDATION_01, FOUNDATION_04 (Sub-agents — the generator now loads them), FOUNDATION_06, FOUNDATION_07, Master Guide, F_02B, F_04C4, F_04C6, F_04C8, F_05A, F_06C, F_06F, F_06G, F_07, packages.json.
- packages.json: orientation and knowledge_curation added to the Foundation and Venture tiers; open note on which tiers carry Deal Terms, IR, Presence and Market (Capital only today).
- Master Guide document index: one row per new framework.
- Eval set: four new cases (Orientation where-to-start and boundary gate, Knowledge private folder, F_04V tier) — 34 in all.
- Result: **37 frameworks compile; every one is paired** except F_03A (retire pass). Generator: Build 9 sub-agents, Deal Terms 2 frameworks, IR, Presence and Market 1 each.

### Flagged for Karim
- F_08, F_09 and F_10 write to platform surfaces (Intelligence feed, holdings view, public page), not to venture-file sections. FOUNDATION_07 has no section for them; say if they should get one.
- F_04V tier thresholds (5 and 10 real conversations, all segments covered; tier 3 also needs the riskiest assumption passed) are working defaults.
- Tier placement of the new seniors' modes is open.

## Session 8 — decisions and the retire pass

### Decisions applied
- **Venture-file sections for the new seniors:** FOUNDATION_07 now has fifteen output sections — **13 Investor Relations** (F_09: 13.1 holdings and cap table, 13.2 updates and requests, 13.3 governance), **14 Market Intelligence** (F_08: 14.1 sources, 14.2 items), **15 Presence** (F_10: 15.1 rhythm and voice, 15.2 published items and claims, 15.3 audience and outcomes). Headers, Session commit targets and venture-file targets updated; each keeps its live platform surface over the same record. Master Guide E8.
- **Evidence tier thresholds confirmed:** tier 2 at 5 real conversations, tier 3 at 10, every segment covered, tier 3 also needing the riskiest assumption passed. F_04V and Master Guide open decision 4 marked confirmed.

### F_03A Market Targeting — retired
- Workbook, md, compiled prompt and config removed; archived in `carry/retired/F_03A_Market_Targeting.xlsx`.
- Its content lives on in F_03O (target market boundary, confirmation gate), F_03B (opportunities), F_03C (global comparables), F_04A (segment counts, single sizing) and F_03K (source reliability and provenance). Provenance notes ("taken over from F_03A") are kept in those frameworks.
- Removed from the Master Guide index; FOUNDATION_04 and packages.json notes updated; Master Guide E9.
- **Result: 36 frameworks compile and every one is paired to an agent or sub-agent.**

### The December 2026 founder-side pass is complete
Update (20 frameworks + Foundation set), add (8 new) and retire (F_03A) are done. Next is the investor side (Release 2): F_01B, F_06I, F_09B, F_10B, F_11, F_12, F_13, investor branches in F_02B, F_06H and F_08, and the investor halves of FOUNDATION_02 and FOUNDATION_06/07 — after deciding whether Diligence and Portfolio have sub-agents.
