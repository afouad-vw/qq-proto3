# F_03C_Ideation

> **Round 2 · 16 December 2026.** Updated by the founding team from the prototype review (Framework and Agent Updates v1.3; Prototype Gap List v2.8); for Fouad's review. Governing product set: Product Story v3.9, Stage Anatomy v3.10, Roster and Orchestration v1.9, Entity and Data Model Brief v5.9, The Product Scope: Round One v5.5, My Product Decisions for the Extended Scope (16 December 2026).
> **Changed in this version:** the rule-sets this framework names are written down in FOUNDATION_08 Rule Sets and read from there (FC15). adds a step map: each method step marked code, single call, agent or person (FC13; X22). adds a step map: each method step marked code, single call, agent or person (FC13; X22).
> **One model (FC1).** The Method, Decision Rules and Output Contract govern this framework. Where a domain sheet differs from them, they apply, and the sheet is rewritten to them in one namespace when the workbook is next regenerated.



## Overview

F_03C — IDEATION
Build › Idea · Venture Development · venture file Section 03 · framework 4 of 5
IDENTITY
Attribute | Value
framework_id | F_03C_IDEATION
Group | Build › Idea · step 4 of 5: Orientation → Knowledge Curation → Problem Definition → Ideation → AI Validation
Owner / mode | Build Agent › Idea sub-agent · ideation
Writes to | concept.global_comparables · concept.analogues · concept.candidates · concept.solutions · concept.integrated_concept · concept.articulation fields · concept.bm_foundation
Reads | problem.selected_problems · problem.statements[].root_cause · problem.statements[].current_alternatives · market.target_definition (named segments) · knowledge.intake · principal.derived.constraint_set
Gate to enter | problem.selected_problems confirmed
THE SHAPE OF THIS MODE
Solutions are generated PER PROBLEM, then consolidated into one venture — not the reverse. Starting from a venture concept and retrofitting problems to it is the most common way founders end up with something nobody needs. The consolidation step is where most concepts fail honestly, and that failure is cheap here and expensive later.
THREE SOURCES OF CANDIDATE SOLUTIONS
Source | Method | Why it is included | Typical yield
Direct | Reason from the root cause to the mechanism that removes it | The disciplined path. Produces solutions that are correct and, on their own, usually conventional. | 2–3 per problem
Analogue | Find markets where a structurally identical problem is already solved well, and transplant the mechanism | The highest-yield source of non-obvious solutions, and the least used. Global comparables, found in step 1, are its strongest input. | 2–4 per problem
Inversion | Take the dominant current alternative and remove its defining constraint | Produces the solutions incumbents cannot copy without abandoning their own model. | 1–2 per problem
First ideas are rarely the best ones, and an agent that generates three obvious solutions and picks the least-bad has performed a formality rather than a search. The candidate set is deliberately wide — 6 to 10 per problem — and is narrowed by an explicit score rather than by preference.
SIX STEPS
Step | Produces | Writes to
1. Comparables & analogue search | Global comparables (same problem, market further ahead) and cross-market analogues, each with what transfers and what does not | concept.global_comparables · concept.analogues
2. Candidate generation | 6–10 distinct approaches per problem, across all three sources | concept.candidates
3. Scoring & selection | One selected approach per problem, with every rejection reasoned | concept.solutions
4. Concept consolidation | Solutions integrated into one venture · synergy map · coherence score | concept.integrated_concept · synergy_map
5. Concept articulation | Outcome pyramid · value proposition · elevator pitch · vision · positioning | concept.elevator_pitch and related
6. Business model foundation | High-level DOWNSTREAM (who / what) and UPSTREAM (how / why) | concept.bm_foundation

## 1 Solution Sources

