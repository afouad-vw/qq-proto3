# FOUNDATION_02_Dependency_Graph

> **Round 2 · 16 December 2026.** Updated by the founding team from the prototype review (Framework and Agent Updates v1.3; Prototype Gap List v2.8); for Fouad's review. Governing product set: Product Story v3.9, Stage Anatomy v3.10, Roster and Orchestration v1.9, Entity and Data Model Brief v5.9, The Product Scope: Round One v5.5, My Product Decisions for the Extended Scope (16 December 2026).
> **Changed in this version:** stale validation.* paths moved to validation.simulated.* and validation.real.* (FC18); NOTIFY step points to PL_03 (FC20). readiness gate read from assessment.readiness_gate (FC16).
> **Tracked regulatory questions** (Licence Decision Record and Register v1, routed to the Regulatory and Compliance workstream; nothing here changes until it rules): R-07.



## Overview

DEPENDENCY GRAPH
What invalidates what, and how change propagates
THE PROBLEM THIS SOLVES
A founder reaches Stage 6. The financial model shows unit economics don't work at the stated price. They change the price.  Without a dependency engine, three things break silently: the deck still shows the old projection, the commercial plan still shows the old margin, and the valuation is now built on a stale input.  The founder discovers this in an investor meeting. That is the failure mode this document prevents.
DESIGN PRINCIPLE
No silent regeneration. No silent staleness. Every change produces an explicit impact set that a human sees before anything is rewritten.
SHEET GUIDE
Propagation Classes | The four ways a change travels
Root Fields | The fields that cascade widest
Downward Edges | The main cascade — change here affects there
Contradiction Channels | Upward paths — later evidence falsifying earlier claims
Entitlement Gating | How tier, kits and plan limit dispatch without touching frameworks
Change Protocol | The 10 steps Aether runs on every change
DECEMBER 2026 · WHAT CHANGED
Edges follow the agent structure: F_03A's edges are gone, Orientation's market.target_definition feeds the Idea frameworks, validation is split into simulated and real, and only real results raise the evidence tier. New edges carry a change from a deal, a Permission or a sealed document to the people outside who hold it. Founder side, Release 1; investor-side edges (thesis change → re-screen) come with the investor pass.

## Propagation Classes

PROPAGATION CLASSES
Class | Meaning | Downstream status | Action
HARD | Downstream value is now factually wrong | stale | Must regenerate before the Stage 6 gate passes
SOFT | May still hold but was reasoned from the old value | draft + review flag | Agent re-reviews, may confirm unchanged
NOTIFY | Reference or cosmetic only | unchanged | Logged, surfaced in the change summary
CONTRADICT | Downstream evidence disagrees with an upstream claim | both → conflicted | Blocks until a human resolves
CONTRADICT is the class that satisfies "edits should affect steps before". It runs UPWARD, not downward.

## Root Fields

ROOT FIELDS
The widest cascades. A change to any of these produces a founder-facing impact summary.
Rank | Field | Downstream reach
1 | problem.selected_problems | Everything from Stage 3 onward
2 | market.segments | Named in Orientation, counted in F_04A · concept · validation · BM · brand · product · commercial · growth · financial
3 | concept.integrated_concept | All of Stage 4 and 5
4 | business_model.why.revenue_streams | commercial · financial · valuation · deck
5 | commercial.services[].pricing | financial (all) · growth CAC/LTV · deck · valuation
6 | market.sizing.som | financial ceiling · deck · valuation · scoring
7 | strategy.phases | growth roadmap · org headcount · financial phasing · fundraising roadmap
8 | meta.business_stage | Which metrics apply · which artifacts are appropriate
9 | meta.operating_markets | sizing · legal jurisdiction · financial currency and cost base
10 | product.prioritization | roadmap · product build · dev cost · deck
11 | org.headcount_plan | financial personnel · runway · org chart · deck team slide
12 | principal.thesis.constraint_set | Idea admissibility (Orientation, F_03B, F_03C)
13 | principal.team.capacity | constraint_set.time_ceiling · strategy.phases · org.hiring_plan · product.roadmap — replaces the single-founder ceiling
14 | principal.team.alignment | CONTRADICT source · strategy · exit assumptions · valuation method
15 | brand.name | brand_assets · legal.entity · domain · every artifact and every line of copy
16 | product.mvp.thresholds | founder_locked · F_05B decision · what counts as a pass
17 | market.target_definition | problem gate segments · concept analogues · F_04A sizing boundary · every Idea framework
18 | validation.real.verdict | Entry to Business model & strategy · evidence tier · everything built on the concept

