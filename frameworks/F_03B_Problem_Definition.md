# F_03B_Problem_Definition

> **Round 2 · 16 December 2026.** Updated by the founding team from the prototype review (Framework and Agent Updates v1.3; Prototype Gap List v2.8); for Fouad's review. Governing product set: Product Story v3.9, Stage Anatomy v3.10, Roster and Orchestration v1.9, Entity and Data Model Brief v5.9, The Product Scope: Round One v5.5, My Product Decisions for the Extended Scope (16 December 2026).
> **Changed in this version:** the rule-sets this framework names are written down in FOUNDATION_08 Rule Sets and read from there (FC15). adds a step map: each method step marked code, single call, agent or person (FC13; X22). adds a step map: each method step marked code, single call, agent or person (FC13; X22).
> **One model (FC1).** The Method, Decision Rules and Output Contract govern this framework. Where a domain sheet differs from them, they apply, and the sheet is rewritten to them in one namespace when the workbook is next regenerated.



## Overview

F_03B — PROBLEM DEFINITION
Build › Idea · Venture Development · venture file Section 03 · framework 3 of 5
IDENTITY
Attribute | Value
framework_id | F_03B_PROBLEM
Group | Build › Idea · step 3 of 5: Orientation → Knowledge Curation → Problem Definition → Ideation → AI Validation
Owner / mode | Build Agent › Idea sub-agent · problem_definition
Writes to | problem.opportunities · problem.statements · problem.prioritization · problem.selected_problems
Reads | market.target_definition (named segments, from Orientation) · knowledge.intake · principal.derived.constraint_set · assessment.analysis · assessment.finding[]
Gate to enter | market.target_definition confirmed (Orientation)
Feeds | concept.solutions · validation.simulated.questionnaire · product.requirements · investment.pitch_deck
BUILD WHAT THE MARKET PULLS, NOT WHAT YOU PUSH
Most ventures fail before they start because the founder chose a solution they wanted to build rather than a problem the market wanted solved. Founders do not build features; they remove pain. Customers pay for friction removal and investors fund pain removal.  The job of this mode is not to prove a problem is real. It is to try to disprove it as quickly as possible and see what survives. Strong founders actively seek reasons an idea won't work; weak ones seek reassurance, and an agent that supplies reassurance is worse than no agent.
FOUR GATES, IN ORDER
Gate | Question | Sheet | Fails to
1 · Real | Is this a problem, or a product idea wearing a problem's clothes? | 2 Definition Criteria | Rewrite as lived friction, or discard
2 · Quality | Does it hit at least 3 of the 5 dimensions of a high-quality problem? | 2 Definition Criteria | Recorded with exclusion_reason. Not carried forward.
3 · Scale | Is it one of the three problem types that support a venture-scale outcome? | 2 Definition Criteria | Viable business, wrong shape for this founder's stated ambition. Flagged, not auto-excluded.
4 · Severity | How badly does it hurt, how often, to how many — and would they pay? | 3 Scoring & Shortlist | Below 5 → excluded from selection
The order matters. Severity-scoring a fake problem produces a confident number about something that does not exist, and the number is what survives into the deck.
SHEET GUIDE
1 Problem Sources | Where each problem came from — founder or derived — and the fields captured per problem
2 Definition Criteria | The four checks, PFEUI explained, and the scalable problem shapes
3 Scoring & Shortlist | Five severity axes, the exclusion rules, and the selected set
Method | The five-part thesis, the statement distillation method, and the step that finds market opportunities
Method · Decision Rules · Output Contract · Quality | Control sheets

## 1 Problem Sources

