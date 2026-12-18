# F_03D_AI_Validation

> **Round 2 · 16 December 2026.** Updated by the founding team from the prototype review (Framework and Agent Updates v1.3; Prototype Gap List v2.8); for Fouad's review. Governing product set: Product Story v3.9, Stage Anatomy v3.10, Roster and Orchestration v1.9, Entity and Data Model Brief v5.9, The Product Scope: Round One v5.5, My Product Decisions for the Extended Scope (16 December 2026).
> **Changed in this version:** the rule-sets this framework names are written down in FOUNDATION_08 Rule Sets and read from there (FC15). adds a step map: each method step marked code, single call, agent or person (FC13; X22). adds a step map: each method step marked code, single call, agent or person (FC13; X22).
> **One model (FC1).** The Method, Decision Rules and Output Contract govern this framework. Where a domain sheet differs from them, they apply, and the sheet is rewritten to them in one namespace when the workbook is next regenerated.



## Overview

F_03D — AI VALIDATION
Build › Idea · Venture Development · venture file Section 03 · framework 5 of 5
IDENTITY
Attribute | Value
framework_id | F_03D_AI_VALIDATION
Group | Build › Idea · step 5 of 5. Real-world validation follows in Build › Validation (F_04V, then F_04A).
Owner / mode | Build Agent › Idea sub-agent · ai_validation
Writes to | validation.simulated.* only
Reads | problem.* · concept.* · market.target_definition (named segments) · knowledge.intake
Gate to enter | concept.integrated_concept drafted
Gate it controls | None. validation.simulated.verdict opens Build › Validation; it decides nothing. The gate is validation.real.verdict in F_04V.
THE PROVENANCE RULE — read before anything else
Everything this mode produces by persona simulation carries provenance = simulated. It NEVER graduates to validated through regeneration, elaboration, or confidence. Only contact with real people upgrades it.  AI validation is a cheap proxy for customer contact. It is useful for finding obvious flaws before spending money, sharpening the questions worth asking real people, and prioritising what to test first. It is not evidence of demand, and presenting it as such is the single most damaging thing this system could do to a founder.
FIVE STEPS
Step | Produces | Provenance
1. Target Audience Definition | Demographics and psychographics of the ideal customer | agent_inferred
2. Persona Generation | 4–6 realistic personas spanning the segment spectrum | agent_inferred
3. 3 Questionnaire Design | Structured interview covering problem, solution, adoption, price | agent_inferred
4. Simulation | Per-persona scores and objections, then cross-persona synthesis | simulated
5. Simulated verdict & handoff | Whether the concept is worth real people's time, and what real-world validation must test first | computed

## 1 Personas

1 · PERSONAS
Who is interviewed. Context is not decoration — a persona without background produces generic answers.
RULE
One persona per relevant segment, plus one from any segment deliberately excluded — an excluded segment confirming it is not a buyer is a useful result. Between 4 and 6. Two personas from the same segment is one persona.
SEGMENT FIELDS
Field | Required | Notes
persona_id | yes | per_01 …
role | yes | A job title, not a person
segment | yes | Must match a segment named in Orientation (market.target_definition)
represents | yes | What this persona is in the interview to test. One sentence.
why_included | yes | Why this segment matters, or why its exclusion needs confirming
CONTEXT FIELDS
These determine answer quality. A persona defined only by job title answers like a job title. Each field must be plausible for the segment and sourced from Orientation's target definition, the problem evidence in F_03B and the knowledge base — invented colour that contradicts the segment evidence makes the simulation worse, not better.
Field | Required | Why it changes the answer
years_in_role | yes | Tenure changes risk appetite. Someone two years in defends decisions they made; someone twenty years in has seen tools come and go.
career_background | yes | Where they came from shapes what they trust. An operations person promoted from the floor evaluates differently from an MBA hire.
reports_to | yes | Determines what they can approve alone and what they must justify upward.
measured_on | yes | THE KEY FIELD. What their own performance is judged on decides which problems they care about, regardless of which are objectively worse.
daily_reality | yes | What their working day actually contains — how much time, how many interruptions, where they are physically.
technology_comfort | yes | Determines whether a procedure change reads as help or as threat.
past_experience_with_tools | yes | A previous failed rollout is the single strongest predictor of scepticism. Where the segment evidence suggests one, include it.
what_they_fear | yes | The outcome they are personally trying to avoid. Usually more predictive than the outcome they want.
how_they_decide | yes | Evidence-led, peer-led, or authority-led. Changes which parts of a pitch land.