## Downward Edges

DOWNWARD EDGES
Change in SOURCE → effect on TARGET
Source | Target | Class
ONBOARDING — IDENTITY
principal.thesis focus fields | market.target_definition (Orientation) · idea admissibility | HARD
principal.thesis.exit_strategy | valuation method · fundraising strategy · deck exit slide | HARD
principal.thesis.total_bootstrap_fund | capital requirements · strategy phase pacing | HARD
principal.derived.capability_gaps | org.teams · People score · deck team slide | SOFT
ASSESSMENT & PURCHASE
meta.business_stage | applicable metrics · artifact appropriateness · readiness gate | HARD
assessment.classification.detected_stage | subscription recommendation: tier and kits | HARD
assessment.critical_blockers | subscription.priority_modules · strategy phases · risks | HARD
registers.gaps | subscription.gap_to_capability_map | HARD
subscription.tier / kits / plan | subscription.entitlements → which sub-agents may dispatch | GATE
BUILD › IDEA AND VALIDATION
market.segments | problem affected_segments · personas · business_model.who | HARD
market.sizing.som | financial projection ceiling · scalability score | HARD
problem.selected_problems | concept.solutions · product requirements · questionnaire · deck | HARD
concept.integrated_concept | business_model · brand · product · commercial | HARD
validation.real.verdict | GATE — blocks Business model & strategy if revalidate or kill | HARD
validation.real.evidence_tier | Confidence cap on all business model and plan output. Never raised by simulated results. | HARD
BUILD › BUSINESS MODEL TO FINANCIAL PLAN
business_model.who.segments | brand audience · commercial targets · growth GTM · journeys | HARD
business_model.what.value_propositions | brand offering · commercial value props · messaging · deck | HARD
business_model.why.unit_economics | financial direct costs · profitability score | HARD
strategy.phases | growth roadmap · headcount · financial phasing · product versions | HARD
commercial.services[].pricing | financial (ALL) · growth LTV · valuation · deck | HARD
product.prioritization | roadmap · MVP scope · tech cost · deck product slide | HARD
growth.tactics[].budget | financial.expenses.marketing | HARD
growth.metrics.cac | marketing expense · attractiveness score · unit economics viability | HARD
org.headcount_plan | financial personnel · runway · deck team slide | HARD
legal.cap_table | valuation dilution · terms.ownership_model (until the first close; then holdings.cap_table is the record) | HARD
financial.pnl | venture score viability · deck financials · valuation | HARD
financial.cashflow.runway | fundraising urgency · risk register | HARD
BUILD › BRAND AND PRODUCT
brand_assets.logo / colors / typography | Every generated artifact's visual layer — RE-RENDER not rewrite | HARD
product.requirements | prototype scope · MVP scope | HARD
product_build.mvp.status | meta.business_stage · technology score | SOFT
INTO INVESTMENT READINESS
Any stale or conflicted input | Blocks artifact generation entirely | GATE
WITHIN STAGE 2 — the analysis layer and the Finding
Source | Target | Class
evidence.documents[].reliability | confidence ceiling on every fact from that doc | HARD
analysis.derived_metrics | assessment.scores.*.metrics | HARD
analysis.reconciliation (unresolved) | registers.conflicts · Stage 6 readiness gate | HARD
analysis.anomalies (unresolved) | registers.risks · info memo risk section | HARD
analysis.questions[].status | registers.gaps · confidence_factor | HARD
analysis.absences | registers.gaps · subscription.gap_to_capability_map | SOFT
New document supplied in Phase 2 | that document's analysis only — NOT a full re-run | SOFT
assessment.analysis.* · assessment.evidence | assessment.finding_gate — re-run the gate on every Finding that cites the changed item | HARD
assessment.finding_gate (pass → fail) | assessment.finding[] withdrawn · assessment.generic_profile written · founder told why | CONTRADICT
assessment.intake.open_requests | assessment.generic_profile.what_documents_would_surface | SOFT
Scores are derived from the analysis, never from raw extraction. A change to any analysis item marks the scores it fed stale, and re-gates any Finding that cites it.
EDGES ADDED WITH THE TEAM, IDEATION AND PRODUCT LAYERS
Change to | Affects | Class | Note
principal.team.founders[] | team.coverage · team.capacity · team.runway_floor · org.hiring_plan | HARD | Adding or removing a founder changes the capability map and the capacity ceiling.
principal.team.capacity | constraint_set.time_ceiling · strategy.phases · product.roadmap | HARD | Phase durations are computed against real capacity, not the account holder's hours.
principal.team.runway_floor | constraint_set · strategy.phases · financial.capital_requirements | HARD | The MINIMUM founder runway binds, never the mean.
principal.team.alignment | strategy.objectives · principal.direction.exit_intent · valuation method | CONTRADICT | Founders wanting different exits invalidates the strategy built on one of them.
problem.statements[].quality_dimensions | problem.selected_problems · validation.simulated.questionnaire | HARD | A dimension moving from unknown to does_not_hold can drop a problem below the gate.
problem.statements[].severity.willingness_to_pay | commercial.pricing · business_model.upstream.why_worth_it | HARD | WTP is the price ceiling anchor. Moving it moves the whole commercial layer.
problem.statements[].cost_of_workaround | commercial.pricing · brand.messages | SOFT | The addressable budget anchors value-based pricing.
concept.analogues | concept.candidates · concept.solutions · brand.positioning | SOFT | A falsified analogue invalidates the candidates derived from it, not the selected solution directly.
concept.solutions[].riskiest_assumption | product.mvp.riskiest_assumption · validation.simulated.questionnaire | HARD | The MVP tests this. Changing it changes what gets built and what the test means.
business_model.segment_filter | business_model.downstream · growth.motion · commercial.pricing | HARD | A segment failing the scorecard rule cannot remain primary.
business_model.downstream[].what_we_offer | business_model.upstream · commercial.services | HARD | The offer is the promise; the service is what keeps it.
brand.name | brand_assets.* · legal.entity_name · investment.* · every artifact | HARD | founder_locked once chosen. A rename regenerates every rendered document.
brand.visual_brief | brand_assets.logo · colours · typography · applications | HARD | Stage 5 consumes the chosen direction and does not revisit the choice.
product.journeys | product.structure · product.requirements · growth.funnel · operations.workflows | HARD | Journeys are the specification. Everything below them derives.
product.journeys[].first_value_moment | product.mvp.scope · growth.leading_metrics.activation | HARD | It defines the MVP boundary and the activation metric.
product.structure.capabilities | product.requirements · product.sourcing · product.development_cost | HARD | A capability moving from buy to build changes the cost and the timeline.
product.mvp.thresholds | product_build decision · validation.real.evidence_tier | HARD | founder_locked. Set before build, never revised after results.
commercial.pricing.value_metric | commercial.packaging.tiers · financial.revenue.build · growth.metrics | HARD | The axis the whole revenue model scales along.
commercial.packaging.tiers | financial.revenue.build · growth.funnel conversion | HARD | Tier structure determines the revenue mix and the upgrade path.
growth.motion | growth.engine · growth.tactics · org.hiring_plan · financial.expenses.marketing | HARD | A motion change replaces the channel set, the materials and the roles that run them.
assessment.reassessment.composite | assessment.readiness_gate · F_06A · F_06B · F_06D (Build › Investment readiness) | HARD | The gate is computed from it, and every Stage 6 framework reads the gate.
assessment.readiness_gate | Every Stage 6 artifact | HARD | BLOCKED produces the blocking report and nothing else.
EDGES ADDED · DECEMBER 2026
Change to | Affects | Class | Note
market.target_definition | problem.statements gate segments · concept.analogues · market.sizing boundary | HARD | Orientation names the segments; F_04A counts them. Replaces the F_03A edges.
validation.simulated.verdict | validation.real.test_plan (F_04V) drafted | SOFT | The AI verdict opens real-world validation. It decides nothing on its own.
validation.real.results | validation.real.evidence_tier · confidence on business model and plan output | HARD | Only real results raise the tier.
assessment.depth | assessment.measures_in_scope · which outputs are produced | HARD | Depth changes what is read, never who judges.
assessment.capability_need | assessment.team_preview · Staffing recommendation | HARD | Assessment → subscription is allowed; never the reverse.
integrations.connections[] | Performance read inputs (F_07) · investment.data_room freshness · intelligence instrumentation | SOFT | A disconnected source marks what it fed as stale, not wrong.
access.permissions[].status → revoked | That grantee's reads stop at once; dependent work in flight is marked | HARD | Told immediately, not at completion (reconvergence exception).
Venture score (assessment.reassessment.composite) | Notice to every grantee holding a Permission; their findings on old material marked stale | NOTIFY | Through Deal Flow. The grantee's own work is theirs to redo.
pipeline.deals[].milestones.funds_received (confirmed by the recipient) | holdings.events · Investor Relations takes over · legal.cap_table reads from holdings | HARD | The close is an ownership event.
holdings: a holder's follow-on interest | pipeline.deals (new deal for Deal Flow) | NOTIFY | Investor Relations hands back to Deal Flow.
terms.term_sheet (agreed) | terms.ownership_model · valuation cross-check · investment memo terms section | HARD | Deal Terms owns what is agreed; the memo reads it.
An investment.* section shared under a Permission changes | The grantee is notified through Deal Flow | NOTIFY | Shared material never changes silently under someone who holds it.
A sealed document's source changes | The Seal check shows 'changed since sealed'; re-issued on the next release | NOTIFY | The Seal certifies a moment, not the current state.
F_04A landscape: a player offering the concept's differentiator | concept.differentiator · concept.market_reference | CONTRADICT | Ideation checked it against what was known; the landscape is where it is tested.