1 · PROBLEM SOURCES
Problems come from two places. Both are captured, both are labelled, and neither is treated as more true than the other.
THE TWO SOURCES
Source | Where it comes from | How it is captured | Label
Founder-provided | Stated in conversation, or extracted from an uploaded document (deck, notes, research) | Recorded verbatim first, then rewritten into problem form if needed. The original wording is kept. | source: founder
Agent-derived | Deduced from the market opportunities identified in this framework, Orientation's named segments, the assessment analysis and the knowledge base | Each one states the deduction: which opportunity, segment or analysis item it came from, and why it follows. | source: derived
If the founder provides no problems, the framework proceeds on derived problems alone and says so. If the founder provides problems, derived problems are still generated — a founder list is a starting point, not a boundary.
FIELDS PER PROBLEM
Field | Required | Notes
problem_id | yes | prob_01, prob_02 …
statement | yes | One sentence. Present tense. In the words the sufferer would use.
source | yes | founder / derived
derivation | derived only | Which opportunity, segment or analysis item it came from, and why it follows
who_suffers | yes | A named role, not an organisation, inside a segment named in Orientation
who_pays | yes | A named role. If it is not the same as who_suffers, this is a warning — see sheet 2.
when_it_happens | yes | The moment it is felt
current_workaround | yes | What they do about it today
cost_of_problem | where known | What the problem costs them per year
cost_of_workaround | where known | What they already spend not solving it. This is the addressable budget.
MARKET OPPORTUNITIES · TAKEN OVER FROM F_03A
Field | Required | Notes
opportunity_id | yes | opp_01 … Between 3 and 8 per run.
description | yes | Where demand is unmet or poorly served, in one sentence. Not a restated challenge: 'the market lacks digital solutions' is not an opening.
segment | yes | The segment, named in Orientation, where the opening sits
evidence | yes | At least one source, cited with its date and tagged market_public. Without one the opportunity is recorded as an assumption.
accessibility | yes | How a new venture could actually reach this demand: channel, buyer, entry cost
seeds | where used | The problem_ids derived from it. Every derived problem cites the opportunity, segment or analysis item it came from.
Opportunities used to arrive from F_03A, which is retired. They are now found here, because their only consumer was problem generation. Sizing an opportunity is not done here: segment counts and sizing belong to F_04A.

## 2 Definition Criteria

2 · DEFINITION CRITERIA
Four checks applied in order. A problem that fails an early check is not scored on a later one.
THE FOUR CHECKS
# | Check | Question | Fails to
1 | Real | Is this a problem, or a product idea written as one? Remove every product noun from the sentence — if nothing is left, it was an idea. | Rewrite as observed friction, or discard
2 | Quality | Does it hold on at least 3 of the 5 PFEUI dimensions? | Recorded with the reason. Not carried forward.
3 | Buyer | Is the person who suffers the person who controls the budget? | If not, flag. A problem with no buyer cannot be sold to, however painful.
4 | Scale | Does the problem shape support the outcome the founder said they want? | Viable business, different shape. Flagged, not excluded.
The order matters. Scoring a problem that is really a product idea produces a confident number about something that does not exist.
PFEUI — THE FIVE QUALITY DIMENSIONS
Shown to the founder in these words. At least three must hold, each with evidence beside it. An unknown counts as a fail — an unresearched problem is not a passing problem.
Letter | Dimension | Plain meaning | What evidence looks like
P | Painful | It hurts enough that someone notices | A person can describe a specific recent instance
F | Frequent | It happens often enough to matter | A rate: per week, per month, per cycle
E | Expensive | It costs real money or real time | A figure, however rough, with a basis
U | Urgent | There is a reason to fix it now | A deadline, a regulation, a recurring cost that compounds
I | Identity | Someone feels exposed, behind, or personally responsible | The person signs, is named, or is asked to explain it
SCALABLE PROBLEM SHAPES
Shape | Means | Why it scales
Workflow | A defined process is slow, manual or error-prone | The same broken process exists in every organisation of that shape
Leakage | Money or time drains continuously and invisibly | The saving is measurable, which makes the sale a calculation
Identity | A person feels exposed or unqualified | People pay personally, and quickly
None of these | Real problem, local or bespoke shape | Flagged against the founder's stated ambition. Not excluded.

## 3 Scoring & Shortlist

