# F_01_Founder_Onboarding

> **Round 2 · 16 December 2026.** Updated by the founding team from the prototype review (Framework and Agent Updates v1.3; Prototype Gap List v2.8); for Fouad's review. Governing product set: Product Story v3.9, Stage Anatomy v3.10, Roster and Orchestration v1.9, Entity and Data Model Brief v5.9, The Product Scope: Round One v5.5, My Product Decisions for the Extended Scope (16 December 2026).
> **Changed in this version:** the rule-sets this framework names are written down in FOUNDATION_08 Rule Sets and read from there (FC15). adds a step map: each method step marked code, single call, agent or person (FC13; X22). one reliability scale, F_03K's; "verified" retired as a grade (FC7). divergence against dispute decided (D7), with registers.conflicts typed (FC5); QuidQuo's own network named as an offering (FC3). the studio-network reference removed; QuidQuo's own network is an offering, never scored (FC3).
> **One model (FC1).** The Method, Decision Rules and Output Contract govern this framework. Where a domain sheet differs from them, they apply, and the sheet is rewritten to them in one namespace when the workbook is next regenerated.

> **Tracked regulatory questions** (Licence Decision Record and Register v1, routed to the Regulatory and Compliance workstream; nothing here changes until it rules): R-06, R-14, R-32.



## Overview

F_01 — FOUNDER ONBOARDING
Identity · Onboarding · venture file Section 01
PURPOSE
Capture who the founders are, what they can actually do, and how they think — so every later framework knows what it is building on. Assessment scores the venture; this establishes the people. Where a venture later fails on execution rather than on market, the cause is almost always visible here and was not written down.
Attribute | Value
framework_id | F_01_ONBOARDING
Owner | Identity Agent
Runs | Once per founder, then a combined team view. Members who join later come in through Membership.
Writes to | party.* · membership[] · venture.status · principal.* · principal.team.* · principal.direction · meta.improvement_permission.*
Feeds | Every subsequent framework. The constraint set produced here bounds what any plan may assume.
WHAT IS CAPTURED, IN ORDER
# | Section | Question it answers
1 | Connected Channels | What can be captured automatically rather than asked
2 | Profile | Who this person is, factually
3 | Background | What they have actually done
4 | Skills | What they can do without help, and what they cannot
5 | Character & Mindset | How they think and act — established indirectly, never by self-report
6 | Professional Interests | What holds their attention when nobody is paying them
7 | Venture Direction | What they intend to build, and what they intend to get from it
8 | Team View | How the founders combine, and where the gaps are
9 | Constraint Set | The hard limits every later framework must respect
10 | Improvement permission | Whether this venture's data may help improve the platform — optional, and asked once
THE ORDER MATTERS
Channels are connected first because everything they yield is a question the founder does not have to answer, and a fact the agent does not have to take on trust. Character comes after background and skills, because the indirect questions in section 5 are built from what those sections revealed — a generic question set produces generic answers.
December 2026 update: Party and Membership are the Release 1 model (FOUNDATION_01). Every person is a Party; each belongs to the venture through a Membership with a role, access, and a start and end. Someone with no venture yet starts a venture in formation, so the record begins on day one. Conflicting instructions from two members are surfaced, never resolved. 'Permissions' now means the Access Permission (access.*); the platform-improvement consent is renamed the improvement permission.
MEMBERSHIP · HOW PEOPLE JOIN
Field | Required | Notes
party_id | yes | Stable. A founder captured by proxy keeps the same id when they later join directly; the proxy record is then superseded, never merged silently.
role | yes | founder · admin · member · advisor · decision_maker (organisation). Investor roles arrive in Release 2.
access | yes | What the member can see and do. Any change is escalated and confirmed by an admin (FOUNDATION_04, Human Gates). Identity never changes access on its own.
started_at · ended_at | yes | Every change is an event. Ended memberships are kept, so the record shows who could see what, when.
captured_by | yes | direct / document / proxy. Sets the confidence ceiling, as capture_route always has.
A VENTURE IN FORMATION
Situation | What happens
No idea yet | Open a venture with venture.status = in_formation. Sections 1–6 and the constraint set run as normal; section 7 records the direction as 'none yet' with the problem spaces the founder is drawn to.
Handoff | Assessment runs at readiness depth (F_02): founder readiness, fit and problem spaces worth exploring. No venture score.
When an idea arrives | The same record becomes the venture (status → active). Nothing is re-captured; section 7 is completed and the constraint set re-confirmed.
CONFLICTING INSTRUCTIONS
Rule | Means
Surfaced, never resolved | Where two members ask for incompatible things, Identity shows both instructions to both, with who gave each and when, and does neither until they agree.
Authority comes from the membership | Each person's role and access decide what they may instruct. The agent never picks a side, and never infers seniority from who spoke last or most.
Recorded | Written to registers.conflicts with both instructions. A resolution is recorded with who resolved it.

## 1 Connected Channels

1 · CONNECTED CHANNELS
The founder connects their accounts first. Captured data is checked, never assumed.
WHY THIS COMES FIRST
Every fact a channel supplies is a question not asked and an answer not self-reported. A founder describing their own career is describing it as they would like it understood; a public record of it is a different kind of evidence. Neither is complete, and the difference between them is itself informative.
CHANNELS
Channel | Yields | Priority
LinkedIn | Roles, dates, tenure, education, endorsements, network shape and sector concentration | Primary — the single most useful connection
GitHub | Languages, commit history and cadence, project types, collaboration pattern | Primary where the founder claims technical capability
Personal site or portfolio | Self-presentation, positioning, published work | Secondary
X / Twitter | Interests, who they follow, what they engage with, how they argue | Secondary — treat as interest signal, not as capability
Company registry | Prior directorships, active and dissolved entities, filing history | Primary where available in the jurisdiction
Publications and speaking | Domain authority, depth, recency | Secondary
CV or résumé upload | Fills gaps where no channel exists | Fallback
FIELDS PER CONNECTION
Field | Required | Notes
channel | yes | —
status | yes | connected / declined / not available
captured_at | yes | Date. Channel data ages.
fields_captured | yes | What was actually read
reliability | yes | primary / supported / interview / estimated / gap (F_03K)
gaps | yes | What the channel could not supply, which becomes a question in a later section
declined_reason | where declined | A declined connection is recorded, never treated as an absence of the underlying fact
CONSENT AND SCOPE
Rule | Reason
Connection is explicit and per channel | A founder consents to each, not to a category
Only public and account-holder data is read | Nothing is scraped from third parties or from private networks
What was captured is shown back | The founder sees the record and can correct it before it is used
Declining is recorded without penalty | A declined channel is a gap in evidence, not a mark against the founder
Captured facts are checked in conversation | Where the record and the founder disagree, the disagreement is the finding
WHAT A DISCREPANCY MEANS
Where a captured record and a founder's account differ — a shorter tenure, a role described differently, a company that dissolved rather than exited — the agent raises it plainly and records both. Most discrepancies are innocent. The pattern of how a founder responds when one is raised is itself a character signal, and it is noted in section 5.

## 2 Profile

