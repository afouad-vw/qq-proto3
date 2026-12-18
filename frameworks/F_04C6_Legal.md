# F_04C6_Legal

> **Round 2 · 16 December 2026.** Updated by the founding team from the prototype review (Framework and Agent Updates v1.3; Prototype Gap List v2.8); for Fouad's review. Governing product set: Product Story v3.9, Stage Anatomy v3.10, Roster and Orchestration v1.9, Entity and Data Model Brief v5.9, The Product Scope: Round One v5.5, My Product Decisions for the Extended Scope (16 December 2026).
> **Changed in this version:** Egyptian entity forms (S.A.E., LLC, one-person company) and the usual holding routes (ADGM, DIFC, Cayman) added as a brief for counsel; the PDPL's consent rule for direct marketing (FC19). adds a step map: each method step marked code, single call, agent or person (FC13; X22). venture-specific "EDA position" line removed (FC3).
> **One model (FC1).** The Method, Decision Rules and Output Contract govern this framework. Where a domain sheet differs from them, they apply, and the sheet is rewritten to them in one namespace when the workbook is next regenerated.



## Overview

F_04C6 — LEGAL STRUCTURE
Build › Tactical plan · Venture Development · venture file Section 06
PURPOSE AND LIMIT
Define the legal structure the venture needs: how many entities, of what type, in which jurisdiction, what it must comply with, what it must protect, and what agreements must exist. THIS IS NOT LEGAL ADVICE. It produces a structured brief a qualified lawyer works from, and identifies what is blocking.
This framework does | This framework does not
Identify the structural options and the criteria for choosing | Recommend a specific jurisdiction as advice
State what compliance obligations apply to this business | Confirm compliance status
List what must be protected and in what order | File anything
Specify which agreements are required and what each must cover | Draft an agreement
Sequence the work and identify what blocks what | Replace a qualified lawyer in the operating jurisdiction
SHEET GUIDE
Sheet | Covers
1 Entity Structure | How many entities, and the logic behind the structure.
2 Entity Type | The type options and what determines the choice.
3 Named Instruments | The same instruments F_02 scores, named identically
4 Jurisdiction | Every candidate jurisdiction assessed against the same Nine criteria.
5 Legal Compliance | What this business must comply with, and what that requires.
6 Protection | What must be protected, how, and in what order.
7 Agreements | Every agreement the business needs, and what each must cover.
8 Sequence & Blocking | What must happen in what order, and what is currently blocked.
Conclusion | Summary
Method | Order of work
Elicitation | Where the founder is asked
Session | The working loop and what each step commits
Decision Rules | How judgements are made
Output Contract | Fields written to state
Quality & Anti-Patterns | What failure looks like
December 2026 update: how the cap table moves at the first close.
CAP TABLE AFTER THE FIRST CLOSE
Rule | Means
Formation cap table | legal.cap_table is the formation cap table, owned here, until the first close.
After the first close | Holdings (Investor Relations) become the cap table, built from ownership events; legal.cap_table reads from holdings.* rather than being edited here.
Terms | Term sheets, conversion of agreements and notes, and ownership modelling are Deal Terms' (F_06H).

## 1 Entity Structure

1 · NUMBER OF ENTITIES
How many entities, and the logic behind the structure.
OPTIONS
Structure | Means | Typically suits
Single entity | One company holding everything | Early stage, one market, one business line, limited risk segregation need
Holding — subsidiary | A parent holding one or more operating companies | Multiple markets or business lines, risk segregation, planned partial exits
SPV | A separate vehicle for a specific asset, project or investor group | Project finance, asset isolation, co-investment
Hybrid | A combination of the above | Complex operations across jurisdictions or business models
SELECTION GUIDELINES
Guideline | Question to answer
Business alignment | Does the structure match how the business actually operates?
Risk mitigation | What risk is being segregated, and is it material enough to justify the cost?
Operational efficiency | What does each additional entity cost in administration, filings and accounting?
Tax efficiency | Is there a real tax consequence, or is this structure copied from a different context?
Scalability and flexibility | Can this structure absorb the growth plan without being rebuilt?
PREREQUISITES
Prerequisite | Read from
Business model and strategy | model.* · strategy.*
Core business operations | operations.functions
Available resources | principal.derived.constraint_set · financial.capital
Industry requirements | market.behaviour — regulatory entries
Growth plan | strategy.phases
A structure more complex than the business justifies is the most common and most expensive error at this stage. Each additional entity carries incorporation cost, annual filing cost, accounting cost and management time, every year, forever.