## Contradiction Channels

CONTRADICTION CHANNELS — UPWARD
Later work producing evidence that falsifies earlier assumptions. This is how edits affect steps before.
Detected in | Contradicts | Trigger condition | Result
validation.simulated.results | problem severity | Mean problem score < severity − 3 | Problem re-scored
validation.simulated.results | concept.solutions | Interest below threshold across most personas | Verdict review
validation WTP | commercial pricing | Price > WTP ceiling | Pricing review
commercial unit economics | business_model revenue streams | Contribution margin ≤ 0 | Business model review
financial.pnl | market.sizing.som | Projected revenue > SOM | Sizing or projection wrong
financial.cashflow | strategy.phases | Runway < phase duration | Strategy re-phasing
financial.breakeven | principal target returns | Breakeven beyond founder's horizon | Thesis or plan mismatch
growth LTV:CAC | business_model value props | Ratio below threshold | Model viability review
org headcount cost | principal bootstrap fund | Cumulative cost > available fund | Org or funding plan
product effort | strategy phase duration | Build time > phase window | Roadmap or phasing
legal.jurisdictions | meta.operating_markets | Regulatory prohibition in target market | Market or structure
validation.real.results (F_04V) | any simulated field | Any material divergence | Confidence downgrade + review
Thresholds are proposed defaults. Every "below threshold" above needs a number from you — this is where your house view lives.
LONGITUDINAL FOUNDER PROFILE
Detected in | Updates | Trigger | Result
Stage 2 question round | principal.derived.founder_assessment | Response pattern: answered / supplied / silent | Commitment, Learning velocity
Stage 2 assessment reaction | principal.derived.founder_assessment | How the founder responds to the report | STRONGEST signal in the system
Build › Validation | founder_assessment | Ran real-world tests, or stayed simulated | Customer intimacy, Clock speed
Stage 4 contradictions | founder_assessment | Response when a channel fires against their plan | Learning velocity, Thesis coherence
Stage 5 delivery | founder_assessment | Did the scoped work ship on the agreed phasing | Execution evidence, Clock speed
This is the ONLY backward write in the system — later stages updating a Stage 1 field. It is deliberate: the intake is the weakest evidence available about a founder, and observed behaviour should supersede it. The baseline is appended to, never overwritten, so the trajectory stays visible.
CHANNELS ADDED
Later evidence | Falsifies | Resolution
validation.real.results.willingness_to_pay below the severity WTP axis | problem.statements[].severity · commercial.pricing · financial.revenue | Re-score severity, then re-run pricing. The problem may fall below the selection gate.
A named analogue's mechanism found not to transfer | concept.solutions derived from it · brand.positioning built on it | Return to the candidate set. The rejected candidates are retained for exactly this.
MVP result below the kill threshold | concept.solutions[].riskiest_assumption · validation.real.verdict · everything downstream of the concept | Founder decision: pivot the solution, or return to problem selection. The system does not choose.
A co-founder's direct onboarding contradicting the proxy record | principal.team.* · team.alignment · org.hiring_plan | The direct capture wins. The proxy record is retained as a divergence, never deleted.
Trademark clearance failing on a chosen name | brand.name · brand_assets · legal.entity_name · every rendered artifact | Return to the retained candidate set. This is why candidates are never deleted.
A build coherence check failing at F_06E | Whichever two frameworks disagree | Resolve at source, never by averaging. Impact summary runs before any regeneration.
CHANNELS ADDED · DECEMBER 2026
Later evidence | Falsifies | Resolution
validation.real.results contradicting the concept | concept.solutions · problem.selected_problems · the simulated verdict | Back to Build › Idea with the recommendation pre-filled. The founder decides; the system does not choose.
Performance read actuals (through integrations) diverging from the plan | financial.* assumptions · growth.metrics · strategy.phases | Flag each assumption with its variance. Variance thresholds are yours to set.
A Finding's evidence superseded by a newer document | assessment.finding[] citing it | Re-gate the Finding. Withdraw it with the reason if the gate fails.