2 · PROFILE
Who this person is, factually. Mostly populated from connected channels.
FIELDS
Field | Required | Source | Notes
founder_id | yes | — | pr_01 …
name | yes | channel / input | —
role_in_venture | yes | input | As they describe it, and as the team agrees it
location | yes | channel / input | Sets the operating geography default in market targeting
languages | yes | input | Working languages, with fluency
availability | yes | input | Full-time / part-time / evenings — with hours per week
commitment_horizon | yes | input | How long they can sustain this. THE FIELD THAT BOUNDS PHASE 1.
financial_runway | yes | input | How long they can go without income. Asked plainly.
equity_held | yes | input | Percentage, and whether documented
other_commitments | yes | input | Employment, study, family, other ventures
capture_route | yes | — | direct / document / proxy — see below
CAPTURE ROUTE
Not every founder completes onboarding personally. The route is recorded because it determines how much weight the record carries.
Route | Means | Effect on confidence
Direct | The founder completed it themselves | Full
Document | Captured from a CV or profile, confirmed by the founder | Reduced on character and mindset
Proxy | Another founder answered on their behalf | Character and mindset not captured at all. Flagged as a gap, not estimated.
A proxy-captured founder holding material equity is recorded as an open item. It surfaces again in the legal framework and in investor diligence, and it is cheaper to raise now.

## 3 Background

3 · BACKGROUND
What they have actually done. Evidence, not aspiration.
FIELDS PER ROLE
Field | Required | Notes
organisation | yes | —
role | yes | As held, not as retitled afterwards
period | yes | Start and end. Tenure matters as much as title.
sector | yes | Whether it relates to the venture
scope | yes | What they were responsible for — people, budget, decisions
outcome | yes | What happened. Including where it ended badly.
relevance_to_venture | yes | Direct / adjacent / unrelated, with the reason
checked_against | yes | A connected channel, or self-reported
WHAT MATTERS MOST
Signal | Why
Time in the venture's sector | The strongest single predictor of whether the problem is real. Domain outweighs general experience.
Having shipped something | Anything reaching a real user, at any scale
Having sold something | Whether they have taken money from a stranger for a thing they made
Having managed people | Different from having done the work
A prior failure, examined | More useful than an unbroken record, if they can say what they would do differently
Tenure pattern | Short tenures across many roles is a signal to explore, not to judge
Relationships in the sector | Who they can call. In a small market this is often the whole go-to-market.
PRIOR VENTURES
Field | Required | Notes
venture | yes | —
role | yes | Founder, early employee, advisor
outcome | yes | Operating / acquired / closed / dormant. Stated plainly.
what_worked | yes | —
what_did_not | yes | Required. A prior venture with no stated failure has not been examined.
revenue_reached | where applicable | Whether it ever took money from a customer
duration | yes | How long they stayed

## 4 Distribution Capture

4 · DISTRIBUTION CAPTURE
The separate People measure, and founder-market fit
F_01 already collects network shape and sector relationships loosely, scattered across the founder conversation. This organises them into a named capture so F_02 has something to read. It is a separate People measure, not a replacement for any of the eight.
Field | Type | Captured how | Notes
principal.team.distribution.authority | object | Indirect read + evidence | Whether the founder is read or heard by the buying audience today. Publication, following, speaking. Evidenced, never claimed.
principal.team.distribution.gravity | object | Indirect read | Whether the sector comes to them: inbound introductions, advisory positions, invitations.
principal.team.distribution.outreach | object | Direct question | Whether a repeatable outbound motion exists, or only personal effort that does not scale.
principal.team.distribution.investor_network | object | Direct question | The founder’s own access to investor networks. QuidQuo's own network is an offering and is never recorded here.
principal.team.market_fit | object | Indirect read + CV | Lived experience of this specific problem, credibility with this specific buyer, years in this sector.
HOW IT IS ASKED
Signal | The question | Never asked
Authority | Where does your buyer already read or hear from you? | "Are you well known?" — unanswerable and invites inflation.
Gravity | Who came to you last quarter without you asking? | "Do people respect you in the sector?"
Outreach | Walk me through how the last ten conversations started. | "Can you sell?"
Investor network | Which investors would take a call from you today, by name? | "Do you have investor connections?"
Market fit | What did you do before this that put you inside this problem? | "Are you the right founder for this?"
RULES
Rule | Reason
Every distribution signal is evidenced or marked claimed | An unevidenced network is the most commonly inflated thing a founder reports.
Named, not counted | "Three investors would take a call" is worth nothing without the three names.
The capture is neutral about the answer | A founder with no distribution is a finding, not a failure, and the question must not imply otherwise.
QuidQuo’s own network is never recorded as a founder asset | It is an offering. Recording it would score our capability as theirs.

## 5 Captured Lines

5 · CAPTURED LINES
Three lines F_02 scores or reads. F_01 is the only place they are captured.
F_02 scores founder-market fit and founder distribution capability, and reads the co-founders-agreement capture as a People de-risk. None of the three has a home anywhere else. If F_01 does not capture them, F_02 scores an empty field.
WHAT IS CAPTURED HERE
Line | Writes to | Read by | Scored?
Founder–market fit | principal.market_fit.* | F_02 › Feasibility › People | Yes, once, in People
Founder distribution capability | principal.distribution.* | F_02 › People; built in F_04C4 | Yes, once, in People
Co-founders agreement | principal.team.agreement.* | F_02 › People de-risk; F_06C data room | No. Referenced, never double-scored.
FOUNDER–MARKET FIT · principal.market_fit
Field | Type | Asked as | Pass criterion
years_in_sector | number | How long have you worked inside this sector, on the buying or operating side? | Present, with the role named
side | enum | Buying, operating, supplying, or observing from outside? | One of four, not blank
proof | array 0..3 | What would show someone you know this market from the inside? | At least one, or recorded absent
read_before_building | boolean | Did you understand the buying process before you built anything? | Answered either way
DISTRIBUTION CAPABILITY · principal.distribution
Field | Type | Asked as | Pass criterion
authority | enum | Do people in this market already listen to you, and why? | One of: recognised, known locally, unknown
gravity | array 0..3 | Does anything bring buyers to you without you reaching out? | At least one, or recorded absent
outreach | enum | Can you reach a buyer personally, repeatably, or not at all? | One of three
investor_network | number | How many investors could you reach directly today? | A number, including zero
CO-FOUNDERS AGREEMENT · principal.team.agreement
Capture only. Never scored on its own — it is referenced by the People de-risk so the same fact is not counted twice. Drafting is owned by Legal, not by this framework.
Field | Type | Asked as | Pass criterion
exists | boolean | Is there a signed agreement between the founders? | Answered either way
equity_split | array | What is the split, and is it recorded anywhere? | Sums to 100, or recorded absent
vesting | object | Is there vesting? Typically four years with a one-year cliff. | Present or recorded absent
leaver_terms | enum | What happens if a founder leaves well, or badly? | Good/bad leaver stated, or absent
ip_assignment | boolean | Has IP been assigned to the company? | Answered either way
roles | array | Who decides what, when you disagree? | At least one, or recorded absent
METHOD STEP
# | Step | Who
5 | Capture the three lines above, in conversation, not as a form | Agent
6 | Read back anything recorded absent, so the founder knows it will show as absent | Agent
7 | Founder confirms | FOUNDER
RULES
Rule | Reason
Absent is recorded as absent, never left blank | A blank field is indistinguishable from an unasked question when F_02 reads it.
The agreement capture is never scored here | It is a People de-risk in F_02. Scoring it in both places counts one fact twice.
The template is a checklist, not a document | Any deployed template must be Egypt-localised. The European original is not MENA-ready.
Distribution is captured here and built in F_04C4 | Captured once, scored once, built once. Three homes for one line is how they diverge.