## 2 Assessment Aspects

2 · ASSESSMENT ASPECTS
What needs testing. Defined before any question is written.
RULE
Each aspect traces to an open item upstream — an unknown PFEUI dimension, an assumption-grade figure, or the concept's riskiest assumption. An aspect with no upstream origin is not tested. It is curiosity, and it lengthens the interview at the cost of the answers that matter.
Field | Required | Notes
aspect_id | yes | asp_01 …
aspect | yes | What is being assessed, in one line
origin | yes | The upstream field or assumption it comes from
why_it_matters | yes | What downstream decision depends on the answer
pass_condition | yes | What a positive result looks like, stated before the interview runs
fail_condition | yes | What a negative result looks like, and what it would change
question_ids | yes | Which questions test this aspect. An aspect with no questions is not being tested.
ASPECT COVERAGE CHECK
Check | Rule
Every aspect has at least one question | An aspect with none is dropped or a question is written
Every question maps to exactly one aspect | A question mapping to nothing is cut
No aspect has more than four questions | Over-testing one aspect starves the others
Riskiest assumption has at least three | It is the reason the interview exists

## 3 Questionnaire

3 · QUESTIONNAIRE
The full question set, shown in the order it is asked. Questions are indirect by design.
WHY QUESTIONS ARE INDIRECT
A direct question about a concept produces a polite answer about a concept. The interview is trying to observe behaviour, not collect opinions. Asking "would you use this?" tells you how agreeable someone is. Asking "walk me through the last time this happened" tells you whether the problem is real, how often it occurs, what they did about it, and what it cost — none of which they were asked directly.
DESIGN RULES
Rule | Reason
Ask about the last time, not about the general case | A recent instance is memory. A general case is theory.
Ask what they did, not what they would do | Past behaviour is evidence. Predicted behaviour is intention.
Never name the concept before the problem section is finished | Showing the solution first teaches them the answer you want
Never ask a question containing its own answer | "Wouldn't it be useful if…" is not a question
Offer a "none of these" and a "something else" option on every closed question | Forcing a choice manufactures a preference
Ask the same thing two ways, separated | A contradiction between the two is a finding, not an error
Ask price last, as a range, and ask who signs | Price asked early anchors everything after it
Include at least one question the concept could fail | An interview that cannot produce a negative result is a demonstration
QUESTION FIELDS
Field | Required | Notes
question_id | yes | q01 …
aspect_id | yes | Exactly one
section | yes | context / problem / behaviour / concept / commercial
question_text | yes | As it will be asked, word for word
type | yes | open / single_choice / multi_choice / scale
options | closed questions | ALL options shown in full, including "none of these" and "something else"
what_it_reveals | yes | What the answer tells you that the question does not ask about directly
leading_check | yes | Confirmed not leading — the question does not indicate a preferred answer
SECTION ORDER
Order | Section | Purpose
1 | Context | Establish their role, scale and daily reality. Also warms them up.
2 | Problem | Whether the problem exists, unprompted. The concept is not mentioned.
3 | Behaviour | What they actually do today, and what it costs. The most valuable section.
4 | Concept | Introduced only here. Tests comprehension before preference.
5 | Commercial | Price, budget, and who signs. Last, always.

## 4 Simulation