1 · SOLUTION SOURCES
Solutions come from two places, exactly as problems do. Both are labelled.
THE TWO SOURCES
Source | Where it comes from | How it is captured | Label
Founder-provided | Stated directly, or extracted from an uploaded document | Recorded as given, then written into the standard solution fields. Original wording kept. | source: founder
Agent-derived | Deduced from the shortlisted problems, their current alternatives, and the global comparables and analogues found in this framework | Each states which problem it addresses and which comparable or analogue informed it. | source: derived
Global comparables are the primary input here. They show how this problem is already solved in a market further ahead. Every comparable carries a what_does_not_transfer field, and a solution drawn from one must say how that limitation is handled.
GLOBAL COMPARABLES · TAKEN OVER FROM F_03A
Field | Required | Notes
player_name | yes | The company or programme solving the same problem in a market further ahead. 2–4 per run.
home_market · markets_served | yes | Where they started and where they operate now
size · funding | where public | Headcount, revenue or customers — say which — and funding with its date, each with a source
key_offering · how_it_works | yes | What they sell in one sentence, and the mechanism that produces the outcome
what_transfers | yes | Which part of the approach could work in this market
what_does_not_transfer | yes | MANDATORY. What their market has that this one does not — a standard, a regulation, an infrastructure level, a funding model. An entry without it cannot be used in solution design.
data_source · deduction_logic | yes | Named source and date accessed, tagged market_public; and how the entry was reached
Global comparables used to arrive in F_03A's landscape, which is retired. They are found here because solution design is their primary use. The direct and indirect players — what the buyer can buy today — are mapped at depth in F_04A Market Assessment, after AI validation; differentiators set here are checked against that landscape there.

## 2 Solutions Per Problem

2 · SOLUTIONS PER PROBLEM
For each shortlisted problem, list the logical solutions and state why each one works.
RULE
Between 3 and 6 solutions per shortlisted problem. Each must differ in method, not in feature set — three variations on the same method are one solution described three times. Generate all of them before evaluating any of them.
FIELDS PER SOLUTION
Field | Required | Notes
solution_id | yes | sol_01 …
problem_id | yes | Which shortlisted problem it addresses
source | yes | founder / derived
description | yes | What it does, in one sentence, in plain terms
why_it_works | yes | THE KEY FIELD. How it removes the cause of the problem — not the symptom. A solution that measures the problem better does not remove it.
landscape_reference | derived only | Which comparable or analogue informed it, and what was taken from it
limitation_handled | where from a comparable | How the comparable's what_does_not_transfer is dealt with here
beats_current_alternative | yes | Why a buyer would switch from what they use today
riskiest_assumption | yes | The one thing that, if false, makes this solution fail
feasible_now | yes | yes / no, against the founder's stated constraints. A "no" is retained with its reasoning, not deleted.
SCORING
Criterion | Weight | Gate
Removes the cause | x2 | Score of 1 or 2 disqualifies
Beats the current alternative | x2 | Score of 1 or 2 disqualifies
Feasible within constraints | x1.5 | —
Hard to copy | x1.5 | —
Fits with the other selected solutions | x1 | —
One solution is selected per problem. All others are retained with their scores and the reason they were not selected.

## 3 Concept Definition

3 · CONCEPT DEFINITION
The selected solutions are combined into one concept, and the logic of the combination is stated against the market.
THE COMBINATION TEST
Selected solutions to separate problems are a portfolio until something structural connects them. Four checks. Any failure sends the work back to problem selection.
Check | Question | Fails if
Shared buyer | Does one buyer experience all of these problems? | Different buyers means different businesses
Shared mechanism | Do the solutions run on the same underlying capability? | Nothing is reused, so nothing compounds
Sequential value | Does one solution produce an input the next one uses? | Solutions that do not need each other do not need one company
One sentence | Can the concept be stated without the words "and also"? | The concept is two businesses
CONCEPT FIELDS
Field | Required | Notes
concept_statement | yes | One sentence. What it is and who it is for.
problems_addressed | yes | The shortlisted problem_ids it covers
solutions_included | yes | The selected solution_ids
combination_logic | yes | THE KEY FIELD. Why these solutions belong in one product — which capability they share and which one feeds the next.
market_reference | yes | How the concept sits against the current alternatives from F_03B and the global comparables: what exists already, what does not, and which entries support the claim. Provisional until F_04A maps the direct landscape.
differentiator | yes | The single thing no current alternative or comparable offers. Checked here against what is known, and re-checked against F_04A's landscape; a player found offering it there raises a contradiction.
open_assumptions | yes | Every claim in the concept that has not been evidenced
ARTICULATION
Output | Rule
Value proposition | Three variants, all carried to validation. The founder's preference is not the selection criterion.
Elevator pitch | Under 60 words. Problem, mechanism, difference. No adjectives.
Positioning statement | For [buyer], [name] is the [category] that [differentiator].

