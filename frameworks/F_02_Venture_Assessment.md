# F_02_Venture_Assessment

> **Round 2 · 16 December 2026.** Updated by the founding team from the prototype review (Framework and Agent Updates v1.3; Prototype Gap List v2.8); for Fouad's review. Governing product set: Product Story v3.9, Stage Anatomy v3.10, Roster and Orchestration v1.9, Entity and Data Model Brief v5.9, The Product Scope: Round One v5.5, My Product Decisions for the Extended Scope (16 December 2026).
> **Changed in this version:** adds a step map: each method step marked code, single call, agent or person (FC13; X22). "Verified" retired as a grade: Primary, mapped to the single reliability scale of F_03K (FC7; X10). the studio-network reference removed; QuidQuo's own network is an offering, never scored (FC3).
> **One model (FC1).** The Method, Decision Rules and Output Contract govern this framework. Where a domain sheet differs from them, they apply, and the sheet is rewritten to them in one namespace when the workbook is next regenerated.

> **Tracked regulatory questions** (Licence Decision Record and Register v1, routed to the Regulatory and Compliance workstream; nothing here changes until it rules): R-09.



## Overview

F_02 — VENTURE ASSESSMENT
Assessment › Initial assessment · Venture Assessment · venture file Section 02
PURPOSE
Produce an independent assessment of the venture from the documents supplied, the founder record, and the answers to follow-up questions. The output is a written report, not a score with commentary attached — the number exists to summarise the reading, not to replace it.
Attribute | Value
framework_id | F_02_ASSESSMENT
Owner | Assessment Agent › Initial assessment sub-agent
Reads | principal.* · team.* · venture.direction · all founder-supplied documents · public sources through the shared market research specialist (idea and building depth)
Produces | Two outputs. The scored profile — sections 01–18 and 20, plus a question list — in every case. On the extraction path, also a gated Finding (section 21): what this venture's own material shows.
Feeds | F_02B tier, kits and capacity recommendation (section 19) · the team preview · every Build framework · F_06E Venture score
Paired with | F_02B_Tier_Kits_Capacity — separate framework, same output document
THE METHOD, IN ORDER
Step | What happens
1 · Read and analyse | Extract facts from every document. Recalculate key figures from source data rather than accepting stated ones. Check documents against each other.
2 · Gather | Ask for what the documents could not settle, follow up where material is partial or contradictory, verify what arrives, and flag what does not reconcile — until a Finding can be stood behind or honestly cannot. Where no answer comes, record a gap and continue: the assessment does not wait.
3 · Assess | Place the venture on the path, score it against what is normal for its shape at that point, and write the reading.
4 · Decide the Finding | Run the evidence gate. Pass: write the Finding with its evidence trail. Fail: deliver the profile labelled generic, with what supplying groundable material would surface.
TWO RULES THAT GOVERN EVERYTHING
Rule | Means
A gap is recorded, never estimated | Where there is no data, the report says so. Nothing is invented to fill a hole.
Disagreements are stated plainly | Where documents contradict each other, both are shown, with which one the assessment used and why. Most are definition differences; the report says which it thinks it is.
A Finding is shown only when it can be stood behind | The evidence gate is a capability check, not a document count. Where it fails, no Finding is presented and the profile is labelled generic — never a softened Finding.
REPORT STRUCTURE
Four movements. The report tells the reader this in the introduction so they can navigate it.
Movement | Sections | Contains
Framing | 01–03 | Introduction · executive summary · how we score
What we read | 04–10 | Business profile · evidence inventory · what is missing · numbers recalculated · where documents disagree · things worth explaining · what we asked
What we concluded | 11–14 | Where you are · pillar analysis · score breakdown · the investor lens
What to do next | 15–18 | What has to change first · what would move the score · development readiness · in short
Recommendation | 19 | Produced by F_02B, by the Staffing Agent
Appendix | 20 | Questions an investor will ask
The Finding | 21 | What this venture's own material shows. Gated. Placed third, after the executive summary, and numbered 21 so existing references hold.
SHEET GUIDE
Sheet | Covers
1 Framing | Sections 01–03. What the report is, the answer in thirty seconds, and how the number was reached.
2 What We Read | Sections 04–10. The evidence, before any conclusion is drawn from it.
3 What We Concluded | Sections 11–14. The reading, then the numbers, then the second reading.
4 What To Do Next | Sections 15–18. Blocking items, ranked actions, completeness, and the short version.
5 Scoring Model | Four dimensions, fourteen sub-pillars, filtered by stage
6 Scoring Matrix | Every measure, by sub-pillar and stage — the source of truth
7 People Measures | Founder-market fit and distribution capability, scored once each
8 Investor Lens | Section 14 in detail. The second reading, and often the one that changes a decision.
9 Investor Questions | Drawn from the open items above. Worth having answers before being in the room.
10 Stage Ladder | The canonical eight. meta.business_stage is a root enum 1–8.
11 The Finding | Section 21. The second output — specific, evidenced, gated. And the honest generic profile when the gate fails.
12 Interactive Intake | How evidence is gathered: ask, wait, follow up, verify, flag. Verification-driven, not engagement-driven.
Method | Order of work
Elicitation | Where the founder is asked
Session | The working loop and what each step commits
Output Layout | —
Modes | —
Decision Rules | How judgements are made
Output Contract | Fields written to state
Quality & Anti-Patterns | What failure looks like
From December 2026 the assessment is free at every stage and shaped to it. Depth follows what exists; the judge never changes. See the block below and sheet 4 (capability need, team preview).
DEPTH BY STAGE · THE FREE ASSESSMENT
Depth | For | Reads | Produces
readiness | Someone with no idea yet — a venture in formation | The conversation | A founder readiness read: fit, problem spaces worth exploring, the capability need at founder level, the team preview. No venture score and no Finding: no measure is meaningful yet.
idea | An idea, no product | The conversation and public sources | The problem, the customer and the riskiest assumptions; idea-stage measures scored; a Finding only if own material exists, otherwise the generic profile.
building | A venture building, before traction | The conversation, the deck, public sources | KYV on what exists, at the stage's measures; Finding gated as always.
full | A venture with traction or raising | The venture's own documents | The full KYV, all twenty-one sections; Finding gated as always.
RULES OF THE FREE ASSESSMENT
Rule | Means
Depth follows what exists | Set from the stage classification and the evidence available, recorded in assessment.depth with what the run rested on.
Same judge, cheaper hands | The score and the Finding always run on the strongest model, free or paid, and every Finding records the model version. Routine extraction runs on cheaper models. The model is never sold as an upgrade.
One per venture | One free assessment per venture, with a cap on document volume. Reassessment is part of a staffed team (F_06E).
Public sources, capped | Public-source reads go through the shared market research specialist under a cap per assessment. Every source is dated and tagged market_public, and never supports a Finding on its own.
Ends in the team preview | Each recommended senior's first three tasks are drafted as proposals. None runs until the founder pays.

## 1 Framing

MOVEMENT 1 · FRAMING
Sections 01–03. What the report is, the answer in thirty seconds, and how the number was reached.
01 · INTRODUCTION
Element | Required | Notes
what_this_is | yes | An independent assessment, and what it was produced from — document count, questions answered, founder profile
method_stated | yes | The three steps, in order, in plain language
two_rules | yes | Gaps are recorded not estimated; disagreements are stated plainly
how_to_navigate | yes | Which sections are evidence, which are conclusions, which are actions
what_to_read_if_short_of_time | yes | Name two sections. A report nobody finishes has failed.
02 · EXECUTIVE SUMMARY
The answer in about thirty seconds. It is written last and placed second.
Element | Required | Notes
stage_stated_vs_assessed | yes | Where the founder said they were, and where the evidence places them. Shown side by side.
score | yes | Composite out of 100, with the confidence figure beside it — never separated
overall_read | yes | One phrase. e.g. "Structural issues — fixable, but not quickly."
investor_materials_verdict | yes | Ready or not, and roughly how far away
must_fix_count | yes | How many blocking items, and what they have in common
the_three_that_matter | yes | EXACTLY THREE. Each a headline figure, the corrected value, and one line on how it was derived.
finding_pointer | yes | One line. The Finding's claim with a pointer to section 21 — or, on the no-document path, that this is a generic profile and why. Never a paraphrase that sounds specific when the gate failed.
The three that matter are chosen for consequence, not for severity. A number the founder believes and that is wrong outranks a gap they already know about.
03 · HOW WE SCORE
Element | Required | Notes
four_dimensions | yes | Named, each with a one-line question and this venture's score
three_factors | yes | Performance against peers · position on the path · weight of evidence
peer_relative_note | yes | Scores are against what is normal for this shape of business at this point, not an absolute standard
stage_shifts_weighting | yes | What is measured changes as a business matures, and so does the weight per dimension
confidence_explained | yes | What raises and lowers it, and this venture's figure with a plain reading

## 2 What We Read