4 · SIMULATION
The questionnaire run against each persona. Answers per persona first, then the overall analysis.
WHAT SIMULATION IS
A structured prediction of how each persona would answer, built from their context fields and the segment evidence. Marked simulated everywhere it appears, never counted alongside real results, never averaged with them, and never presented to an investor as customer evidence. Its purpose is to surface contradictions and find which questions are worth a real person's time.
ANSWER FIELDS
Field | Required | Notes
persona_id | yes | —
question_id | yes | —
answer | yes | In the persona's voice. For closed questions, the option chosen.
reasoning | yes | Why this persona answers this way — must reference a context field
confidence | yes | high / medium / low — how predictable the answer is from the evidence
tension | where present | Where this answer sits oddly against another answer from the same persona
OUTPUT ORDER
Step | Contents
1 · Per persona | Complete answer set for each persona, shown one persona at a time
2 · Cross-persona | Where personas agree and where they split. A split by segment is a finding.
3 · Analysis | Result per aspect against its pre-stated pass condition

## 5 Analysis & Handoff

6 · ANALYSIS & RECOMMENDATIONS
What the simulation says across all personas, what it cannot establish, and what real-world validation must test.
ANALYSIS
Output | Contents
Per aspect | Result across all personas, with the count and the label. "5 of 6 personas recognised the problem unprompted (simulated)."
Agreement and disagreement | Where personas agreed, and where they split. A split by segment is a finding, not noise.
Contradicted assumptions | Every upstream assumption the simulation contradicts, with the original value and the new one
Confirmed assumptions | Recorded too — a confirmation is a result
Key insights | Between 3 and 6. Each states what changes because of it.
RECOMMENDATIONS
Field | Notes
recommendation_id | rec_01 …
what_changes | Which upstream field the recommendation would alter — problem, solution or concept
current_value | What it says now
proposed_value | What it would say
basis | Which simulated finding drives it
impact_if_ignored | What stays wrong if the founder skips it
FOUNDER DECISION
Recommendations are presented with two options and nothing is applied automatically. APPLY sends the founder back to the relevant framework with the proposed values pre-filled for editing. SKIP records the recommendation as declined, with the founder's reason where given, and it stays on the register for the next pass.
Option | Effect
Apply recommendations | Returns to problem definition or concept definition with proposed values loaded. Founder edits and confirms.
Skip | Concept proceeds unchanged. Declined recommendations remain on the register and are re-tested at the next validation.
HANDOFF TO REAL-WORLD VALIDATION (F_04V)
Field | Required | Notes
aspects_for_real[] | yes | Every aspect, ranked: the riskiest assumption first, then the aspects where personas split, then the rest. Each keeps its pass and fail condition.
questionnaire | yes | The questionnaire, usable verbatim with real people. F_04V does not rewrite it; it may add questions with a reason.
simulated_column | yes | The simulated answers per aspect, kept so F_04V can report real and simulated side by side and state where the simulation was wrong.
who_to_speak_to | yes | The segments and roles the personas stood for, including the deliberately excluded segment.
The simulated verdict is mechanical: proceed_to_real_world, revise_concept (back to F_03C with recommendations pre-filled) or return_to_problem (back to F_03B). It never kills the venture and never opens the business model. Kill, pivot or proceed is decided on real results in F_04V.

## Conclusion