## 2 Entity Type

2 · TYPE OF ENTITY
The type options and what determines the choice.
OPTIONS
Type | Liability | Typical considerations
Sole proprietorship | Unlimited personal | Simplest and cheapest. Unsuitable where investment or material liability exists.
Partnership | Varies by form | Suits professional practices. Partner liability and exit terms need care.
Limited liability company (LLC) | Limited | The common default for an operating business. Check investor familiarity in the jurisdiction.
Corporation (C-Corp or S-Corp) | Limited | Suits equity investment and option pools. Higher administrative burden.
Special purpose vehicle (SPV) | Limited, ring-fenced | For a specific asset, project or investor group
Non-profit | Limited | Where the purpose and funding model are non-commercial
EGYPT AND THE REGION
Form or route | Typical considerations
Joint stock company (S.A.E.) | The Egyptian form that issues shares to outside investors and option pools; higher capital and governance requirements
Limited liability company (Egypt) | The common operating form; transferring quotas to investors is slower than issuing shares
One-person company | For a single founder; converts before outside investment
Holding routes (ADGM, DIFC, Cayman) | A holding company above the Egyptian operating company, chosen when investors expect familiar common-law terms; adds cost and needs tax and transfer-pricing advice
Every choice here is a brief for counsel, never legal advice; the form and route are confirmed by counsel before the founders' agreement.
WHAT DETERMINES THE CHOICE
Factor | Why it matters
Whether equity investment is planned | Some forms cannot cleanly issue shares or options
Number and type of shareholders | Founders, employees, investors — each needs to be accommodated
Liability exposure of the operations | What the business could be sued for, and who would be exposed
Local investor familiarity | An unfamiliar form adds friction to every raise
Administrative burden versus capacity | A form requiring a board and formal filings costs founder time
Ability to convert later | What it costs to change form once there are shareholders

## 3 Named Instruments

3 · NAMED INSTRUMENTS
The same instruments F_02 scores, named identically
F_04C6 previously said "the named data-privacy instruments (PDPL lawful basis, PDPC processing licence, cross-border transfer basis)" where F_02 scores named instruments. A diligence reader comparing the two would find the Legal framework vaguer than the score that depends on it. These are the same instruments, named identically, at the structure and IP level F_04C6 owns. Operational detail for non-user data subjects lives in F_06F sheet 5.
Instrument | What F_04C6 establishes | Scored in | Operational detail
PDPL lawful basis | Which basis applies per data-subject class, and the balancing record where legitimate interest is used | F_02 › Feasibility › Regulations | F_06F sheet 5, for investors and third parties
PDPC processing licence | Whether the entity holds it, and the application state if not. A prerequisite, not a task. | F_02 › Regulations | F_06F sheet 5
Direct marketing consent (PDPL) | Electronic direct marketing to a person needs their prior consent, a clear sender identity and an easy opt-out. Recorded per contact. | F_04C4 | Regulatory and Compliance workstream to confirm the wording
Cross-border transfer basis | The recorded basis wherever data leaves Egypt, per destination | F_02 › Regulations | F_06F sheet 5
EU AI Act exposure | Whether any EU user or deployment brings the venture in scope, and at which risk tier | F_02 › Regulations | —
ESG-disclosure readiness | Readiness against FRA and ISSB, as a compliance question rather than an impact one | F_02 › Regulations | —
Licensing and authorisation | Sector licence status, and the activity classification that decides whether one is required | F_02 › Regulations, and the regulated-sector ceiling | —
RULES
Rule | Reason
Name the instrument, never the category | "Data privacy laws" cannot be checked. "PDPL lawful basis, recorded" can.
Where F_06F owns the detail, point at it | One home per fact. F_04C6 establishes the position; F_06F runs it for non-users.
A verified absence is stated as such | Absent-and-checked is a stronger finding than absent-and-unknown, and scores differently.