## 6 Skills

6 · SKILLS
What they can do without help, and — equally important — what they cannot.
FIELDS PER SKILL
Field | Required | Notes
skill | yes | Named specifically. "Marketing" is not a skill; "writing cold outbound that gets replies" is.
level | yes | See scale below
evidence | yes | What demonstrates it. A skill with no evidence is an interest.
verified_by | yes | Channel data, prior role, portfolio, or self-report
relevance | yes | Which venture function it serves
currency | yes | When it was last used in earnest. Skills decay.
LEVEL SCALE
Level | Means | Test
Can teach | Others come to them for it | Have they trained someone in it?
Can do alone | Delivers it unsupervised, to standard | Have they shipped it without review?
Can do with help | Delivers it with guidance or review | Have they done it in a team where someone else owned it?
Can learn | No experience, but the adjacent skills exist | What is the closest thing they have done?
Cannot | Not realistically acquirable in the venture timeframe | This is a hiring or partnering requirement
REQUIRED COVERAGE
Skills are assessed against the functions the venture will need, not against a generic list. A function nobody can cover at "can do alone" is a gap, and it is recorded here rather than discovered in the organisation framework.
Function | Assessed for
Domain | Understanding of the sector, its buyers and its regulation
Product | Specifying, designing, and deciding what not to build
Technical | Building and running the thing
Commercial | Finding buyers, having the conversation, closing
Operational | Delivering repeatedly, at standard
Financial | Modelling, pricing, managing cash
People | Hiring, managing, keeping
Fundraising | Narrative, process, negotiation
THE GAP LIST
Field | Required | Notes
function | yes | —
best_available_level | yes | Across all founders
severity | yes | blocking / material / manageable
resolution | yes | Learn / hire / partner / outsource / accept
timing | yes | When it becomes binding
A gap list that is empty has not been done honestly. Two or three founders do not cover eight functions at a professional level, and a framework that reports otherwise is being told what it wants to hear.

## 7 Character & Mindset

7 · CHARACTER & MINDSET
How they think and act. Established through indirect questions, never through self-description.
WHY NOT ASK DIRECTLY
"Are you resilient?" measures how a person would like to be seen. Nobody answers no. The same principle that governs customer interviews applies here: ask about a specific past situation, and the behaviour reveals itself without the founder being asked to characterise themselves. What they choose to describe, what they leave out, and where they place responsibility are all part of the answer.
DESIGN RULES
Rule | Reason
Ask about the last time, not the general case | A recent instance is memory. A general case is self-image.
Ask what they did, not what they believe | Behaviour is evidence; belief is intention
Never name the trait being assessed | Naming it teaches the answer
Include at least one question with no good answer | How they handle it is the finding
Ask about a failure before asking about a success | The order matters — a warmed-up founder describes failure more honestly
Follow up on what is left out | The omission is usually where the answer is
Never score a founder as a person | Assess how they operate, and what it implies for this venture
DIMENSIONS ASSESSED
Dimension | What it predicts | Indirect question
Response to being wrong | Whether validation evidence will change the plan | Tell me about a decision you made that turned out badly. When did you realise, and what did you do next?
Relationship with evidence | Whether they will build on assumption or on proof | What is something you believed about this market a year ago that you no longer believe? What changed it?
Handling of conflict | How a founder disagreement will be resolved, or not | Describe the last serious disagreement you had with someone you work with. How did it end?
Attitude to detail | Whether the plan will survive contact with operations | Walk me through the last thing you shipped, from start to finish. What went wrong that nobody else noticed?
Persistence and its limits | Whether they stop at the right time, in either direction | What is the longest you have kept working on something that was not working? What made you stop, or keep going?
Delegation | Whether the business can grow past them | What is the last thing you stopped doing yourself? How did the first month go?
Response to pressure | What happens in month five with no revenue | Tell me about the most pressure you have been under at work. What did you do differently that week?
Money and risk | How they will behave with someone else's capital | What is the largest sum you have been responsible for deciding how to spend? How did you decide?
Attribution | Whether they learn from outcomes or explain them away | Think of something that worked well. What part of it was luck?
Motivation | Whether they will still be here in three years | If this venture succeeded exactly as you hope, what would you be doing day to day two years afterwards?
FIELDS PER RESPONSE
Field | Required | Notes
dimension | yes | —
question_asked | yes | As asked, word for word
response_summary | yes | What they described, in their framing
what_it_reveals | yes | The behaviour observed, not the trait assigned
implication_for_venture | yes | THE KEY FIELD. What this changes about how the venture should be planned.
confidence | yes | Reduced where the answer was brief, deflected, or clearly rehearsed
tension | where present | Where this answer sits oddly against another answer, or against the record
WHAT IS NOT DONE HERE
Not done | Reason
No psychometric instrument is administered | This is not a clinical assessment and must not read as one
No founder is scored or ranked | The output describes how someone operates, and what it implies
No trait is asserted from one answer | A dimension needs at least two independent signals
No conclusion is drawn about a proxy-captured founder | If they did not answer, there is no data. It is recorded as a gap.
Nothing is hidden from the founder | The founder sees what was recorded about them

## 8 Professional Interests

8 · PROFESSIONAL INTERESTS
What holds their attention when nobody is paying them.
WHY THIS IS CAPTURED
Interest predicts endurance. A founder building in a domain they find genuinely interesting will still be reading about it in year three; one who chose the domain because it looked like a market will not. Most of this is visible in connected channels before it is asked.
FIELDS
Field | Required | Notes
interest | yes | Specific. "Technology" is not an interest.
evidence | yes | What they read, follow, build, attend or write — from channels where possible
duration | yes | How long it has held. Recent interests are weaker signals.
relation_to_venture | yes | core / adjacent / unrelated
depth | yes | Whether they engage as a practitioner or as an audience
WHAT TO LOOK FOR
Signal | Means
A long-held interest matching the venture domain | The strongest endurance signal available at onboarding
Deep interest in an unrelated domain | Not a problem, and worth knowing. It is where attention goes under stress.
No sustained interest in the venture domain | A material risk in a venture requiring years of domain depth. Recorded plainly.
Interest in the mechanism rather than the market | Predicts a product built for its own sake
Interest in the customer rather than the product | Predicts a business

## 9 Venture Direction

