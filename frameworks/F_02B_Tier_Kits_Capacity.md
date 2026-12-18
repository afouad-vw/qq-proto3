# F_02B_Tier_Kits_Capacity

> **Round 2 · 16 December 2026.** Updated by the founding team from the prototype review (Framework and Agent Updates v1.3; Prototype Gap List v2.8); for Fouad's review. Governing product set: Product Story v3.9, Stage Anatomy v3.10, Roster and Orchestration v1.9, Entity and Data Model Brief v5.9, The Product Scope: Round One v5.5, My Product Decisions for the Extended Scope (16 December 2026).
> **Changed in this version:** adds a step map: each method step marked code, single call, agent or person (FC13; X22). package.* paths moved to subscription.recommendation.* (FC18). rewritten on the plans set on 16 December 2026 (Team from $79; Full team $499; Organisation; kits $29; overflow $0.10; three pricing rules); the tier ladder (Foundation, Venture, Capital) and modules retired; Staffing's recommendation stays advice, never a gate; the raise seniors blocked below confidence 0.40 or on an unresolved founder dispute, with the conditions named; no committee rehearsal kit in Release 1; the recommendation re-runs on reassessment; capacity shown as an estimate before purchase; scheduled work at half the credits; three choices at the limit; Stood down a state, not a plan; founding members through a real checkout (FC11; A11 to A14, A16, X16).
> **One model (FC1).** The Method, Decision Rules and Output Contract govern this framework. Where a domain sheet differs from them, they apply, and the sheet is rewritten to them in one namespace when the workbook is next regenerated.

> **Tracked regulatory questions** (Licence Decision Record and Register v1, routed to the Regulatory and Compliance workstream; nothing here changes until it rules): R-11, R-12.



## Overview

