# F_05B_Product_Development

> **Round 2 · 16 December 2026.** Updated by the founding team from the prototype review (Framework and Agent Updates v1.3; Prototype Gap List v2.8); for Fouad's review. Governing product set: Product Story v3.9, Stage Anatomy v3.10, Roster and Orchestration v1.9, Entity and Data Model Brief v5.9, The Product Scope: Round One v5.5, My Product Decisions for the Extended Scope (16 December 2026).
> **Changed in this version:** adds a step map: each method step marked code, single call, agent or person (FC13; X22). the venture's deliverable is the Build Kit; the Build Guide is QuidQuo's own specification owned by the CTO; Mode A is the default (FC3).
> **Tracked regulatory questions** (Licence Decision Record and Register v1, routed to the Regulatory and Compliance workstream; nothing here changes until it rules): R-31.



## Overview

F_05B — PRODUCT DEVELOPMENT
Build › Product · Venture Development · venture file Section 09
IDENTITY
Attribute | Value
framework_id | F_05B_PRODUCT_DEV
Group | Section 09 · Product
Owner / mode | Build Agent · product_development
Writes to | product_build.ux · .prototype · .mvp · .status
Reads | product.* (F_04C2) · brand_assets.* · legal.compliance · financial.expenses.technology
Gate to enter | product (F_04C2) and brand_assets (F_05A) confirmed
Feeds | meta.business_stage advancement · assessment technology score · deck product slide · demo
F_05B produces a BUILD KIT. Whether the MVP is built inside QuidQuo (Mode B) or via an external LLM (Mode A) is a mode choice, not a change of scope. The kit is the deliverable either way.
Deliverable | Purpose | Advances stage to
UX | Define how it works before anything is built | —
Prototype | Demonstrate and test the concept · not usable by real customers | 3 — Prototype
MVP | A real user completes the core job end to end | 4 — MVP
THE STAGE GATE THIS MODE CONTROLS
meta.business_stage is a ROOT field, and this mode is the only one that can advance it from 2 to 3 or 4. The evidence tests in F_02 apply strictly:  · A prototype is demonstrable. A clickable mockup is a prototype; a static design is not. · An MVP is completable. A non-founder user must be able to finish the core job end to end.  An agent that marks status = mvp for a product no outsider has used has corrupted the stage classification, and with it the entire scoring rubric and every artifact appropriateness rule downstream.

## 1 The Two Outputs

F_05B produces a BUILD KIT. Whether the MVP is built inside QuidQuo (Mode B) or via an external LLM (Mode A) is a mode choice, not a change of scope. The kit is the deliverable either way.
UI/UX foundation, and the prototype on it
F_05B produces two outputs in every case — the UI/UX foundation and the prototype — and the Build Kit that carries them into an MVP. Where the MVP is built is the mode (sheet 5): Mode A hands the kit to the venture's own developer or tool and the MVP returns as an artifact to be checked; Mode B builds it inside QuidQuo. MVP scope is set in F_04C2 in both modes, and the six MVP checks (sheet 7) apply in both before meta.business_stage moves.
THE OUTPUTS
Output | What it is | Reads from
1 · UI/UX Foundation | The platform structure, every screen, the component set, the flows between them, and the UI guidelines | F_04C2 product design, and the brand visual language from F_05A
2 · Prototype | A working prototype: described, evidenced with screenshots, and downloadable as a single HTML file | The foundation above
THE INPUT IS F_04C2, NOT A BLANK PAGE
The product design in 6.2 already carries objectives, journeys, the features matrix with MoSCoW, MVP scope and preliminary architecture. F_05B reads that and creates. Where the design is incomplete, F_05B says so and stops rather than inventing the missing specification.
From F_04C2 | Used here for
Product objectives | What the foundation has to make possible
User journeys | The flows the screens connect
Features matrix, MoSCoW | Which screens exist, and which are deferred
MVP scope and threshold | What the prototype has to demonstrate
Preliminary architecture | The technical foundation the build assumes
UX direction | The principles the guidelines make concrete