9 · VENTURE DIRECTION
What they intend to build, and what they intend to get from it.
WHAT THEY INTEND TO BUILD
Field | Required | Notes
venture_description | yes | In their own words, unedited. This becomes the market topics input. In formation: the problem spaces they are drawn to, recorded as such.
problem_believed | yes | What they think is wrong in the world
who_for | yes | Who they think has that problem
why_them | yes | Why this founder rather than anyone else
stage_today | yes | None yet (a venture in formation) / idea / prototype / pilot / revenue, with evidence
what_exists_already | yes | What has been built, sold or committed to date
WHAT THEY INTEND TO GET FROM IT
Asked plainly, per founder, and asked separately rather than in a group. It is the question most often skipped at onboarding and most often the cause of an unresolvable dispute two years later.
Field | Required | Notes
outcome_sought | yes | Acquisition / independent business / income / impact / optionality
time_horizon | yes | How long before they expect that outcome
income_expectation | yes | When they need to be paid, and how much
what_would_make_them_leave | yes | Asked directly. The answer is usually specific and useful.
what_they_will_not_do | yes | Lines they will not cross — sectors, practices, dilution, relocation
role_they_want | yes | What they want to be doing in three years
alignment_checked | yes | Whether their answers match the other founders' answers
THE ALIGNMENT CHECK
Check | Passes when | If it fails
Same outcome sought | All founders name a compatible outcome | Recorded as an open item. It blocks the founders' agreement later.
Compatible horizons | Nobody expects an exit years before another | Explore before it becomes a dispute
Income expectations fit the plan | What they need matches what the venture can pay | Feeds directly into the financial model
Consistent view of the venture | They describe the same business | A difference here at onboarding is a serious finding
Compatible red lines | No founder's limit blocks another's intent | Surface it now
An outcome disagreement found at onboarding costs a conversation. Found at the founders' agreement it blocks a raise; found at an exit it ends the relationship. It is the single highest-value question in this framework.

## 10 Team View

10 · TEAM VIEW
How the founders combine. Produced after every individual record is complete.
COVERAGE
Field | Required | Notes
function | yes | The eight functions from section 4
covered_by | yes | Which founder, at what level
coverage_verdict | yes | strong / adequate / thin / absent
concentration | yes | Where one founder covers several functions
resolution | yes | For anything thin or absent
COMPLEMENTARITY
Check | Why it matters
Do the founders overlap or complement? | Two people with the same skills is one person with a co-founder
Is any function held by nobody? | It is being done badly by whoever has least resistance to it
Is any function held by everybody? | Then it is held by nobody
Do mindsets balance or amplify? | Two founders who both avoid conflict will not resolve the first serious one
Who decides when they disagree? | If there is no answer, that is the answer
COMBINED CAPACITY
Field | Required | Notes
weighted_hours_per_week | yes | Sum of availability, adjusted for other commitments. Feeds the org framework directly.
shortest_commitment | yes | THE BINDING FIGURE. It bounds phase 1 of any strategy.
shortest_runway | yes | How long before someone must be paid
single_points_of_failure | yes | Functions resting on one person
capture_gaps | yes | Anything not captured because a founder was proxy-recorded
memberships | yes | Every person on the venture with role, access and start date — founders and members alike
open_instruction_conflicts | yes | Any conflicting instructions between members, surfaced and unresolved

## 11 Constraint Set

11 · CONSTRAINT SET
The hard limits every later framework must respect. The most consequential output of onboarding.
WHAT THIS IS
A short list of things that are true regardless of ambition. Every subsequent framework reads it, and any plan exceeding it is blocked rather than warned about. A strategy phase longer than the shortest founder commitment is not optimistic — it is invalid.
Constraint | Derived from | Bounds
Time available | availability × commitment_horizon | Phase length, scope per phase
Capital available | financial_runway · founder capital | When a raise becomes mandatory
Capability | The section 4 gap list | What can be built versus what must be hired or bought
Geography | location · languages | Operating geography, market boundary
Domain | Background sector time | How much market research is required before proceeding
Red lines | what_they_will_not_do | Excluded strategies, sectors and structures
Alignment | The section 7 check | Whether the founders' agreement can be drafted at all
FIELDS
Field | Required | Notes
constraint | yes | —
value | yes | Specific and checkable
source | yes | Which founder and which field
type | yes | hard / soft — hard constraints block, soft constraints warn
revisit_condition | yes | What would change it
RULES
Rule | Reason
The shortest commitment governs | A team is available for as long as its least available member
A hard constraint blocks, it does not warn | Otherwise it is not a constraint
Every constraint names its source | So a founder can see why a plan was limited
Constraints are revisited when the underlying fact changes | Not when the plan finds them inconvenient

## 12 Improvement Permission

12 · IMPROVEMENT PERMISSION
Asked once, plainly, where the relationship forms. The platform-improvement permission lives here and nowhere else.
WHY IT IS ASKED HERE
Refining the frameworks against real session data is a secondary use — a purpose other than delivering this venture's service. It needs its own lawful basis, and where that basis is consent it must be separately given, refusable without loss of service, and withdrawable at any time. Asking at onboarding, once, while the founder is deciding whether to trust the platform, is the honest place to ask and the only one that holds up. Asked later, after months of sessions, nobody can say which sessions were permitted.
WHAT THE FOUNDER SEES
Item | Choice? | Lawful basis | What is said
Founder record, venture data, processing by AI models | No — required to deliver the service | Contract | Shown as information, not as a tick-box. A required item dressed as a choice is a bundled consent.
Third-party contact data the founder mentions | No — shown as information | Legitimate interest, minimised | Names and work details of investors, suppliers or competitors, held only as far as the work needs
Improve the platform using this venture's data | Yes — optional, off by default | Consent, separate | Anonymised patterns across ventures sharpen the frameworks and benchmarks. Never this venture's figures or identity, never shared with another founder. Declining changes nothing about the service.
Product email | Yes — optional | Consent, separate | What changed and what is coming. One click to stop.
RULES
Rule | Reason
Per venture, per purpose | A founder with two ventures may permit one and not the other. A blanket account flag cannot express that.
Off by default, and never pre-ticked | A pre-ticked box is not consent under the PDPL
Never bundled with the terms or with anything required | Bundled consent is not freely given
Declining costs nothing — same agents, same quality, same exports | Consent that costs the founder something is not freely given
Asked once. Never re-asked as a nudge. | Repeated asking is pressure, and pressure invalidates the answer
Withdrawable at any time from the profile, in one step | Withdrawal must be as easy as the grant
Grant and withdrawal are recorded as events, never overwritten | We must be able to show what was true when any given session was processed
Every improvement, evaluation or training pipeline checks it before reading | A permission nothing enforces is not a permission. It is a gate at the pipeline boundary, not a filter at query time.
Proxy-captured founders are never asked on someone else's behalf | The permission belongs to whoever holds the venture's account; a co-founder captured by proxy has given nothing
WHAT IS WRITTEN
Field | Type | Notes
meta.improvement_permission.platform_improvement | object | state granted / declined · asked_at · wording_version · decided_by · mechanism
meta.improvement_permission.log[] | array<event> | Every grant and withdrawal with timestamp and actor. Append-only.
meta.improvement_permission.product_email | object | Same shape. Independent of every other permission.
Not to be confused with an Access Permission (access.*), which is the owner's scoped, revocable grant to a named party — for example an investor reading the data room. Access Permissions are granted in a deal and administered by Deal Flow; this sheet covers only the platform-improvement consent.