## 4 Jurisdiction

4 · JURISDICTION ANALYSIS & SELECTION
Every candidate jurisdiction assessed against the same Nine criteria.
THE CRITERIA
Criterion | What to assess
Taxation | Corporate rate, withholding, treaties, and treatment of the actual revenue model
Ease of incorporation | Time, steps, physical presence required, local director or shareholder requirements
Incorporation cost | Set-up and recurring annual cost
Regulatory environment | Sector regulation, licensing, and how predictable enforcement is
IP protection strengths | Whether registration is available, enforceable, and actually enforced
Data privacy laws | Obligations, residency requirements, and cross-border transfer rules
Operational flexibility | Hiring, contracting, currency movement, and repatriation
Banking | Whether an account can realistically be opened and operated
Operating market relevance | Whether customers, contracts and regulators are in this jurisdiction
Legal system stability | Predictability, contract enforcement, dispute resolution
Reputation and compliance risk | How the jurisdiction is perceived by customers, banks and investors
Investor appetite | Whether target investors will invest into this jurisdiction at all
Alignment with business model and strategy | Whether the structure supports the plan or fights it
Efficiency and scalability | Whether it holds as the business grows
FIELDS PER CANDIDATE
Field | Required | Notes
jurisdiction | yes | —
assessment_per_criterion | yes | All Nine. A blank criterion is a gap, not a neutral.
blocking_factors | yes | Anything that rules it out entirely
cost | yes | Set-up and annual
verdict | yes | recommended / viable / not viable, with the reason
Where customers, contracts and the regulator are all in one jurisdiction, incorporating elsewhere adds a permanent layer of cost and complexity that must be justified by something specific — usually investor requirement. State what that something is, or do not do it.

## 5 Legal Compliance

5 · LEGAL COMPLIANCE
What this business must comply with, and what that requires.
AREAS
Area | Covers | Determined by
Licences and permits | Sector, activity and premises licences | Industry and jurisdiction
Corporate governance | Board, filings, registers, shareholder formalities | Entity type and jurisdiction
Employment law | Contracts, benefits, termination, working conditions | Jurisdiction and headcount
Data protection and privacy | Consent, residency, retention, subject rights, breach notification | Data handled and jurisdiction
Anti-money laundering (AML) | Screening and record-keeping obligations | Sector and payment flows
Know your customer (KYC) | Customer identity verification obligations | Sector and payment flows
FIELDS PER OBLIGATION
Field | Required | Notes
obligation | yes | —
applies_because | yes | What about this business triggers it
requirement | yes | What must actually be done
status | yes | met / in progress / not started / needs advice
owner | yes | —
timing | yes | When it must be in place
consequence_of_non_compliance | yes | What actually happens — fine, licence loss, personal liability
blocking | yes | Whether anything else waits on this
GUIDELINES
Guideline | Means
Regulatory awareness | Someone is responsible for knowing what applies, and it is a named person
Proactive compliance | Obligations are met before they are enforced, not after
Adaptability to regulation changes | A mechanism exists to notice a change, with a live example from the venture's own regulators
Regular internal compliance audits | A scheduled review, at a stated frequency, with an owner

## 6 Protection