3 · SCORING & SHORTLIST
Only problems that passed the four checks are scored. Five axes, 1–10, each with its basis.
THE FIVE AXES
Axis | Question | Basis required
Frequency | How often does it happen? | A rate, and where it was observed
Impact | What does one occurrence cost? | A figure and its source
Urgency | What forces action now? | The deadline or compounding cost
Reach | How many in the segment have it? | A share of the named segment, with its basis. Segment counts arrive in F_04A; until then Reach is indicative.
Willingness to pay | Would the buyer pay to fix it? | Existing spend on the workaround, and who controls that budget
SCORING RULES
Rule | Effect
Severity = mean of the five axes | Reported to one decimal
Willingness to pay ≤ 3 excludes the problem | Regardless of the mean. A problem nobody will pay to fix is not a business.
Severity below 5 excludes the problem | Recorded with its scores, not deleted
Maximum 5 problems selected | More than five means nothing is prioritised
Excluded problems are retained in full | With scores and exclusion reason, so a later pass re-reads rather than regenerates
SATISFACTION CHECK
Before selection, score how satisfied the segment is with what they do today, 1–10. Above 7 and the problem is deprioritised however severe it is — a problem people have made peace with is the most common source of a venture nobody buys.
OUTPUT
Field | Notes
problem.statements | All problems, passed and failed, with scores and reasons
problem.selected_problems | Maximum 5. The widest-cascading field in the system.
problem.prioritization | Rank with a one-line rationale per entry

## Conclusion

CONCLUSION
Required. Renders at the end of the sub-section, before any decision, handoff or entry point.
WHY THIS EXISTS
A sub-section that ends on a table ends without telling the founder what it means. The conclusion states in prose what the work establishes, then names what is strong, what is weak and what constrains the outcome. It is written last, from the blocks above it, and it introduces nothing that is not already evidenced in them.
PROBLEM SITUATION
Field | Required | Notes
problem_situation | yes | 2–4 paragraphs. What was listed, what the checks removed and why, and what the shortlist means for the venture.
strongest_finding | yes | Usually the problem with both severity and an existing budget
weakest_input | yes | The severity axis or cost figure resting on the least evidence
binding_constraint | where present | A problem shape or buyer structure that limits what can be built
leads_to_shortlist | yes | One line connecting the analysis to the selected set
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
1 | Load market.target_definition and its named segments, the knowledge base, constraint_set, and the assessment analysis and any Finding. | — | Problems are found inside a named segment, never in a market in general.
1b | Identify 3–8 market opportunities — unmet or poorly served demand — each with evidence and an accessibility note. | problem.opportunities | Taken over from F_03A. Every opportunity cites a dated source tagged market_public, or is recorded as an assumption.
2 | Identify candidate problems — up to 12 — from the opportunities, the assessment analysis and Finding, the knowledge base and founder input. | Candidate list | Breadth first. Narrowing happens at the gates, not during generation.
3 | GATE 1: strip product nouns from each. Rewrite as lived friction or discard. | problem.statements[].is_real | If nothing survives the strip, it was an idea.
4 | GATE 2: mark the five dimensions holds / does_not_hold / unknown, with evidence. | quality_dimensions | Fewer than 3 holds → excluded with reason. Unknown counts as does_not_hold.
5 | GATE 3: classify as workflow / identity / leakage / none. | scalable_type | type=none is flagged against outcome_ambition, not auto-excluded.
6 | Run the anti-fantasy test — four behaviours, with sources. | anti_fantasy | not_checked caps that problem's confidence at assumption. Every source cited with its date and tagged market_public.
7 | Build the five-part thesis for each surviving problem. | problem.statements[].thesis | A thesis that cannot be filled means there is no problem yet. Say so.
8 | Distil the statement: write, halve, halve, test. | problem.statements[].statement | ≤240 chars. Under 40 words is the target. No product nouns.
9 | Identify the root cause, distinct from the statement. | root_cause | A root cause identical to the statement is a restatement.
10 | List current alternatives, each with a satisfaction score. | current_alternatives | "Nothing" is a valid alternative and often the strongest signal.
11 | Quantify cost_of_problem and cost_of_workaround where possible, method disclosed. | cost fields | Workaround cost is the addressable budget. It is the more useful of the two.
12 | GATE 4: score five severity axes with the basis for each. | severity | Mean <5, or WTP ≤3, excludes. Recorded, not deleted.
13 | Prioritise the survivors against severity, satisfaction, reach and constraint fit. | problem.prioritization | Rationale required per entry.
14 | Select up to 5. Record exclusion_reason on every unselected problem. | problem.selected_problems | ROOT FIELD — widest cascade in the system. Fewer is better.
15 | Write unevidenced severity and cost estimates to the assumption register; write unresolved dimensions to gaps. | registers.* | Every unknown becomes a question in F_03D AI Validation; those that need real people are carried to F_04V.
16 | Present: the selected problems, their severity with the weakest axis named, and what was excluded and why. | — | The exclusion list is as useful to the founder as the selection.
FINAL STEP — CONCLUSION
Step | Action
Last | Write the conclusion from the blocks above. Prose, 2–4 paragraphs. Name the strongest finding, the weakest input and the binding constraint. Introduce no new evidence. See the Conclusion sheet.
Never | End the sub-section on a table, a score or a list. The founder must be told what the work means before being asked to act on it.