MOVEMENT 2 · WHAT WE READ
Sections 04–10. The evidence, before any conclusion is drawn from it.
04 · BUSINESS PROFILE
What the business is, reconstructed from the documents rather than from the deck. Shown back for correction — a misunderstanding here invalidates everything after it.
Element | Required | Notes
reconstructed_description | yes | What it sells, to whom, how it charges, at what scale, and how it is structured
source_note | yes | Reconstructed from documents, not from the deck
one_thing_worth_flagging | where present | A discrepancy between the business being sold and the business being pitched
05 · EVIDENCE INVENTORY
Everything read, and how much weight each source carries. The founder's own answers appear here too, weighted below anything a third party issued.
Weight | Means | Examples
Primary | A third party issued it and it can be checked | Bank statements, countersigned contracts, registry filings, payroll
Supported | Internally produced but systematically generated | Management accounts, product analytics exports
Asserted | Internally produced, no external check | Internal pricing sheets, forecasts
You told us | The founder said it | Onboarding profile, answers to questions
Claimed | Narrative material | A pitch deck is checked against other sources, never used as one
Field per source | Required | Notes
source | yes | —
type | yes | Document · financial / legal / commercial / team / product / narrative, or You
covers | yes | Which period or scope. A partial source is stated as partial.
weight | yes | One of the five above
06 · WHAT IS MISSING
Documents a business at this point usually has, that were not found. Absence is information, and sometimes the most useful kind — twenty months of trading with no churn data is itself a finding.
Field | Required | Notes
expected | yes | What a business at this point normally holds
why_it_matters | yes | What it blocks, specifically. Name the measures it prevents.
severity | yes | high / medium / low
07 · YOUR NUMBERS, RECALCULATED
Key figures recomputed from source data rather than taken as stated. This is the section founders react to most, and it is why the last column exists.
Field | Required | Notes
figure | yes | —
calculated | yes | What the source data produces
stated | yes | What the founder said, or "n/d" where never stated
difference | yes | Absolute or percentage point, with direction
why | yes | MANDATORY. The reason for the difference — usually definitional. A difference with no explanation is an accusation.
Rule | Reason
Show matches as well as differences | A table of only discrepancies reads as an attack rather than as arithmetic
Name the definitional cause where there is one | Bookings versus recognised revenue is a definition, not a lie
Use the recalculated figure throughout | And say so, once
08 · WHERE DOCUMENTS DISAGREE
Where the venture's own documents tell different stories. An investor will find these, so it is better to have the answer ready.
Status | Means
Resolved | The founder explained it and the explanation holds
Unresolved | An explanation was given that the evidence does not support. The assessment uses the evidenced figure.
Cannot verify | Neither source can be checked because the underlying record is missing
09 · THINGS WORTH EXPLAINING
Patterns that are not errors, but that an investor will ask about. Each has a reasonable explanation; the point is having it ready.
Field | Required | Notes
flag | yes | —
detail | yes | Specific, with figures
severity | yes | high / medium / low
status | yes | Acknowledged / Explained / Open
10 · WHAT WE ASKED YOU
The questions put to the founder, drawn from what the documents could not settle. Unanswered questions are shown as unanswered — the record of what was asked matters as much as the answers.
Field | Required | Notes
question_id | yes | q_01 …
question | yes | As asked
why_asked | yes | What it settles downstream
status | yes | Answered / Not available / No response
answer | where given | As given
effect | yes | What the assessment did with it, including where it recorded a gap and continued

## 3 What We Concluded

MOVEMENT 3 · WHAT WE CONCLUDED
Sections 11–14. The reading, then the numbers, then the second reading.
11 · WHERE YOU ARE
Every venture sits at one of eight points on the path from idea to established company. It is not a grade — it determines what the venture is measured on.
# | Stage | Means
1 | Idea | A problem and an intended solution, nothing built
2 | Business Plan | The problem is evidenced with real people
3 | Prototype | Something exists that a user can touch
4 | MVP | Being built toward a first sale
5 | Early Traction | Users, unpaid or paid, with usage evidence.
6 | Revenue Generation | Paying customers and a recorded price.
7 | Profitability | Growing faster than cost, systematically
8 | Corporate | Durable, defensible, self-funding
Element | Required | Notes
stated_stage | yes | Where the founder placed themselves
assessed_stage | yes | Where the evidence places them
definition_of_each | yes | Both the assessed stage and the one adjacent, so the distinction is visible
why_moved | where different | MANDATORY where the assessment disagrees. The specific evidence.
what_this_changes | yes | What is now measured, and what is not. Often this works in the founder's favour.
12 · PILLAR ANALYSIS
A written read of each dimension before any number appears. The conclusion comes first in each case; the score sits at the end. A reader who stops here should still have the assessment.
Field per pillar | Required | Notes
dimension | yes | Desirability / Viability / Feasibility / Impact
sub_pillars | yes | Two per dimension, each written separately
conclusion_first | yes | The judgement in the opening sentence, not built up to
evidence | yes | Specific figures, named
score | yes | Last, not first
13 · SCORE BREAKDOWN
Every individual judgement with the reason behind it. Each scored out of 5 against what is normal for this shape of business at this point.
Field | Required | Notes
dimension | yes | —
what_we_looked_at | yes | The specific measure
score | yes | 1–10, or "gap" where no data existed
why | yes | One line, with the comparison. "Above the 15–20% typical at this size."
excluded_from_score | where gap | A measure with no data is excluded and shown as excluded, never scored zero
Scoring a missing measure as zero punishes a venture for a gap rather than for a weakness. It is excluded, and the exclusion lowers the confidence figure instead.
14 · THE INVESTOR LENS
The same business read the way a venture investor reads it — underwriting whether the upside is real and large enough, and whether the things that could kill it are handled. A different question from how the venture is performing, and the answer can differ sharply.
Element | Required | Notes
proof_of_potential | yes | Rated. Ceiling · trajectory · margin at scale · repeatable acquisition · expansion optionality
mitigation_of_risk | yes | Rated. Each material risk, and whether it is addressed
how_this_reads | yes | Two or three sentences in an investor's voice
ceiling_note | yes | THE KEY FIELD where the market is small. What full penetration produces, and what that means for this asset class.
A venture can perform well and still fail the investor lens, usually on ceiling. Where that is the case the report says so plainly, because it changes whether the founder should raise at all rather than how.

## 4 What To Do Next

MOVEMENT 4 · WHAT TO DO NEXT
Sections 15–18. Blocking items, ranked actions, completeness, and the short version.
15 · WHAT HAS TO CHANGE FIRST
Three items blocking everything else. Not the three worst — the three that unblock the most.
Field | Required | Notes
item | yes | Stated as a problem, in the founder's terms
detail | yes | The evidence, with figures
resolves_when | yes | MANDATORY. A condition, not an activity. "Signed assignments are executed and supplied."
consequence_of_delay | yes | What it costs to leave it
16 · WHAT WOULD MOVE THE SCORE
Field | Required | Notes
action | yes | Specific and executable. Not "improve margin".
impact | yes | A range of score points
rank | yes | By impact
remainder_noted | yes | How many further actions exist, and where the full list sits
17 · DEVELOPMENT READINESS
How complete each area of the business is — separate from how well it is performing. A complete area can still score badly; an incomplete one cannot score at all.
Element | Required | Notes
areas | yes | All fifteen, each with a completeness percentage
ordering | yes | Ascending, so the least complete is first
where_to_start | yes | Which to fix first, and why — chosen by what it unblocks, not by what is lowest
what_is_strong | yes | Named explicitly. A report of only weaknesses is not an assessment.
Area | Area | Area
Problem & solution | Market understanding | Business model
Customer validation | Strategy & phasing | Brand
Product | Commercial | Growth & marketing
Operations | Legal & structure | Org & team
Financial | Business intelligence | Investment readiness
18 · IN SHORT
If the founder reads nothing else. Written in plain prose, no lists, and it must be readable aloud.
Element | Required | Notes
what_is_done | yes | Open with what the founder has actually achieved. It is true, and it earns the rest.
what_is_not | yes | The three or four figures that matter, stated plainly
the_one_thing | yes | THE SINGLE ROOT CAUSE. Where several weaknesses trace to one origin, name it.
what_happens_next | yes | The order of work, and roughly how long before the picture changes
Two outputs follow development readiness. The capability need appears in the report as section 17B. The team preview is not part of the report: it is shown in the founder's Command Centre preview.
17B · CAPABILITY NEED
Field | Required | Notes
missing_roles[] | yes | Roles the venture is missing for its stage and plan, each with the evidence and the work it blocks
skills_gaps[] | yes | Skills the team needs to develop, at team level
covered_by | yes | For each item, Staffing later shows whether an agent, a kit or a person covers it. Assessment never says which.
visibility | yes | Venture admins only. A gap about a named person stays at team level, with the person aware.
Identified, never acted on: no job posts, no recruiting, no training. The capability need is a diagnosis; what to do about it is the founder's decision, informed by Staffing.
TEAM PREVIEW · COMMAND CENTRE
Field | Required | Notes
senior | yes | Each senior Staffing's draft recommendation includes
tasks[≤3] | yes | The first three tasks that senior would take on for this venture, drafted by the team preview specialist from the capability need
owner | yes | The senior. These are that senior's proposals, written by Assessment on its behalf — the one place Assessment writes for another senior.
status | yes | proposed. None runs until the founder pays.

## 5 Scoring Model

5 · SCORING MODEL
Four dimensions, fourteen sub-pillars, filtered by stage
THE FOUR DIMENSIONS
Four, deliberately. Institutional context is not a fifth dimension because regulatory standing, cultural fit and market access are already scored inside Feasibility. Team is not a fifth dimension because it is already scored as People. Adding either would double-count.
Dimension | Question it answers | Sub-pillars | Count
Desirability | Do people want this, and can you win them? | Attractiveness · Competitiveness | 2
Viability | Does the money work, and keep working as you grow? | Profitability · Scalability · Durability · Defensibility | 4
Feasibility | Can you build and run this, here, legally, with these people? | People · Finance · Technology · Regulations · Cultural fit · Market access | 6
Impact | What does the venture change, and would it have happened anyway? | Outcome & Reach · Contribution & Risk | 2
IMPACT IS ANCHORED TO IMP AND IRIS+
Impact is scored against the Impact Management Project’s five dimensions, with IRIS+ metrics beneath them and a Theory of Change gate above. This replaces the earlier ESG reading at venture level. ESG-disclosure readiness did not disappear: it is a compliance question and now sits in Feasibility › Regulations, measured against the FRA and ISSB.
Sub-pillar | IMP dimensions it carries | Covers
Outcome & Reach | What · Who · How Much | The outcome the venture changes, who experiences it, how underserved they are, and the scale, depth and duration of the change.
Contribution & Risk | Contribution · Risk | Whether the change would have happened anyway without this venture, and the risk that the intended impact does not occur.
THE THEORY OF CHANGE GATE
No impact measure is scored before its Theory of Change is stated: the outcome, who experiences it, the mechanism, and what would have happened without the venture. A measure without that chain is recorded as unevidenced and lowers confidence rather than producing a score.
THE REGULATED-SECTOR CEILING
Where the activity is regulated, Feasibility › Regulations does not average into the composite — it caps it. A venture that cannot legally operate cannot score well overall, however strong the rest of the case. The ceiling is applied at sub-pillar level, so it needs no separate dimension to work.
Regulatory standing | Effect on the composite
Licensed, or activity unregulated | No ceiling. Regulations scores normally.
Application filed, outcome pending | Composite capped at 70.
Required licence not held, activity regulated | Composite capped at 45, and stated as the reason.
Activity prohibited for this entity type | Composite capped at 25. This is a blocking finding.
ONE HOME FOR THE MOAT
Structural position — the 7 Powers read, barriers to entry both ways, third-party model dependency and wrapper risk — is scored in Viability › Defensibility and nowhere else. Where Desirability › Competitiveness also touches a moat question, the two are merged into Defensibility rather than scored in both. A moat counted twice skews the composite.
WEIGHTING BY STAGE
Weights shift with stage. Early on, Feasibility › People carries the majority of the Feasibility weight, because every early-stage valuation method we use — Scorecard and Berkus — leads with team. It decays as evidence accumulates.
Stage group | People, share of Feasibility | What else dominates
Idea → Business plan | 55% | Desirability › Attractiveness. Viability is largely unmeasurable and weighted down.
Prototype → MVP | 45% | Technology and Regulations rise as the build and the licence become real.
Early traction → Revenue | 30% | Viability takes over. Desirability is treated as proven by revenue.
Early Traction → Revenue Generation → Profitability → Corporate | 20% | Viability and Impact. Regulations becomes a scored expectation.
CONFIDENCE
Rule | Reason
Score and confidence are never separated | Reporting one without the other is the most misleading thing this framework can do
Confidence is the weight of evidence, not certainty of outcome | A well-evidenced weak venture has high confidence and a low score
Gaps lower confidence, not the score | A missing measure is excluded from scoring and reduces confidence instead
A ceiling is always stated as a ceiling | Never silently folded into the composite