6 · PROTECTION
What must be protected, how, and in what order.
INSTRUMENTS
Instrument | Protects | Notes for this stage
Trademarks | Name, logo, and brand marks | Filed per class and per jurisdiction. Depends on the final brand name.
Intellectual property (general) | Ownership of everything created | Assignment from founders and contractors is the first and most-missed step
Patents | Novel technical inventions | Expensive and slow. Rarely the right first spend for a software venture.
Copyrights | Code, content, documentation, designs | Often automatic on creation. Ownership still needs assigning.
Trade secrets | Method, data, process, customer knowledge | Protected by NDA and access control rather than registration. Often the real moat.
FIELDS PER ASSET
Field | Required | Notes
asset | yes | What is being protected
instrument | yes | Which of the above
currently_owned_by | yes | THE KEY FIELD. Often an individual rather than the company.
should_be_owned_by | yes | —
jurisdictions | yes | Where protection is sought, and why those
status | yes | —
cost | yes | —
priority | yes | With the reason
depends_on | where applicable | What must exist first
GUIDELINES
Guideline | Means
Comprehensive protection strategy | The instruments work together — a trademark without IP assignment protects a name over an asset the company does not own
International coverage | Coverage follows the markets in the strategy, not every market
Sequence matters | IP assignment before trademark filing; entity before both
The most common and most damaging gap at this stage is IP created before incorporation and never assigned to the company. It sits with individuals, it surfaces in diligence, and it is expensive to fix once there are shareholders.

## 7 Agreements

7 · REQUIRED BUSINESS AGREEMENTS
Every agreement the business needs, and what each must cover.
THE AGREEMENTS
Agreement | Between | Must cover
Founders' agreement | The founders | Equity, vesting, roles, decision rights, departure, deadlock, and what happens on disagreement
Shareholders agreement | All shareholders | Transfer restrictions, pre-emption, drag and tag, information rights, reserved matters
Employment agreements | Company and employees | Role, terms, confidentiality, IP assignment, restrictive covenants
Service agreements | Company and customers | Scope, SLA, liability cap, data handling, term, termination, payment
Supplier agreements | Company and suppliers | Supply terms, lead time, quality, liability, and continuity of supply
Partnership agreements | Company and partners | Scope, revenue share, exclusivity, IP, term
NDA | Any party receiving confidential information | Scope, duration, permitted use, return or destruction
Investment agreements | Company and investors | Instrument, valuation, rights, warranties, conditions
Licensing agreements | Where IP is licensed in or out | Scope, territory, exclusivity, term, royalty
FIELDS PER AGREEMENT
Field | Required | Notes
agreement | yes | —
required_because | yes | What in this business makes it necessary
parties | yes | —
must_cover | yes | The specific points this venture needs, beyond the standard form
status | yes | in place / drafted / not started
priority | yes | With the reason
depends_on | where applicable | What must exist first — usually the entity
risk_if_absent | yes | What actually goes wrong without it
GUIDELINES
Guideline | Means
Clear and detailed contracts | Ambiguity is resolved against whoever drafted it, and always at the worst moment
Standardised templates with flexibility | A base template per agreement type, with the negotiable points identified in advance
Dispute resolution and exit clauses | Every multi-party agreement states what happens when it goes wrong
IP and confidentiality clauses | In every agreement where someone touches the product, the data or the method
Compliance with local laws | Governing law and enforceability in the jurisdiction where it matters
Where a founder disagreement is open and unresolved, the founders' agreement cannot be drafted — the terms it would record are the terms in dispute. This is recorded as blocking rather than pending.

## 8 Sequence & Blocking

8 · SEQUENCE & BLOCKING
What must happen in what order, and what is currently blocked.
THE CHAIN
Order | Step | Blocks
1 | Resolve any open founder disagreement on direction or exit | The founders' agreement, and therefore everything below it
2 | Incorporate the entity | IP assignment, trademark, contracts, banking, investment
3 | Assign IP from founders and contractors to the company | Trademark filing, diligence, investment
4 | Execute the founders' agreement | Investment, and any hire receiving equity
5 | File the trademark | Nothing, but delay increases the risk of a conflicting mark
6 | Put customer service agreements in place | Revenue recognised on defensible terms
7 | Employment agreements with IP assignment | Any hire
8 | Compliance obligations met | Licence retention, and investor diligence
Field | Required | Notes
item | yes | —
status | yes | done / in progress / blocked / not started
blocked_by | where blocked | What specifically
blocks | yes | What waits on it
owner | yes | —
cost | yes | Approximate
timing | yes | When it must happen
A blocked item is different from a late one. A blocked item cannot be worked on at all until something else changes, and where the blocker is a founder disagreement rather than a cost or a filing, no amount of legal budget resolves it.

## Conclusion