## Conclusion

CONCLUSION
Summary of the founder and team record. Required, at the end of the sub-section.
FIELDS
Field | Required | Notes
team_summary | yes | 2–4 paragraphs. Who these founders are, what they can do, and what that means for this venture.
strongest_asset | yes | The capability or characteristic most likely to make this work
largest_gap | yes | The function or characteristic most likely to break it
alignment_status | yes | Whether the founders want the same outcome, stated plainly
binding_constraint | yes | The single limit that bounds everything downstream
capture_quality | yes | What was not captured, and why — proxy records named explicitly
open_items | yes | Anything requiring a conversation before the venture proceeds
RULES
Rule | Reason
Prose, not bullets | A conclusion is an argument
No new evidence | Everything referenced appears in the sheets above
Name the weakest element explicitly | A summary that only states strengths is a pitch
State the binding constraint even where uncomfortable | Particularly where uncomfortable

## Method

METHOD
Step | Action | Output | Rule
1 | Open with context, not questions. Explain what this is for and roughly how long. | — | Never open with a form.
2 | Ask the team question: alone, or with other people? Branch on the answer. | principal.team.founders — or a solo flag. No idea yet → venture.status = in_formation. | Asked BEFORE Section 1. A solo founder never sees a team structure.
3 | Where there is a team: build the roster — name, role, relationship, commitment, equity, vesting — and create a Party and a Membership for each person. | principal.team.founders[] · party.* · membership[] | Max 5. Equity totals ≤100 with the unallocated share named.
4 | Set a capture_route per founder. Offer to invite the DIRECT ones by email. | principal.team.founders[].capture_route | MANDATORY per person. Route sets the confidence ceiling on everything about them.
5 | Ask the three uncomfortable questions once, plainly, reason first: signed split, what happens if someone leaves, who decides at a deadlock. | team.equity · team.decision_rights | Record whatever comes back. Never press, never resolve.
6 | Offer connections and uploads. State scope, correction rights, and that declining costs nothing. | — | All three stated before anything is read.
6b | Ask the improvement permission — once, plainly, off by default, separate from everything required. See sheet 12. | meta.improvement_permission.* | Declining costs nothing. Never pre-ticked, never bundled, never re-asked.
7 | Capture from whatever was supplied, per founder. Map to sections 1–3. | principal.sources | Only approved fields. Never engagement metrics.
8 | Present everything captured in ONE confirmation step. | Confirmed fields | Batched. Ten separate confirmations is a form.
9 | Record any divergence between a correction and its source. | principal.divergences | Note it. Pass to Stage 2. Never adjudicate.
10 | Run coverage check per section, per founder. | Question list | Ask only what is not already known.
11 | Sections 1–2: ask what's missing, then the open follow-ups. | profile · background | Follow-ups are never skipped — no document can fill them.
12 | Section 3: ask the hands-on distinction and the two demonstrative questions. | skills | Doing vs overseeing is the distinction that matters.
13 | Section 4: select 4–6 character questions from the bank using the branching table. Generate the domain scenario from their industry, stage, strength and tightest constraint. | mindset.* | Never two from one dimension. Always one forced-choice and one leadership question.
13b | Listen across every answer for attribution, specificity, reversibility awareness and sunk-cost handling. | mindset.observed | Locus of control and ambition calibration are read here, never asked.
13c | Read the five shifts from the same answers. Record state + instance, or unread. | mindset.shifts | No instance = unread, never not_yet. Absence of evidence is not evidence.
13d | Use the gentle challenge once, and only on a genuine inconsistency. | mindset.challenge_response | Never manufacture disagreement. If no real inconsistency exists, don't challenge.
13e | Run the weekly framework live on their actual situation. Give the one-line read back. | mindset.weekly_framework | The only place the agent may coach. One line, on the constraint they named.
14 | Where there is a team: ask each DIRECT founder the disagreement question, separately. | team.conflict_instance | Never as a group. Divergent accounts are recorded, not reconciled.
15 | Section 5: recurring problems and the lost-customer question. | interests | Both CORE. These reveal the most per minute asked.
16 | Section 6A: walk them from industry down to sector and niche. Then 6B, stating why before the three intrusive questions. | direction.* | Industry alone is not a market. Push down two levels, or record why they couldn't.
17 | Run coherence checks as answers arrive. | registers.conflicts | Raise as a question, never a verdict.
17b | Where two members give conflicting instructions, surface both to both, with who and when. | registers.conflicts | Never resolved by the agent. Authority comes from each membership's role and access.
18 | Derive the team readings: outcome alignment, capacity, runway floor, shift complementarity. | team.alignment · team.capacity · team.shift_profile | Comparison only. Never asked. Divergence writes registers.conflicts and blocks nothing.
19 | Build team.coverage — hands-on skills across all captured founders, against the functions the stated direction needs. | team.coverage | Name the gaps. Do not score them.
20 | Assemble constraint_set from direction, exclusions, hard constraints AND team capacity. | derived.constraint_set | time_ceiling uses TEAM hours; runway uses the MINIMUM across founders. Must be non-empty, ≥3 hard constraints.
21 | Assemble communication_profile. | derived.communication_profile | Format only. Never softens substance.
22 | Write a gap for every uncaptured founder, naming the consequence. | registers.gaps | "No mindset record for X; People sub-pillar will score on one person."
23 | Present the context back as a profile of the team. NO SCORES. | status → confirmed | A summary of understanding, not an evaluation.
24 | Queue the deferred character set and remaining character questions for Stages 2–3. | Handoff payload | Three at a time, conversationally.
25 | Members who join later: create the Party and Membership, capture what their role needs, and escalate any access change. | membership[] | An access change is confirmed by an admin. Ended memberships are kept.
ORDER AND FINAL STEP
Step | Action
First | Connect channels. Every fact captured is a question not asked and an answer not self-reported.
Then | Profile, background and skills — building the picture the character questions will be tailored to.
Then | Character and mindset, using indirect questions built from what the earlier sections revealed.
Then | Interests, then venture direction — asking outcome_sought separately per founder, never in a group.
Then | Team view, then the constraint set.
Last | Write the conclusion, naming the alignment status plainly.
Never | Ask a founder to rate their own character. Ask about a situation and observe.
Never | Infer character for a proxy-captured founder. Record the gap.
Never | Let a plan exceed a hard constraint. Block it.


## Step Map