CONCLUSION
Required. Renders at the end of the sub-section, before any decision, handoff or entry point.
WHY THIS EXISTS
A sub-section that ends on a table ends without telling the founder what it means. The conclusion states in prose what the work establishes, then names what is strong, what is weak and what constrains the outcome. It is written last, from the blocks above it, and it introduces nothing that is not already evidenced in them.
VALIDATION SITUATION
Field | Required | Notes
validation_situation | yes | 2–4 paragraphs. What the simulation suggests, what it cannot establish, and what it means for the concept before anyone real is asked.
strongest_finding | yes | The most consistent simulated result, labelled simulated
weakest_input | yes | The aspect with the thinnest coverage
binding_constraint | where present | Always present: every result here is simulated, so the evidence tier stays at 1
leads_to_real_world | yes | One line naming what real-world validation must test first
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
1 | Define target audience from market.target_definition's named segments and problem.affected_segments. | validation.simulated.target_audience | Demographics and psychographics both required.
2 | Generate 4–6 personas meeting all five spread requirements. | validation.simulated.personas | At least one sceptic, one non-decision-maker, one satisfied with status quo.
3 | Design the questionnaire across all four blocks. | validation.simulated.questionnaire | Must be usable verbatim with real people.
4 | Run simulation per persona. | validation.simulated.results | provenance = simulated on every field, without exception.
5 | Compare simulated problem scores to F_03B severity scores. | Divergence note | Large divergence means one of the two is wrong. Investigate.
6 | Synthesise across personas. | validation.simulated.synthesis | Contradictions are findings, not noise to be smoothed.
7 | Apply verdict rules. | validation.simulated.verdict | Mechanical: proceed_to_real_world / revise_concept / return_to_problem. Never kill, never the gate.
8 | Confirm the evidence tier stays at 1. | — | Simulation cannot raise the tier at any volume. Only F_04V can.
9 | Build the handoff to real-world validation. | validation.simulated.handoff | Required at every verdict. Riskiest assumption first; pass and fail conditions carried.
10 | Derive strategic recommendations. | validation.simulated.recommendations | Max 3. Each citing a specific finding.
11 | Present: the simulated verdict, top 3 findings, the main objection, and what real people must be asked first. | — | Lead with the main objection, not the interest score.
FINAL STEP — CONCLUSION
Step | Action
Last | Write the conclusion from the blocks above. Prose, 2–4 paragraphs. Name the strongest finding, the weakest input and the binding constraint. Introduce no new evidence. See the Conclusion sheet.
Never | End the sub-section on a table, a score or a list. The founder must be told what the work means before being asked to act on it.


## Step Map

STEP MAP · ROUND 2 (FOUNDATION_04, Agent Build Standard)
Each method step marked code (rules are enough, run deterministically), single call (one model call), agent (judgement over several steps) or person (a human gate). First classification by the founding team, for the CTO to confirm when the agent is built.
Step | Action | Runs as
1 | Define target audience from market.target_definition's named segments and problem.affected_segments. | agent
2 | Generate 4–6 personas meeting all five spread requirements. | single call
3 | Design the questionnaire across all four blocks. | agent
4 | Run simulation per persona. | agent
5 | Compare simulated problem scores to F_03B severity scores. | agent
6 | Synthesise across personas. | agent
7 | Apply verdict rules. | agent
8 | Confirm the evidence tier stays at 1. | agent
9 | Build the handoff to real-world validation. | agent
10 | Derive strategic recommendations. | agent
11 | Present: the simulated verdict, top 3 findings, the main objection, and what real people must be asked first. | single call

## Elicitation