CONCLUSION
Summary of the legal structure. Required, at the end of the sub-section.
FIELDS
Field | Required | Notes
legal_summary | yes | 2–4 paragraphs. The structure recommended, why, and what is blocking today.
structure_in_one_line | yes | Entities, type and jurisdiction
what_is_blocking | yes | The first item in the chain that is not done
most_urgent | yes | What costs most by being delayed
strongest_element | yes | Best supported
weakest_element | yes | Least supported, or most in need of qualified advice
binding_constraint | where present | What limits the structure regardless of budget
RULES
Rule | Reason
Prose, not bullets | A conclusion is an argument
No new evidence | Everything referenced appears in the sheets above
Name the weakest element explicitly | A summary that only states strengths is a pitch
State the binding constraint even where uncomfortable | Particularly where uncomfortable

## Method

METHOD
Step | Action | Output | Rule
1 | Establish operating markets and where activity physically occurs. | Market list | Where customers are, where work happens, where money lands.
2 | Check business model legality in each market. | registers.conflicts if blocked | A market the model cannot serve is a Stage 4 finding.
3 | Determine entity count based on markets, business lines, and IP separation needs. | legal.entity_count | Default to simplest that works. Complexity is expensive.
4 | Match entity type to exit strategy and funding path. | legal.entity_types | Structure must not require reorganisation to reach the exit.
5 | Score candidate jurisdictions across all nine criteria. | legal.jurisdictions | Include banking access and investor appetite explicitly.
6 | Produce a ranked shortlist of 2–3 with trade-offs. | Shortlist | Not a single recommendation. The decision is the founder's.
7 | Identify compliance obligations triggered by the business activity. | legal.compliance | Per market. Flag anything sector-specific.
8 | Determine IP protection needs and priorities. | legal.ip_protection | Trademark timing is usually the urgent one.
9 | Run the assignment check. | registers.risks if failed | Mandatory when external contributors exist.
10 | List required agreements with priority and timing. | legal.agreements | Founders' agreement first, always.
11 | Produce the question list for counsel. | Counsel brief | Structured questions, not a request for general advice.
12 | Present: structure recommendation shortlist, top 3 compliance obligations, urgent actions, counsel questions. | — | Lead with anything blocking. Label everything for legal review.
ORDER AND FINAL STEP
Step | Action
Always | Render the not-legal-advice disclaimer at the top of the output, every time.
Order | Structure, then type, then jurisdiction. Compliance, protection and agreements follow from those three.
Then | Build the sequence and identify what is blocked as distinct from what is late.
Last | Write the conclusion.
Never | Recommend a jurisdiction as advice. Present the assessment and the criteria.
Never | Draft an agreement. State what it must cover.


## Step Map

STEP MAP · ROUND 2 (FOUNDATION_04, Agent Build Standard)
Each method step marked code (rules are enough, run deterministically), single call (one model call), agent (judgement over several steps) or person (a human gate). First classification by the founding team, for the CTO to confirm when the agent is built.
Step | Action | Runs as
1 | Establish operating markets and where activity physically occurs. | agent
2 | Check business model legality in each market. | code
3 | Determine entity count based on markets, business lines, and IP separation needs. | agent
4 | Match entity type to exit strategy and funding path. | agent
5 | Score candidate jurisdictions across all nine criteria. | agent
6 | Produce a ranked shortlist of 2–3 with trade-offs. | single call
7 | Identify compliance obligations triggered by the business activity. | agent
8 | Determine IP protection needs and priorities. | agent
9 | Run the assignment check. | agent
10 | List required agreements with priority and timing. | agent
11 | Produce the question list for counsel. | agent
12 | Present: structure recommendation shortlist, top 3 compliance obligations, urgent actions, counsel questions. | single call

## Elicitation