## Conclusion

CONCLUSION
Required. Renders at the end of the sub-section, before any decision, handoff or entry point.
WHY THIS EXISTS
A sub-section that ends on a table ends without telling the founder what it means. The conclusion states in prose what the work establishes, then names what is strong, what is weak and what constrains the outcome. It is written last, from the blocks above it, and it introduces nothing that is not already evidenced in them.
CONCEPT SITUATION
Field | Required | Notes
concept_situation | yes | 2–4 paragraphs. Why these solutions, why they belong together, and how the concept sits against the current alternatives and comparables.
strongest_finding | yes | Usually the differentiator, checked against the alternatives and comparables
weakest_input | yes | The open assumption with the largest consequence
binding_constraint | where present | A feasibility or constraint-set limit on the concept
leads_to_validation | yes | One line naming what AI validation must now test
RULES
Rule | Reason
Prose, not bullets and not a table | A conclusion is an argument, not a list
2–4 short paragraphs | Longer and it is a repeat of the section above
No new evidence | Everything referenced must appear earlier in the sub-section
Name the weakest input explicitly | A conclusion that only summarises strengths is marketing
State the constraint if one exists | Even where it is uncomfortable — particularly where it is
Renders before the entry point, shortlist, verdict or decision block | The founder reads what it means before being asked to act

## Method

METHOD
Step | Action | Output | Rule
1 | Load selected problems with root causes, current alternatives and satisfaction scores. | — | Solutions target root causes, not statements.
2 | Find 2–4 global comparables for the problem set, then run the analogue search — four routes, ≥2 analogues per problem. | concept.global_comparables · concept.analogues | Comparables: same problem, market further ahead. Analogues: never an in-category competitor. what_does_not_transfer is mandatory on both.
3 | Generate 6–10 candidates per problem across direct, analogue and inversion. | concept.candidates | ≥2 analogue-derived, ≥1 inversion. Distinct in mechanism, not in features.
4 | Name the riskiest assumption for each candidate. | candidates[].riskiest_assumption | A candidate with no stateable riskiest assumption has not been thought through.
5 | State how each beats the highest-satisfaction alternative. | beats_alternative_by | "Better than nothing" is not a switching argument.
6 | Score all six criteria per candidate. Present the top three per problem with scores. | candidates[].score | Root-cause fit and switching argument are gates: 1 or 2 disqualifies.
7 | Select one per problem. Record every rejection with its reason. | concept.solutions | Rejected candidates are retained. Deleting them makes a pivot a full re-run.
8 | Run the four coherence tests across the selected set. | coherence_assessment | Below 6 → return to problem selection. Do not proceed.
9 | Build the synergy map, rating every solution pair. | concept.synergy_map | Resolve every conflicting pair before continuing.
10 | Write the integrated concept as one sentence. | concept.integrated_concept | No 'and also'.
11 | Build the outcome pyramid — one outcome, 2–4 benefits, features referenced. | concept.outcome_pyramid | Copy is written from the top tier only.
12 | Write three value proposition variants using the 10-second formula. | concept.value_proposition | All three go to validation. Which one lands is a finding, not a preference.
13 | Write elevator pitch, vision and positioning. Run the five tests. | 3 Concept Definition fields | Final copy quality — these ship to investors verbatim.
14 | Draft high-level DOWNSTREAM (who / what) and UPSTREAM (how / why). | concept.bm_foundation | High level only. F_04B1 does the depth and owns the vocabulary.
15 | Present: one-sentence concept, value proposition, coherence score, weakest link, and the analogue that produced the selected mechanism. | — | Always name the weakest link. It is the most useful output.
FINAL STEP — CONCLUSION
Step | Action
Last | Write the conclusion from the blocks above. Prose, 2–4 paragraphs. Name the strongest finding, the weakest input and the binding constraint. Introduce no new evidence. See the Conclusion sheet.
Never | End the sub-section on a table, a score or a list. The founder must be told what the work means before being asked to act on it.


## Step Map