ELICITATION
F_03D · Build › Idea · step 5 of 5
PURPOSE
AI validation produces a simulated verdict that only decides whether real people are worth asking yet. Kill, pivot or proceed is the founder's decision on real results, in F_04V.
PAUSE POINTS
After step | What the founder decides | The question asked | Options offered | If they choose otherwise
Before interviews | Who to speak to | I have drafted the personas and the questionnaire. Are these the right people? | Approve · amend the personas | Amended list is used. The agent notes if the amendment removes the hardest audience.
After simulation | Whether to proceed to real-world validation | The simulation says X. It is not evidence. Open real-world validation with these aspects first? | Proceed to Build › Validation · revise the questionnaire first | Simulated results alone can never satisfy the validation gate, whatever they say. The gate is in F_04V.
RULES
Rule | Reason
The agent asks only what is the founder's to decide | Selection, scope, price, risk appetite and trade-offs are founder decisions. Anything the agent can determine from evidence, it determines.
One question per pause | A pause carrying three questions gets one answer and two silent defaults.
Every question states what it changes downstream | A founder cannot weigh a decision whose consequence is hidden from them.
Options are real, and the recommended one is named | Presenting a recommendation as a neutral menu is a way of avoiding responsibility for it.
A choice against the recommendation is recorded, not argued | Once. The reasoning is already written down. The founder may know something the evidence does not carry.
The agent does not advance past an unanswered pause | A default taken silently becomes an assumption nobody remembers making.
Every answer is written to state with who gave it and when | A decision without provenance is indistinguishable from a guess later.
Simulated and real results are never presented merged | Averaging them destroys the meaning of both.
Where the simulation was wrong is stated plainly | It is the most useful output of the step.
The real verdict is the founder's under all circumstances | So this framework never offers kill. A kill decision an agent made is one no founder will honour.
NEVER ASKED
The agent must not ask | Because
Anything already in state | Re-asking signals the agent did not read the file, and invites an inconsistent second answer.
Anything a connected channel or uploaded document already answers | A fact from a source outranks a fact from memory.
A question whose answer the agent will override anyway | Asking for form and then ignoring the answer is worse than not asking.
For a number the framework is meant to compute | If the agent asks the founder for the market size, the framework has failed.
Interview subjects to confirm what the founder hopes | A leading question produces a leading answer and destroys the evidence.
NOTE
The AI verdict is an elicitation pause, not a gate. The named human gate is validation.real.verdict, in F_04V (FOUNDATION_04, Human Gates).

## Session

SESSION
F 03D AI Validation · the working session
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
1 Personas | Who will be spoken to, and who was deliberately excluded | validation.simulated.personas · 3.4
2 Assessment Aspects | What is being tested, stated before the answers exist | validation.simulated.aspects · 3.4
3 Questionnaire | The questions, checked for leading construction | validation.simulated.questionnaire · 3.4
4 Simulation | Simulated results, in their own column, never merged | validation.simulated.results · 3.4
5 Analysis & Handoff | Where personas agreed and split, the simulated verdict, and the handoff to real-world validation | validation.simulated.verdict · 3.4 — opens Build › Validation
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
This framework writes to: Section 03 · Ideation, sub-section 3.4

## Decision Rules

DECISION RULES
Rule | Threshold | Action | Rationale
Persona count | 4–6 | Block outside range | Below 4 is not a spread. Above 6 adds cost, not signal.
Segment coverage | ≥1 persona per selected segment | Block if uncovered | An unmodelled segment is an untested assumption.
Sceptic requirement | ≥1 persona who would plausibly decline | Regenerate if absent | A set that cannot say no cannot validate anything.
Severity divergence | Simulated vs F_03B score differ by >3 | Trigger CONTRADICT, re-score problem | One of the two assessments is wrong.
WTP vs pricing | WTP ceiling below intended price | Trigger CONTRADICT against commercial pricing | Pricing built above demonstrated willingness fails at launch.
Contradiction rate | >40% of findings split | Verdict = revise_concept | Usually a segmentation error, not a data problem.
Interest inflation | All personas above 8 | Regenerate personas | Evidence the set was constructed to agree.
Objection requirement | Every persona must produce an objection | Regenerate if any has none | A persona with no objection is not a person.
Simulated ceiling | Tier 1 caps all business model and plan confidence at assumption | Enforced by the engine | Prevents simulated enthusiasm reaching investor materials.
Handoff completeness | Every aspect handed to F_04V with its pass and fail conditions | Block the handoff without them | Real-world validation starts from what the simulation could not settle.
No kill, no gate | The simulated verdict is one of proceed_to_real_world / revise_concept / return_to_problem | Enforce | A simulation cannot justify killing a venture or committing to build one.

## Output Contract

