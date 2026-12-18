# 00_MASTER_GUIDE

> **Round 2 · 16 December 2026.** Updated by the founding team from the prototype review (Framework and Agent Updates v1.3; Prototype Gap List v2.8); for Fouad's review. Governing product set: Product Story v3.9, Stage Anatomy v3.10, Roster and Orchestration v1.9, Entity and Data Model Brief v5.9, The Product Scope: Round One v5.5, My Product Decisions for the Extended Scope (16 December 2026).
> **Changed in this version:** citations brought to the current product set (1) (FC9). counts corrected (46 frameworks; Build's 25 modes; 18 human gates under eight thresholds); the ten platform frameworks PL_01 to PL_10 and FOUNDATION_08 Rule Sets added; open decisions 5 (prices), 6 (what each plan holds), 7 (no trial), 9 and 12 closed; A7 and E6 superseded; E5 decided on one reliability scale (FC2, FC7, FC14, FC15, FC22).


## Start Here

MASTER GUIDE
What everything in this folder is, and how to use it
WHAT THIS IS
A written specification for an AI system that helps founders build their business — from first conversation through to being ready to raise money.  It is not software. It is the complete set of instructions the software will be built from: what each AI agent does, what it is allowed to decide, what good output looks like, and where it must stop and ask a human.
THE PROBLEM IT SOLVES
An AI that helps a founder build a business has to remember everything and stay consistent. If the founder changes their price in month six, the financial model, the pitch deck and the valuation are all now wrong — and nobody notices until an investor does.  Most of the design here exists to prevent exactly that: one shared record, strict rules about who can change what, and an automatic check on what breaks when something moves.
HOW A FOUNDER MOVES THROUGH IT
Point | What happens | What the founder gets
1 · Onboarding | A conversation to understand the person — their background, how they work, and what they want to build. Auto-filled from LinkedIn or a CV wherever possible. | A written summary of what we understood about them. No score.
2 · Assessment | Free at every stage, shaped to it: founder readiness for someone with no idea yet, up to the full assessment on the venture's own documents. Scored against a rubric that changes with how far along they are, by the same judge for free and paying users. | A detailed report on the state of their business, free of charge, and a preview of their team's first tasks.
2B · Team, kits & capacity | The findings turned into a recommendation of the team and kits, showing for each gap whether an agent, a kit or a person covers it. | A suggested tier and kits, with reasons — including why not a bigger one, and where agents would not help.
3 · Idea generation | Orientation sets where to start and the market boundary; problems defined, solutions designed, then tested against simulated customers (AI validation) and with real people (real-world validation). | A concept validated by real evidence, or an honest verdict that it isn't one.
4 · Business context | The full plan — market, business model, strategy, brand, product, pricing, growth, operations, legal, team, reporting, financials. | A complete, internally consistent business plan.
5 · Product development | Brand identity and assets, then product design through to a build scope. | A brand manual and a buildable product spec.
6 · Investment readiness | The venture is re-scored from scratch, then investor materials are produced — but only if the business can support them. Deal Flow then runs the raise; Deal Terms handles terms; Investor Relations takes over at the close. | Teaser, deck, memo, data room, valuation — or a list of what's blocking them.
WHAT MAKES IT DIFFERENT FROM A CHATBOT
1 | Agents don't talk to each other — they read and write one shared record. That's what makes the whole thing traceable and debuggable.
2 | Every number an investor might see is calculated by code, never written by an AI. AI models produce numbers that look right and don't add up.
3 | The system refuses. If a business isn't ready for a pitch deck, it says so and explains what's missing instead of producing a weak one.
4 | Nothing is regenerated silently. If a change makes six sections wrong, the founder is told before anything is rewritten.
WHERE TO GO NEXT
New to this | Read Key Concepts, then Document Index
Building it | Read Build Steps — it's the ordered process with the documents you need at each point
Changing something | Read How to Read → 'Where to edit'
Deciding what's left | Read Open Decisions

## Key Concepts

KEY CONCEPTS
Sixteen terms used throughout. Read this before anything else.
THE BUILDING BLOCKS
Term | What it means | Why it matters
Agent | An AI with one defined job, a fixed personality, and strict limits on what it's allowed to change. | Six of them. Each one is narrow on purpose — a general-purpose assistant drifts and can't be debugged.
Framework | A document that tells one agent how to do one job: the steps, the judgement calls, and what good output looks like. | There are 46: 36 venture frameworks (F_*) and 10 platform frameworks (PL_*) added in Round 2. This is where your expertise gets written down so the AI applies it consistently.
Mode | One job an agent can do. The Build Agent has 25 of them, one per framework, across nine sub-agents. | Keeps each task focused. The agent loads only the framework it needs, not all 46.
State | The single shared record of everything known about a venture. Every agent reads from it and writes to it. | This is the heart of the design. Agents never message each other — they update this instead.
Namespace | One section of that record. For example, everything about the market lives in one place, everything financial in another. | Only one agent can write to each section. Prevents two agents changing the same thing.
Field | One piece of information — a price, a customer count, a problem statement. | Every field carries extra information about itself. See the next block.
HOW INFORMATION IS TRACKED
Term | What it means | Example
Provenance | Where a piece of information came from. | "Revenue: 5.9M" — did that come from a bank statement, a spreadsheet, a pitch deck, or something the founder said in conversation?
Confidence | How sure we are that it's true, on a four-step scale: assumption → indicative → validated → evidenced. | A figure from an audited statement is evidenced. The same figure from a deck is an assumption until something confirms it.
Evidence rules | The minimum confidence a claim needs before it can appear in front of an investor. | You can't put a traction number in a pitch deck unless it's backed by real records.
Gap | Something we'd normally measure but had no data for. Recorded honestly rather than estimated. | A pre-launch business has no churn rate. That's a gap, not a bad score.
Stale | Information that was correct but is now out of date because something it depended on changed. | If the price changes, the revenue forecast becomes stale and has to be redone.
Conflicted | Two sources disagree and a human has to decide which is right. | The deck says 34 customers, the billing system says 19. Both can't be right.
HOW THINGS STAY CONSISTENT
Term | What it means | Why it matters
Root field | A piece of information that lots of other things depend on. | There are 12. Changing the price affects the whole financial model, the deck and the valuation. Changing the office address affects nothing.
Cascade | The automatic process of working out what breaks when something changes, and telling the founder before anything is rewritten. | This is what stops a deck quietly contradicting the financial model.
Contradiction | When later work proves something earlier was wrong — the reverse of a cascade. | The financial model shows the price is above what customers said they'd pay. That contradicts the pricing decision made earlier.
Gate | A condition that must be true before something is allowed to run. | You can't generate a pitch deck until the business scores high enough and has enough real evidence behind it.
TWO MORE YOU'LL SEE
Term | What it means | Why it matters
Deterministic engine | Ordinary code — not AI — that does all the arithmetic: financial models, scores, valuations, cap tables. | AI models generate numbers that look correct and don't add up. Every figure an investor sees is computed, not written.
Entitlement | Whether the founder's subscription includes a particular piece of work. | Checked before an agent runs. If it isn't included, the founder is told what it would produce — never given a weaker version.
HOW VENTURE DEVELOPMENT IS ORGANISED
Group | Contains | What it answers
Stage 3 · Ideation | Market targeting · Problem definition · Idea generation · Validation | What are we building, for whom, and is it worth building?
Stage 4 · Business Context | Four sub-groups, below | What is the business around it?
  › Market context | F_04A Market Assessment | What market is this, in full depth?
  › Strategic context | F_04B1 Business Model · F_04B2 Strategy | Who do we serve, what do we offer, how do we deliver it, and in what order?
  › Tactical context | Brand · Product · Commercial · Growth · Operations · Legal · Org & HR · BI | How does each part of the business actually work?
  › Financial context | F_04D Financial Plan | What do all of the above cost, earn and require in cash?
Stage 5 · Product & Brand Development | F_05A Brand Development · F_05B Product Development | What does it actually look like, and does the first version work?
The strategic context is where the business model and the strategy sit together, because neither is decidable without the other — a model with no sequencing is a description, and a sequence with no model is a wish list.
TWO NUMBERING SYSTEMS — DO NOT CONFLATE
System | Used for | Range
Build stages | The order frameworks are built and which agent owns them. Used in this guide and in FOUNDATION_04. | 1 · 2 · 2B · 3 · 4 · 5 · 6
Output sections | How the founder navigates finished work. Used in FOUNDATION_07 and in every rendered output. | 01–09
The mapping | Build stage 4 splits across output sections 04–07. Build stage 5 is output section 08. Build stage 6 is output section 09.
Why they differ | Build order follows dependency; output order follows how a founder reads. Forcing one to match the other would make one of them wrong.
ELICITATION — ADDED IN EDITION 02
What it is | Every framework now carries an Elicitation sheet: where it stops and asks the founder, the question asked, the options offered, and what happens if they choose otherwise.
Why it was added | The frameworks specified output but not conversation. An agent could produce a correct artifact while asking the founder nothing, or asking them everything. Neither is right.
The test | Could the agent answer this itself from evidence? If yes it must not ask. Ask only for selection, scope, price, risk appetite, trade-offs, a verdict, or something only the founder knows.
Gates vs pauses | A human gate halts the platform: FOUNDATION_04 lists 18, and every one sits under the eight absolute escalation thresholds of Roster and Orchestration v1.9 (money committed or charged, something leaving the platform, irreversibility, deal state, low confidence, two seniors disagreeing, two people in the team disagreeing, and a prior correction); a threshold reached mid-run pauses the run and asks. An elicitation pause is local to one framework step and there are roughly 60. See FOUNDATION_04, Elicitation Policy.
Where it lives | Sheet 5 of the template, positioned immediately after Method. Method says what the agent does; Elicitation says where it stops.
SESSION — ADDED IN EDITION 03
What it is | Every framework now carries a Session sheet: what each step drafts, how the draft is shown to the founder, and what it commits to the venture file on approval.
Why it was added | Elicitation said where the agent asks. It did not say how a conversation becomes a section of the venture file. Agents could hold a good discussion and produce nothing.
The loop | Agent drafts the full section, it opens in the right-hand panel marked DRAFT, the agent asks what it needs, the founder approves or amends, approval commits to the Venture Context.
Five states | draft, in_review, approved, stale, superseded. Only approved and stale appear in the Venture Context. See FOUNDATION_06, Artifact Lifecycle.
Modes | F_01, F_02 and F_02B now carry a Modes sheet for single venture versus portfolio. See FOUNDATION_01, Organisation Mode.
ASSESSMENT RUBRIC — RESTORED IN EDITION 04
The structure | Four dimensions, fourteen sub-pillars, 128 measures filtered by stage. Restored from the original Business Evaluation scoring system.
Why four, not five | Institutional context is already scored inside Feasibility as Regulations, Cultural fit and Market access. Team is already scored as People. A fifth dimension would double-count.
Impact is anchored to IMP and IRIS+ | IMP / IRIS+ / Theory of Change — a recognised external standard. The earlier "Contribution / Sustainability" pairing was internal coinage and collided with the Impact Management Project's technical use of "Contribution".
Durability, not Sustainability | Viability's longevity sub-pillar was renamed to remove the collision with the ESG reading of the same word.
Stage filtering | 31 measures at Idea stage, 90 at Corporate. The founder is never asked for 128.

## Document Index

DOCUMENT INDEX
Every file: what it is, and when you'd open it
FOUNDATION — the shared rules. Read these first.
File | What it is | Open it when | Edit?
FOUNDATION_01 Venture State Schema | The shared record every agent reads and writes. Defines every piece of information the system tracks about a venture — and, for each one, where it came from and how sure we are about it. | Designing your database, or deciding what an agent is allowed to change | Yes — source
FOUNDATION_02 Dependency Graph | What breaks when something changes. If a founder changes their price at the end, this says exactly which parts of the plan are now wrong and must be redone — and which contradictions run backwards. | Building the logic that keeps everything consistent | Yes — source
FOUNDATION_03 Conventions | The house rules every agent follows: how to record where information came from, how confident to be about it, what to do when the founder doesn't know something, and how to write output that's short and useful. | Writing any agent, or setting output format rules | Yes — source
FOUNDATION_04 Agent Contracts | Who does what. Aether plus nine seniors (with Build's and Assessment's sub-agents), each with a defined job, a list of what it may and may not change, when it must stop and escalate, and how it speaks. | Building any agent, or changing how one sounds | Yes — source of all personas
FOUNDATION_05 Framework Template | The template all framework documents follow — the eleven things each one has to specify. | Adding a new framework, or checking an existing one is complete | Yes — source
FOUNDATION_06 Output & Artifacts | The two things an agent produces: structured updates to the venture record, and downloadable documents. Defines every exportable document, what state it renders from, and the section pattern they all follow. | Building the export layer, or deciding what a founder can download | Yes — source
venture_state.skeleton.json | The same record as FOUNDATION_01, in machine-readable form. A starting point for your database. | Seeding the data layer | Yes — source
FRAMEWORKS — one per job the AI does
File | What it does | Agent | Platform stage
F_01 Founder Onboarding | Understands the founding team — background, how each person works, what they want, and how well they fit together. Seven sections, auto-filled where a CV or LinkedIn can supply it. | Identity | Onboarding
F_02 Venture Assessment | Reads their documents, recalculates their numbers from source, tests whether the team can be assessed at all, asks what's missing, then scores the business. | Assessment › Initial assessment | Venture Assessment
F_02B Team, Kits & Capacity | Turns the assessment into a recommendation of the team and kits on the plans (Team, Full team) — and, for each gap, whether an agent, a kit or a person covers it. Plans package the result; they never unlock. | Staffing | Purchase
F_03B Problem Definition | Works out which problems are real rather than product ideas in disguise, scores them on five dimensions and five severity axes, and selects the ones worth building around. | Build › Idea | Venture Development
F_03C Ideation | Generates a wide candidate set per problem — including solutions transplanted from other markets — scores them, selects one each, then checks they add up to one coherent business. | Build › Idea | Venture Development
F_03D AI Validation | Tests the concept against simulated customers and gives a simulated verdict that opens real-world validation. Never the gate. | Build › Idea | Venture Development
F_04A Market Assessment | Goes deeper on the market now that the concept is known — value chain, competitors, bottom-up sizing. | Build › Validation | Venture Development
F_04B1 Business Model | Downstream first: who is served and what they're offered. Then upstream: what's delivered, how, and why it's worth the price. Every decision carries its justification. | Build › Business model & strategy | Venture Development
F_04B2 Strategy | What gets built first, what gets deferred, and what has to be true before moving on. | Build › Business model & strategy | Venture Development
F_04C1 Brand Infrastructure | Names the venture where it has no name — options, scored and justified — then defines what the brand stands for, how it behaves, how it speaks, and which visual direction it takes. | Build › Brand | Venture Development
F_04C2 Product Design | Journeys first, then the structure they imply, then features, then the MVP: what it tests, how it's built, and the kill threshold set before anything exists. | Build › Product | Venture Development
F_04C3 Commercial Services | What's sold, how it's packaged, at what price, why that price, and whether each sale actually makes money. | Build › Tactical plan | Venture Development
F_04C4 Growth & Marketing | The go-to-market engine: which motion, which channel, the written conversion path, and the loops that compound rather than the campaigns that fade. | Build › Tactical plan | Venture Development
F_04C5 Operations | How the business actually runs day to day, and what could go wrong. | Build › Tactical plan | Venture Development
F_04C6 Legal | Company structure, where to incorporate, what needs protecting. A brief for a lawyer, not legal advice. | Build › Tactical plan | Venture Development
F_04C7 Org & HR | Who's needed, when, and whether the business can afford them. | Build › Tactical plan | Venture Development
F_04C8 Business Intelligence | What to measure, how to measure it, and what to do when the number moves. | Build › Setup | Venture Development
F_04D Financial Plan | The financial model — revenue, costs, cash, runway — plus the eleven metrics every venture must produce. Designed by AI, calculated by code. | Build › Financial plan + code | Venture Development
F_05A Brand Development | Turns the brand brief into actual assets — logo, colours, type, templates. | Build › Brand | Venture Development
F_05B Product Development | Turns the product spec into designs, a prototype, and a tested first version. | Build › Product | Venture Development
F_06E Venture Score | Re-scores the venture from scratch on the same rubric at investment readiness, reports what moved and why, and computes the gate every Investment readiness document depends on. Same judge; investors holding a Permission are told. RUNS FIRST. | Assessment › Venture score | Venture Assessment (standing read)
F_06F Fundraising Pipeline | The raise run as it behaves. Two Positions per deal, nine states, two flags, four closing milestones ending in funds received (confirmed by the recipient). Grants and meters Permissions; hands the holder to Investor Relations at the close. | Deal Flow | Capital Formation
F_06G Exit Strategy | Whether a credible exit exists, who the named acquirers are, and the preference waterfall. | Deal Terms | Capital Formation
F_07 The Performance read | The venture's live numbers from what Setup connected, one tab per function. Raises evidence quality, never the score. | Assessment › Venture Performance | Venture Assessment (standing read)
F_06A Investor Materials | Teaser, pitch deck and information memo — every claim tagged own material or public for the Seal — or a report explaining why they can't be produced yet. | Build › Investment readiness | Venture Development
F_06B Valuation | What the business might be worth, and what it does to founder ownership. | Build › Investment readiness + code | Venture Development
F_06C Data Room | The data room: navigation, evidence origin, gap analysis, the cap table as recorded, and the sections an Access Permission opens. Terms move to F_06H. | Build › Investment readiness | Venture Development
F_06D Fundraising Strategy | How much to raise, from whom, on what timeline, and in what order. Build owns it; Deal Flow runs it against real investors. | Build › Investment readiness | Venture Development
F_03O Orientation | What the case needs and where to start, from the assessment; the target market boundary (from F_03A); the module map and stale work. | Build › Idea | Venture Development
F_03K Knowledge Curation | The knowledge base: intake, what each document changed, reliability and provenance per figure, folder access per agent, gaps. | Build › Idea | Venture Development
F_04V Real-world Validation | Real interviews and the test plan; real beside simulated, real governs; the evidence tier; the founder's verdict. | Build › Validation | Venture Development
F_05C Business Setup & Integrations | Connects marketing, accounting and BI tools read-only so the data room stays current; what each feeds; refresh and staleness. | Build › Setup | Venture Development
F_06H Terms & Conversion | Term sheet analysis and benchmarks, the valuation offered against F_06B, ownership and conversion modelling, drafts from cleared templates. Not advice. | Deal Terms | Capital Formation
F_08 Market Intelligence | The standing watch: curated sources, items with a reason and citation, gatherings and mentions, learning from opens and mutes. | Market | Intelligence · Section 14
F_09 Investor Relations | Holdings as ownership events, the cap table, updates, requests, governance actions, compensating corrections, follow-ons back to Deal Flow. | Investor Relations | Investor Relations · Section 13
PL_01 to PL_10 | The platform frameworks: PL_01 Control Plane · PL_02 Daily Rhythm and Briefing · PL_03 Investors and Holders Outside the Platform · PL_04 The Seal · PL_05 Landing · PL_06 Direct Door and Reconvergence · PL_07 Relationship Records · PL_08 Capacity Metering and Plans · PL_09 Organisation Layer · PL_10 Agent Credentials and Ask-First Writes | Control Plane and Aether | Release 1
FOUNDATION_08 Rule Sets | The rule-sets the frameworks name (five shifts, anti-fantasy test, ten-second formula and the rest), written down in one place | Every framework that names one | —
F_10 Presence | Founder-released public copy under a Permission, evidence on record, contacts and outcomes; no raise promotion before legal review. | Presence | Across stages · Section 15
AGENTS — how each one behaves. Generated, don't edit.
File | What it is | Jobs it does
AGENT_Aether | The coordinator. Decides what happens next, checks the work, and manages the founder relationship. Writes no content itself. | Runs everything else
AGENT_Identity_Agent | Runs onboarding, for every founder on the team. Warm, curious, one question at a time. | 1
AGENT_Assessment_Agent | Scores the business at the depth its stage allows. Neutral, blind to plans. Computes the readiness gate and owns the gate table. Sub-agents: Initial assessment, Venture Performance, Venture score. | 3
AGENT_Staffing_Agent | Recommends the team, kits and capacity on the plans, and says for each gap whether an agent, a kit or a person covers it. Paid the same either way. | 1
AGENT_Build_Agent | Builds the venture with the founder through nine sub-agents: Idea, Validation, Business model & strategy, Tactical plan, Financial plan, Brand, Product, Setup, Investment readiness. | 22
AGENT_Deal_Flow_Agent | Holds the deal from first contact to the close: states, movements, milestones, one-to-one messages and the Permissions granted in a deal. Proposes and drafts; a person confirms and sends. | 1
AGENT_Deal_Terms_Agent | Owns what is agreed: term sheet, benchmarks, ownership modelling, conversion, exit and the preference waterfall. Escalates every proposal. | 2
AGENT_Investor_Relations_Agent | Runs relationships after the close: holdings, the cap table, updates, information requests. Talks only to holders. | 1
AGENT_Presence_Agent | The venture's public voice to everyone who does not hold yet. Claims link to the record. | 1
AGENT_Market_Agent | The standing watch: sources, mentions and events relevant to the venture. | 1
BUILD — tools and generated output
File | What it is | Edit?
build/config/packages.json | The plans (Team, Full team, Organisation), each senior's price, kits, the credit pool and founding-member rules (specified in PL_08). | Yes — source
build/convert.py | Turns the framework spreadsheets into files the AI can actually load. | Yes — it's the tool
build/build_agent_prompts.py | Turns FOUNDATION_04 into the agent and sub-agent files (ten agents, twelve sub-agents). | Yes — it's the tool
build/prompts/ | What each agent actually reads when it runs. Generated. | No
build/config/F_*.json | Lookup data the code uses — scoring tables, thresholds, field lists. Never loaded by the AI. | No
build/manifest.json | An index of everything, with sizes. | No

## How to Read

HOW TO READ A FRAMEWORK
All 46 follow the same structure, each now with a step map (code, single call or agent) and a requirement document: Overview, domain sheets, Method, Elicitation, Session, Decision Rules, Output Contract, Quality & Anti-Patterns
WHAT A FRAMEWORK DOCUMENT IS
A set of instructions for one job the AI does. It tells the agent what to produce, the steps to follow, the judgement calls it's allowed to make, and what a good result looks like.  Think of it as the brief you'd give an experienced consultant — except it has to be precise enough that software can follow it.
READ THE SHEETS IN THIS ORDER
# | Sheet | What's in it | Read it when
1 | Overview | What this job is for, what information it needs before it can start, and what it produces. | Always first — it's the summary
2 | Domain sheets | The actual subject matter. Different in every framework — pricing rules, scoring tables, question banks. | To understand the content itself
3 | Method | The numbered steps the agent follows, in order. | To understand what happens and in what sequence
4 | Decision Rules | The judgement calls and the thresholds. "Do this if X, stop if Y." | TO CHANGE HOW THE AI BEHAVES — this is the main edit surface
5 | Output Contract | Exactly what gets written into the shared record, and the maximum size of each list. | When writing the code that stores results
6 | Quality & Anti-Patterns | A checklist of what has to be true for the output to pass, and a list of common ways it goes wrong. | To check output, or to understand the failure modes
WHAT EACH COLUMN USUALLY MEANS
Sheet | Columns | How to read a row
Method | Step · Action · Output · Rule | One row is one step. 'Rule' is the constraint the agent must respect while doing it.
Decision Rules | Rule · Threshold · Action · Rationale | Change the Threshold to change behaviour. Rationale explains why the current number was chosen.
Output Contract | Field path · Type · Max · Confidence · Notes | 'Field path' maps to the shared record. 'Max' is the size limit on a list.
Quality | Green block = must be true · Red block = common mistakes | The green list is a pass/fail check. The red list is what to watch for.
WHY MOST FRAMEWORKS HAVE NO PERSONALITY SHEET
Personality belongs to the agent, not to the job. The Build Agent does 18 different jobs but sounds the same in all of them.  So its personality is written once, in FOUNDATION_04, and appears in the /agents/ folder. Writing it into 18 separate documents would guarantee they drift apart.
WHERE TO EDIT
To change… | Open… | Then…
How the AI decides something | That framework → Decision Rules | re-run convert.py
What the AI records | That framework → Output Contract | re-run convert.py
How the business is scored | F_02 → Weights & Thresholds | re-run convert.py
How an agent sounds | FOUNDATION_04 → Personas | re-run build_agent_prompts.py
Subscription tiers or pricing | build/config/packages.json | nothing — read at runtime
What information is tracked | FOUNDATION_01 and FOUNDATION_02 | update the skeleton JSON

## Legend

LEGEND
Colours and symbols used throughout
COLOURS
Colour | Meaning
Navy bar | Sheet title
Slate bar | Column headers
Pale blue band | A section heading inside a sheet
Amber | Important — or a decision you need to make
Red / pink | Critical — a hard stop, or something that must never happen
Green | Something that must be true, or a positive state
Grey | A totals row
SYMBOLS
Symbol | Meaning
† | This piece of information affects many others. Changing it triggers a chain of updates.
‡ | Calculated by code, never written by the AI.
● | This measure applies at that stage of the business (scoring tables only).
ENGINE | Produced by code rather than by an agent.
GATE | A condition that must be true before something runs.
BLOCK / HARD STOP | The agent cannot continue until this is resolved.
REFERENCE | A pointer to information stored elsewhere — never a copy of it.

## Build Steps

BUILDING IT
The order to build in, and which document you need at each point
BEFORE ANY CODE — decisions only you can make
# | Do this | Where | Why it comes first
0.1 | Decide: one venture per founder, or several? | FOUNDATION_01 → Namespace Map | It changes the shape of the whole database. Everything else assumes an answer.
0.2 | Set the scoring weights | F_02 → Weights & Thresholds | Mine are reasonable placeholders. Every score depends on them.
0.3 | Write your own rules — 10 to 15 opinionated statements | Any framework → Decision Rules | This is what makes the AI yours rather than generic. See Open Decisions.
0.4 | Set your prices | build/config/packages.json | The Staffing agent can't discuss cost without them.
PHASE 1 — the memory
# | Do this | Where | Done when
1.1 | Build the shared record — every field carrying where it came from and how sure you are. | FOUNDATION_01 + skeleton JSON | You can save a value and read back its full history
1.2 | Build the status system — draft, confirmed, locked, stale, conflicted. | FOUNDATION_03 → Status & Naming | A locked field rejects an agent trying to overwrite it
1.3 | Turn the dependency tables into a machine-readable map of what affects what. | FOUNDATION_02 → Downward Edges | You can ask 'what breaks if I change this?' and get an answer
1.4 | Build the change process — work out the damage, tell the founder, then rewrite. | FOUNDATION_02 → Change Protocol | Changing a price marks exactly the right things stale, and nothing else
PHASE 2 — the calculator (code, not AI)
# | Do this | Where | Done when
2.1 | Build the scoring calculator. | F_02 → Scoring Matrix + Weights | The same scoring can be called at assessment and again later
2.2 | Build the financial model calculator. | F_04D → Deterministic Boundary | No AI produces a number anywhere in the financial model
2.3 | Build the ownership and dilution maths. | F_04C6 · F_06B | You can model what a founder owns after a raise, and after an exit
2.4 | Build the valuation calculator. | F_06B | It refuses to value a business that's too early, and always gives a range
PHASE 3 — turn the spreadsheets into AI instructions
# | Do this | Where | Done when
3.1 | Run the framework converter. | build/convert.py | Every framework compiles with no errors and is paired to an agent or sub-agent
3.2 | Run the agent converter. | build/build_agent_prompts.py | Ten agent files and twelve sub-agent files produced from FOUNDATION_04
3.3 | Decide what an agent loads when it runs. | FOUNDATION_04 → Aether Orchestration | One task loads a few thousand words, not the entire venture record
PHASE 4 — the agents, in this order
# | Build this | Where | Why this order
4.1 | Aether — the coordinator | FOUNDATION_04 · AGENT_Aether | Nothing runs without it. Build it first even though it produces no content.
4.2 | Identity — onboarding | F_01 · AGENT_Identity_Agent | Produces the constraints everything downstream filters on.
4.3 | Assessment | F_02 · AGENT_Assessment_Agent | Produces the picture of the business everything else builds from.
4.4 | Staffing — tier, kits & capacity | F_02B · packages.json | This is where revenue starts.
4.5 | Build › Idea — the five frameworks | F_03O · F_03K · F_03B · F_03C · F_03D · AGENT_Build_Agent | Test one sub-agent across its five frameworks before adding the others. F_03A is retired.
4.6 | Build › Validation, Business model & strategy, Financial plan | F_04A · F_04V · F_04B1 · F_04B2 · F_04D | These four depend on each other heavily. Build them together.
4.7 | Build agent — the eight specialist areas | F_04C1–C8 | Independent of each other, so they can be built in parallel.
4.8 | Build agent — brand and product (2 jobs) | F_05A · F_05B | Needs everything above to be finished first.
4.9 | Build › Investment readiness | F_06E (Assessment) first, then F_06A–D | Consumes everything. Build last of the Build work.
4.10 | Deal Flow and Deal Terms | F_06F · F_06H · F_06G · AGENT_Deal_Flow_Agent · AGENT_Deal_Terms_Agent | The raise and what is agreed. Needs the materials and the data room first.
4.11 | Investor Relations, Presence, Market | F_09 · F_10 · F_08 | After the first close, the public voice, and the standing watch.
PHASE 5 — testing
# | Do this | Looking for
5.1 | Run one real business all the way through | It gets from onboarding to investor materials without you intervening
5.2 | Change a price near the end | The right things go stale, and the founder sees the damage list before anything is rewritten
5.3 | Ask for a pitch deck on a weak business | You get a report explaining what's missing, not a weak deck
5.4 | Run the assessment for a free user and a paying one | Identical scores. The free version is not softened.
THE FOUR TESTS THAT MATTER MOST
If these four pass, the system works. If any fails, the design isn't being honoured:    1. A late change shows its full damage BEFORE anything is rewritten   2. No number an investor sees was written by an AI   3. The system refuses rather than producing a weak pitch deck   4. The free assessment is identical to the paid one

## What to Edit

WHAT TO EDIT, WHAT NOT TO
Some files are written by hand. Others are produced automatically and get overwritten.
THE TWO CONVERTERS
The spreadsheets are for humans. The AI can't read them directly — it needs plain text instructions.  Two small programs do that conversion. You edit the spreadsheet, run the program, and it produces the files the AI actually uses. If you edit the produced files instead, your changes disappear the next time anyone runs the converter.
You edit this | Run this | It produces | Re-run when
The framework spreadsheets | build/convert.py | The instruction files each agent loads, plus lookup data for the code | Any framework spreadsheet changes
FOUNDATION_04 → Personas sheet | build/build_agent_prompts.py | The agent and sub-agent files in /agents/, plus their instruction files | Any agent's personality or scope changes
NO CONVERSION NEEDED
build/config/packages.json | Subscription tiers and prices. The system reads this directly while running, so changes take effect immediately.
venture_state.skeleton.json | The shape of the venture record. Used once, to set up your database.
QUICK CHECK — is this file mine to edit?
If it's in… | Then…
Excel/<agent>/ and Excel/<agent>/<sub-agent>/ — F_* files | EDIT — these are the framework spreadsheets
Excel/00_Guide_and_Foundation/ | EDIT — the Master Guide and the foundation documents
AGENT_* files in each agent folder | DON'T — produced from FOUNDATION_04 by build_agent_prompts.py
/build/ and ends in .py | EDIT — these are the converters themselves
/build/config/packages.json | EDIT — tiers and prices
/build/prompts/ or /build/config/F_*.json | DON'T — produced by the converter
md/ (mirrors Excel/) | DON'T — a plain-text copy of every workbook, regenerated from Excel/ for reading and search
WHY THE SPLIT EXISTS
Most of what's in these spreadsheets should never be shown to an AI. A table of 96 scoring measures is reference data — code looks it up faster and more accurately than an AI reading it.  So the converter separates the two. Judgement (the method, the rules, the mistakes to avoid) becomes instructions the AI reads. Reference data (tables, weights, field lists) becomes lookup files the code uses. Each task costs the AI roughly four thousand words of instruction, with a similar amount of reference data sitting behind it that never costs anything.

## Open Decisions

OPEN DECISIONS
Working defaults are in place. These are yours to confirm or change.
# | Decision | Currently | Change it in | Blocks
1 | One venture per founder, or a portfolio? | One venture | FOUNDATION_01 → Namespace Map | The database design — answer before building it
2 | The scoring weights | My defaults, varying by stage | F_02 → Weights & Thresholds | Nothing — but every score depends on them, and F_06E re-uses them unchanged
3 | Your own rules — the opinionated thresholds | My defaults throughout | Each framework → Decision Rules | Nothing — but this is what makes it yours
4 | How much real customer evidence is required | Tier 2: 5 real conversations; tier 3: 10, every segment covered and the riskiest assumption passed — confirmed | F_04V Real-world Validation (planned) | Decided
5 | Prices | Decided 16 December 2026: Team from $79, Full team $499, Organisation 30% to 50% off per venture, governance $299, pilot $3,000, kits $29, overflow $0.10 a credit; each senior's price working | build/config/packages.json · PL_08 | Decided
6 | What's in each plan | Decided: Team staffs the seniors Staffing recommends; Full team staffs all nine with stronger working models; plans may unlock capability, never the judgement or the protections | F_02B · PL_08 | Decided
7 | Free trial mechanics | Decided: no trial. The free assessment is the way in; closed-beta members complete a real checkout with the founding-member credit | PL_08 | Decided
8 | How often a free user can re-assess | Never free — one free assessment per venture; reassessment comes with a staffed team (The Product Scope: Round One v5.5) | build/config/packages.json | Nothing
9 | How individual modules are sold | Decided: they are not. A senior is staffed whole on Team | F_02B | Decided
10 | Co-founder invitation flow — email, link, or in-app? | Assumed email invite | F_01 → 0 · Founding Team | Direct capture of co-founders. Proxy and document capture work without it.
11 | Whether a proxy-captured co-founder blocks anything | No — recorded as a gap, never blocking | F_02 → Founder Sufficiency | Nothing
12 | The readiness gate thresholds | One gate table, owned by F_06E (sheet 0); every investor-facing output points to it | F_06E → 0 The Gate Table | Decided
13 | Which documents are exportable from the free assessment | Assessment report only | FOUNDATION_06 → Export Gates · packages.json | The export layer
14 | Whether founders can edit exported documents and re-import | No — exports are one-way renders | FOUNDATION_06 → Rendering Rules | Nothing, but it is the question founders ask first
RECORDED · OCTOBER 2026 ALIGNMENT  (Asset Alignment Review Pack)
# | Item | Recorded as | Where | Status
A1 | Roster names | Staffing (was Advisor) and Deal Flow (was Readiness). No Market agent: research stays in Build (F_04A); the standing watch is out of the first build. | FOUNDATION_04 · AGENT_* · packages.json | Decided
A2 | Four dimensions or five | Four. Institutional context stays inside Feasibility, as built. | F_02 sheet 5 · FOUNDATION_01 | Unchanged — product docs to follow
A3 | Entity model | principal / venture is today's model; Party / Membership is the named extension path, triggered by the first investor or expert account. | FOUNDATION_01 → Organisation Mode | Default taken — confirm
A4 | Kits or tiers | Both, one vocabulary: tier is the container, kits (context, capability) equip a senior inside it, capacity is the meter. Kit catalogue open. | F_02B sheet 4 · packages.json | Default taken — confirm
A5 | The gated Finding | In scope. Two outputs, evidence gate, provenance, generic no-document path, interactive intake. The Phase 1 layer renamed assessment.analysis. | F_02 sheets 11–12 · FOUNDATION_01/02/06 | Specified — latency/cost estimate open
A6 | Deal states | Passed restored beside Withdrawn. Stalled and On hold are flags, never states. Nine states. | F_06F sheets 1–2 | Default taken — confirm
A7 | Two doors | Superseded in Round 2: both doors ship in Release 1; the direct door switches on for closed-beta users once reconvergence passes its evaluation (PL_06). | FOUNDATION_04 → Two Doors · PL_06 | Decided
B1 | Build approach | Decided: F_05B Build Kit, Mode A (external) or Mode B (inside QuidQuo), per output. | F_05B sheets 1, 5 | Decided
C1–C3 | Framework consistency | Stage-ladder measure counts = Sheet 6 (31/37/42/47/60/64/68/90). F_05B states the MVP is built via Mode A or B. Section headers and sub-section numbers follow FOUNDATION_07 v4.4. | F_02 sheet 10 · F_05B · F_04A/B · F_06* | Fixed
D1 | Onboarding improvement permission | Asked once at onboarding, optional, off by default, per venture, withdrawable, checked by every improvement pipeline. | F_01 sheet 12 · FOUNDATION_01 | Specified — counsel to confirm basis
THE ONE WORTH DOING FIRST
Number 3 — your own rules.  Throughout these frameworks there are thresholds: how bad a problem has to be before it's worth solving, how much a customer can be worth relative to what they cost to win, how much runway a phase needs, what score a candidate idea has to clear.  They're reasonable, but they're mine. Ten to fifteen statements in your own words — "we don't move past idea generation without five real customer conversations," "a problem where customers already have a decent alternative isn't worth solving" — is the difference between this and a generic accelerator running on software.
DEC | December 2026 update | Recorded as | Where | Status
E1 | Roster | Aether plus nine seniors on the founder side: Identity, Assessment, Staffing, Build, Deal Flow, Deal Terms, Investor Relations, Presence, Market. Build and Assessment have sub-agents. Supersedes A1. | FOUNDATION_04 | Decided
E2 | Entity model | Party and Membership are the Release 1 model; a venture can exist in formation. Supersedes A3. | FOUNDATION_01 · F_01 | Decided
E3 | Commercial vocabulary | Plan · senior · kit · capacity, under three pricing rules (Round 2). Matchmaking and secondaries as flat-fee kits. | F_02B · PL_08 · packages.json | Decided, prices set
E4 | Idea and validation | AI validation (F_03D) gives a simulated verdict; real-world validation (F_04V) governs the evidence tier. F_03A retires. | F_03B–D · F_04A · F_04V | Decided
E5 | 'Verified' | Retired as a grade. One reliability scale everywhere, F_03K's: primary, supported, interview, estimated, gap. "Verified" stays only on the Seal check page and in the verified-email link. | All frameworks | Decided (Round 2)
E6 | Investors and the founder's Aether | Reversed 12 December 2026: no Aether for investors and no agent answers an outside investor; they ask the founder through the verified-email link (PL_03). | F_06F sheet 6 · PL_03 | Decided
E7 | Product's three parts (prototype note) | Frameworks unchanged: F_04C2 and F_05B keep their structure. | F_04C2 · F_05B | Decided
E8 | Venture-file sections for the new seniors | Section 13 Investor Relations (F_09), 14 Market Intelligence (F_08), 15 Presence (F_10). | FOUNDATION_07 | Decided
E9 | F_03A Market Targeting | Retired. Content now in F_03O (boundary), F_03B (opportunities), F_03C (comparables), F_04A (segment counts), F_03K (source reliability). Archived in carry/retired. | — | Done