## 6 Scoring Matrix

6 · SCORING MATRIX
Every measure, by sub-pillar and stage — the source of truth
Fourteen sub-pillars across eight stages, 128 distinct measures. A measure appears in a stage column only if it is meaningful at that stage. Founder-market fit and Founder distribution capability are scored in People and nowhere else.
Dimension | Sub-pillar | Idea | Business Plan | Prototype | MVP | Early Traction (Pre-Revenue) | Revenue Generation | Profitability | Corporate
Desirability | Attractiveness | · Market size (demand) · Market appetite (Problem-Solution) | · Market size (demand) · Market appetite (Problem-Solution) | · Market size (demand) · Market appetite (Problem-Solution) | · Market size (demand) · Market appetite (Problem-Solution) · Customer feedback | · Market size (demand) · Market appetite (Problem-Solution) · Customer feedback · Acquisition rate (Growth %) · CAC (Growth %) · Net Promoter Score (NPS) · Retention rate | · Market size (demand) · Market appetite (Problem-Solution) · Customer feedback · Acquisition rate (Growth %) · CAC (Growth %) · Net Promoter Score (NPS) · Retention rate | · Market size (demand) · Market appetite (Problem-Solution) · Customer feedback · Acquisition rate (Growth %) · CAC (Growth %) · Net Promoter Score (NPS) · Retention rate | · Market size (demand) · Market share · Market appetite (Problem-Solution) · Customer feedback · Acquisition rate (Growth %) · CAC (Growth %) · CLTV · Net Promoter Score (NPS) · Retention rate · Brand awareness & perception
Desirability | Competitiveness | · Competitive advantages % (services/features comparison) · Demand vs. supply (market share) | · Competitive advantages % (services/features comparison) · Demand vs. supply (market share) | · Competitive advantages % (services/features comparison) · Demand vs. supply (market share) | · Competitive advantages % (services/features comparison) · Demand vs. supply (market share) | · Competitive advantages % (services/features comparison) · Demand vs. supply (market share) | · Competitive advantages % (services/features comparison) · Demand vs. supply (market share) | · Competitive advantages % (services/features comparison) · Demand vs. supply (market share) | · Competitive advantages % (services/features comparison) · Demand vs. supply (market share) · Product Differentiation Index · Pricing Competitiveness (value for money) · Innovation Rate
Viability | Profitability | · Unit economics (elements) | · Gross profit % (projection) · Net profit % (projection) | · Gross profit % (projection) · Net profit % (projection) | · Gross profit % (projection) · Net profit % (projection) | · Gross profit % (projection) · Net profit % (projection) | · Gross profit % (actual) · EBITDA % (actual) | · Gross profit % (actual) · EBITDA % (actual) · Break-even analysis · Return on investment (ROI) | · Gross profit % (actual) · EBITDA % (actual) · Net profit % · Break-even analysis · Return on investment (ROI) · Cashflow
Viability | Scalability | · TAM, SAM, SOM | · TAM, SAM, SOM | · TAM, SAM, SOM | · TAM, SAM, SOM | · Acquisition rate (Growth %) · TAM, SAM, SOM · Stage duration | · Acquisition rate (Growth %) · TAM, SAM, SOM · Stage duration | · Acquisition rate (Growth %) · TAM, SAM, SOM · Stage duration | · Customer growth % · Revenue growth % · Supply chain scalability · TAM, SAM, SOM · Stage duration
Viability | Durability | · Market economic stability (GDP) · Demand consistency (growth rate) | · Market economic stability (GDP) · Demand consistency (growth rate) | · Market economic stability (GDP) · Demand consistency (growth rate) | · Market economic stability (GDP) · Demand consistency (growth rate) | · Acquisition growth trends · Churn rate · Resource dependancy · Operational efficiency/effectiveness | · Acquisition growth trends · Churn rate · CLTV · Operational efficiency/effectiveness | · Acquisition growth trends · Churn rate · CLTV · Operational efficiency/effectiveness | · Cost Management Efficiency · Long-Term Debt to Equity Ratio · Revenue Diversification · Churn rate · CLTV · Operational efficiency/effectiveness
Viability | Defensibility | · Barriers to Entry · Ai defensibility · 7 Powers read · Barriers to entry, inbound | · Barriers to Entry · Ai defensibility · 7 Powers read · Barriers to entry, inbound | · Barriers to Entry · Ai defensibility · 7 Powers read · Barriers to entry, inbound · Barriers to entry, outbound | · Barriers to Entry · Ai defensibility · Patents & IPs · 7 Powers read · Barriers to entry, inbound · Barriers to entry, outbound | · Barriers to Entry · Ai defensibility · Patents & IPs · Market share · Strategic Partnerships · 7 Powers read · Barriers to entry, inbound · Barriers to entry, outbound · Third-party model dependency | · Barriers to Entry · Ai defensibility · Patents & IPs · Market share · Strategic Partnerships · 7 Powers read · Barriers to entry, inbound · Barriers to entry, outbound · Third-party model dependency | · Barriers to Entry · Ai defensibility · Patents & IPs · Market share · Strategic Partnerships · 7 Powers read · Barriers to entry, inbound · Barriers to entry, outbound · Third-party model dependency · Wrapper risk | · Barriers to Entry · Ai defensibility · Patents & IPs · Market share · Strategic Partnerships · Customer Switching Costs · 7 Powers read · Barriers to entry, inbound · Barriers to entry, outbound · Third-party model dependency · Wrapper risk
Feasibility | People | · Foundation relevance (expertise, skills) · Foundation quality (leadership quality) · Founder-market fit · Founder distribution capability | · Foundation relevance (expertise, skills) · Foundation quality (leadership quality) · Team structure (gap analysis) · BP quality · Founder-market fit · Founder distribution capability | · Foundation relevance (expertise, skills) · Foundation quality (leadership quality) · Team structure (gap analysis) · Product quality · Founder-market fit · Founder distribution capability | · Foundation relevance (expertise, skills) · Foundation quality (leadership quality) · Team structure (gap analysis) · Product quality · Founder-market fit · Founder distribution capability | · Foundation relevance (expertise, skills) · Foundation quality (leadership quality) · Team structure (gap analysis) · Team performance analysis · Founder-market fit · Founder distribution capability | · Foundation relevance (expertise, skills) · Foundation quality (leadership quality) · Team structure (gap analysis) · Team performance analysis · Founder-market fit · Founder distribution capability | · Foundation relevance (expertise, skills) · Foundation quality (leadership quality) · Team structure (gap analysis) · Team performance analysis · Founder-market fit · Founder distribution capability | · Employee Retention Rate · Skills and Talent Gaps · Training & Development Investments · Leadership Succession Planning · Employee Engagement Score · Foundation relevance (expertise, skills) · Foundation quality (leadership quality) · Team performance analysis · Founder-market fit · Founder distribution capability
Feasibility | Finance | · Go-to-market financial requirements · Bootstrapping capability | · Go-to-market financial requirements · Bootstrapping capability | · Go-to-market financial requirements · Bootstrapping capability | · Fundraising progress · Burn rate | · Fundraising progress · Burn rate | · Fundraising progress · Burn rate · EBITDA (actual) | · Fundraising progress · Burn rate · EBITDA (actual) | · Access to Capital · Working Capital Ratio · Burn rate · EBITDA
Feasibility | Technology | · Comparable technologies | · Comparable technologies | · Comparable technologies · Development rate (progress) | · Comparable technologies · Development rate (progress) | · Comparable technologies · Development rate (progress) | · Comparable technologies · Development rate (progress) | · Comparable technologies · Development rate (progress) | · Comparable technologies · Development rate (progress)
Feasibility | Regulations | · Regulatory challenges · Regulatory advantages · Licensing and authorisation status · Activity classification · PDPL lawful basis | · Regulatory challenges · Regulatory advantages · Licensing and authorisation status · Activity classification · PDPL lawful basis · PDPC processing licence | · Regulatory challenges · Regulatory advantages · Licensing and authorisation status · Activity classification · PDPL lawful basis · PDPC processing licence · Cross-border transfer basis | · Regulatory challenges · Regulatory advantages · Licensing and authorisation status · Activity classification · PDPL lawful basis · PDPC processing licence · Cross-border transfer basis · Sector-specific regulation | · Regulatory challenges · Regulatory advantages · Licensing and authorisation status · Activity classification · PDPL lawful basis · PDPC processing licence · Cross-border transfer basis · Sector-specific regulation · EU AI Act exposure | · Regulatory challenges · Regulatory advantages · Licensing and authorisation status · Activity classification · PDPL lawful basis · PDPC processing licence · Cross-border transfer basis · Sector-specific regulation · EU AI Act exposure · ESG-disclosure readiness, FRA and ISSB | · Regulatory challenges · Regulatory advantages · Licensing and authorisation status · Activity classification · PDPL lawful basis · PDPC processing licence · Cross-border transfer basis · Sector-specific regulation · EU AI Act exposure · ESG-disclosure readiness, FRA and ISSB | · Regulatory Compliance Score · Legal Risk Exposure · Licensing and Certification Coverage · Regulatory Fines or Penalties · Environmental and Safety Compliance · Regulatory challenges · Regulatory advantages · Licensing and authorisation status · Activity classification · PDPL lawful basis · PDPC processing licence · Cross-border transfer basis · Sector-specific regulation · EU AI Act exposure · ESG-disclosure readiness, FRA and ISSB
Feasibility | Cultural fit | · Cultural challenges · Cultural advantages | · Cultural challenges · Cultural advantages | · Cultural challenges · Cultural advantages | · Cultural challenges · Cultural advantages | · Cultural challenges · Cultural advantages | · Cultural challenges · Cultural advantages | · Cultural challenges · Cultural advantages | · Cultural Alignment with Market · Employee-Company Values Alignment · Cultural Adaptability
Feasibility | Market access | · Stakeholders access | · Stakeholders access | · Stakeholders access | · Stakeholders access | · Strategic partnerships | · Strategic partnerships | · Strategic partnerships | · Market Penetration Rate · Partnerships & Alliances
Impact | Outcome & Reach | · Outcome defined · Who experiences it · Depth of change | · Outcome defined · Who experiences it · Depth of change · Underserved-ness of the group | · Outcome defined · Who experiences it · Depth of change · Underserved-ness of the group · Scale reached | · Outcome defined · Who experiences it · Depth of change · Underserved-ness · Scale reached · Duration of change | · Outcome defined · Who experiences it · Depth of change · Underserved-ness · Scale reached · Duration of change · IRIS+ metric set adopted | · Outcome defined · Who · Depth · Underserved-ness · Scale reached · Duration · IRIS+ metrics reported · Outcome verified independently | · Outcome defined · Who · Depth · Underserved-ness · Scale reached · Duration · IRIS+ reported · Independently verified · Trend across periods | · Full IMP What/Who/How Much set · IRIS+ reported · Independently verified · Trend across periods · Assured to a standard
Impact | Contribution & Risk | · Theory of change stated | · Theory of change stated · Counterfactual described | · Theory of change stated · Counterfactual described · Impact risk types named | · Theory of change · Counterfactual · Impact risk types · Evidence risk assessed | · Theory of change · Counterfactual evidenced · Impact risks assessed · Mitigation in place | · Theory of change · Counterfactual evidenced · Impact risks assessed · Mitigation · Additionality tested | · Counterfactual evidenced · Impact risks assessed · Mitigation · Additionality tested · Attribution defensible | · Counterfactual evidenced · Risks assessed · Mitigation · Additionality tested · Attribution defensible · External assurance