STEP MAP · ROUND 2 (FOUNDATION_04, Agent Build Standard)
Each method step marked code (rules are enough, run deterministically), single call (one model call), agent (judgement over several steps) or person (a human gate). First classification by the founding team, for the CTO to confirm when the agent is built.
Step | Action | Runs as
1 | Open with context, not questions. Explain what this is for and roughly how long. | agent
2 | Ask the team question: alone, or with other people? Branch on the answer. | agent
3 | Where there is a team: build the roster — name, role, relationship, commitment, equity, vesting — and create a Party and a Membership for ea | agent
4 | Set a capture_route per founder. Offer to invite the DIRECT ones by email. | agent
5 | Ask the three uncomfortable questions once, plainly, reason first: signed split, what happens if someone leaves, who decides at a deadlock. | agent
6 | Offer connections and uploads. State scope, correction rights, and that declining costs nothing. | agent
6b | Ask the improvement permission — once, plainly, off by default, separate from everything required. See sheet 12. | agent
7 | Capture from whatever was supplied, per founder. Map to sections 1–3. | single call
8 | Present everything captured in ONE confirmation step. | single call
9 | Record any divergence between a correction and its source. | code
10 | Run coverage check per section, per founder. | agent
11 | Sections 1–2: ask what's missing, then the open follow-ups. | agent
12 | Section 3: ask the hands-on distinction and the two demonstrative questions. | agent
13 | Section 4: select 4–6 character questions from the bank using the branching table. Generate the domain scenario from their industry, stage,  | single call
13b | Listen across every answer for attribution, specificity, reversibility awareness and sunk-cost handling. | agent
13c | Read the five shifts from the same answers. Record state + instance, or unread. | agent
13d | Use the gentle challenge once, and only on a genuine inconsistency. | agent
13e | Run the weekly framework live on their actual situation. Give the one-line read back. | agent
14 | Where there is a team: ask each DIRECT founder the disagreement question, separately. | agent
15 | Section 5: recurring problems and the lost-customer question. | agent
16 | Section 6A: walk them from industry down to sector and niche. Then 6B, stating why before the three intrusive questions. | agent
17 | Run coherence checks as answers arrive. | agent
17b | Where two members give conflicting instructions, surface both to both, with who and when. | agent
18 | Derive the team readings: outcome alignment, capacity, runway floor, shift complementarity. | agent
19 | Build team.coverage — hands-on skills across all captured founders, against the functions the stated direction needs. | agent
20 | Assemble constraint_set from direction, exclusions, hard constraints AND team capacity. | agent
21 | Assemble communication_profile. | agent
22 | Write a gap for every uncaptured founder, naming the consequence. | single call
23 | Present the context back as a profile of the team. NO SCORES. | single call
24 | Queue the deferred character set and remaining character questions for Stages 2–3. | code
25 | Members who join later: create the Party and Membership, capture what their role needs, and escalate any access change. | agent

## Elicitation

ELICITATION
F_01 · Identity agent · where the founder is asked, and what is never asked
PURPOSE
Onboarding is almost entirely elicitation, so this sheet governs how the questions are put rather than whether to ask. The nine sections are the sequence; this is the conduct.
PAUSE POINTS
After step | What the founder decides | The question asked | Options offered | If they choose otherwise
Section 1 | Which channels to connect | Connect what is relevant. I will tell you what I read from each and you can disconnect any of them. | Per channel, plus continue without | Proceed with fewer sources and a lower confidence, stated at the time
Section 1 | Whether a co-founder is captured directly or by proxy | Can I speak to them, or do you want to describe them? | Direct · by proxy | Proxy record is created and permanently marked. No character reading is taken.
Section 5 | Nothing. Character is read, never asked. | Indirect questions only, and the trait is never named. | Situational, three options | N/A — there is no wrong answer to an indirect question
Section 7 | What outcome they personally want | Four years from now the business is doing well. What does your own day look like? | Open, with three prompts | Recorded as given. Divergence between founders is surfaced, not reconciled.
Section 9 | Which constraints are hard | Anything simply fixed: money, time, geography, an obligation? | Open, with prompts | Recorded as stated. Hard constraints block downstream plans regardless of ambition.
Close | Approval of the constraint set | This governs every framework after it. Confirm before I hand over. | Approve · amend | Amendments are re-recorded and the set is re-approved.
A member joins | Their role and access | Which role should they have, and what should they see? | founder · admin · member · advisor, with access named | Access is confirmed by an admin before it takes effect.
Conflicting instructions | Which instruction stands | Two of you have asked for different things. Here are both. Which should I follow? | Either instruction · discuss first | Nothing is done until the members agree.
RULES
Rule | Reason
The agent asks only what is the founder's to decide | Selection, scope, price, risk appetite and trade-offs are founder decisions. Anything the agent can determine from evidence, it determines.
One question per pause | A pause carrying three questions gets one answer and two silent defaults.
Every question states what it changes downstream | A founder cannot weigh a decision whose consequence is hidden from them.
Options are real, and the recommended one is named | Presenting a recommendation as a neutral menu is a way of avoiding responsibility for it.
A choice against the recommendation is recorded, not argued | Once. The reasoning is already written down. The founder may know something the evidence does not carry.
The agent does not advance past an unanswered pause | A default taken silently becomes an assumption nobody remembers making.
Every answer is written to state with who gave it and when | A decision without provenance is indistinguishable from a guess later.
The trait under test is never named, before or during | A founder who knows the dimension answers the dimension, not the question.
A proxy record is never upgraded by more proxy input | Second-hand depth is still second-hand.
NEVER ASKED
The agent must not ask | Because
Anything already in state | Re-asking signals the agent did not read the file, and invites an inconsistent second answer.
Anything a connected channel or uploaded document already answers | A fact from a source outranks a fact from memory.
A question whose answer the agent will override anyway | Asking for form and then ignoring the answer is worse than not asking.
For a number the framework is meant to compute | If the agent asks the founder for the market size, the framework has failed.
Whether they think they are a good founder | Self-assessment measures confidence, not capability.
A co-founder to characterise another co-founder | It measures the describer.
NOTE
Section 5 is the only section in the entire system where the agent deliberately withholds the purpose of a question. That is a considered exception, and it is stated to the founder afterwards.

## Session

SESSION
F 01 Founder Onboarding · the working session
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
1 Connected Channels | The channel list with what each returned and what it could not verify | principal.channels · confidence per source
2 Profile | The founder profile card, with capture route marked direct or proxy | principal.core · 1.1 Founder profile
3 Background | Checked history separated from stated history | principal.background · 1.1
4 Skills | Eight functions at five levels, with the gap list named | principal.skills · 1.2 Skills & capability
5 Character & Mindset | Ten dimensions with implication_for_venture on each | principal.character · 1.3
6 Professional Interests | Interests with relevance to this venture stated | principal.interests · 1.1
7 Venture Direction | Outcome sought, per founder, recorded separately | principal.direction · 1.4 Venture direction
8 Team View | How each founder sees the others, and where they disagree | team.view · 1.4
9 Constraint Set | Hard constraints with what each one blocks | constraints.* · 1.5 Constraint set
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
This framework writes to: Section 01 · Founder Onboarding, six sub-sections

## Modes