STEP MAP · ROUND 2 (FOUNDATION_04, Agent Build Standard)
Each method step marked code (rules are enough, run deterministically), single call (one model call), agent (judgement over several steps) or person (a human gate). First classification by the founding team, for the CTO to confirm when the agent is built.
Step | Action | Runs as
1 | Load selected problems with root causes, current alternatives and satisfaction scores. | code
2 | Find 2–4 global comparables for the problem set, then run the analogue search — four routes, ≥2 analogues per problem. | agent
3 | Generate 6–10 candidates per problem across direct, analogue and inversion. | single call
4 | Name the riskiest assumption for each candidate. | agent
5 | State how each beats the highest-satisfaction alternative. | agent
6 | Score all six criteria per candidate. Present the top three per problem with scores. | single call
7 | Select one per problem. Record every rejection with its reason. | agent
8 | Run the four coherence tests across the selected set. | agent
9 | Build the synergy map, rating every solution pair. | single call
10 | Write the integrated concept as one sentence. | single call
11 | Build the outcome pyramid — one outcome, 2–4 benefits, features referenced. | agent
12 | Write three value proposition variants using the 10-second formula. | single call
13 | Write elevator pitch, vision and positioning. Run the five tests. | single call
14 | Draft high-level DOWNSTREAM (who / what) and UPSTREAM (how / why). | single call
15 | Present: one-sentence concept, value proposition, coherence score, weakest link, and the analogue that produced the selected mechanism. | single call

## Elicitation

ELICITATION
F_03C · Build › Idea · step 4 of 5
PURPOSE
One solution per problem, then a single concept. The agent drafts; the founder owns the concept statement, because they will be the one repeating it.
PAUSE POINTS
After step | What the founder decides | The question asked | Options offered | If they choose otherwise
After solutions | Whether the 1:1 mapping holds | One solution per problem, in the same order. Does this hold, or is a problem unaddressed? | Holds · rewrite one · add a solution | Recorded. A solution without a problem is removed rather than kept as a feature.
After the concept | Whether the concept statement is right | The framework requires one statement a customer could repeat back. Does this one hold? | Yes · rewrite it · add a third solution | The founder's wording is used verbatim. They have to say it out loud more than the agent does.
RULES
Rule | Reason
The agent asks only what is the founder's to decide | Selection, scope, price, risk appetite and trade-offs are founder decisions. Anything the agent can determine from evidence, it determines.
One question per pause | A pause carrying three questions gets one answer and two silent defaults.
Every question states what it changes downstream | A founder cannot weigh a decision whose consequence is hidden from them.
Options are real, and the recommended one is named | Presenting a recommendation as a neutral menu is a way of avoiding responsibility for it.
A choice against the recommendation is recorded, not argued | Once. The reasoning is already written down. The founder may know something the evidence does not carry.
The agent does not advance past an unanswered pause | A default taken silently becomes an assumption nobody remembers making.
Every answer is written to state with who gave it and when | A decision without provenance is indistinguishable from a guess later.
The concept is marked Asserted until validation | A concept the founder likes is not a validated concept.
NEVER ASKED
The agent must not ask | Because
Anything already in state | Re-asking signals the agent did not read the file, and invites an inconsistent second answer.
Anything a connected channel or uploaded document already answers | A fact from a source outranks a fact from memory.
A question whose answer the agent will override anyway | Asking for form and then ignoring the answer is worse than not asking.
For a number the framework is meant to compute | If the agent asks the founder for the market size, the framework has failed.
Whether they think customers will want it | That is what AI validation, and then real-world validation, is for.

## Session

SESSION
F 03C Ideation · the working session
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
1 Solution Sources | Where each solution came from | concept.solution_sources · 3.3
2 Solutions Per Problem | One solution per problem, 1:1 in the same order | concept.solutions · 3.3
3 Concept Definition | The concept statement, in the founder's wording, marked Asserted until validated | concept.statement · 3.3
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
This framework writes to: Section 03 · Ideation, sub-section 3.3

## Decision Rules