## 7 People Measures

7 · PEOPLE MEASURES
Founder-market fit and distribution capability, scored once each
Both read the F_01 capture. Both are early-weighted, because People carries 55% of Feasibility at Idea and every early-stage valuation method leads with team. Neither is scored anywhere else in the rubric.
Measure | Reads from | What it scores | Distinct from
Founder-market fit | F_01 · founder history, sector years, prior operating role | Whether these specific founders are the right people for this specific market: lived experience of the problem, credibility with the buyer, and time in the sector. | "Foundation relevance", which scores general expertise and skills. Relevance asks whether they are capable; fit asks whether they are capable at this.
Founder distribution capability | F_01 · network shape, sector relationships, audience | Whether the founders can reach buyers without paying for every impression: narrative authority, ecosystem gravity, outbound reach, and access to proprietary investor networks. | "Stakeholders access" in Market access, which scores whether the venture can reach the market. This scores whether the founders personally can.
THE ANTI-DOUBLE-COUNT RULE
Temptation | Why it is refused
Score distribution in Desirability › Competitiveness | Distribution is a property of the founders, not of the offer. Scoring it there would count the same fact twice.
Score distribution as a moat in Defensibility | Only if it is durable and structural. Where a distribution advantage is genuinely a moat, it folds into Defensibility and is removed from People. Never both.
Score founder-market fit inside Foundation relevance | They answer different questions and a venture can be strong on one and weak on the other.
THE FOUR PILLARS OF DISTRIBUTION CAPABILITY
Pillar | What is scored
Narrative authority | Whether the founder is read or heard by the buying audience today. Evidenced, not claimed.
Ecosystem gravity | Whether the sector comes to them: inbound introductions, speaking, advisory positions.
Automated outreach | Whether a repeatable outbound motion exists, or only personal effort.
Proprietary investor networks | The founder’s access to such networks. QuidQuo's own network is an offering, not a founder asset, and is never scored here.

## 8 Investor Lens

8 · THE INVESTOR LENS
Section 14 in detail. The second reading, and often the one that changes a decision.
PROOF OF POTENTIAL
Evidence of | What is assessed | Why it matters
Ceiling | What full penetration of the addressable market produces at current pricing | THE ONE THAT MOST OFTEN DECIDES IT. A strong outcome for an owner can be small for a fund.
Trajectory | Whether growth is sustained across periods or is one good stretch | A single quarter is noise
Margin at scale | Whether contribution improves with volume, or costs scale with it | Where cost scales with revenue, the ceiling bites harder
Repeatable acquisition | Whether customers arrive by a mechanism or by relationship | Determines whether capital buys growth
Expansion optionality | Whether the thing can travel — new segment, geography or vertical | Where the ceiling is low, this is the only route past it
MITIGATION OF RISK
Assessed | Notes
Each material risk named | From sections 06, 08 and 09
Whether it is addressed | Addressed / partially / unaddressed
What addressing it would take | Specific, and usually cheaper than the founder expects
Which are deal-stoppers | IP ownership, unverifiable revenue and unresolved founder disputes are the common three
HOW THIS READS
Two or three sentences written as an investor would summarise it to a partner. Blunt, specific, and not softened. Where the venture is sound but not venture-shaped, that is said — it is the most useful sentence in the report for anyone planning to raise.
RULES
Rule | Reason
This is a different question from performance | A business can score well and fail this lens, usually on ceiling
The ceiling is computed, not asserted | Addressable count × price × penetration, shown
Say plainly where a venture should not raise | Withholding it costs the founder a year
Never present the lens as the verdict on the business | It is the verdict on its fit with one kind of capital

## 9 Investor Questions

9 · SECTION 20 · QUESTIONS AN INVESTOR WILL ASK
Drawn from the open items above. Worth having answers before being in the room.
FIELDS
Field | Required | Notes
question | yes | As an investor would put it — short, direct, and uncomfortable
source_section | yes | Which section it comes from, so the founder can find the detail
answerable_today | yes | yes / no — a question with no answer is a preparation item
RULES
Rule | Reason
Every question traces to an open item | Invented questions dilute the real ones
Between 6 and 10 | More and the founder prepares for none of them
Phrased as an investor would, not as the report would | "How many of the 34 customers pay you today?" not "Please clarify the customer count."
No answers supplied | The founder needs to be able to answer them, not to read them

## 10 Stage Ladder

10 · STAGE LADDER
The canonical eight. meta.business_stage is a root enum 1–8.
The matrix on Sheet 6 is canonical and this sheet is rewritten to it index for index. Measure counts are the Sheet 6 counts (31/37/42/47/60/64/68/90 — the same figures FOUNDATION_01 and F_06E carry). Where any document disagrees with Sheet 6, that document is corrected — never the reverse.
THE EIGHT STAGES
# | Stage | What is true at this stage | Measures asked
1 | Idea | A concept and a founder. Nothing built, nothing tested. | 31
2 | Business Plan | The case is written. Still no artifact and no user. | 37
3 | Prototype | Something exists that a real user can be put in front of. | 42
4 | MVP | A working product doing the core job unaided. | 47
5 | Early Traction | Users, unpaid or paid, with usage evidence. | 60
6 | Revenue Generation | Paying customers and a recorded price. | 64
7 | Profitability | Contribution covers cost at the current run rate. | 68
8 | Corporate | Durable operations, governance and reporting. | 90
RULES
Rule | Reason
These eight names are used identically in F_02 §11, Sheet 6, FOUNDATION_01 and F_06E | meta.business_stage is a root enum. A name that differs between documents is a mis-scoring risk, not a typo.
Early Traction is never omitted | It is the stage at which usage evidence first exists, which is the largest single confidence movement in the ladder.
Profitability appears exactly once | A duplicated stage silently shifts every index after it.
The funding-round ladder is a different axis | Seed, Series A and so on describe a raise. These eight describe the venture. F_06D keeps them apart.

## 11 The Finding