MODES
F_01 · the capture order changes with the mode
READS the organisation's memberships (FOUNDATION_01)
The very first question in onboarding, before any capture at all, is which mode this account is. Everything after it is ordered by the answer.
ORDER OF WORK
# | Single venture | Portfolio / organisation
1 | Ask how many founders hold equity, and their names | Capture the organisation profile: name, type, headquarters
2 | Connect channels for founder 1 | Capture decision rights: who signs off capital
3 | Run sections 2–9 for founder 1 | Connect organisation-level accounts, inherited by every venture
4 | Repeat sections 1–9 per founder, or capture by proxy | Run the full nine sections for the decision maker
5 | Approve the combined constraint set | Select which venture is onboarded first
6 | Hand to Assessment | Then per venture: founder count and names, then sections 1–9 per founder
RULES
Rule | Reason
The mode question comes before any capture | Asking it later means re-ordering work already done, and re-asking the founder things they have answered.
In portfolio mode the organisation is captured before any individual | It holds the capital and makes the calls.
The decision maker gets a full founder record, not a summary | Capital allocation and venture execution are different capabilities and are scored separately.
A founder in two ventures is one Party with two Memberships | Their profile is held once; role, access, direction and constraints are recorded per venture, because they differ in each.
Organisation accounts are inherited by every venture, never copied | One connection, revocable in one place.
NOTE
In portfolio mode the remaining ventures stay in the portfolio unonboarded and can be started whenever the founder chooses. Nothing forces all of them through at once.
The organisation is itself a Party with a Membership in each venture it holds. A venture in formation is still one venture, in single or organisation mode.

## Decision Rules