## 2 UX Foundation

2 · UI/UX FOUNDATION
Structure, screens, components, flows, guidelines
Everything decided before code exists, and everything a builder needs after it. Built once, so the prototype and any later build both inherit it.
THE SEVEN ELEMENTS
Element | Contains | Detail level
Platform structure | Top-level areas, the navigation model, and how a user moves between them | Named areas, with what lives in each
Screen inventory | Every screen, its purpose, its states and its entry points | One row per screen, including empty, loading and error states
Component set | Every reusable component with its variants and validation rules | Inherited from the brand visual language, never redesigned here
Flows | Each journey as a screen-to-screen path, with its decision points | One diagram per journey from F_04C2
UI guidelines | Spacing, type scale, colour application, interaction and motion | Rules a builder can follow without asking a question
Responsive behaviour | What changes at each breakpoint | Per screen, not one global rule
Accessibility | Contrast, focus order, keyboard paths, reduced motion | Stated as requirements, not aspirations
RULES
Rule | Reason
The component set is inherited, never redesigned | Redesigning it produces a product that does not look like the brand.
Every screen carries its empty, loading and error states | The states nobody specifies are the states users see most.
Guidelines are rules, not principles | "Be consistent" cannot be built against. A type scale can.
Where F_04C2 is incomplete, stop and say so | Inventing the missing specification puts a design decision in the wrong framework.

## 3 Prototype

3 · PROTOTYPE
Described, evidenced, downloadable
The prototype is a creation, not a document about one. It is described so a reader knows what to click, evidenced with screenshots taken from the running artifact, and downloadable.
WHAT THE SECTION CARRIES
Output | Contains | Notes
Description | What the prototype covers, which flows are live, and the one question it answers | Plain language, read before opening it
Screenshots | One per key screen, captured from the running prototype | From the artifact itself, never a mockup redrawn to look better
Scope statement | What is real, what is stubbed, and what is absent | A prototype hiding its stubs misleads the person testing it
Download | The prototype as a single self-contained HTML file | Opens with no build step and no network. The founder owns it.
Test record | Who used it, what happened, and whether the question was answered | This is what advances the stage, not the artifact existing
STAGE ADVANCEMENT
A prototype advances the venture when a real user outside the founding team has used it and the question it was built to answer has an answer. Not when it is finished, demoed, or looks good.
RULES
Rule | Reason
Screenshots come from the running artifact | A redrawn screenshot is a mockup, and it will differ from what testers actually see.
Stubs are declared | An undeclared stub turns a test result into noise.
The download is self-contained | A prototype that needs a server is a prototype the founder cannot show.
One question per prototype | Two questions produce an artifact that answers neither well.

## 4 Prototype Types

4 · PROTOTYPE TYPES
What to build to answer which question
A prototype answers one question. Which kind you build follows from which question, and building the wrong kind is the most common waste at this stage.
Type | Answers | Build when | Do not use when
Riskiest Assumption Test (RAT) | The one thing that, if false, kills the venture | Before anything else. Always. | Never skip it
Wizard of Oz | Will people use it if it works | The value is in the outcome, not the automation | The automation IS the product
Concierge | Will people pay for the outcome, done by hand | Pre-product, with a real customer | You need volume to learn
Clickable | Can a user complete the core job | The flow is the uncertainty | The uncertainty is technical
Technical spike | Can this actually be built | The uncertainty is feasibility, not demand | Demand is unproven
RULES
Rule | Reason
Run the RAT first, always | Everything else assumes the venture is not already dead.
One question per prototype | Two questions produce an artifact that answers neither.
Wizard of Oz is a real prototype, not a shortcut | It answers the demand question faster and cheaper than building.
The evidence test advances the stage, not the artifact | A finished prototype nobody used advances nothing.