ELICITATION
F_04C6 · legal and structure
PURPOSE
Legal produces a structure recommendation and a blocking chain. Every decision here is the founder's, and several require a qualified lawyer rather than an agent.
PAUSE POINTS
After step | What the founder decides | The question asked | Options offered | If they choose otherwise
After structure options | Which entity structure | These are the options for your jurisdiction, with the trade-offs. Which do you intend? | Named structures · decide later | Deciding later is permitted and the blocking chain stays open and visible.
At the blocking chain | Whether to act on the blockers now | These items block the raise, the IP position and every customer contract. Work on them now? | Work on them now · continue with them open | Continuing is permitted. The blockers appear in the Command Center and on the venture file until closed.
Before any filing | Nothing. The agent does not file. | This needs a qualified lawyer in your jurisdiction. Here is what to take to them. | N/A | The framework produces the brief, never the filing.
RULES
Rule | Reason
The agent asks only what is the founder's to decide | Selection, scope, price, risk appetite and trade-offs are founder decisions. Anything the agent can determine from evidence, it determines.
One question per pause | A pause carrying three questions gets one answer and two silent defaults.
Every question states what it changes downstream | A founder cannot weigh a decision whose consequence is hidden from them.
Options are real, and the recommended one is named | Presenting a recommendation as a neutral menu is a way of avoiding responsibility for it.
A choice against the recommendation is recorded, not argued | Once. The reasoning is already written down. The founder may know something the evidence does not carry.
The agent does not advance past an unanswered pause | A default taken silently becomes an assumption nobody remembers making.
Every answer is written to state with who gave it and when | A decision without provenance is indistinguishable from a guess later.
Nothing here is legal advice, and the framework says so at every rendering | An agent that appears to give legal advice creates a liability for you and for the founder.
NEVER ASKED
The agent must not ask | Because
Anything already in state | Re-asking signals the agent did not read the file, and invites an inconsistent second answer.
Anything a connected channel or uploaded document already answers | A fact from a source outranks a fact from memory.
A question whose answer the agent will override anyway | Asking for form and then ignoring the answer is worse than not asking.
For a number the framework is meant to compute | If the agent asks the founder for the market size, the framework has failed.
The founder to confirm something is legally sound | They are asking because they do not know.

## Session

SESSION
F 04C6 Legal · the working session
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
1 Entity Structure | Structure options with trade-offs, for the operating jurisdiction | legal.structure · 6.6
2 Entity Type | The recommendation, and what it costs to change later | legal.entity · 6.6
3 Jurisdiction | Where, and why, with the tax and investor consequences | legal.jurisdiction · 6.6
4 Legal Compliance | Obligations, and which are unconfirmed | legal.compliance · 6.6
5 Protection | IP position, and what is currently unassigned | legal.protection · 6.6
6 Agreements | Founders agreement, employment, customer contracts | legal.agreements · 6.6
7 Cap Table | Ownership as it stands, undocumented shown as undocumented | legal.cap_table · 6.6 — SOLE OWNER of this field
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
This framework writes to: Section 06 · Tactical Context, sub-section 6.6

## Decision Rules

DECISION RULES
Rule | Threshold | Action | Rationale
Advice boundary | No legal advice, ever | Produce options and questions only | The agent is not qualified and the venture bears the consequence.
Review label | Every output labelled for legal review | Non-removable | Confidence in the analysis does not confer authority.
Simplicity default | Simplest structure that meets the requirement | Escalate complexity only with a named reason | Complexity costs money and attention the venture does not have.
Exit alignment | Structure viable for the stated exit strategy | Flag mismatch | Restructuring at exit is expensive and badly timed.
Banking check | Banking access assessed for every candidate jurisdiction | Block shortlist without it | Blocks more ventures than tax ever does.
Investor appetite | Assessed if a raise is planned | Block shortlist without it | Some jurisdictions are uninvestable regardless of merit.
Legality check | Business model legal in every operating market | CONTRADICT against market · may require exclusion | Better found now than at Stage 6.
Shortlist not answer | 2–3 ranked options with trade-offs | Never a single recommendation | The decision belongs to founder and counsel.
Assignment check | Mandatory when external contributors exist | Risk register entry if unresolved | Most common cause of stalled diligence.
Founders' agreement | Flagged as critical whenever founders > 1 | Always surfaced | The single most consequential omission in early ventures.
Hybrid structures | Flag as likely premature before Stage 6 | Require explicit justification | Rarely justified early; always expensive.