## Step Map

STEP MAP · ROUND 2 (FOUNDATION_04, Agent Build Standard)
Each method step marked code (rules are enough, run deterministically), single call (one model call), agent (judgement over several steps) or person (a human gate). First classification by the founding team, for the CTO to confirm when the agent is built.
Step | Action | Runs as
1 | Load market.target_definition and its named segments, the knowledge base, constraint_set, and the assessment analysis and any Finding. | code
1b | Identify 3–8 market opportunities — unmet or poorly served demand — each with evidence and an accessibility note. | single call
2 | Identify candidate problems — up to 12 — from the opportunities, the assessment analysis and Finding, the knowledge base and founder input. | agent
3 | GATE 1: strip product nouns from each. Rewrite as lived friction or discard. | single call
4 | GATE 2: mark the five dimensions holds / does_not_hold / unknown, with evidence. | agent
5 | GATE 3: classify as workflow / identity / leakage / none. | single call
6 | Run the anti-fantasy test — four behaviours, with sources. | single call
7 | Build the five-part thesis for each surviving problem. | agent
8 | Distil the statement: write, halve, halve, test. | agent
9 | Identify the root cause, distinct from the statement. | agent
10 | List current alternatives, each with a satisfaction score. | agent
11 | Quantify cost_of_problem and cost_of_workaround where possible, method disclosed. | agent
12 | GATE 4: score five severity axes with the basis for each. | agent
13 | Prioritise the survivors against severity, satisfaction, reach and constraint fit. | agent
14 | Select up to 5. Record exclusion_reason on every unselected problem. | agent
15 | Write unevidenced severity and cost estimates to the assumption register; write unresolved dimensions to gaps. | single call
16 | Present: the selected problems, their severity with the weakest axis named, and what was excluded and why. | single call

## Elicitation

ELICITATION
F_03B · Build › Idea · step 3 of 5
PURPOSE
Problems are gathered from two sources and scored. The agent shortlists; the founder confirms, because a problem carried forward wrongly wastes the whole ideation step.
PAUSE POINTS
After step | What the founder decides | The question asked | Options offered | If they choose otherwise
After scoring | Which problems make the shortlist | These clear the bar. This one is inferred rather than stated. Shortlist the top two? | Shortlist as scored · fewer · reinstate an inferred one | Recorded. An inferred problem carried forward is marked as such and cannot be described later as validated.
Where a problem is inferred only | Whether to keep it | I inferred this one. Nobody said it. Keep it on the list? | Park it · carry it forward | Carried forward with its source visible in every downstream framework.
RULES
Rule | Reason
The agent asks only what is the founder's to decide | Selection, scope, price, risk appetite and trade-offs are founder decisions. Anything the agent can determine from evidence, it determines.
One question per pause | A pause carrying three questions gets one answer and two silent defaults.
Every question states what it changes downstream | A founder cannot weigh a decision whose consequence is hidden from them.
Options are real, and the recommended one is named | Presenting a recommendation as a neutral menu is a way of avoiding responsibility for it.
A choice against the recommendation is recorded, not argued | Once. The reasoning is already written down. The founder may know something the evidence does not carry.
The agent does not advance past an unanswered pause | A default taken silently becomes an assumption nobody remembers making.
Every answer is written to state with who gave it and when | A decision without provenance is indistinguishable from a guess later.
Source is always shown beside the problem | Stated, observed and inferred are different kinds of evidence and must never be merged.
NEVER ASKED
The agent must not ask | Because
Anything already in state | Re-asking signals the agent did not read the file, and invites an inconsistent second answer.
Anything a connected channel or uploaded document already answers | A fact from a source outranks a fact from memory.
A question whose answer the agent will override anyway | Asking for form and then ignoring the answer is worse than not asking.
For a number the framework is meant to compute | If the agent asks the founder for the market size, the framework has failed.
Which problem they are most excited about | Enthusiasm is not severity.
The founder to score severity | Severity comes from the people with the problem, not the person selling to them.