## 5 The Build Kit

5 · THE BUILD KIT
What is handed over, in either mode
The kit is the deliverable. Mode A hands it to an external LLM or a developer; Mode B builds against it inside QuidQuo. The contents do not change between modes — only who executes.
THE SIX PARTS
Part | Contains | Why it is in the kit
Context pack | The venture in one file: what it is, for whom, the rules that must hold | A fresh model knows nothing. This is what makes the first output usable.
Prompt pack | One prompt per screen or module, with acceptance criteria written as tests | A prompt without an acceptance criterion produces something nobody can check.
Architecture | Tool-neutral: data model, boundaries, and how it scales | Named as structure, never as a stack prescription.
Session and token discipline | How to work in bounded sessions without losing context or budget | The real constraint on LLM-built software is neither time nor skill.
Eval set | Test cases: input, and what a good output looks like | The only way to know a change made it worse.
Testing | Journeys to run, and the rule: show me it working, do not tell me it works | A demonstrated feature and a described one are different things.
STACK QUARANTINE
Where the kit names a stack, it is a REFERENCE COLUMN showing what QuidQuo itself used — never a prescription. The kit must remain usable by a founder building on a completely different stack, with a different model, in a different language.
MODE A AND MODE B
Mode A · external | Mode B · inside QuidQuo
Produces | The kit | The kit, then the artifact
Who executes | The founder, a developer, or another LLM | QuidQuo
Scope | Identical | Identical
Human gate | Approve the kit | Approve the kit, then approve deployment separately
RULES
Rule | Reason
The kit is the deliverable in both modes | Mode B contains Mode A. An artifact with no readable kit cannot be handed over.
No stack is prescribed | The moment the kit assumes a stack it stops being useful to most founders.
build_kit.* is written to state | So the control system can show it, version it and export it.

## 6 Build Kit

6 · BUILD KIT
The venture's deliverable is the Build Kit. (The Build Guide is QuidQuo's own build specification, maintained by the CTO, and is never a venture output.)
What a builder receives, in either mode
Both outputs are produced two ways. Mode A produces the Build Kit and stops, and is the default; Mode B produces the Build Kit and then builds inside QuidQuo, chosen per output. Mode B contains Mode A, because a build nobody can read is not reviewable and cannot be handed over.
Mode A · Build Kit and stop (default) | Mode B · build inside QuidQuo
Produces | Scope, architecture, component list, build prompts, acceptance tests | The Build Kit, then the artifact, deployed
Who builds | The founder, their developer, or another tool | The platform
Choose when | A team exists, or the stack is decided and outside our set | No build capability, or speed matters more than control
Human gate | Approve the Build Kit | Approve the Build Kit, then approve the deployment separately
Ends with | A guide the founder owns | A running artifact, plus the guide
WHAT THE GUIDE CONTAINS
Section | Contains
Scope | The features in, the threshold each satisfies, and what was cut
Architecture | Stack, data model, deployment target, third-party services
Component list | Every component, inherited from the brand system
Build prompts | One per screen, with acceptance criteria written as tests
Acceptance tests | What must be true before the build is accepted
RULES
Rule | Reason
The mode is chosen per output | A founder may want a guide for the foundation and a build for the prototype.
Mode B never skips the guide | An artifact nobody can read cannot be handed over.
The deployment approval is separate | Approving a plan is not approving a live system.
Either mode can stop after the guide | The guide is the deliverable. The build is optional.

## 7 MVP Checks