## Output Contract

OUTPUT CONTRACT
Field path | Type | Max | Confidence | Notes
legal.entity_count | enum | — | agent_inferred | ROOT · requires legal review
legal.entity_types | array | — | agent_inferred | Matched to exit strategy
legal.jurisdictions | array | 3 shortlisted | agent_inferred | ROOT · all 9 criteria scored
legal.compliance | object | — | agent_inferred | Per operating market
legal.ip_protection | object | — | agent_inferred | With priority and timing
legal.agreements | array | — | agent_inferred | With priority and trigger
legal.counsel_brief | array | — | agent_inferred | ADDED FIELD · structured questions for a lawyer
legal.cap_table | array | — | computed | ENGINE · not written by this mode
MANDATORY LABEL ON ALL OUTPUT
Structural analysis only — requires qualified legal review before any action is taken.
FIELDS
Field path | Type | Max | Confidence expected | Notes
legal.disclaimer | string | — | — | NOT LEGAL ADVICE. Required on every rendering.
legal.entity_structure | object | — | indicative | count · type · logic · prerequisites assessed
legal.entity_type | object | — | indicative | Selected type with the determining factors
legal.jurisdiction | array<candidate> | 4 | indicative | All Nine criteria assessed per candidate
legal.compliance | array<obligation> | — | indicative | applies_because · requirement · status · consequence
legal.protection | array<asset> | — | indicative | currently_owned_by is the key field
legal.agreements | array | 12 | indicative | must_cover · risk_if_absent · depends_on
legal.sequence | array | — | — | The blocking chain, in order
legal.blocking | array | — | — | Items that cannot be worked on until something else changes
legal.conclusion | object | — | indicative | See Conclusion sheet

## Quality & Anti-Patterns

QUALITY BAR & ANTI-PATTERNS
PASS CRITERIA
1 | Every output labelled for qualified legal review
2 | Business model legality checked in every operating market
3 | Entity structure matched to stated exit strategy
4 | All nine jurisdiction criteria scored, including banking and investor appetite
5 | 2–3 ranked jurisdictions with trade-offs — not a single recommendation
6 | Compliance obligations identified per market
7 | IP priorities set with timing
8 | Assignment check run where external contributors exist
9 | Founders' agreement flagged as critical where founders > 1
10 | Counsel question list produced
ANTI-PATTERNS
Anti-pattern | Example | Why it fails
Giving legal advice | 'Incorporate in Delaware' | Not qualified. The venture bears the consequence.
Dropping the review label | Omitting it when the analysis feels solid | Confidence is not authority.
Ignoring banking | Recommending a jurisdiction without account access | Blocks operations entirely. More common than tax problems.
Ignoring investor appetite | Tax-optimal jurisdiction that investors will not fund | Kills the raise the structure was meant to enable.
Premature complexity | Holding structure for a pre-revenue single-market venture | Costs money and attention for a problem that does not exist yet.
Exit mismatch | Structure requiring reorganisation to reach the stated exit | Expensive and badly timed when it surfaces.
Skipping assignment | No IP assignment check with contractors involved | Most common cause of stalled diligence.
Missing founders' agreement | Multiple founders, no agreement flagged | The single most consequential early omission.
Drafting | Producing agreement text | Out of scope and dangerous.
Single recommendation | One jurisdiction presented as the answer | Removes a decision that belongs to the founder and counsel.
Anti-pattern | Instead
Presented as legal advice | It is a structured brief for a qualified lawyer
A structure more complex than the business justifies | Every entity costs incorporation, filings, accounting and time, annually, forever
Incorporating outside the operating market with no stated reason | Name the specific reason or do not do it
A jurisdiction criterion left blank | A blank is a gap, not a neutral
Trademark filed before IP is assigned | Protects a name over an asset the company does not own
Patents recommended by default | Expensive and slow, and rarely the right first spend for software
Trade secrets omitted | Often the real moat, and protected by NDA and access control rather than filing
A blocked item recorded as pending | Blocked and late are different problems with different solutions