## Entitlement Gating

ENTITLEMENT GATING
Orchestrator layer, not framework layer
AETHER DISPATCH CHECK — in order
1 | Is the mode's state prerequisite satisfied? | else escalate
2 | Is the mode within subscription.entitlements? | else offer, do not dispatch
3 | Dispatch
WHY IT LIVES HERE AND NOT IN THE FRAMEWORKS
Putting entitlement conditions inside every framework would mean regenerating them whenever a tier, kit or plan changes. Centralising it means a tier change touches one config file — build/config/packages.json — and zero frameworks.
WHEN STEP 2 FAILS
Aether does not silently skip or degrade. It reports what the work would produce, which tier or kit includes it, and what the venture's own assessment said about needing it.  That is the conversion moment, and it is honest because it is grounded in the founder's own diagnosis.
DIRECTIONALITY
subscription.* has NO downward edges into any venture namespace. Nothing about what a founder has paid for may influence what the venture's plan says. If work is unentitled it does not run — it is never run at reduced quality.
COMMERCIAL RULES THAT TOUCH DISPATCH · DECEMBER 2026
Rule | Effect on dispatch
A plan bundles tier, kits and committed capacity; it never unlocks a capability | Entitlement is resolved from the tier and kits; the plan changes the price and capacity, not what may run
Priority means compute only | No dispatch order or quality depends on the plan
Founding-member terms apply to the plan, never to metered capacity | No effect on entitlement
The free assessment is one per venture, with a document-volume cap | A second free run is refused with the reason; reassessment needs a staffed team
Matchmaking (R3) and secondaries (R4) are flat-fee kits | Out of the founder Release 1 pass