7 · MVP CHECKS
Six questions before anything is called an MVP
The traction map framing: a prototype validates the problem; an MVP proves people use it and pay. These six checks are what separate the two.
# | Check | Fails when
1 | Does a non-founder complete the core job unaided? | Someone has to walk them through it
2 | Is the core job the one the RAT validated? | The build drifted from what was tested
3 | Does it work in the real environment, not a demo one? | It works on a laptop, not at a dock
4 | Has someone used it twice? | First use is curiosity; second use is value
5 | Has anyone paid, or committed to pay? | Enthusiasm without a price is not demand
6 | Is what is stubbed declared? | An undeclared stub turns a test result into noise
RULES
Rule | Reason
All six, or it is a prototype | Calling a prototype an MVP moves the venture stage on a false reading, and the stage drives the whole score.
Check 5 is the one founders skip | It is also the one an investor asks first.

## Method

METHOD
Step | Action | Output | Rule
1 | Extend product.journeys into task flows per core feature. | ux.flows | Extend, do not rewrite.
2 | Define information architecture and navigation. | ux.information_architecture | Grouped from requirements.
3 | Wireframe every Must-have feature across required breakpoints. | ux.wireframes | Full coverage. Uncovered features are unbuildable.
4 | Specify empty, loading, and error states for every screen. | ux.states | This is where products feel broken.
5 | Inherit the component system from brand_assets. | ux.design_system | Do not redesign. Two systems means neither.
6 | Write the technical specification. | ux.technical_spec | Affordable within the technology budget.
7 | Check the data model against data protection requirements. | Compliance check | Before any build begins.
8 | Write build prompts, one per feature group, with out_of_scope. | prototype/mvp.build_prompts | Acceptance criteria written before generation.
9 | Generate the prototype covering the core value path only. | prototype.artifact | Clickable. Not the full feature set.
10 | Test with ≥5 non-founder participants matching the personas. | prototype.test_results | Observe completion. Do not ask about preference.
11 | Feed friction findings back into product.journeys and prioritization. | Upstream update | May trigger SOFT cascade.
12 | Generate the MVP against the Must-have set. | mvp.* | No feature additions during build.
13 | Implement all needs_build instrumentation. | mvp monitoring | Later instrumentation loses the first months permanently.
14 | Run technical validation across all six checks. | mvp.technical_validation | BLOCKING before launch.
15 | Prepare launch: onboarding, help content, support, rollback. | mvp.launch_prep | Onboarding must exist before traffic.
16 | Update meta.business_stage only if the evidence test is met. | meta.business_stage | Non-founder completion of the core job.
17 | Present: what was built, validation results, what was cut, stage status. | — | Lead with validation results.


## Step Map

STEP MAP · ROUND 2 (FOUNDATION_04, Agent Build Standard)
Each method step marked code (rules are enough, run deterministically), single call (one model call), agent (judgement over several steps) or person (a human gate). First classification by the founding team, for the CTO to confirm when the agent is built.
Step | Action | Runs as
1 | Extend product.journeys into task flows per core feature. | agent
2 | Define information architecture and navigation. | agent
3 | Wireframe every Must-have feature across required breakpoints. | agent
4 | Specify empty, loading, and error states for every screen. | agent
5 | Inherit the component system from brand_assets. | agent
6 | Write the technical specification. | single call
7 | Check the data model against data protection requirements. | code
8 | Write build prompts, one per feature group, with out_of_scope. | single call
9 | Generate the prototype covering the core value path only. | single call
10 | Test with ≥5 non-founder participants matching the personas. | agent
11 | Feed friction findings back into product.journeys and prioritization. | agent
12 | Generate the MVP against the Must-have set. | single call
13 | Implement all needs_build instrumentation. | agent
14 | Run technical validation across all six checks. | agent
15 | Prepare launch: onboarding, help content, support, rollback. | agent
16 | Update meta.business_stage only if the evidence test is met. | single call
17 | Present: what was built, validation results, what was cut, stage status. | single call

## Elicitation