DECISION RULES
Rule | Threshold | Action | Rationale
Candidate breadth | 6–10 per problem before any evaluation | Block selection below 6 | Evaluating early collapses the set to the first plausible answer.
Source mix | ≥2 analogue-derived and ≥1 inversion per problem | Block | An all-direct set is a set of conventional answers.
Analogue search attempted | ≥2 per problem, or searched_no_match recorded across four routes | Block | A null result is a finding. An unattempted search is not.
No in-category analogues | Source market ≠ target market | Reject the entry | A rival in the same market is competitive analysis and belongs to F_04A's landscape.
does_not_transfer | Non-empty on every analogue | Block | Every transplant loses something, and what it loses is the risk.
Global comparables | 2–4 per run, each with what_does_not_transfer | Block; or record searched_no_match with the routes tried | Taken over from F_03A. A comparable without its limitation is a fantasy of transfer.
Mechanism distinctness | Candidates differ in mechanism, not feature set | Merge duplicates | Three variations on one mechanism is one candidate described three times.
Riskiest assumption | Named per candidate | Block | It becomes the validation target and the MVP target. Without it, both are guesses.
Scoring gates | Root-cause fit ≥3 AND switching argument ≥3 | Disqualify regardless of total | Neither can be rescued by strength elsewhere.
Viability floor | Top candidate ≥20/45 | Return no_viable_solution for that problem | Selecting the best of a weak set produces a venture built on the least-bad option.
Tie-break | Within 3 points → higher evidence proximity wins | Enforce | Faster falsification beats a marginal score before any money is spent.
Rejections retained | Every candidate keeps score and reason | Block the handoff without it | Validation reorders candidates. Retention makes that a single pass.
Solutions per problem | Exactly 1 selected | Enforce | Two solutions for one problem is an unmade decision.
Coverage | Every selected problem has a solution | Block if any uncovered | An uncovered problem should not have been selected.
Coherence floor | Score ≥6 | Below → return to F_03B problem selection | An incoherent concept cannot be pitched or built.
Conflicting pairs | Zero permitted | Resolve or drop a solution | Conflicts compound into product and ops contradictions.
Neutral pairs | Max 1 | Above → concept is a portfolio, not a venture | Independent solutions do not need one company.
Outcome at the top | Pyramid tier 1 is an outcome, not a capability | Rewrite | "Powerful analytics" is a feature in outcome clothing.
Three value props | All three variants written and passed to validation | Block | Which one lands is a finding. The founder's favourite is wrong often enough to test.
Pitch substance test | Survives name-swap and adjective-removal | Rewrite | Generic positioning cannot be validated or sold.
Differentiation check | Differentiators checkable against the alternatives and comparables now, and against F_04A's landscape later | Downgrade to assumption | Unverified differentiation is the most common deck weakness.
Feasibility | Within constraint_set ceilings | Score 1 on feasibility, do not silently drop | The founder should see what their own constraints excluded.
Kill condition | No solution clears the gates for any selected problem | Return no_viable_concept, escalate | Better found now than after Stage 4 build.

## Output Contract

OUTPUT CONTRACT
Field path | Type | Max | Confidence | Notes
concept.analogues | array<analogue> | 20 | external_source | ≥2 per problem · does_not_transfer mandatory · reusable across pivots
concept.global_comparables | array<comparable> | 4 | external_source | Taken over from F_03A · what_does_not_transfer mandatory · source and date per entry
concept.candidates | array<candidate> | 50 | assumption | 6–10 per problem · rejected entries retained with score and reason
concept.solutions | array<solution> | 5 | assumption | One per selected problem
concept.solutions[].riskiest_assumption | string | — | assumption | → test target in F_03D AI Validation and F_04V Real-world Validation · MVP target in F_05B
concept.integrated_concept | object | — | assumption | ROOT — cascades to all of Stage 4 and 5
concept.synergy_map | array | — | agent_inferred | Every pair rated
concept.consolidated_value_proposition | string | — | assumption | ROOT
concept.coherence_assessment | object | — | agent_inferred | Score + named weak links
concept.outcome_pyramid | object | — | assumption | One outcome, 2–4 benefits, features referenced
concept.value_proposition | array<string ≤25w> | 3 | assumption | ROOT · three variants · all passed to validation
concept.elevator_pitch | string ≤60w | — | assumption | ROOT — used verbatim in teaser and deck
concept.vision_statement | string ≤30w | — | assumption
concept.positioning | string ≤40w | — | assumption | ROOT
concept.bm_foundation | object | — | assumption | High level only · downstream (who/what) + upstream (how/why) · F_04B1 deepens
ADDED FIELDS
Field path | Type | Max | Confidence expected | Notes
concept.solutions[].source | enum | — | — | founder / derived
concept.solutions[].why_it_works | string | — | agent_inferred | KEY FIELD. How it removes the cause, not the symptom.
concept.solutions[].landscape_reference | string | — | — | Which comparable or analogue informed it
concept.solutions[].limitation_handled | string | — | agent_inferred | How the comparable's what_does_not_transfer is dealt with
concept.combination_logic | string | — | agent_inferred | KEY FIELD. Why these solutions belong in one product.
concept.market_reference | object | — | per evidence | Each concept claim checked against alternatives and comparables, with status; provisional until F_04A
concept.conclusion | object | — | indicative | See Conclusion sheet. Renders before articulation.