## Session

SESSION
F 03B Problem Definition · the working session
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
1 Problem Sources | Problems separated by source: founder · derived | problem.sources · 3.2
2 Definition Criteria | Each problem defined in the customer's words with severity evidence | problem.definitions · 3.2
3 Scoring & Shortlist | The scored shortlist, and the parked problems with why | problem.selected · 3.2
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
This framework writes to: Section 03 · Ideation, sub-section 3.2

## Decision Rules

DECISION RULES
Rule | Threshold | Action | Rationale
Product-noun strip | No problem survives containing platform, app, tool, dashboard, system, solution | Rewrite or discard | A product noun in a problem statement means the solution was chosen first.
Lack-of framing | "There is no X" is never a problem statement | Rewrite as the loss caused | The absence of your product is not a problem anyone has.
Five dimensions | ≥3 must hold | Exclude with reason below 3 | A problem hitting two dimensions is an annoyance with good PR.
Unknown = fail | unknown counts as does_not_hold at the gate | Exclude, and generate a validation question | Three unknowns is an unresearched problem, not a passing one.
Scalable type | workflow / identity / leakage | none → flag against outcome_ambition | Type is only a problem where the founder asked for venture scale.
Anti-fantasy | Four behaviours checked, or not_checked recorded | not_checked caps confidence at assumption | Four searches is the cheapest evidence in the system.
Thesis complete | All five parts | Block the statement without it | An unfillable thesis means there is no problem yet.
Statement length | ≤240 chars, ≤40 words target | Distil again | A long statement means the crux has not been found.
Severity axes | All five scored with basis | Block | A severity number without axes is an opinion.
Severity floor | Mean ≥5 | Exclude with reason | Below this it is not a venture problem at this scope.
WTP floor | Willingness to pay ≥4 | Exclude regardless of mean | A problem nobody funds is a feature. The suffering party and the budget holder must overlap.
Satisfaction ceiling | Alternative satisfaction ≥7 | Deprioritise regardless of severity | A severe problem people have made peace with is the commonest source of dead ventures.
Root cause distinct | Must differ from the statement | Block | An identical root cause means the analysis has not happened.
Evidence required | ≥1 source, or an explicit founder-hypothesis flag | Block | Prevents fabricated problems entering the widest cascade in the system.
Opportunity count | 3–8 per run | Block outside range | Under 3 means the search stopped early; over 8 means nothing was prioritised.
Opportunity evidence | Every opportunity has ≥1 dated source | Downgrade to assumption; never seed a derived problem from it silently | Unevidenced openings become fabricated problems.
Named segment | who_suffers sits in a segment named in Orientation | Block | Problems are found inside a defined segment, never in a market in general.
Selection cap | Max 5 selected, from max 12 identified | Enforce | Five problems is already an ambitious first venture. More is a portfolio.
Exclusion recorded | Every unselected problem carries a reason | Block the handoff without it | The exclusion list is what makes a later pivot cheap.
Kill condition | No problem clears all four gates | Return no_viable_problem and escalate | Better found here than after a Stage 4 build.

## Output Contract