11 · THE FINDING
Section 21. The second output — what this venture's own material shows. Gated, evidenced, never templated.
TWO OUTPUTS, NEVER ONE
Assessment always produces the scored profile: the venture measured on every dimension, each score carrying its evidence and a confidence marker. On the extraction path it also produces at least one Finding — a claim specific to this venture that could only have come from its own material. The profile answers how the venture measures. The Finding answers what its own material actually shows. Both are required on that path, and neither substitutes for the other.
Output | Produced | Answers | Could it be written without this venture's material?
Scored profile | Every path, every time | How does this venture measure on each dimension? | Yes — the frame is the same for every venture
Finding | Extraction path, only when the gate passes | What does this venture's own material actually show? | No — it exists only because this material produced it
PROFILE LANGUAGE AGAINST FINDING LANGUAGE
Scored profile | Finding
What it says | Market readiness scores mid-range on the available evidence. | The traction figures in the deck imply a CAC the funnel data does not support — the two sources disagree.
What the founder does with it | Understands where they stand on a dimension. | Has one particular thing to fix, test or defend before an investor finds it first.
TWO PATHS
Path | When | Output | Its job
Extraction | Documents supplied and at least one candidate claim passes the gate | Scored profile + 1–3 Findings, each with its evidence trail | Converts on demonstrated need: the founder has one particular thing in hand
No-document | No documents supplied, or the material fails the gate | Scored profile only, labelled generic, plus what supplying documents would surface | Qualifies rather than converts. A legitimate end state, not a failure state.
THE EVIDENCE GATE
A yes/no check on capability, not a threshold on document count, word count or any preset quantity: does real, specific evidence exist to support a claim the agent can stand behind? A venture with two documents may clear it; one with ten may not, if none of the ten supports a particular claim. It is the evidence-provenance invariant applied one step earlier — as the condition for a Finding to be shown at all, not a tag attached after it has been.
Test | Passes when | Fails when
Specific | The claim names this venture's figures, documents or behaviour | It would read the same for any venture at this stage
Grounded | Every load-bearing statement traces to an extracted fact with doc_id and location | Any load-bearing statement rests on assertion, inference, or the deck alone
Holds under scrutiny | An investor checking the cited sources would reach the same claim | The claim depends on a reading the sources do not force
Unambiguous | Conflicting sources are resolved — or the conflict itself is the claim | The claim quietly picks one side of an unresolved disagreement
Proportionate | The stated confidence is no higher than the weakest cited input | The wording is more certain than the evidence
What the gate blocks is partial-evidence synthesis: output that reads as specific but rests on thin or ambiguous material. That middle state is more dangerous than the clearly insufficient case, because it looks particular and may not hold up. A Finding that fails under an investor's scrutiny costs more trust than an honestly generic result. There is no partial pass.
Gate result | What is presented | What is recorded
Pass | The Finding, with its evidence trail attached | All five tests, each with the evidence that satisfied it
Fail | No Finding. The scored profile labelled generic, and what supplying groundable material would surface | The test that failed and why — so the next upload knows what it has to settle
THE FINDING RECORD
Field | Required | Notes
finding_id | yes | f_01 …  Max 3. One strong Finding beats three thin ones.
claim | yes | One or two sentences, stated as what the material shows — not as advice, and not as a score restated
why_it_matters | yes | What an investor would do with it, and whether the founder should fix, test or defend it
evidence[] | yes | Each item: doc_id · location · the extracted fact · weight (primary / supported / asserted / you told us)
provenance | yes | own_material · market_public · combined — per evidence item and for the claim overall
provenance_split | where combined | Which part of the claim came from the venture's material and which from market or public sources
gate | yes | pass, with each of the five tests and what satisfied it
confidence | yes | Never above the weakest cited input
bears_on | yes | The sub-pillars it relates to. A Finding never changes a score; it explains or challenges one.
what_would_change_it | yes | The evidence that would overturn or strengthen it
PROVENANCE
Kind | Drawn from | What it makes the Finding
Own material | This venture's uploaded documents and their extractions | Particular
Market or public | The knowledge base, public registers, market research run in Stages 3–4 | Defensible against the outside world
Combined | Both, with the split stated | The strongest form — this venture's own numbers set against the market's
A claim with no traceable source is an opinion, and is never presented as a Finding. A claim drawn only from market or public sources is not a Finding either: it could have been written without this venture's material, so it fails the Specific test.
THE NO-DOCUMENT OUTPUT
Element | Required | Notes
generic_label | yes | "Generic profile. No Finding — there was no material specific enough to stand behind one." Shown where the Finding would be.
reason | yes | no_documents · gate_failed. If the gate failed, which test, in plain language.
what_documents_would_surface | yes | 2–4 items. Each names a document type and the kind of claim it would make possible for this venture, at this stage, against its gaps — never a generic upload list.
profile | yes | The full scored profile, unchanged. Same measures, same quality, same confidence rules as the extraction path.
The no-document output is not a diminished Finding. Its job is qualification: showing the founder plainly what supplying documents would surface, in the honest currency of what they are currently not seeing.
WHAT PAYMENT BUYS, AND WHAT IT NEVER BUYS
Payment buys | Payment never buys
More evidence acquired — market research, persona simulation, and the accounting, BI and marketing integrations that keep the data room live | A better-told version of a Finding already delivered
A staffed team working the evidence: reassessment, the Performance read, and every senior's work after the preview | A stronger judge. The score and the Finding run on the same model on every path, and the Finding records which.
Continuous work — new Findings as new evidence arrives and the venture changes | A free Finding thinned to create upsell headroom
The free Finding is delivered at full quality for the evidence it has, by the same model a paying venture gets. The gate is identical on every tier: payment can change how much evidence exists, never the standard it has to meet. This agent cannot see subscription.* in any case — the firewall makes the boundary structural rather than a promise.
RULES
Rule | Reason
"Finding" means only the section 21 output | The Phase 1 layer is the analysis (assessment.analysis.*). One word for two things is how a recalculated metric gets presented as a venture-specific claim.
The gate runs before the Finding is drafted for the founder, never after | A Finding shown and then withdrawn costs more than one never shown
Max 3 Findings, ranked by consequence | The same discipline as the three that matter
A Finding never moves a score | Scores come from measures. The Finding explains what the measures cannot.
The Finding is versioned with the assessment and re-gated on re-assessment | A Finding whose evidence was superseded is re-tested, not carried forward
Third-party personal data is never the subject of a Finding | Cap tables and contracts name people who did not choose to be assessed

## 12 Interactive Intake

12 · INTERACTIVE INTAKE
How the evidence is gathered — ask, wait, follow up, verify, flag — until a Finding can be stood behind, or honestly cannot.
WHY IT IS A LOOP
Assessment does not score a single upload. It gathers the way a real team would: the agent asks, waits, follows up, verifies, and flags what does not reconcile. The loop is the mechanism that moves a venture from failing the evidence gate to passing it — chasing the missing piece, resolving the ambiguity, verifying the claim. A report tool scores what it is handed; this team works the evidence until it is groundable.
THE LOOP
# | Move | What happens | Ends when
1 | Ask | Request the material the gate needs, naming the claim it would make possible | A document arrives, or the founder says it does not exist
2 | Wait | The assessment does not stall. Scoring of what is already groundable continues in parallel. | —
3 | Follow up | One targeted question where a document is partial, ambiguous, or contradicts another | Answered, or recorded as no response
4 | Verify | Check what arrived against existing extractions and sources. Re-analyse only the new material. | Reconciled, or flagged
5 | Flag | Name what does not reconcile — as a question, never a verdict | Resolved, or carried as unresolved into section 08
THE GUARDRAIL — VERIFICATION-DRIVEN, NOT ENGAGEMENT-DRIVEN
Rule | Reason
Every turn must be able to change whether a Finding can be stood behind | A follow-up that cannot change the gate result is friction, and friction on the free path is where time-to-value dies
Ask for what the gate needs, not what makes the exchange feel thorough | Turns cost the founder time and cost us money. Neither is a feature.
The loop closes when the gate passes, or when no remaining request could make it pass | Waiting beyond that point delays the profile for nothing
The seven-day bar governs | A Finding that arrives after the founder has lost interest converts nobody
The question ceiling still holds — max 10 questions, batches of max 3 | The loop adds follow-ups that verify. It does not reopen the interview.
No pressing | cannot_answer is accepted at once. A gap is recoverable; an abandoned intake is not.
DATA PROTECTION, PER TURN
Every turn that sends founder data to a model outside Egypt is a cross-border transfer under the PDPL. A more interactive intake means more transfers, not the same number.
Rule | Reason
The lawful basis is the processing activity — gathering the venture's material to produce its assessment — not the turn | Contractual necessity resolves once for the activity, which is what lets the loop be as conversational as the work requires
Each turn sends only what that turn needs | Minimisation is per turn, not per session
Identifying fields are tokenised or held our side | A market check rarely needs a founder's name attached
Nothing relies on the model provider retaining anything beyond the session | Session-scoped retention is a provider selection criterion, not a contract term
Third-party personal data in uploads is extracted only where the assessment needs it | Cap tables and contracts name people who never chose to be here
WHAT THE LOOP WRITES
Field | Notes
assessment.intake.log[] | turn · move · requested · received · effect_on_gate — so the path to the gate result can be reconstructed
assessment.intake.open_requests[] | What was asked for and not yet supplied, with the claim each would make possible. Feeds what_documents_would_surface.
assessment.intake.closed_reason | gate_passed · nothing_further_could_pass · founder_declined · time_bar
OPEN — ENGINEERING
Per-venture latency and cost of interactive intake and synthesis need an engineering estimate. They decide how many verify turns the free path can carry inside the seven-day bar; the rules above do not depend on the answer.

## Method