F_02B — TEAM, KITS AND CAPACITY
Staffing · Purchase · venture file Section 02, sub-section 19
PURPOSE
Recommend the team, kits and capacity that address what the assessment found, and show for each gap whether an agent, a kit or a person covers it — including where the agents would not help. This is a separate framework run by a different agent, and it produces section 19 of the same report: the assessment concludes with the recommendation rather than handing off to a sales page. A plan is how the result is packaged; it never changes the recommendation.
Attribute | Value
framework_id | F_02B_TIER
Owner | Staffing Agent
Produces | Section 19 of the assessment report
Reads | assessment.* — particularly blocking items, development readiness, the investor lens, the capability need (17B) and the team preview
Reads also | packages.json (plans: Team, Full team, Organisation; each senior's price; kits; the credit pool; founding-member rules. The Foundation, Venture and Capital tiers and the "Price open" placeholders are retired) · principal.derived.constraint_set · organisation.mode
THE GOVERNING RULE
The recommendation is based on what the assessment found, not on what is largest. If the honest answer is that the founder does not need a paid team yet, the section says so. A recommendation that always lands on Full team is a price list, and a founder can tell the difference.
Rule | Reason
Recommend against a larger team where it would not be used | Selling investor materials to a venture whose materials are blocked is selling a quarter of shelfware
Name the team not recommended, and why | A recommendation with no rejected alternative reads as a default
Trace every inclusion to an assessment finding | If a package area does not map to a gap, it is not a reason to buy
State what the smaller team would leave unresolved | Specifically, by count
Order the work | A package is only useful if the founder knows where to start
SHEET GUIDE
Sheet | Covers
1 Selection Logic | How the recommendation is derived from the assessment
2 Section 19 Output | What the section must contain
3 Gate Rules | When to recommend nothing, and when a senior or kit is blocked
4 What A Plan Buys | Plan, senior, kit, capacity — and the line payment never crosses
5 Agent, Kit or Person | For each gap and missing role: which of the three covers it, and why
6 Plans & Founding Members | The plans and their prices, capacity and the limit; founding-member pricing; the lines that hold
December 2026 update: renamed from Package Recommendation. Staffing recommends the smallest fitting team and kits, names who covers each gap (agent, kit or person), and shows the price on the plans set on 16 December 2026. Plans may unlock capability, never the judgement or the protections. The vocabulary is plan · senior · kit · capacity (My Product Decisions for the Extended Scope, section 12).

## 1 Selection Logic

1 · SELECTION LOGIC
How the assessment produces a recommendation.
THE INPUTS
Input | From | Used for
Blocking items | Section 15 | The recommendation must cover all three, or it is the wrong recommendation
Development readiness | Section 17 | The lowest and most unblocking areas define the coverage needed
Investor lens | Section 14 | Whether investment-readiness work is usable yet
Stage on the path | Section 11 | Which frameworks are even applicable
Confidence | Section 03 | Low confidence means measurement work comes before anything else
Constraint set | Onboarding | Capital and time available. A team the founder cannot afford is not a recommendation.
Capability need | Section 17B | Missing roles and skills. Each is covered by an agent, a kit or a person (sheet 5).
Assessment depth | assessment.depth | readiness / idea / building / full. At readiness depth the first recommendation is usually orientation work, not a building team.
The Finding, or the generic profile | Section 21 | On the no-document path, recommend evidence before a team. On the extraction path, the Finding is often the clearest reason an area of work is needed.
THE DERIVATION
Step | Action
1 | List the blocking items and the four lowest development-readiness areas
2 | Map each to the area of work that addresses it, and each missing role to an agent, a kit or a person
3 | Select the smallest team on Team (the base team plus the seniors that fit) and the kits whose coverage includes all of them
4 | Test the team above (the next senior, or Full team): would its extra coverage be usable now, or is it blocked by something in the assessment?
5 | Test the team below: how many of the mapped gaps would it leave open? State the number.
6 | Order the work by what unblocks the most, not by what is worst. Only then show how a plan would package it.
Step 4 is where the framework earns its keep. A venture with revenue looks like it needs the raise seniors (Deal Flow and Deal Terms) — but if the investor lens says materials are blocked until the score clears a threshold, that tier buys a deck, a valuation and a data room that cannot be used for a quarter.
MAPPING
Assessment finding | Area of work that addresses it
Cannot measure the business | Business intelligence
Numbers do not hold up | Financial · commercial
No retention or churn data | Business intelligence · customer validation
Cost structure wrong | Commercial · operations
Positioning does not match usage | Brand · growth & marketing
No forward model | Financial
Ownership or structure gaps | Legal & structure
No phased plan against runway | Strategy & phasing
Materials not ready | Investment readiness — only where not blocked
A missing role or skill (17B) | An agent, a kit or a person — sheet 5. Adding people is free.
Sector regulation or regional norms the work depends on | A context kit equipping the senior who does that work
No connected accounting, BI or marketing data | Build › Setup — integrations (F_05C) and the Performance read

## 2 Section 19 Output

2 · SECTION 19 — WHAT WE WOULD SUGGEST
The required contents of the recommendation section.
REQUIRED ELEMENTS
Element | Required | Notes
framing_line | yes | That this is based on what was found, not on what is largest — and that "you do not need us yet" is a possible answer
recommended_team | yes | The plan (Team or Full team), the seniors staffed, a one-line description, and the price
why_not_the_team_above | yes | MANDATORY where one exists. Name it, its price, and the specific reason it would not be used yet.
why_this_team | yes | Traced to named assessment findings, with the readiness percentages quoted
why_not_the_team_below | yes | MANDATORY. How many of the mapped gaps it would leave open, by count.
what_is_included | yes | The actual contents
kits | where they fit | Each kit named with the senior or sub-agent it equips and the gap it serves. Context kits first, capability kits alongside where the capability is discrete.
who_covers_each_gap | yes | For every gap and missing role: agent, kit or person, with the reason (sheet 5). Where agents would not help, say so.
capacity | yes | The expected team capacity for the work, shown as consumption, never as token spend and never as a kit
how_a_plan_packages_it | optional | Only after the recommendation is complete. Team at each senior's price, or Full team where every senior is used; never presented as a reason to buy more.
where_we_would_start | yes | Ordered, with what each step closes or unblocks
expected_effect | yes | What changes, and roughly when
what_payment_buys | yes | Stated in the three honest terms only — more evidence, a staffed team working it, continuous work. Never a better version of the free Finding and never a stronger judge.
TONE
Rule | Reason
Written as advice, not as an offer | The founder has just read seventeen sections of honest assessment. A sales voice here undoes all of it.
The rejected teams come before the included list | It demonstrates the recommendation was reasoned rather than defaulted
No urgency and no scarcity | Neither is true, and both are transparent
Price stated plainly, once | Hiding it reads as a negotiation
WORKED SHAPE
"You have real revenue, so the obvious recommendation would be [the raise seniors, or Full team] at [price]. We are not recommending it, because your investor materials are blocked until the score clears the threshold anyway — you would be paying for a deck, a valuation and a data room you cannot use for at least a quarter."
That construction does three things at once: it shows the larger team was considered, gives a reason the founder can verify against a section they have already read, and makes the actual recommendation credible.

## 3 Gate Rules

3 · GATE RULES
When to recommend nothing, and when a senior or kit is unavailable regardless of fit.
RECOMMEND NOTHING WHEN
Condition | Instead
The blocking items are all resolvable by the founder in weeks, at no cost | Say so, list them, and offer to re-assess afterwards
Confidence is so low the assessment cannot direct work | Recommend supplying the missing evidence and re-running the assessment
The constraint set cannot support any paid team | Say so plainly rather than recommending something unaffordable
An unresolved founder dispute on equity, control or exit | It blocks investor materials (registers.conflicts typed as a founder dispute). Name it, recommend the team the venture can use now without the raise seniors, and state that the raise seniors follow once it is resolved. Members' operational disagreements do not block.
A SENIOR, KIT OR PLAN IS BLOCKED WHEN
Item | Blocked when
The raise seniors (Deal Flow, Deal Terms) | The investor lens says materials cannot be produced defensibly: confidence below 0.40 (F_02, F_06A), or an unresolved founder dispute. Recommend the team the venture can use now and name the conditions for adding the raise seniors.
Build | The stage on the path makes its frameworks inapplicable
Any paid team | The founder cannot fund it within the constraint set
A kit | It is not yet released (the committee rehearsal kit, Release 2; matchmaking, Release 3; tender and transfer, Release 4). Named as not yet available; never sold ahead, and never in a Release 1 purchase.
A blocked senior or kit is named as blocked rather than quietly omitted. The founder should be able to see that it was considered and why it was excluded — the same standard the assessment applies to itself.
GATE STATUS
Status | Means | Effect
Clear | The venture can proceed to the recommended package | Proceed
Conditional | It can proceed, but named items must be resolved in parallel | Proceed, with the conditions stated in section 19
Blocked | Something must be resolved before any package is useful | Recommend nothing. Name what to resolve.

## 4 What A Plan Buys

4 · WHAT A PLAN BUYS
One commercial vocabulary, three pricing rules, and the line between an honest upsell and a disguised one
ONE VOCABULARY
Word | Means | Where it lives
Plan | What the founder subscribes to. Team: the base team (Aether with the morning briefing, Identity, Assessment, Staffing) plus each senior Staffing recommends at its own price, added or released each billing cycle. Full team: every senior, stronger working models, priority compute, a larger pool, longer-running work and early access to newly released kits. Organisation: many ventures or vehicles under one roll-up. Never carries the QuidQuo name. | packages.json → plans. Sheet 6. "Package" and "tier" in field names (subscription.recommended_package) mean the plan and its staffed seniors, kept for compatibility.
Senior | A named colleague staffed on Team, one at a time, from Staffing's recommendation | packages.json → seniors, each with its price
Kit | Something that equips a senior to be better at this venture's job. Two kinds only: Context and Capability. $29 a month. | packages.json → kits. Every kit names the senior or sub-agent it equips.
Capacity | How much work the team can do in a month: one credit pool per venture, shared by every agent and member, following the price paid, read in plain units in the usage view. Scheduled work costs half the credits. | Subscription limits. Never sold as a kit.
Modules sold apart from a senior are retired: a senior is staffed whole, never one mode bought on its own.
THE THREE PRICING RULES
Rule | Means
1 · The judgement is never for sale; the hands are | The score, the Finding, the gates, the valuation range and anything Sealed or shown to an investor run on the strongest model for everyone, free or paying. Full team buys stronger models for the working layer (drafting, research depth, context, priority), never for the judgement.
2 · Adding people stays free | Revenue scales through capacity, never seats.
3 · Plans may unlock capability, never the protections | A plan may unlock seniors staffed, kits, depth, the number of integrations, governance and admin. It never unlocks the judgement, privacy, compliance, residency, security, the Seal, match ranking or visibility, the escalation thresholds, the morning briefing or the free assessment.
THE TWO KINDS OF KIT
Kind | What it changes | Example | Why it is sold
Context | The senior knows something it did not | Fintech regulation · SaaS metrics conventions · regional investor norms and local term structures | The strongest kind: made of the same frameworks that are the IP, cheapest to build, hardest to copy. Specialisation, not power.
Capability | The senior can do something it could not | Cap table modelling with waterfall scenarios · term sheet drafting rather than analysis | Discrete and testable: a founder knows at once whether they have it
NEVER SOLD
Not a product | Because
Capacity dressed as a kit | It is the meter wearing a costume. More capacity is more team, priced openly.
Routing, caching, prompt compression, context trimming | Infrastructure. On for everyone, invisibly. Charging for it is charging a founder not to be overcharged.
A better version of the free Finding | It would make the evidence gate negotiable by price.
A stronger model for the judgement | Rule 1. Full team's stronger models work on drafting and research only.
A better place in matchmaking, rooms or with the other side | Neutrality is the product. Match ranking is never for sale; priority means compute only.
Privacy, data protection or residency | The same on every plan.
WHAT PAYMENT BUYS: THE UPSELL BOUNDARY
Payment buys | Stated to the founder as
More evidence acquired | Market research, persona simulation, and the accounting, BI and marketing integrations that keep the data room live. More material, so more and richer Findings become possible.
A staffed team working that evidence | Reassessment, the Performance read, and every senior's work after the preview. Never a stronger judge: each Finding records the model version.
Continuous work over time | The free Finding is a snapshot. A staffed team keeps working as the venture and its evidence change.
The free Finding is delivered at full quality for the evidence it has, and the gate is the same on every plan. This framework never presents a paid team as a better-told version of what the assessment already found. "Here is what your material surfaced at full quality; here is what a team that acquires more would surface" is true, and leaves the free Finding's credibility intact. It is also the stronger pitch.
ON THE NO-DOCUMENT PATH
Where the assessment delivered a generic profile, the first recommendation is usually evidence, not a team: supply the documents named in what_documents_would_surface and let the assessment produce a Finding. Recommending a paid team to a founder who has not yet seen what their own material shows is selling before diagnosing.
FLAT-FEE KITS · MATCHMAKING AND SECONDARIES
Kit | Gives | Release | Rule
Matchmaking | A room or an agent the capability to run a match | R3 | A flat fee per use or per period. Never bundled into subscriptions.
Tender and transfer | A room or an agent the capability to run a tender or a transfer | R4 | A flat fee per use or per period.
Any kit | — | — | Nothing is priced as a percentage of deal value, on ticket size or on capital raised: we meter work, never amounts. Percentage pricing is the marker of brokerage and waits for a licence.
KITS NAMED SO FAR
Kit | Kind | Equips | Status
Committee rehearsal | Capability | The investment committee panel (dispatched by Aether), so a founder can rehearse in front of the panel investors use. Findings labelled simulated. | Release 2. Never in a Release 1 purchase.
Depth control | Capability | Any senior: the founder decides when work is worth being expensive. Never 'make it cheaper'. | Proposed · open
Sector and regional context | Context | The senior doing the work (e.g. your Deal Flow senior, fintech-equipped) | Catalogue open

## 5 Agent, Kit or Person

5 · AGENT, KIT OR PERSON
For each gap and missing role, who covers it — including when the agents would not help
THE THREE ANSWERS
Covered by | When | Example | Stated to the founder as
An agent | The work sits inside a senior's standard remit and framework | No forward model → Build › Financial plan | Which senior, which sub-agent, and its first three tasks from the team preview
A kit | A senior can do the work only once equipped: context it lacks, or a discrete capability | Fintech regulation → a context kit for the senior doing the regulatory work | The kit, the senior or sub-agent it equips, and its price
A person | The gap is a role or skill an agent should not or cannot fill: a co-founder, a licensed professional, a relationship | No technical co-founder at MVP stage; a regulated sign-off | Named plainly as a person. Adding people to the team is always free.
RULES
Rule | Reason
Every item in 17B gets an answer | A capability need with no answer is a diagnosis abandoned at the point it became commercial
Say where agents would not help | A staffing lead who never says 'hire a person' is a salesperson
Context kits first, capability kits alongside where discrete | Specialisation is the stronger product; capacity is never a kit (The Product Scope: Round One v5.5)
Never re-severity or add a gap | Staffing reads the capability need; it does not edit it
Never act on it | No job posts, no recruiting, no training. The decision is the founder's.
Team-level wording for named people | A gap about a named person stays at team level, visible to venture admins only, with the person aware
OUTPUT
Field | Type | Notes
subscription.coverage[] | array | {gap_or_role, covered_by: agent | kit | person, senior_or_kit, reason}
subscription.kits_recommended[] | array | {kit, kind: context | capability, equips, gap_refs[], price}

## 6 Plans & Founding Members

6 · PLANS AND FOUNDING MEMBERS
The plans set on 16 December 2026 (My Product Decisions for the Extended Scope, section 12)
TWO LADDERS
Ladder | Contains | For | Price
The free assessment (the way in, never called a plan) | The assessment shaped to the stage, ending with Staffing's recommended team, each senior's first three tasks drafted and unrun, and the team's price | Every venture, including one in formation | $0. One per venture; reassessment comes with a staffed team
Team | Aether with the morning briefing, Identity, Assessment and Staffing, plus each senior Staffing recommends at its own price, added or released each billing cycle | Ventures working with QuidQuo | From $79 a month; each senior at its price (working: $30 to $120)
Full team | Every senior (worth $399 bought separately on Team), stronger working models, priority compute, a larger pool with committed blocks at a better rate, longer-running work (a full data-room refresh, deep market research), early access to newly released kits | Ventures raising; active vehicles | $499 a month
Organisation | Many ventures or vehicles under one roll-up: central billing, pooled capacity, premium capacity on the seniors used most; above it the governance layer (audit-log export, compliance reporting, spend limits, single sign-on, organisation-wide admin, an additional hosting region subject to the Regulatory and Compliance workstream); institutions start with a paid pilot | Studios, accelerators, angel networks, funds and family offices | 30% to 50% off per venture by volume; governance $299 a month; pilot $3,000 for 90 days
Kits and overflow | Kits equip a senior; overflow beyond the pool | Any plan | Kits $29 a month; overflow $0.10 a credit
CAPACITY AND THE LIMIT
Element | Rule
The pool | One monthly credit pool per venture, shared by every agent and member, following the price paid; shown in the usage view in plain units, never as token spend, and never as a percentage used before anything is bought (show a capacity estimate instead)
Scheduled work | Half the credits of immediate work
At the limit | Three choices: wait for the next cycle, change plan, or overflow. A task is never stopped midway.
Stood down | A $0 state, never a plan. A cancelled plan stands down at the end of the billing period; the record is kept, the weekly note continues, and the venture resumes in place. Refunds follow local consumer law in each market.
THE LINES THAT HOLD
Line | Protects
Priority means compute only, never position in matching, in rooms or with the other side | Neutrality, which is the product
Early access covers released kits and open betas only | Closed-beta places are selected for calibration coverage
Privacy and compliance are never plan features | The improvement permission, data-protection controls and the residency baseline are the same on every plan
The judgement never changes with the plan | Rule 1
No plan carries the QuidQuo name | Team and Full team are set; the Strategy and Narrative workstream tests the wording only
FOUNDING-MEMBER PRICING
Element | Rule
Closed beta | Design partners. Every invitee sees the real plan and price and completes a real checkout; the founding-member credit brings it to zero while the beta runs.
After the beta | 50% off the plan in year one, 25% in year two, then standard, all inside Round One
What it covers | The plan and kits. Never metered capacity, which is direct compute cost.
Entry | By referral from accelerators, angel networks and programmes. Cohort capped on each side.
In return | Feedback sessions and a case study; a founding-member mark on the profile
Open | Cohort sizes, set by Karim and Fouad before invitations
HOW STAFFING USES THIS
Step | Rule
1 | Recommend the smallest fitting team and kits first, from the assessment alone
2 | Only then show the price on Team, and whether Full team would cost less or the same for the seniors recommended, and whether a founding-member rate applies
3 | Never move the recommendation to fit a plan, and never offer a plan as a reason to buy more
4 | Never use "needs" copy to pressure a purchase ("your venture needs Full team"); state what each senior would do and what it would cost

## Method

METHOD
Step | Action | Output | Rule
1 | Verify assessment.scores status = confirmed and locked. | — | Cannot run against a draft. Escalate if not locked.
2 | Record the assessment snapshot reference. | assessment_snapshot_ref | Recommendation expires if the assessment changes.
3 | Check for a thesis mismatch against constraint_set. | Escalation if found | Surface before any package discussion.
4 | Check composite against the viability floor. | Override check | Below 40 → recommend the free assessment's next steps only; no paid team.
5 | Map business_stage to a default team. | Candidate team | From packages.json stage_to_default_team.
6 | Apply the four override conditions. | Adjusted candidate | Overrides can only move the recommendation DOWN or sideways.
7 | Build the gap→capability map from registers.gaps and critical_blockers. | gap_to_capability_map | Every entry traces to a real gap.
7b | For every gap and every 17B item, decide: agent, kit or person. | subscription.coverage | Say where agents would not help. Adding people is free.
8 | Rank priority work by blocking severity. | priority_modules | Max 5. Ranked by severity, never by price.
9 | Test whether gaps concentrate in 1–2 pillars; select kits. | Concentration check | If so, recommend one or two seniors on Team rather than Full team.
10 | Write why_not_higher and why_not_lower. | recommendation_rationale | Both mandatory. The recommendation must be arguable both ways.
11 | Identify up to 2 alternative teams with fit notes. | alternative_packages | Always present. One option is a pitch, not a recommendation.
12 | Resolve entitlements from current_package against packages.json. | subscription.entitlements | Resolved at read time. Never stored per-venture.
12b | Only after the recommendation is fixed: show how a plan packages it, and any founding-member rate on the plan part. | plan note | Never changes the recommendation. Never presented as unlocking a capability.
13 | Present: what the assessment found, what is missing, what closes each gap, what fits, what does not. | — | Lead with the diagnosis and the reasoning, never with the plan.
14 | Re-run when the assessment changes. | Expiry | A reassessment (for example from 48 to 60) re-runs this framework; "Review my plan" never replays an earlier read.
ORDER AND FINAL STEP
Step | Action
1 | Read the assessment: blocking items, development readiness, investor lens, stage, confidence, constraint set.
2 | Map every finding to an area of work, and every missing role to an agent, a kit or a person.
3 | Select the smallest team and kits covering all of them.
4 | Test the team above for usability, and the team below for how many gaps it leaves open.
5 | Order the work by what unblocks the most.
Last | Write section 19 as advice, naming both rejected teams and their prices.
Never | Recommend a senior whose extra coverage is blocked by a finding in the assessment.
Never | Recommend anything where the honest answer is that nothing is needed yet.


## Step Map

STEP MAP · ROUND 2 (FOUNDATION_04, Agent Build Standard)
Each method step marked code (rules are enough, run deterministically), single call (one model call), agent (judgement over several steps) or person (a human gate). First classification by the founding team, for the CTO to confirm when the agent is built.
Step | Action | Runs as
1 | Verify assessment.scores status = confirmed and locked. | code
2 | Record the assessment snapshot reference. | code
3 | Check for a thesis mismatch against constraint_set. | code
4 | Check composite against the viability floor. | code
5 | Map business_stage to a default team. | code
6 | Apply the four override conditions. | code
7 | Build the gap→capability map from registers.gaps and critical_blockers. | single call
7b | For every gap and every 17B item, decide: agent, kit or person. | agent
8 | Rank priority work by blocking severity. | single call
9 | Test whether gaps concentrate in 1–2 pillars; select kits. | agent
10 | Write why_not_higher and why_not_lower. | single call
11 | Identify up to 2 alternative teams with fit notes. | single call
12 | Resolve entitlements from current_package against packages.json. | code
12b | Only after the recommendation is fixed: show how a plan packages it, and any founding-member rate on the plan part. | single call
13 | Present: what the assessment found, what is missing, what closes each gap, what fits, what does not. | single call
14 | Re-run when the assessment changes. | code

## Elicitation

ELICITATION
F_02B · Staffing agent · the founder's commercial decision
PURPOSE
The team and kits are recommended from the assessment. The choice — including the plan — is commercial and belongs entirely to the founder.
PAUSE POINTS
After step | What the founder decides | The question asked | Options offered | If they choose otherwise
After recommendation | Which team and kits to take | Here is what the assessment supports, and here is what the team above and below would give you. | The three teams, recommendation named, each with its price | Recorded and honoured without argument. The gap list for the chosen team is shown.
Where blocked | Whether to proceed at all | You do not need us yet. Here is what to do first, and when to come back. | Proceed anyway · come back later | Proceeding is permitted. The blocking items stay visible on the file.
RULES
Rule | Reason
The agent asks only what is the founder's to decide | Selection, scope, price, risk appetite and trade-offs are founder decisions. Anything the agent can determine from evidence, it determines.
One question per pause | A pause carrying three questions gets one answer and two silent defaults.
Every question states what it changes downstream | A founder cannot weigh a decision whose consequence is hidden from them.
Options are real, and the recommended one is named | Presenting a recommendation as a neutral menu is a way of avoiding responsibility for it.
A choice against the recommendation is recorded, not argued | Once. The reasoning is already written down. The founder may know something the evidence does not carry.
The agent does not advance past an unanswered pause | A default taken silently becomes an assumption nobody remembers making.
Every answer is written to state with who gave it and when | A decision without provenance is indistinguishable from a guess later.
The team above and the team below are both named, with prices | A recommendation with no alternatives is a quote.
"You do not need us yet" is always available | A framework that cannot decline a sale cannot be trusted to recommend one.
NEVER ASKED
The agent must not ask | Because
Anything already in state | Re-asking signals the agent did not read the file, and invites an inconsistent second answer.
Anything a connected channel or uploaded document already answers | A fact from a source outranks a fact from memory.
A question whose answer the agent will override anyway | Asking for form and then ignoring the answer is worse than not asking.
For a number the framework is meant to compute | If the agent asks the founder for the market size, the framework has failed.
What they can afford | It anchors the recommendation on budget rather than need.

## Session

SESSION
F 02B Team, Kits & Capacity · the working session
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
1 Selection Logic | Which team the evidence supports, with the teams above and below named and priced | subscription.recommendation.logic
2 Section 19 Output | The recommendation as the founder reads it, with the gap list per team | subscription.recommendation.recommendation · 2.5
3 Gate Rules | Gate status: clear, conditional or blocked, with what would clear it | subscription.recommendation.gate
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
This framework writes to: Section 02 · sub-section 19, team, kits and capacity

## Modes

MODES
F_02B · the team is priced for whoever holds the subscription
READS organisation.mode
In single mode the package is recommended for the venture. In portfolio mode it is recommended for the organisation and banded by venture count.
ORDER OF WORK
# | Single venture | Portfolio / organisation
1 | Read the assessment | Read every venture assessment
2 | Recommend a team for the venture | Recommend a team for the organisation, sized to the weakest venture rather than the average
3 | Name the team above and below with prices | Same, plus the venture-count band and what the next band costs
4 | Show the gap list for the chosen team | Show the gap list per venture, so the founder sees which venture the team is thin for
RULES
Rule | Reason
The team is sized to the venture that needs most, not the average | A package that suits the average venture underserves the one that brought them here.
The band is stated with what the next band costs | A founder adding a fourth venture should know the price before they add it, not after.
"You do not need us yet" remains available in both modes | A framework that cannot decline a sale cannot be trusted to recommend one.

## Decision Rules

DECISION RULES
Rule | Threshold | Action | Rationale
Score lock | assessment.scores confirmed and locked | BLOCK if draft | Scoring must complete before any commercial logic runs.
Write firewall | Zero writes to assessment.* | Structurally barred | Prevents commercial incentive bending a score.
Smallest sufficient | Recommend the smallest team and kits addressing diagnosed gaps | Reject upward defaults | An advisor paid the same either way recommends less.
Viability floor | Composite < 40 → the free assessment only | Do not recommend a paid team | Below this the concept needs rework, not a programme.
Thesis mismatch | Venture outside constraint_set | Surface before any team | Whether to build this at all outranks what to buy.
Readiness override | Stage ≥6 with confidence < 0.60 → the case-building team, not the raise seniors; confidence < 0.40 or an unresolved founder dispute → the raise seniors blocked | Downgrade, with the conditions for adding them named | Investment artifacts on thin data fail diligence.
Concentration override | Gaps in ≤2 pillars → one or two seniors | Recommend them on Team | A venture needing two seniors should not buy Full team.
Overrides move down only | Never upward | Enforced | An override that upsells is a sales rule wearing a diagnostic label.
Gap traceability | Every map entry traces to a recorded gap | Reject invented gaps | No gap may be created at this stage.
Capability honesty | No claim beyond a framework's output contract | Reject overclaims | Discovered in week one of the subscription.
Impact as range | expected_score_impact always a labelled range | Reject point estimates | Precision would be dishonest.
Both directions | why_not_higher AND why_not_lower populated | BLOCK without both | A recommendation arguable only one way is a pitch.
Alternatives | ≥1, max 2 alternatives always presented | BLOCK without | A single option is not a recommendation.
Upsell boundary | Payment = more evidence · a staffed team working it · continuous work | Reject any claim of a better free Finding | A disguised upsell poisons the acquisition surface; the honest one converts because it is believable.
One vocabulary | Plan · senior · kit · capacity, as defined on sheet 4 | Reject other terms in founder-facing text, and "needs" copy | Four words for four things; more is how a meter gets sold as a feature.
Evidence before team | Generic-profile path | Recommend supplying documents first | The founder has not yet seen what their own material shows.
Ordering | Priority work ranked by gap severity | Reject value-ordered lists | Price must never determine advice order.
Recommendation expiry | Expires when assessment_snapshot_ref changes | Re-run | Stale recommendations misrepresent the current venture.
Agent, kit or person | Every gap and 17B item | BLOCK without an answer | Some gaps are not closed by agents. Saying so is what makes the rest credible.
Kits name what they equip | Every recommended kit | Reject a kit with no senior or sub-agent | A kit that equips no one is a feature flag.
Plans never unlock the protections | Any plan text | Reject any claim that a plan changes the judgement, privacy, compliance, residency, security, the Seal, ranking, thresholds, the briefing or the free assessment | Rule 3.
Founding rate scope | Plan and kits only | Reject a discount on metered capacity | Capacity is direct compute cost.
Never priced on amounts | No % of deal value, ticket size or capital raised | Reject | We meter work, never amounts.
Priority is compute only | Any plan or kit | Reject any claim of position | Neutrality is the product.

## Output Contract

OUTPUT CONTRACT
Field path | Type | Max | Confidence | Notes
subscription.assessment_snapshot_ref | string | — | computed | Recommendation expiry key
subscription.recommended_package | enum | 1 | agent_inferred | Smallest sufficient team: Team with named seniors, or Full team
subscription.recommendation_rationale | object | — | agent_inferred | why_not_higher AND why_not_lower mandatory
subscription.priority_modules | array | 5 | agent_inferred | Ranked by gap severity
subscription.gap_to_capability_map | array | — | computed | Every entry traces to a recorded gap
subscription.alternative_packages | array | 2 | agent_inferred | Always ≥1
subscription.entitlements | object | — | computed | Resolved from packages.json at read time
subscription.coverage | array | — | agent_inferred | Per gap and 17B item: agent · kit · person, with reason
subscription.kits_recommended | array | — | agent_inferred | Kit, kind, the senior or sub-agent it equips, gap refs, price
subscription.capacity_estimate | object | — | indicative | Shown as an estimate in plain units before purchase, never as token spend or a percentage used
subscription.plan_note | object | — | computed | Which plan packages the recommendation; founding rate on the plan part only. Never an input to the recommendation.
subscription.conversion_context | object | — | computed | Analytics only · never influences advice
WHAT THIS FRAMEWORK MAY NOT WRITE
assessment.* | Structurally barred. No exception.
registers.gaps | May read and map. May not add, remove, or re-severity.
Any venture namespace | Barred.
FIELDS
Field path | Type | Max | Confidence expected | Notes
subscription.recommendation.gate_status | enum | — | — | clear / conditional / blocked
subscription.recommendation.recommended | object | — | indicative | plan · seniors · description · price, or null where nothing is recommended
subscription.recommendation.why_this | array | — | indicative | Each reason traced to a named assessment finding
subscription.recommendation.tier_above_rejected | object | — | indicative | The team above: name, price, and the specific reason it is not recommended
subscription.recommendation.tier_below_rejected | object | — | indicative | The team below: name, price, and how many mapped gaps it leaves open
subscription.recommendation.blocked_tiers | array | — | — | Seniors, kits or plans named as blocked, with what would clear them; never omitted
subscription.recommendation.included | array | — | — | Actual contents
subscription.recommendation.start_order | array | 5 | indicative | Ordered by what unblocks the most, with what each closes
subscription.recommendation.expected_effect | string | — | indicative | What changes and roughly when
subscription.recommendation.conditions | array | — | — | Where the gate is conditional

## Quality & Anti-Patterns

QUALITY BAR & ANTI-PATTERNS
PASS CRITERIA
1 | Assessment scores confirmed and locked before this ran
2 | Zero writes to assessment.* or any venture namespace
3 | Every gap→capability entry traces to a recorded gap
4 | No capability claimed beyond a framework's output contract
5 | Priority work ranked by gap severity, not price
6 | Recommended team and kits are the smallest that address diagnosed gaps
7 | why_not_higher and why_not_lower both populated
8 | At least one alternative team presented
9 | Impact estimates given as labelled ranges
10 | Viability floor and thesis mismatch checks run
11 | Entitlements resolved from config, not stored
12 | Presentation leads with the diagnosis, not the package
13 | Every gap and 17B item answered agent, kit or person
14 | Every kit names the senior or sub-agent it equips
15 | No plan presented as changing the judgement or a protection; founding rate applied to the plan and kits only
16 | No kit sold ahead of its release; no committee rehearsal kit in a Release 1 purchase
17 | The recommendation re-runs when the assessment changes
ANTI-PATTERNS
Anti-pattern | Example | Why it fails
Score bending | Any influence on assessment output from package fit | Destroys the asset the whole model depends on.
Manufactured gaps | Introducing a gap not in the assessment | Discovered immediately. Trust does not recover.
Default upward | Recommending Full team because it is the largest | Advice indistinguishable from a pitch.
Value-ordered work | Ranking by price rather than severity | Inverts the entire purpose of the diagnosis.
Overclaimed capability | 'Our agents will find you investors' | No framework produces that. Discovered in week one.
One-way rationale | Only why_not_lower given | Reveals the recommendation was reverse-engineered.
Single option | One package, no alternatives | A pitch wearing the language of advice.
Precise impact claims | 'This will raise your score by 12 points' | Unknowable. Sets up a broken promise.
Selling into a floor failure | Recommending a paid package at composite 31 | The package does not solve the problem the venture has.
Teaser levers | Showing half an improvement lever | Manipulative. Either visible or not.
Degraded free assessment | Deliberately weakening the diagnosis to create urgency | The lead magnet stops working. Conversion rests on quality.
Package-led presentation | Opening with the recommendation instead of the findings | The authority of the assessment does not transfer.
Plan as a better judge | 'Upgrade for a sharper score' | Rule 1: the judgement is the same on every plan. Selling it makes the record worthless as a signal.
Needs copy | 'Your venture needs Full team' | Pressure dressed as diagnosis. State what each senior would do and what it costs.
Agents for everything | Recommending a kit where the gap is a co-founder | The founder discovers it later and discounts every other recommendation.
Discounting capacity | Founding rate applied to metered usage | Capacity is our direct compute cost; the discount covers the plan.
Anti-pattern | Instead
Full team recommended by default | Test the team above for usability. If it is blocked, say so and step down.
No rejected alternative named | A recommendation with nothing rejected reads as a default rather than a decision
Package areas listed without tracing to findings | If it does not map to a gap, it is not a reason to buy
The team below dismissed vaguely | State how many mapped gaps it leaves open, by count
A sales voice after seventeen sections of assessment | It undoes the credibility the report just earned
Urgency or scarcity language | Neither is true and both are transparent
A blocked senior or kit quietly omitted | Name it as blocked. The founder should see it was considered.
The raise seniors recommended over an unresolved founder dispute | Name the dispute, recommend the team the venture can use now, and state that the raise seniors follow once it is resolved (D7).
Price hidden or deferred | Stated plainly, once