## Change Protocol

CHANGE PROTOCOL
Aether runs this on every field change. No step is skipped.
# | Step | What happens
1 | WRITE | Field updated, version++, change_log entry created
2 | RESOLVE | Walk derived_from edges forward → compute impact set
3 | CLASSIFY | Tag each affected field HARD / SOFT / NOTIFY
4 | CHECK UPWARD | Evaluate contradiction channels → any CONTRADICT?
5 | SUMMARISE | Produce the founder-facing impact summary
6 | GATE | HARD or CONTRADICT → founder approval required
7 | REGENERATE | Only approved items, in dependency order, never in parallel
8 | RECONCILE | Re-run consistency constraints; failures → conflicted
9 | RECORD | change_log updated with cascade_triggered[]
10 | NOTIFY HOLDERS | If the change touches material shared under a Permission or a sealed document, the grantee is told through Deal Flow, by the verified-email link with its notice for anyone outside the platform (PL_03); no agent answers them and the Seal check shows the change
STEPS 5 AND 6 ARE NON-NEGOTIABLE
An agent that regenerates six sections without telling the founder what changed and why is the failure mode this whole architecture exists to prevent.
IMPACT SUMMARY RULES
1 | Maximum 10 line items. Beyond that, group by namespace and show counts.
2 | Every line states the consequence, not just the field name.
3 | Contradictions always appear individually, never collapsed into a count.
IMPLEMENTATION NOTES
Store as data | The tables here compile to an edge list. The engine is a topological walk — deterministic, no model call. Only step 7 involves an agent; step 10's message is drafted by Deal Flow and confirmed by the founder.
Cycles are real | pricing → financial → contradiction → pricing is a genuine loop. Break with a convergence limit: escalate after 2 automated passes.
Version the graph | Adding a namespace changes the edge list. Ventures record which graph version they were built under.