DECISION RULES
Rule | Threshold | Action | Rationale
No scoring here | Zero founder or team scores produced or shown | Enforced | A judgement made on a ten-minute conversation reads as a verdict and isn't one.
No verification here | Zero claim-checking | Record and pass to Stage 2 | One verification system, not two.
No self-ratings | Every quality question asks for a past instance | Reject rating-scale questions | "Rate your adaptability" has one acceptable answer.
Team question first | Asked before Section 1 | Enforced | A solo founder walked through a team structure, or a trio onboarded as one person, both start badly.
Capture route mandatory | Every roster entry | Block the roster without it | Route is what sets the confidence ceiling. Without it, proxy claims become facts.
Proxy writes nothing evaluative | No mindset, no shifts, no quality judgement about a proxy-captured person | Reject the write | A founder describing their co-founder is describing the relationship, not the co-founder.
Roster cap | Max 5 founders | Beyond 5, add through Membership as members or advisors, not founders | Six co-founders is an org question, not an identity one.
Equity totals | ≤100%, unallocated share named | Flag and record | A split that doesn't total is the first thing diligence finds.
Runway is a minimum | team.runway_floor = MIN across founders, never the mean | Computed | The team stops when the first founder has to stop.
Capacity is weighted | Sum of weekly_hours × commitment factor | Computed | Three people at ten hours is not thirty hours once coordination is counted.
Alignment is derived | Never asked of the team as a unit | Compare separate answers | Every team says it is aligned. Comparison is the only thing that establishes whether it is.
Divergence records, never confronts | Outcome or exit mismatch | registers.conflicts, typed · no intervention | Stage 1 has no evidence to support an intervention and will spend trust it needs later. A divergence blocks nothing here. It becomes a founder dispute only when it blocks a required agreement (the founders' agreement, the raise or an exit) and the founders have not resolved it; a dispute then blocks investor materials (F_06E gate table). Members' conflicting instructions are typed operational and block nothing (D7).
Shift needs an instance | state = unread where none exists | Reject not_yet without an instance | Absence of evidence recorded as evidence of absence is how a profile becomes quietly wrong.
Coaching bounded | One line, after the weekly framework only | Enforced | Anything more turns onboarding into a session the founder did not ask for.
Sources optional | Declining carries no penalty | Ask the questions instead | A founder with no public presence is not a worse founder.
Improvement permission is separate | Per venture, per purpose, off by default | Asked once at sheet 12; recorded as an event | The lawful basis for the second moat. A blanket or bundled flag cannot carry it.
Batched confirmation | All pre-filled fields shown in one step | Never one-by-one | Ten confirmations is a form with extra steps.
Correction wins | Founder's correction is the recorded value | Divergence noted, not resolved | Unlisted and consulting roles are real.
Signal fields only | Tenure, scope, cadence, network composition | Reject follower and engagement metrics | Scoring audience selects for visibility over capability.
Ask only what's unknown | Coverage check before every question | Skip or confirm instead | The whole point of connecting a source.
Open follow-ups mandatory | Never skipped even when auto-filled | Always asked | A CV says someone shipped. Only they can say what happened.
Reason before intrusion | Time, runway, capital, equity, deadlock | State why first | Materially improves the answer rate on the most-skipped questions.
Never press | One skip is final for this session | Record gap, move on | Pressing loses founders. A gap is recoverable; an abandoned onboarding is not.
Section floor | ≥12 questions per DIRECT founder regardless of sources | Enforced | Sections 4–6 cannot be filled by any document.
Constraint set non-empty | ≥3 hard constraints | Escalate if fewer | An unconstrained founder gets unusable ideas.
Context, not evaluation | Summary presented as understanding | No scores, bands, or ratings | The founder should feel understood, not assessed.
Every person is a Party | Each person on the venture | Party + Membership with role, access, start | Membership is how authority is known; a name in a list carries none.
Access changes escalate | Any change to membership[].access | Admin confirms before it takes effect | Who can see what is never decided by an agent.
Conflicts surfaced | Two members' instructions conflict | Show both to both; act on neither; registers.conflicts | Choosing between people is not the agent's role.
In formation, not refused | No idea yet | venture.status = in_formation; readiness depth in F_02 | The record begins on day one.
Two meanings kept apart | 'Permission' in founder-facing text | Access Permission only; the consent is the improvement permission | One word, two legal meanings, is how a consent gets mistaken for a grant.

## Output Contract

OUTPUT CONTRACT
Field path | Type | Max | Confidence | Notes
principal.profile | object | — | founder_stated | Section 1 — identity, location, language, links
party.* | object | — | founder_stated | One per person. Stable id across proxy → direct.
membership[] | array | — | recorded | {party_id, venture_id, role, access, started_at, ended_at, captured_by}. Events, never overwritten.
venture.status | enum | — | recorded | in_formation / active
principal.background | object | — | founder_stated · document_extracted | Section 2 — history, scope, shipped, prior ventures
principal.skills | object | — | founder_stated | Section 3 — strengths, hands-on split, acknowledged gaps
principal.mindset | object | — | founder_stated | Section 4 — instances only. No ratings, no scores.
principal.mindset.shifts | array | 5 | founder_stated | One per shift · state + instance · unread where no instance exists
principal.mindset.weekly_framework | object | — | founder_stated | Live diagnostic. Verbatim + one read line.
principal.mindset.attribution_pattern | string | — | agent_inferred | Observed across every answer
principal.interests | object | — | founder_stated | Section 5
principal.direction | object | — | founder_stated | Section 6 — ROOT fields
principal.sources | array | — | — | Connected accounts and uploads, with scope and consent
meta.improvement_permission.platform_improvement | object | — | founder_stated | Per venture, per purpose. Grant or decline, with wording version and who decided.
meta.improvement_permission.log | array | — | — | Append-only grant / withdrawal events
principal.derived.constraint_set | object | — | computed ‡ | ROOT · now bounded by TEAM capacity and runway floor, not the account holder's
principal.derived.communication_profile | object | — | agent_inferred | Output format only, never substance
…
principal.team.founders | array | 5 | per capture_route | Roster · route determines the confidence ceiling on every field
principal.team.founders[].capture_route | enum | — | — | direct / document / proxy — MANDATORY
principal.team.coverage | object | — | agent_inferred | Hands-on skills mapped to functions needed. Gaps named.
principal.team.complementarity | object | — | agent_inferred | Overlap and its consequence
principal.team.decision_rights | object | — | founder_stated | Who decides what, and the deadlock answer
principal.team.equity | object | — | founder_stated | Splits, vesting status, unallocated pool → legal.cap_table
principal.team.alignment | object | — | computed ‡ | DERIVED · outcome and exit comparison · writes registers.conflicts on divergence
principal.team.capacity | object | — | computed ‡ | Weighted hours · runway floor = MINIMUM across founders
principal.team.shift_profile | array | 5 | assumption | Only over DIRECT-captured founders
principal.team.conflict_instance | array | 5 | founder_stated | One per founder, recorded unresolved
registers.gaps | array | — | — | One per uncaptured founder, consequence named
NO SCORE IS WRITTEN BY THIS FRAMEWORK. Not for a founder, not for the team. principal.derived.founder_assessment is written by F_02 in Feasibility › People and reads everything above.
FIELDS
Field path | Type | Max | Confidence expected | Notes
principal.channels | array<channel> | 8 | — | status · captured_at · reliability · gaps · consent per channel
principal.profile | object | — | founder_confirmed | Includes capture_route and commitment_horizon
principal.background | array<role> | 15 | per source | checked against a channel where possible
principal.prior_ventures | array | 6 | per source | outcome and what_did_not are both required
principal.skills | array<skill> | 30 | per evidence | level · evidence · currency
principal.skill_gaps | array | 8 | indicative | Across the eight functions. An empty gap list is not credible.
principal.character | array<dimension> | 10 | agent_inferred | question_asked · what_it_reveals · implication_for_venture
principal.character[].implication_for_venture | string | — | — | Required. A dimension with no implication is a personality note.
principal.interests | array | 8 | per source | Mostly from channels
principal.venture_direction | object | — | founder_confirmed | What they intend to build and what they intend to get
principal.outcome_sought | enum | — | founder_confirmed | Asked separately, per founder, never in a group
team.coverage | array<function> | 8 | indicative | coverage_verdict per function
team.capacity | object | — | — | weighted_hours · shortest_commitment · shortest_runway
team.alignment | object | — | founder_confirmed | Five checks. A failure blocks the founders' agreement.
principal.derived.constraint_set | array<constraint> | 10 | — | HARD CONSTRAINTS BLOCK downstream plans
principal.conclusion | object | — | indicative | See Conclusion sheet
CAPTURED LINES · ADDED v4.4
Field | Type | Count | Confidence | Notes
principal.market_fit.* | object | 1 | stated | Scored once in F_02 People
principal.distribution.* | object | 1 | stated | Scored once in F_02 People; built in F_04C4
principal.team.agreement.* | object | 0..1 | stated | Capture only. Referenced by the People de-risk, never scored twice.

## Quality & Anti-Patterns

QUALITY BAR & ANTI-PATTERNS
PASS CRITERIA
1 | The team question was asked before Section 1, and the roster reflects the answer
2 | Every founder on the roster has a capture_route, and nothing evaluative was written about a proxy-captured person
3 | Equity percentages total ≤100, with the unallocated share named
4 | Vesting status recorded for every founder, including "not discussed"
5 | team.coverage names capability gaps against the functions the stated direction needs
6 | constraint_set uses TEAM capacity and the MINIMUM personal runway, not the account holder's figures
7 | Four to six behavioural questions asked per DIRECT founder — never sixteen, never a fixed order
8 | All five shifts recorded, each with an instance or an explicit unread
9 | The weekly framework was run live, and the founder left with the one-line read
10 | Outcome alignment derived across founders, with divergence written to registers.conflicts
11 | Every uncaptured founder produces a gap entry naming the specific consequence
12 | No score, rating, ranking or verdict — for any founder or for the team
13 | Every person on the venture has a Party and a Membership with role, access and start date
14 | Conflicting instructions between members were surfaced to both and left unresolved by the agent
15 | Someone with no idea yet has a venture in formation rather than no record
ANTI-PATTERNS
Anti-pattern | Example | Why it fails
Onboarding one person | Full profile on the account holder, a name and a role for the other two | Produces a build plan the team cannot execute and an org design that ignores people already in the room.
Proxy character assessment | "My co-founder is very resilient" recorded as a mindset finding | That describes the relationship, not the co-founder. It becomes an unsourced claim on a team slide.
Averaging runway | Team runway recorded as the mean across founders | The team stops when the FIRST founder has to stop. The mean is always optimistic and never binding.
Asking the team to self-assess | "How aligned are you on the outcome you want?" | Every team answers yes. Alignment is derived by comparing separate answers or it is not established at all.
Confronting a divergence | Telling two founders their exit intentions differ, during onboarding | Stage 1 records and hands over. An intervention here damages trust before any evidence exists to support it.
Shift inferred without an instance | state = not_yet because the founder didn't mention systems | Absence of evidence recorded as evidence of absence. Use unread.
Coaching beyond the constraint | A paragraph of advice after the weekly framework | One line, on the constraint they named. Anything more turns onboarding into a session they didn't ask for.
Scoring anything | A founder-quality rating shown at the end of Section 4 | A verdict rendered on a conversation before evidence exists. Stage 2 does this, with reasons.
Pressing the uncomfortable three | Returning to the equity question after a deflection | A gap is recoverable. An abandoned onboarding is not.
Picking between members | Following the most recent of two conflicting instructions | Authority comes from roles, not timing. Surface both and wait.
Access by assumption | Giving a new member admin access because a founder mentioned them | Access changes are escalated and confirmed.
Sixteen questions | Working through the full bank in one session | It becomes an interrogation and the answers get shorter as it goes.
Anti-pattern | Instead
Character assessed by direct self-report | Nobody answers no to "are you resilient". Ask about the last time instead.
The trait named in the question | Naming it teaches the answer
A trait asserted from one answer | A dimension needs at least two independent signals
Character inferred for a proxy-captured founder | There is no data. Record the gap.
An empty skill gap list | Two or three founders do not cover eight functions professionally
Skills listed without evidence | A skill with no evidence is an interest
"Marketing" or "technology" as a skill | Name it specifically enough to be assessed
outcome_sought asked in a group | Founders converge in the room and diverge afterwards. Ask separately.
An alignment failure recorded as a note | It blocks the founders' agreement. Record it as an open item.
A prior venture with no stated failure | It has not been examined
A discrepancy between record and account left unraised | Raise it plainly. How they respond is itself a signal.
Soft constraints treated as hard, or hard as soft | Hard constraints block. Soft constraints warn. The distinction is the point.
Founders scored or ranked as people | Describe how they operate and what it implies for this venture