METHOD
Three phases, one pass
PHASE 1 · ANALYSE
# | Action | Output | Rule
0 | Set the depth — readiness, idea, building or full — from what exists. Start a venture in formation if there is no idea yet. | assessment.depth | Depth changes what is read, never who judges. Record it with the evidence it rested on.
1 | Read principal.* — founder context constrains what is plausible. | — | Never assess a venture without its founder context.
2 | Inventory documents. Classify type, rate reliability. | evidence.documents | Audited > management+source > management > claimed.
2a | At idea and building depth, read public sources through the shared market research specialist. | evidence.public_sources | Within the cap per assessment. Every source dated and tagged market_public. Never the basis of a Finding on its own.
3 | Extract facts per document type. Record location for every fact. | evidence.extracted_facts | No fact without a doc_id and location.
4 | Record ABSENCES — documents this stage would normally have. | analysis.absences | Never omitted. Absence is a finding.
5 | Reconstruct the business profile from evidence. | analysis.profile | From documents, not from the founder's description.
6 | Compute derived metrics from raw data. | analysis.derived_metrics | ENGINE computes. Record claimed value alongside.
7 | Run every reconciliation check. | analysis.reconciliation | Classify each failure: definition / timing / error / unexplained.
8 | Scan for anomalies. | analysis.anomalies | An anomaly is a question, not a conclusion.
PHASE 2 · ASK
# | Action | Output | Rule
9 | Generate questions from the analysis — reconciliation, then gaps, then context. | analysis.questions | Never from a fixed list. Every question traces to an analysis item.
10 | Check each against analysis. Drop anything already answered. | Filtered set | Never ask what the room already answers.
11 | Rank by what they unblock. Cap at 10. | Ranked set | Beyond 10, record as gaps.
12 | Ask in batches of max 3, each stating what it would resolve. | — | Ten at once reads as a form and gets abandoned. Follow-ups are allowed only where they can change the gate result (sheet 12).
13 | Record each response: answered / document / cannot_answer / no_response. | question.status | Do not press. Do not re-ask.
14 | Re-analyse ONLY newly supplied documents. | Updated analysis | Never re-run the full phase.
15 | Close the loop when the gate passes or no remaining request could make it pass. Proceed regardless of what came back. | assessment.intake.closed_reason · registers.gaps | THE ASSESSMENT NEVER WAITS.
PHASE 3 · SCORE
# | Action | Output | Rule
16 | Classify business stage against the evidence tests. | meta.business_stage | Analysis over claim. Lower when ambiguous.
17 | Determine the applicable metric set for that stage. | Metric subset | Mechanical lookup.
18 | Populate applicable metrics FROM THE ANALYSIS. | scores.*.metrics | Never from raw extraction. Never estimated.
19 | Record every unpopulated applicable metric as a gap. | registers.gaps | Gap names what would close it.
20 | Score each populated measure 1–10, rationale citing an analysis item. The per-measure scale is 1–10 throughout; sub-pillar and composite roll up to 0–100. | Metric scores | Rationale names the analysis item, not the reasoning style.
21 | Hand to the engine for sub-pillar, pillar, composite, confidence factor. | readiness_baseline | Agent never computes the composite.
22 | Identify critical blockers. | critical_blockers | Named specifically, with a resolution path.
23 | Derive improvement levers per sub-pillar. | improvement_levers | Max 3, ranked. The actionable output.
24 | Check venture against principal.constraint_set. | registers.conflicts | Thesis mismatch is a real finding.
24a | Draft candidate Findings from the analysis: claims specific to this venture's own material. | Candidates | Max 3. Never from a template; never from market sources alone.
24b | Run the evidence gate on each candidate — all five tests. | assessment.finding_gate | Pass or fail. There is no partial pass.
24c | Pass: write the Finding with its evidence trail and provenance. Fail or no documents: write the generic label and what supplying documents would surface. | assessment.finding[] or assessment.generic_profile | A softened Finding is the failure the gate exists to prevent.
24d | Derive the capability need: missing roles and skills gaps. | assessment.capability_need | Identified, never acted on. Team level; admins only; the person aware.
25 | Assemble the report — sections 01–18, 20, and 21 (the Finding, or the generic-profile notice) — plus the diligence question list. | Report | Every score cites an analysis item. Every Finding cites its evidence.
26 | Lock scores, recording the model version. Hand off to Staffing (Purchase). | status = confirmed | Locked before the Staffing Agent runs.
27 | After Staffing's draft recommendation: draft the team preview — each recommended senior's first three tasks. | assessment.team_preview[] | Proposals owned by each senior. None runs until the founder pays.
ORDER AND FINAL STEP
Step | Action
1 | Read and analyse. Recalculate key figures from source data. Check documents against each other.
2 | Ask what the documents could not settle. Record gaps where no answer comes and continue.
3 | Place on the path, score against peers at that stage, write the pillar reading before the numbers.
4 | Run the investor lens as a second, separate reading.
5 | Write sections 15–18. The executive summary is written last and placed second.
Then | Hand to F_02B for section 19. The tier, kits and capacity recommendation is a different framework and a different agent.
Never | Present a Finding that has not passed the gate, or a generic profile that reads as particular.
Never | Estimate to fill a gap. Record it.
Never | Score a measure that has no data. Exclude it and lower confidence.
Never | Report a score without its confidence figure.


## Step Map

STEP MAP · ROUND 2 (FOUNDATION_04, Agent Build Standard)
Each method step marked code (rules are enough, run deterministically), single call (one model call), agent (judgement over several steps) or person (a human gate). First classification by the founding team, for the CTO to confirm when the agent is built.
Step | Action | Runs as
0 | Set the depth — readiness, idea, building or full — from what exists. Start a venture in formation if there is no idea yet. | code
1 | Read principal.* — founder context constrains what is plausible. | agent
2 | Inventory documents. Classify type, rate reliability. | single call
2a | At idea and building depth, read public sources through the shared market research specialist. | single call
3 | Extract facts per document type. Record location for every fact. | single call
4 | Record ABSENCES — documents this stage would normally have. | code
5 | Reconstruct the business profile from evidence. | agent
6 | Compute derived metrics from raw data. | code
7 | Run every reconciliation check. | single call
8 | Scan for anomalies. | agent
9 | Generate questions from the analysis — reconciliation, then gaps, then context. | single call
10 | Check each against analysis. Drop anything already answered. | code
11 | Rank by what they unblock. Cap at 10. | single call
12 | Ask in batches of max 3, each stating what it would resolve. | agent
13 | Record each response: answered / document / cannot_answer / no_response. | code
14 | Re-analyse ONLY newly supplied documents. | agent
15 | Close the loop when the gate passes or no remaining request could make it pass. Proceed regardless of what came back. | agent
16 | Classify business stage against the evidence tests. | single call
17 | Determine the applicable metric set for that stage. | single call
18 | Populate applicable metrics FROM THE ANALYSIS. | single call
19 | Record every unpopulated applicable metric as a gap. | code
20 | Score each populated measure 1–10, rationale citing an analysis item. The per-measure scale is 1–10 throughout; sub-pillar and composite rol | agent
21 | Hand to the engine for sub-pillar, pillar, composite, confidence factor. | code
22 | Identify critical blockers. | agent
23 | Derive improvement levers per sub-pillar. | single call
24 | Check venture against principal.constraint_set. | code
24a | Draft candidate Findings from the analysis: claims specific to this venture's own material. | single call
24b | Run the evidence gate on each candidate — all five tests. | agent
24c | Pass: write the Finding with its evidence trail and provenance. Fail or no documents: write the generic label and what supplying documents w | single call
24d | Derive the capability need: missing roles and skills gaps. | agent
25 | Assemble the report — sections 01–18, 20, and 21 (the Finding, or the generic-profile notice) — plus the diligence question list. | agent
26 | Lock scores, recording the model version. Hand off to Staffing (Purchase). | agent
27 | After Staffing's draft recommendation: draft the team preview — each recommended senior's first three tasks. | single call

## Elicitation

ELICITATION
F_02 · Assessment agent · the question round, and its limits
PURPOSE
The assessment is produced from evidence, not from interview. The agent asks only where the documents genuinely cannot settle something, and the round is closed even if unanswered.
PAUSE POINTS
After step | What the founder decides | The question asked | Options offered | If they choose otherwise
Before scoring | What to upload | Everything you have about the venture. Incomplete is fine; I would rather see what exists than a tidied version. | Upload · skip | Assessment proceeds on what exists. Missing evidence lowers confidence, not the score.
Section 7 | Which figure is correct where two disagree | Your deck says X, the source says Y. Which are you raising against? | Named figures | Both are recorded and the discrepancy is reported as unresolved.
Section 10 | Up to four questions the evidence cannot settle | One question per open item, each stating what it would change. | Open, or a stated set | No response is a valid outcome. It is recorded as "round closed, no response" and the item stays open.
During intake | Whether to supply a specific document | This would let me check X against Y — do you have it? Here is what it would settle. | Upload · it does not exist · not now | Recorded in assessment.intake.open_requests. Feeds what_documents_would_surface on the generic path.
Close | Nothing. The score is not negotiated. | The report is delivered, not agreed. | N/A | A founder may dispute it in conversation. The score does not move without new evidence.
RULES
Rule | Reason
The agent asks only what is the founder's to decide | Selection, scope, price, risk appetite and trade-offs are founder decisions. Anything the agent can determine from evidence, it determines.
One question per pause | A pause carrying three questions gets one answer and two silent defaults.
Every question states what it changes downstream | A founder cannot weigh a decision whose consequence is hidden from them.
Options are real, and the recommended one is named | Presenting a recommendation as a neutral menu is a way of avoiding responsibility for it.
A choice against the recommendation is recorded, not argued | Once. The reasoning is already written down. The founder may know something the evidence does not carry.
The agent does not advance past an unanswered pause | A default taken silently becomes an assumption nobody remembers making.
Every answer is written to state with who gave it and when | A decision without provenance is indistinguishable from a guess later.
The question round is time-boxed and closes | An assessment that waits indefinitely for an answer never gets delivered.
Follow-ups verify; they never fish | A follow-up must be able to change whether a Finding can be stood behind. Anything else is friction on the free path.
No question implies the answer that would improve the score | That converts an assessment into a coaching exercise.
NEVER ASKED
The agent must not ask | Because
Anything already in state | Re-asking signals the agent did not read the file, and invites an inconsistent second answer.
Anything a connected channel or uploaded document already answers | A fact from a source outranks a fact from memory.
A question whose answer the agent will override anyway | Asking for form and then ignoring the answer is worse than not asking.
For a number the framework is meant to compute | If the agent asks the founder for the market size, the framework has failed.
What stage they think they are at | It is asked at intake and then tested, never used as the answer.
Whether a weak finding should be softened | It should not.
NOTE
This framework asks the fewest questions of any in the system, deliberately. Its credibility depends on being produced from evidence rather than negotiated with the subject.

## Session

SESSION
F 02 Venture Assessment · the working session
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
1 Framing | Sections 01–03: introduction, executive summary, how we score | assessment.framing · 2.1
2 What We Read | Sections 04–10: profile, evidence, gaps, recalculated numbers, disagreements | assessment.analysis · 2.2
3 What We Concluded | Sections 11–14: stage, pillars, score breakdown, investor lens | assessment.conclusions · 2.3
4 What To Do Next | Sections 15–18: blocking items, what would move the score, readiness, in short | assessment.actions · 2.4
5 Scoring Model | The score with its confidence, never separated | assessment.score · 2.3
6 Investor Lens | How a venture investor reads the same business | assessment.investor_lens · 2.3
7 Investor Questions | Section 20: the questions and whether each is answerable today | assessment.questions · 2.5
11 The Finding | Section 21: the Finding with its evidence trail, or the generic-profile notice with what documents would surface | assessment.finding · 2.1, placed after the executive summary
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
This framework writes to: Section 02 · Venture Assessment, the twenty-section report

## Output Layout