## Quality & Anti-Patterns

QUALITY BAR & ANTI-PATTERNS
PASS CRITERIA
1 | ≥2 analogues attempted per problem, or searched_no_match recorded across all four routes
2 | Every analogue states structural_match, mechanism, transfers and does_not_transfer
3 | 6–10 candidates per problem, with ≥2 analogue-derived and ≥1 inversion
4 | Every candidate names its mechanism against the root cause and its riskiest assumption
5 | Every candidate states how it beats the highest-satisfaction alternative
6 | All six criteria scored per candidate; the top three per problem shown before selection
7 | Exactly one solution selected per problem; every rejection retained with score and reason
8 | All four coherence tests passed, score ≥6
9 | Synergy map complete, zero conflicting pairs, ≤1 neutral pair
10 | Integrated concept expressible in one sentence without 'and also'
11 | Outcome pyramid built, with an outcome — not a capability — at the top
12 | Three value proposition variants written and passed to validation
13 | Elevator pitch ≤60 words, passing the name-swap and adjective tests
14 | Differentiators checked against alternatives and comparables, and marked provisional until F_04A
15 | Every solution feasible within constraint_set ceilings, or scored 1 and shown as excluded
ANTI-PATTERNS
Anti-pattern | Example | Why it fails
Concept-first | Starting from the venture idea, retrofitting problems | The most common route to building something nobody needs.
Three obvious candidates | Generating exactly three direct approaches and picking one | A formality, not a search. The analogue and inversion routes are where non-obvious solutions live.
In-category analogue | "Our analogue is the market leader in our own sector" | That is a competitor. It belongs to F_04A's landscape and transplants nothing.
Product-level copying | Replicating an analogue's feature set rather than its mechanism | Produces something that does not fit, because the fit came from the source market's conditions.
Silent transfer assumptions | An analogue with does_not_transfer left empty | The condition the mechanism depends on is exactly the thing the target market may lack.
Feature list as solution | 'A platform with dashboards, alerts, and reporting' | Names components, not a mechanism.
Symptom solution | Solves the stated problem, not the root cause | Workaround with a shelf life.
Scoring after choosing | Selecting the preferred approach, then scoring to justify it | The score becomes decoration. Present the top three before selecting.
Deleted rejections | Only the selected solution written to state | Validation reorders candidates. Regeneration then re-runs the analogue search too.
Rescued consolidation | Narrative bridging genuinely unrelated solutions | Coherence is structural. Prose cannot create it.
Feature at the pyramid top | "AI-powered insights" as the stated outcome | The buyer's life is unchanged by a capability. Outcomes describe what changes for them.
Adjective pitch | 'A revolutionary, seamless, AI-powered platform' | Fails the adjective-removal test. No substance.
Interchangeable pitch | Reads as true with a competitor's name substituted | No differentiation.
Unverifiable differentiation | 'Only solution that does X' with no competitive check | Fails in the first investor call.
Everything solved | Five loosely related solutions, coherence 4 | A portfolio, not a venture. The MVP will be unfocused.
Premature depth | Full business model detail here | That is F_04B1. Duplication guarantees drift.
Anti-pattern | Instead
Sub-section ends on a table or a score | Add the conclusion block
Conclusion summarises only what went well | Name the weakest input explicitly — a one-sided conclusion is marketing
Conclusion introduces a figure not shown above | Everything referenced must already appear in the sub-section
Conclusion written as bullets | Prose. A conclusion is an argument, not a list.