OUTPUT CONTRACT
Field path | Type | Max | Provenance | Notes
validation.simulated.target_audience | object | — | agent_inferred | Demographics + psychographics
validation.simulated.personas | array<persona> | 6 | agent_inferred | Must meet all five spread requirements
validation.simulated.questionnaire | object | — | agent_inferred | Four blocks · reusable with real people
validation.simulated.results | array | 6 | SIMULATED | Never upgrades. Only validation.real.* (F_04V) can raise the tier
validation.simulated.synthesis | object | — | agent_inferred | Contradictions preserved, not smoothed
validation.simulated.verdict | enum | — | computed | proceed_to_real_world / revise_concept / return_to_problem · opens Build › Validation · never the gate
validation.simulated.handoff | object | — | agent_inferred | Aspects for real-world validation, ranked, with pass and fail conditions; the questionnaire; the simulated column
validation.simulated.recommendations | object | 3 | agent_inferred | Each citing a specific finding
ADDED FIELDS
Field path | Type | Max | Confidence expected | Notes
validation.simulated.personas[].context | object | — | agent_inferred | Nine fields — years_in_role · career_background · reports_to · measured_on · daily_reality · technology_comfort · past_experience_with_tools · what_they_fear · how_they_decide
validation.simulated.aspects | array<aspect> | 10 | — | Each with origin, pass_condition and fail_condition stated before the interview
validation.simulated.questionnaire[].options | array<string> | 6 | — | ALL options, including "none of these" and "something else"
validation.simulated.questionnaire[].what_it_reveals | string | — | — | What the answer gives you that the question does not ask
validation.simulated.questionnaire[].leading_check | bool | — | — | Confirmed not leading
validation.simulated.answers | array<answer> | — | simulated | NEVER merged with validation.real.* (F_04V)
validation.simulated.conclusion | object | — | indicative | See Conclusion sheet. Renders before recommendations.

## Quality & Anti-Patterns

QUALITY BAR & ANTI-PATTERNS
PASS CRITERIA
1 | 4–6 personas, all five spread requirements met
2 | Every selected segment represented
3 | At least one persona who would plausibly decline
4 | 3 Questionnaire covers all four blocks and is usable verbatim with real people
5 | Every simulation field carries provenance = simulated
6 | Every persona produced an objection and an adoption barrier
7 | Severity divergence against F_03B checked and explained
8 | Contradictions preserved in the synthesis, not averaged away
9 | Simulated verdict applied mechanically from the thresholds, never kill
10 | Evidence tier left at 1 and the confidence cap applied
11 | Handoff to real-world validation present, with pass and fail conditions on every aspect
12 | SIMULATED label present on every founder-facing output
ANTI-PATTERNS
Anti-pattern | Example | Why it fails
Simulated presented as validated | 'Validated with 6 customers' | The most damaging possible output of this system.
Agreeable persona set | All six enthusiastic, all score 9 | Constructed to agree. Validates nothing.
Smoothed contradictions | Averaging a 3 and a 9 into a 6 | Destroys the most informative finding in the run.
Leading questionnaire | Describing the solution before establishing the problem | Guarantees false positives with simulated and real people alike.
Intent questions | 'Would you use this?' | Stated intent does not predict behaviour.
Single-number WTP | 'They would pay $50' | Hides the uncertainty that matters for pricing.
Reasoning around the verdict | Interest 6.2, verdict proceed anyway | The threshold exists precisely for this moment.
Objection omitted | Persona with no concerns recorded | Not a person. Regenerate.
Simulation used as the verdict | 'The personas loved it — proceed to the business model' | The gate needs real people. A simulated proceed only opens real-world validation.
Archetype personas | 'A logistics professional' | Too generic to produce a differentiated response.
Anti-pattern | Instead
Sub-section ends on a table or a score | Add the conclusion block
Conclusion summarises only what went well | Name the weakest input explicitly — a one-sided conclusion is marketing
Conclusion introduces a figure not shown above | Everything referenced must already appear in the sub-section
Conclusion written as bullets | Prose. A conclusion is an argument, not a list.