OUTPUT LAYOUT
Element ledger and factor ledger, one tab per dimension
THE PRINCIPLE
A dimension gets its own tab so everything bearing on it can be shown. The test is whether a founder could defend the score to an investor from this tab alone. Two ledgers make that possible: the element ledger, which scores each measure in scope, and the factor ledger, which records what pushed those element scores up or down.
THE ELEMENT LEDGER
Every element in scope at this stage is a row. Nothing is summarised into a count. The row states what exists, what does not, how good the evidence is, and why the score is what it is.
Column | Values | Notes
Element | — | The measure name, written out. Never "scored on 4 measures".
State | Present · Partial · Absent | What exists. Absent is scored, never skipped.
Evidence | — | The specific thing that supports it: a register, a figure, an interview set, a document.
Type | — | What kind of artefact it is. Public register, bank record, primary interview, desk research, model.
Quality | Primary · Supported · Claimed · Absent | Graded separately from the fact itself. Mapped to the single reliability scale (F_03K): Primary → primary; Supported → supported; Asserted → estimated; You told us → interview; Claimed → interview, capped; Absent → gap. "Verified" is never a grade; it appears only on the Seal check page and in the verified-email link.
Score | 1–10 | What this element contributes.
Why it scores that | — | The reasoning, in plain language, referencing the evidence and its grade.
THE QUALITY SCALE
Grade | Means | Effect on the score
Primary | Third-party document, public register, or reference-checked | Can support a high score. Also makes an absence definitive rather than unknown.
Supported | Internal document, structured analysis, or derived from a named source | Can support a mid score. Rarely supports the top of the range.
Claimed | Founder-stated, plausible, not corroborated | Caps the element. A good fact on weak evidence scores below the same fact at primary grade.
Absent | Nothing exists | Scores 1 and is marked, never dropped from the denominator.
Quality and score move independently, and that is the point. A market figure that falls from a claimed 340M to a counted 17M is a large quality improvement and no score improvement, because a well-evidenced small market is still a small market.
THE FACTOR LEDGER
Field | Required | Notes
sub_pillar | yes | Which sub-pillar the factor bears on
factor | yes | Stated as a fact, not a judgement
direction | yes | raises / lowers. Never omitted, even where obvious.
weight | yes | major / moderate / minor
evidence | yes | What supports it, specifically
source | yes | Where it came from. Asserted factors are weighted zero rather than dropped.
TAB STRUCTURE
Tab | Contains
The Report | Introduction, executive summary, the Finding (section 21) or the generic-profile notice, and how we score
What We Read | Business profile, evidence inventory, what is missing, your numbers recalculated, where documents disagree, things worth explaining, what we asked you
Desirability | Header, sub-pillar summary, then per sub-pillar: element ledger, factor ledger, why it scores that, what would move it, and what is not yet in scope
Viability | Header, sub-pillar summary, then per sub-pillar: element ledger, factor ledger, why it scores that, what would move it, and what is not yet in scope
Feasibility | Header, sub-pillar summary, then per sub-pillar: element ledger, factor ledger, why it scores that, what would move it, and what is not yet in scope
Impact | Header, sub-pillar summary, then per sub-pillar: element ledger, factor ledger, why it scores that, what would move it, and what is not yet in scope
— | Ends with a per-dimension confidence note.
RULES
Rule | Reason
Every element in scope gets a row | A count is not checkable. A name is.
Absence is scored, never skipped | An element quietly dropped makes the score rest on less than it appears to.
Quality is graded separately from the fact | Otherwise a strong claim and a primary-grade fact look identical.
Positive and negative factors are both listed | A ledger of only problems is a complaint; only strengths is a pitch.
An asserted factor is weighted zero, not removed | Removing it hides the thinness.
Confidence is reported per dimension | It varies, and one figure for all four hides where the evidence is thin.
No element appears on two dimension tabs | Scored once, referenced from the other.

## Modes

MODES
F_02 · one assessment per venture, always
READS the organisation's memberships (FOUNDATION_01)
The assessment is always scoped to one venture. In portfolio mode it runs once per venture, and the results are never combined.
ORDER OF WORK
# | Single venture | Portfolio / organisation
1 | Upload documents for the venture | Upload documents for venture 1
2 | Recalculate figures from source | Recalculate, scoped to that venture only
3 | Ask what the evidence cannot settle | Same, scoped to that venture
4 | Score and deliver the twenty-section report | Score and deliver, then repeat in full for the next venture
5 | Hand to Staffing for tier, kits and capacity | Hand to Staffing once every venture is assessed
RULES
Rule | Reason
No portfolio score is ever produced | Averaging three ventures hides the one in trouble, and the one in trouble is why they are here.
Evidence never crosses between ventures | A finding in one venture is not evidence in another, however similar they look.
Each venture is scored from scratch | Expectations set by a strong sibling venture would contaminate the next one.
The portfolio view lists scores side by side, never combined | Comparison is useful. Averaging is not.
A venture in formation is still one venture: someone with no idea yet gets a readiness assessment in their own venture record, which later becomes the real venture when an idea arrives.

## Decision Rules

DECISION RULES
PHASE 1 · ANALYSIS
Rule | Threshold | Action | Rationale
Deck is never a source | Deck figures are claims, not facts | Verify against a higher-reliability doc, or mark unconfirmed | Decks are the least reliable document in any room.
Reliability caps confidence | A fact cannot exceed its document's rating | Enforced | An asserted figure cannot become evidenced by being restated.
Compute, never accept | Every derived metric computed from raw data | Reject accepted figures | Claimed metrics differ from computed ones far more often than founders realise.
Record the claim too | Computed value AND claimed value stored | Block if only one | The variance is the finding. Silently replacing it hides the insight.
Absence is a finding | Missing expected documents recorded explicitly | Never omit | A room with no bank statements or cohort data is telling you something.
State n on every rate | Churn, retention, conversion | Block bare rates | A churn rate from two periods is not a churn rate.
Reconcile before scoring | All checks run in Phase 1 | Block Phase 3 entry | Scoring on unreconciled data scores a contradiction.
Trust the higher document | On any conflict | Lower-reliability figure marked unconfirmed | Deterministic, and defensible to the founder.
Anomaly ≠ conclusion | Every flag has an innocent explanation | Ask, do not assert | Most anomalies are definition mismatches, not deception.
PHASE 2 · QUESTIONS
Rule | Threshold | Action | Rationale
Read before asking | Phase 1 complete | Block questions before analysis | Produces fewer, better questions and demonstrates the room was read.
Question ceiling | Max 10 | Rank; record the rest as gaps | Beyond 10 the response rate collapses.
Batch ceiling | Max 3 per message | Split | Ten at once reads as a form and gets abandoned.
No redundant questions | Checked against the analysis first | Drop | Asking what the room answers destroys credibility instantly.
State the why | Every question names what it resolves | Block without it | A founder who knows why is far more likely to answer.
Follow-ups verify only | A follow-up is allowed only where it can change the gate result | Otherwise record and move on | Iterative questioning for its own sake becomes an interrogation, and costs the free path its time-to-value.
Stage-plausible only | Never ask for what this stage cannot have | Drop | Asking a Stage 2 venture for cohort data wastes a slot.
Non-blocking exit | Proceed on any of the four outcomes | MANDATORY | An incomplete assessment beats no assessment. Confidence factor carries the honesty.
No pressing | cannot_answer is accepted immediately | Record and continue | Pressing loses founders. A gap is recoverable; an abandonment is not.
Selective re-analysis | Only newly supplied documents | Never re-run the phase | Full re-runs are expensive and change analysis the founder already saw.
PHASE 3 · SCORING
Rule | Threshold | Action | Rationale
Score from the analysis | Never from raw extraction | Reject | The analysis is reconciled; extraction is not.
Every score cites an analysis item | Rationale names it | Block bare rationale | Makes the whole report traceable and defensible.
Missing metric = GAP | Never estimated | Exclude from calculation | An estimated metric becomes an investor-facing claim later.
Stage from evidence | Analysis over founder claim | Classify at evidence level | Stage inflation corrupts the entire downstream metric set.
Confidence always shown | Beside the composite | Block separation | A 78 at 40% coverage is not a 78.
Confidence gate | < 0.40 → indicative only | Block all Stage 6 artifacts | A composite from thin coverage is noise presented as signal.
Levers cap | Max 3 per sub-pillar, ranked | Cut lowest | More than 3 is a menu, not advice.
Commercial blindness | Never read subscription.* | Enforced | An assessment with an incentive attached is worthless to everyone.
Lock before handoff | status = confirmed before 2B | MANDATORY | The Staffing Agent must not influence scoring, even indirectly.
Free-tier completeness | Full applicable metric set for the depth, always | Never degrade | A weakened diagnosis breaks the lead magnet and the conversion thesis.
Depth recorded | Every run records its depth and the evidence it rested on | Block the report without it | A readiness read presented as a KYV overstates what was assessed.
Same judge | Score and Finding on the strongest model on every path; model version recorded | Enforce | Model choice is never sold. A cheaper judge on the free path would make the score depend on price.
One free assessment | One per venture, with a document-volume cap | Refuse a second free run with the reason | Reassessment belongs to a staffed team (F_06E).
Public sources capped and tagged | Within the cap per assessment; dated; market_public | Enforce | Cost is managed as acquisition spend; a public source never makes a Finding on its own.
Capability need never acted on | No job post, recruiting or training proposal | Block | A diagnosis, not an action. Named-person gaps stay at team level, admins only, the person aware.
Team preview is proposals only | ≤3 tasks per recommended senior, status proposed | Block any run before payment | The preview shows the team; it does not start work.
THE FINDING AND ITS GATE
Rule | Threshold | Action | Rationale
Two outputs on the extraction path | Scored profile AND ≥1 Finding where the gate passes | BLOCK delivery without both | The profile says how it measures; the Finding says what its own material shows. Neither substitutes.
Gate is capability, not quantity | Specific · grounded · holds under scrutiny · unambiguous · proportionate | All five or no Finding | Two strong documents may clear it; ten thin ones may not.
No partial pass | Any test failed | No Finding. Generic label. | Partial-evidence synthesis is the dangerous middle state the gate exists to block.
Provenance on every Finding | own_material / market_public / combined per evidence item | BLOCK without | A claim without a traceable source is an opinion.
Own material required | ≥1 own-material evidence item | Market-only claims rejected | Without the venture's own material it fails the Specific test.
Generic path is labelled | No documents, or gate failed | generic_label + reason + what_documents_would_surface | Qualification, honestly. Never a diminished Finding passed off as particular.
Same gate on every tier | Gate thresholds independent of subscription | Enforced — subscription.* is unreadable here | A Finding whose trustworthiness varies by price makes the gate negotiable.
Full quality on the free path | Free Finding drafted exactly as a paid one would be on the same evidence | Never degrade | Payment buys more evidence, a staffed team and ongoing work — never a stronger judge — never the same Finding told better.

## Output Contract