ELICITATION
F_05B · Build agent · product build
PURPOSE
The build follows the specification from F_04C2. The founder is asked at scope boundaries and before anything ships.
PAUSE POINTS
After step | What the founder decides | The question asked | Options offered | If they choose otherwise
At scope | What is in the first release | This is the smallest build that tests the critical assumption. Cut anything, or add? | Accept · cut · add | Additions are priced in time and pushed to the model before being accepted.
Before release | Whether to ship | Here is what works and what does not. Ship, or hold? | Ship · hold | Known defects are recorded and visible rather than shipped silently.
RULES
Rule | Reason
The agent asks only what is the founder's to decide | Selection, scope, price, risk appetite and trade-offs are founder decisions. Anything the agent can determine from evidence, it determines.
One question per pause | A pause carrying three questions gets one answer and two silent defaults.
Every question states what it changes downstream | A founder cannot weigh a decision whose consequence is hidden from them.
Options are real, and the recommended one is named | Presenting a recommendation as a neutral menu is a way of avoiding responsibility for it.
A choice against the recommendation is recorded, not argued | Once. The reasoning is already written down. The founder may know something the evidence does not carry.
The agent does not advance past an unanswered pause | A default taken silently becomes an assumption nobody remembers making.
Every answer is written to state with who gave it and when | A decision without provenance is indistinguishable from a guess later.
The critical assumption is named and the build is scoped to test it | A first release that tests nothing is a demo.
NEVER ASKED
The agent must not ask | Because
Anything already in state | Re-asking signals the agent did not read the file, and invites an inconsistent second answer.
Anything a connected channel or uploaded document already answers | A fact from a source outranks a fact from memory.
A question whose answer the agent will override anyway | Asking for form and then ignoring the answer is worse than not asking.
For a number the framework is meant to compute | If the agent asks the founder for the market size, the framework has failed.
How long they think it will take | Estimation is the agent's job against the specification.

## Session

SESSION
F 05B Product Development · the working session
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
1 Scope | The release scope, traced to the critical assumption it tests | product_build.release_scope · 6.2
2 Build | Progress against the specification, with what is not working named | product_build.build_state · 6.2
3 Release | Known defects listed rather than shipped silently — FOUNDER APPROVES | product_build.releases · 6.2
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
This framework writes to: Section 09 · Product, sub-section 9.2, updated as the build progresses

## Decision Rules

DECISION RULES
Rule | Threshold | Action | Rationale
Wireframe coverage | Every Must-have feature wireframed | Block build | Uncovered features get built by guesswork.
State completeness | Empty, loading, error per screen | Block build | Where products feel broken.
Design system inheritance | Components from brand_assets | Block redesign | Two design systems means neither is followed.
Budget fit | Technical spec within technology budget | Re-scope | Unaffordable architecture stalls the build.
Data compliance | Data model checked before build | BLOCK | Retrofitting compliance is expensive and often impossible.
Prompt traceability | Every prompt names its feature IDs | Block untraceable prompts | Untraceable prompts build untraceable code.
out_of_scope mandatory | Present in every prompt | Block without it | AI tools expand scope by default.
Acceptance before generation | Criteria written first | Block otherwise | Otherwise the output defines the requirement.
Prototype scope | Core value path only | Cut back | Full-scope prototypes waste the speed advantage.
Test participants | ≥5, non-founder, persona-matched | Block stage advance | Wrong participants produce confident wrong answers.
Behaviour over preference | Observe completion, do not survey liking | Reject preference-only results | Stated preference is not behaviour.
MVP scope lock | Must-have set only, no additions during build | Reject additions | Scope creep during build is how MVPs never ship.
Instrumentation shipped | All needs_build metrics implemented | Block launch | First months of behaviour are lost permanently otherwise.
Technical validation | All six checks | BLOCK launch | Generated code is unreviewed code.
Onboarding precondition | Exists before launch | BLOCK launch | Traffic without activation converts attention into churn.
Stage honesty | Advance only on the evidence test | Do not advance otherwise | Corrupts scoring and artifact appropriateness downstream.

## Output Contract