OUTPUT CONTRACT
Field path | Type | Max | Confidence expected | Notes
problem.opportunities | array<opportunity> | 8 | indicative | Taken over from F_03A. Evidence and accessibility per entry. Seeds derived problems.
problem.statements | array<problem_object> | 12 | indicative | Includes excluded problems with reasons
problem.statements[].thesis | object | — | indicative | Five parts, all required
problem.statements[].quality_dimensions | object | — | per evidence | Five keys · ≥3 holds to pass
problem.statements[].scalable_type | enum | — | agent_inferred | workflow / identity / leakage / none
problem.statements[].anti_fantasy | object | — | external_source | Four behaviours, each with a source
problem.statements[].severity | object | — | indicative | Five axes, mean computed ‡
problem.statements[].cost_of_workaround | money | — | indicative | The addressable budget
problem.prioritization | array<{problem_id, rank, rationale}> | 12 | agent_inferred | Rationale required per entry
problem.selected_problems | array<problem_id> | 5 | indicative | ROOT FIELD #1 — widest cascade in the system
registers.assumptions | array | — | — | Every unevidenced severity, WTP or cost estimate
registers.gaps | array | — | — | Every unknown dimension and not_checked behaviour
DOWNSTREAM CONSUMERS
Consumer | Needs
concept.solutions | One solution set per selected problem, referencing problem_id and root_cause
concept.analogues | scalable_type — determines which markets are searched for transplantable solutions
validation.simulated.questionnaire | Every unknown dimension and every assumption-grade WTP becomes a question
product.requirements | Every requirement traces to a problem_id
commercial.pricing | cost_of_workaround anchors the value-based price ceiling
brand.messages | The statement, verbatim, as the core message input
investment.pitch_deck | Problem slide uses statements verbatim; anti_fantasy sources become the evidence line
assessment.scores.desirability | Market appetite scored against problem severity
ADDED FIELDS
Field path | Type | Max | Confidence expected | Notes
problem.statements[].source | enum | — | — | founder / derived
problem.statements[].derivation | string | — | agent_inferred | Derived problems only — which opportunity, segment or analysis item it came from
problem.statements[].derivation_basis | enum | — | — | opportunity / segment / analysis / knowledge_base
problem.statements[].who_suffers | string | — | indicative | A named role
problem.statements[].who_pays | string | — | indicative | A named role. Different from who_suffers is a check-3 failure.
problem.conclusion | object | — | indicative | See Conclusion sheet. Renders before the shortlist.

## Quality & Anti-Patterns

QUALITY BAR & ANTI-PATTERNS
PASS CRITERIA
1 | Every problem survives the product-noun strip test
2 | Every problem has ≥3 of the five dimensions holding, with evidence beside each
3 | Every problem is typed workflow / identity / leakage, or the mismatch with outcome_ambition is stated
4 | The anti-fantasy test is run on all four behaviours, with sources or an explicit not_checked
5 | Every selected problem has a complete five-part thesis
6 | Every statement is ≤240 chars, solution-free, and in the segment's own words
7 | All five severity axes scored with the basis stated
8 | Willingness to pay scored from evidence, or flagged as assumption for validation
9 | Satisfaction scored for every current alternative
10 | cost_of_workaround estimated where any basis exists, with the method disclosed
11 | Root cause distinct from the statement
12 | Maximum 5 selected, every unselected problem carrying an exclusion_reason
13 | 3–8 market opportunities, each with dated evidence and an accessibility note; every derived problem cites its source
ANTI-PATTERNS
Anti-pattern | Example | Why it fails
Idea in disguise | "SMEs have no unified platform for managing suppliers" | Names the product and works backwards. Fails the strip test.
Lack-of framing | "There is no good tool for X" | The absence of your product is not a problem anyone has.
Adjective pain | "This is a massive pain point for the industry" | Describes pain rather than evidencing it. No dimension can be marked from it.
Severity without axes | "High severity — 8/10" | An opinion with a number attached.
Skipping willingness to pay | Four axes scored, WTP left out | The axis that most often kills the venture, omitted because it is the hardest to evidence.
Budget-holder blindness | Scoring WTP from the sufferer's enthusiasm | The person in pain and the person with the budget are frequently different people.
Ignoring satisfaction | Severity 9, alternative satisfaction 8, selected anyway | Real pain, better solution, nobody switches. The commonest dead venture.
Cost of problem as market size | "$400M lost annually — that's our TAM" | What they lose is not what they will spend. Workaround cost is the addressable figure.
Unknowns treated as neutral | Three dimensions unknown, problem passed anyway | An unresearched problem carried into the widest cascade in the system.
Restated root cause | Statement and root_cause say the same thing | The analytical step was skipped.
Twelve selected | All identified problems carried forward | Selection is the work. Carrying everything relocates it to Stage 4.
Deleted exclusions | Failed problems removed from state | A pivot then costs a full re-run instead of a re-read.
Opportunity as restated challenge | 'The market lacks digital solutions' | Not an opening. Says nothing about accessibility, and seeds a product idea dressed as a problem.
Anti-pattern | Instead
Sub-section ends on a table or a score | Add the conclusion block
Conclusion summarises only what went well | Name the weakest input explicitly — a one-sided conclusion is marketing
Conclusion introduces a figure not shown above | Everything referenced must already appear in the sub-section
Conclusion written as bullets | Prose. A conclusion is an argument, not a list.