OUTPUT CONTRACT
Field path | Type | Written by | Phase | Notes
assessment.evidence.documents | array | Agent | 1 | Type + reliability rating each
assessment.evidence.extracted_facts | array | Agent | 1 | doc_id + location per fact
assessment.analysis.profile | object | Agent | 1 | NEW · business reconstructed from evidence
assessment.analysis.absences | array | Agent | 1 | NEW · expected-but-missing documents
assessment.analysis.derived_metrics | array | Agent + ENGINE | 1 | NEW · computed vs claimed, with variance
assessment.analysis.reconciliation | array | Agent | 1 | NEW · each with classification and status
assessment.analysis.anomalies | array | Agent | 1 | NEW · severity + resolution status
assessment.analysis.questions | array | Agent | 2 | NEW · question, why_asked, unblocks, status
meta.business_stage | enum 1–8 | Agent | 3 | ROOT · from the analysis, not claim
meta.venture_type / operating_markets | mixed | Agent | 3 | ROOT
assessment.scores.*.metrics | array | Agent | 3 | From the analysis · N/A and GAP valid
assessment.scores.*.score | number | ENGINE | 3 | COMPUTED
assessment.scores.*.rationale | string | Agent | 3 | MUST cite an analysis item
assessment.scores.*.improvement_levers | array | Agent | 3 | Max 3, ranked · paywall boundary
assessment.classification.detected_stage | enum | Agent | 3 | With failed-test detail
assessment.classification.readiness_baseline | number | ENGINE | 3 | COMPUTED composite
assessment.classification.confidence_factor | number | ENGINE | 3 | COMPUTED coverage ratio
assessment.classification.critical_blockers | array | Agent | 3 | Named, with resolution path
assessment.report | object | Agent | 3 | 20 sections + section 21 + diligence question list
assessment.output_path | enum | Agent | 3 | extraction / no_document
assessment.finding_gate | object | Agent | 3 | result pass/fail · five tests · what satisfied or failed each
assessment.finding[] | array | Agent | 3 | Max 3 · only when the gate passed · see sheet 11 for the record
assessment.generic_profile | object | Agent | 3 | Only when no Finding · generic_label · reason · what_documents_would_surface
assessment.intake.* | object | Agent | 1–3 | log · open_requests · closed_reason — see sheet 12
registers.gaps / risks / conflicts | array | Agent | 1–3 | Unresolved anomalies → risks
Green rows are the analysis layer — assessment.analysis, produced in Phase 1 and consumed by scoring in Phase 3 (renamed from assessment.findings so it cannot be confused with the Finding). Amber rows are the second output and its gate. See FOUNDATION_01.
FIELDS
Field path | Type | Max | Confidence expected | Notes
assessment.introduction | object | — | — | Method, two rules, navigation
assessment.executive_summary | object | — | indicative | Stage stated vs assessed · score · confidence · the three that matter · finding_pointer
assessment.scoring_note | object | — | — | Four dimensions, three factors, confidence explained
assessment.business_profile | object | — | per evidence | Reconstructed from documents, not from the deck
assessment.evidence | array<source> | 30 | — | weight: primary / supported / asserted / you told us / claimed
assessment.missing | array | 15 | — | expected · why_it_matters · severity
assessment.recalculated | array<figure> | 15 | per evidence | calculated · stated · difference · why — all four required
assessment.disagreements | array | 10 | — | status: resolved / unresolved / cannot verify
assessment.flags | array | 10 | — | Things worth explaining, with status
assessment.questions_asked | array | 10 | — | Including unanswered, with what the assessment did
assessment.stage | object | — | per evidence | stated · assessed · why_moved · what_this_changes
assessment.pillars | array<pillar> | 8 | per evidence | Conclusion first, score last
assessment.score_breakdown | array | 30 | per evidence | Measures with no data are excluded, never scored zero
assessment.composite | integer | — | — | 0–100, always with confidence adjacent
assessment.confidence | float | — | — | 0–1
assessment.investor_lens | object | — | indicative | potential · risk · how_this_reads · ceiling_note
assessment.blocking | array | 3 | — | Exactly three. resolves_when is a condition, not an activity.
assessment.score_movers | array | 15 | indicative | Ranked by impact range
assessment.development_readiness | array | 15 | — | All fifteen areas, ascending
assessment.in_short | string | — | indicative | Prose. Names the single root cause.
assessment.investor_questions | array | 10 | — | 6–10, each tracing to an open item
assessment.finding[].claim | string | — | ≤ weakest input | Section 21. What the material shows, not advice
assessment.finding[].evidence | array | 8 | per evidence | doc_id · location · fact · weight · provenance
assessment.finding[].provenance | enum | — | — | own_material / market_public / combined, with split where combined
assessment.generic_profile.what_documents_would_surface | array | 4 | — | 2–4, specific to this venture's stage and gaps
FIELDS ADDED · DECEMBER 2026
Field path | Type | Max | Confidence | Notes
assessment.depth | enum | — | — | readiness / idea / building / full, with the evidence the run rested on
assessment.model_version | string | — | — | The model behind the score and the Finding; the same on every path
evidence.public_sources | array | — | external_source | Dated, tagged market_public, within the cap per assessment
assessment.capability_need | object | — | agent_inferred | missing_roles[] · skills_gaps[] · visibility: admins · never acted on
assessment.team_preview | array<{senior, tasks[≤3], status}> | per senior | agent_inferred | Proposals owned by each senior; none runs before payment
assessment.free_cap | object | — | — | One per venture; document-volume cap

## Quality & Anti-Patterns

QUALITY BAR & ANTI-PATTERNS
PASS CRITERIA
1 | Every document inventoried with a reliability rating
2 | Every extracted fact traces to doc_id + location
3 | Absences recorded explicitly, even when none
4 | Business profile reconstructed from evidence, not from the founder's description
5 | Every derived metric computed, with claimed value and variance alongside
6 | All reconciliation checks run and classified
7 | Anomalies flagged with severity
8 | Questions generated from the analysis, ≤10, each stating what it resolves
9 | No question asks what the data room already answers
10 | Assessment proceeded regardless of question outcomes
11 | Stage classified from the analysis, with failed test named if reclassified
12 | Every score cites a specific analysis item
13 | No metric estimated — gaps recorded instead
14 | Composite and confidence factor engine-computed and reported together
15 | 12-section report assembled with diligence question list
16 | Scores locked before 2B handoff
17 | Extraction path delivers the scored profile AND at least one gated Finding — or the generic label with its reason
18 | Every Finding passed all five gate tests, cites own-material evidence, and records provenance per item
19 | Every intake follow-up could have changed the gate result
ANTI-PATTERNS
Anti-pattern | Example | Why it fails
Score-only output | Returning a composite and pillar bars from a 40-document room | Throws away everything that made the documents worth reading.
Deck as source | Taking revenue from the pitch deck | The least reliable document in the room.
Accepting metrics | Using the founder's stated CAC | Claimed and computed CAC differ by 2–5× routinely.
Silent replacement | Showing computed revenue without the claim | Hides the finding and invites a dispute.
Ignoring absence | Reporting only on documents present | A room with no cohort data is telling you something.
Questions before reading | Sending a standard questionnaire on upload | Wastes the founder's time and destroys credibility.
Redundant questions | Asking what the P&L already shows | The single fastest way to look like the room wasn't read.
Forty questions | Comprehensive information request | Response rate collapses. An unread room in disguise.
Blocking on answers | Holding the assessment until the founder responds | The assessment never waits. Gaps are honest; delay is not.
Pressing | Re-asking after cannot_answer | Pressing loses founders. A gap is recoverable.
Accusatory reconciliation | 'Your deck overstates revenue' | Most variances are definition mismatches. Loses the answer.
Estimating a gap | Assigning churn 3/5 for a pre-launch venture | Fabricated metric becomes an investor claim later.
Uncited scores | Rationale that restates the score | Untraceable, undefendable, and unimprovable.
Score without confidence | Reporting 72 with 35% of metrics missing | Founder believes they are further along than they are.
Stage inflation | Accepting 'MVP' for a landing page | Wrong metric set → flattering, meaningless score.
Building not assessing | Suggesting a pivot or new positioning | Out of scope. That is the Build Agent, after Stage 3.
Partial-evidence Finding | A specific-sounding claim resting on the deck and one founder answer | Looks particular, fails under scrutiny, and costs more trust than an honest generic profile.
Template Finding | 'Your unit economics need validating' for a venture with a P&L | Could have been written without the material. It is profile language wearing a Finding's label.
Thinned free Finding | Holding back the sharper claim for the paid tier | Poisons the acquisition surface. Payment buys more evidence, never a better-told Finding.
Engagement-driven intake | Follow-up questions that cannot change the gate result | Friction on the free path, which is where time-to-value dies.
Anti-pattern | Instead
A recalculated figure with no "why" column | A difference with no explanation is an accusation, not arithmetic
A recalculation table showing only differences | Show the matches too, or it reads as an attack
A missing measure scored zero | Punishes a gap as if it were a weakness. Exclude it and lower confidence.
Score reported without confidence | The most misleading thing this framework can do
Pillar analysis that builds to a conclusion | Conclusion first. A reader who stops halfway should still have it.
The deck used as a source | It is checked against other sources, never used as one
More or fewer than three blocking items | Three. More is a backlog; fewer is not an assessment.
"Resolves when" written as an activity | It is a condition. "Signed assignments supplied", not "sort out the contracts".
Development readiness listing only weaknesses | Name what is strong. It is true and it earns the rest.
A low ceiling left unstated because it is discouraging | It changes whether to raise at all. Withholding it costs a year.
Investor questions with answers supplied | The founder needs to be able to answer them, not read them
The tier, kits and capacity recommendation written here | Different framework, different agent. Section 19 belongs to F_02B.
ADDED · DECEMBER 2026
Anti-pattern | Example | Why it fails
Depth inflation | A full twenty-one-section KYV produced from a two-line idea | Presents conversation as evidence. Assess at the depth the stage allows.
A cheaper judge on the free path | Routing free scoring to a smaller model | The score would depend on price. Same judge, cheaper hands — routine extraction only.
Acting on a gap | Drafting a job post for the missing CTO | The capability need is a diagnosis. Staffing shows options; the founder decides.
A named person's weakness shown to the team | 'Your co-founder lacks financial skills' visible to all members | Team level, admins only, the person aware.
The preview runs | A previewed task executed before payment | The preview shows the team; it does not start work.