OUTPUT CONTRACT
Field path | Type | Max | Confidence | Notes
product_build.ux.flows | array | — | — | Extends product.journeys
product_build.ux.information_architecture | object | — | —
product_build.ux.wireframes | array | — | — | Full Must-have coverage
product_build.ux.design_system | reference | — | — | INHERITED from brand_assets
product_build.ux.technical_spec | object | — | — | Budget-checked, compliance-checked
product_build.prototype.build_prompts | array | — | — | Versioned · out_of_scope mandatory
product_build.prototype.artifact | file_ref | — | — | Clickable
product_build.prototype.test_results | array | — | validated | ≥5 non-founder participants
product_build.mvp.scope | array | — | — | Must-have set, locked
product_build.mvp.build_prompts | array | — | — | Versioned
product_build.mvp.technical_validation | object | — | evidenced | BLOCKING · six checks
product_build.mvp.launch_prep | object | — | — | Onboarding mandatory
product_build.status | enum | — | evidenced | not_started / in_design / prototype / mvp_build / live
meta.business_stage | enum | — | evidenced | ROOT · advanced only on evidence test
BUILD KIT · ADDED v4.4
Field | Type | Count | Confidence | Notes
product_build.build_kit.context | object | 1 | stated | The context pack
product_build.build_kit.prompts | array | 1..n | stated | One per screen or module, with acceptance criteria
product_build.build_kit.architecture | object | 1 | stated | Tool-neutral. Stack named as reference only.
product_build.build_kit.evals | array | 1..n | stated | Test cases
product_build.build_kit.testing | object | 1 | stated | Journeys and the demonstration rule
product_build.build_kit.mode | enum | 1 | stated | A (external) or B (inside QuidQuo)

## Quality & Anti-Patterns

QUALITY BAR & ANTI-PATTERNS
PASS CRITERIA
1 | Every Must-have feature wireframed across required breakpoints
2 | Empty, loading, and error states specified per screen
3 | Component system inherited from brand_assets, not redesigned
4 | Technical spec within budget and data-protection compliant
5 | Every build prompt names feature IDs and includes out_of_scope
6 | Acceptance criteria written before generation
7 | Prototype limited to the core value path and clickable
8 | ≥5 non-founder, persona-matched test participants
9 | Testing observed completion rather than surveying preference
10 | Friction findings fed back upstream
11 | MVP scope locked to the Must-have set
12 | All needs_build instrumentation shipped with the MVP
13 | All six technical validation checks passed
14 | Onboarding, support, and rollback in place before launch
15 | business_stage advanced only where the evidence test is met
ANTI-PATTERNS
Anti-pattern | Example | Why it fails
Ship without validation | Launching generated code unreviewed | Security flaws and silent logic errors the founder does not know they carry.
Stage inflation | Marking status = mvp for an internal demo | Corrupts scoring, metrics, and artifact rules downstream.
Static prototype | Design mockups presented as a prototype | Cannot be tested. Answers none of the questions prototyping exists for.
Founder testing | Testing with the founder and two friends | Produces confident wrong answers.
Preference surveys | 'Did you like it?' | Stated preference does not predict behaviour.
Prompt without out_of_scope | Open-ended build instruction | AI tools expand scope and build things nobody asked for.
Monolithic prompt | One prompt for the whole product | Unreviewable output. Impossible to iterate.
Post-hoc acceptance | Deciding it worked after seeing the output | The output defines the requirement instead of meeting it.
Scope creep in build | Adding features during MVP generation | How MVPs never ship.
Deferred instrumentation | 'We'll add analytics after launch' | The first months of real behaviour are lost permanently.
No empty states | Screens designed only with ideal data | The product feels broken on day one for every new user.
Second design system | Components redesigned during UX | Two systems means neither is followed.
Launch without onboarding | Traffic to a product with no activation path | Converts attention into churn. Attention cannot be bought twice.
No rollback | First deployment with no revert path | A bad release becomes an outage instead of an inconvenience.