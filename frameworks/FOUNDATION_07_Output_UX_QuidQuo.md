# FOUNDATION_07_Output_UX_QuidQuo

> **Round 2 · 16 December 2026.** Updated by the founding team from the prototype review (Framework and Agent Updates v1.3; Prototype Gap List v2.8); for Fouad's review. Governing product set: Product Story v3.9, Stage Anatomy v3.10, Roster and Orchestration v1.9, Entity and Data Model Brief v5.9, The Product Scope: Round One v5.5, My Product Decisions for the Extended Scope (16 December 2026).
> **Changed in this version:** confidentiality rule scoped to QuidQuo's own marketing; conversational interface rule; Arabic and right-to-left rules (FC19).


## Overview

FOUNDATION_07 — OUTPUT UX · QUIDQUO EDITION
How every agent output looks, in QuidQuo Lime & Carbon. Universal across all nine stages and all frameworks.
IDENTITY
Attribute | Value
framework_id | FOUNDATION_07_UX_QQ
Edition | Lime & Carbon · Edition 03 · 2026
Applies to | Every framework output rendered for a founder, in every stage
Owner | Deterministic render layer — agents write state, this governs presentation
Reads | packages.json · stage_groups · the output contract of the framework being rendered · the QuidQuo Brand Manual
Overrides | Nothing on content. Where a framework and this document disagree, this document wins on presentation and the framework wins on content.
Superseded by | The QuidQuo Brand Manual on any question of logo, colour, type or imagery. This document applies the manual; it does not reinterpret it.
THE ONE RULE
The founder must be able to read any output on a phone, in one pass, without horizontal scrolling, without truncated text, and without wondering where they are or what happens next. Everything below exists to enforce that.
WHAT THIS EDITION CHANGES
The structure, navigation, components, layout, content and responsive rules are unchanged — they are about legibility, not about brand. What changes is sheet 8 (tokens) and the addition of sheet 9, which carries the rules the brand manual imposes on a data product. The most consequential of those: Lime never carries a value.
SHEET GUIDE
Sheet | Covers
1 Structure | Every output belongs to one of nine main sections and is rendered as a sub-section within it.
2 Output Sections | Fifteen sections. Every framework writes to one, and only one.
3 Navigation | The founder always knows where they are, what came before, and what happens next.
4 Components | Content shape decides the component. Choosing wrongly is the most common cause of an unreadable output.
5 Layout Rules | Column counts and widths are decided by the longest value in the group, not by how many items there are.
6 Content Rules | What the words do. Applies to every framework equally.
7 Responsive | The output is read on a phone as often as on a laptop. Mobile is not a degraded view.
8 Dos & Donts | Run this before any output is released. Every item is a failure seen in a real output.
9 Tokens | Fixed values, from the QuidQuo Brand Manual. Not open to per-framework interpretation.
10 Brand Rules | What the brand manual adds to a data product. These are not style preferences.
11 Working Panel | Where a draft is read, discussed and approved

## 1 Output Sections

1 · OUTPUT SECTIONS
Fifteen. Every framework writes to exactly one.
The venture file has fifteen output sections. Every VENTURE FILE TARGET in every framework points at one of them, and the header convention is "Section N" throughout — never "Stage N". Build stage and output section are different axes.
# | Section | Written by
01 | Identity | F_01
02 | Venture Assessment | F_02, F_02B
03 | Ideation | F_03O, F_03K, F_03B, F_03C, F_03D — Build › Idea
04 | Market Context | F_04A, F_04V — Build › Validation
05 | Strategic Context | F_04B1, F_04B2
06 | Tactical Context | F_04C1–C7; F_04C8 and F_05C — Build › Setup
07 | Financial Context | F_04D
08 | Brand | F_05A
09 | Product | F_05B
10 | Performance | F_07
11 | Investment Assets | F_06A, F_06B, F_06C, F_06D (Build › Investment readiness); F_06F (Deal Flow); F_06G, F_06H (Deal Terms)
12 | Venture Scoring | F_06E
13 | Investor Relations | F_09 — Investor Relations
14 | Market Intelligence | F_08 — Market
15 | Presence | F_10 — Presence
MIGRATION APPLIED · v4.4
Framework | Was | Now
F_05B Product Development | Section 08 | Section 09 · Product
F_06B Valuation | Section 09, 9.5 | Section 11 · Investment Assets, 11.5
F_06C Data Room | Section 09, 9.3/9.6/9.7 | Section 11, 11.4/11.6/11.7
F_06D Fundraising Strategy | Section 09 | Section 11
F_06E Venture Score | 10.4 | Section 12 · Venture Scoring, 12.4
F_07 Performance | Stage 10 | Section 10 · Performance
RULES
Rule | Reason
A framework header names the output section, never a stage | Two axes with one label is how F_05B ended up claiming section 08.
One framework, one section | A framework writing to two sections is two frameworks.
F_06F stays in Section 11 | F_07 sources its Fundraising tab from F_06F; the pipeline is an asset, not a performance surface.
December 2026: sections 13–15 added for the new seniors (F_09 Investor Relations, F_08 Market Intelligence, F_10 Presence); each also has a live platform surface (holdings view, Intelligence feed, public page) over the same record. Terms (11.7) move from F_06C to F_06H.

## 1 Structure

1 · STRUCTURE
Every output belongs to one of nine main sections and is rendered as a sub-section within it.
THE NINE MAIN SECTIONS
# | Section | Contains
01 | Onboarding | Founder and team profile
02 | Assessment & Tier | Venture assessment, tier, kits and capacity recommendation
03 | Ideation | Orientation · knowledge curation · problem definition · concept ideation · AI validation
04 | Market Context | Market assessment · real-world validation
05 | Strategic Context | Business model · strategy
06 | Tactical Context | Brand · product · commercial · growth · operations · legal · org · business intelligence and setup
07 | Financial Context | Financial plan
08 | Brand Development | Logo development · colour palette · brand manual
09 | Investment Readiness | Teaser · pitch deck · data room · venture score · valuation · cap table · data room scopes (terms move to Deal Terms)
These nine never reorder. A new framework is added inside an existing section wherever possible; a new section is added only where the work is a distinct deliverable with its own founder decisions, as Brand Development is.
SECTION NUMBERING
Level | Format | Example
Main section | Two digits | 03
Sub-section | Main.sub | 3.2
Block within a sub-section | Main.sub.block | 3.2.4
Never used | Anything else | No roman numerals, no letters, no unnumbered blocks
REQUIRED ORDER WITHIN A SUB-SECTION
Order | Block | Required | Notes
1 | Definition or objective | yes | What this sub-section establishes, in one or two sentences. No preamble before it.
2 | Key figures | where numeric | A hero strip of up to four figures. Never more than four.
3 | Findings | yes | The substance, in numbered blocks
4 | Conclusion | yes | What the section establishes, in prose
5 | Decision or handoff | where applicable | Recommendations, gates, or the next action
6 | Continue control | yes | See sheet 2
THE CONCLUSION BLOCK
Every sub-section ends with a conclusion before any decision or handoff. It states in prose what the work establishes, names the strongest finding, names the weakest input, and names the binding constraint if one exists.
Element | Required | Notes
Prose summary | yes | 2–4 short paragraphs. Not bullets, not a table.
Strongest finding | yes | The one thing that most supports proceeding
Weakest input | yes | The figure or assumption most likely to be wrong
Binding constraint | where present | What caps the outcome regardless of execution

## Arabic and Right-to-Left

ARABIC AND RIGHT-TO-LEFT · ROUND 2
Rule | Detail
Right-to-left layout | Every surface mirrors for Arabic: reading order, alignment, icons with direction, progress and the conversation. Numbers and Latin names keep their own direction inside the line.
Arabic type | An Arabic face paired with the Latin one, at sizes tuned for Arabic legibility, never a fallback font
lang and dir | Every rendered page and document sets lang and dir; mixed passages mark their own
Alt text | Every image, chart and logo carries alt text, in the language of the page
Two languages, one record | A figure or a Finding reads the same in both languages; translation never changes a number or a claim

## 3 Navigation

3 · NAVIGATION
The founder always knows where they are, what came before, and what happens next. Round 2: no navigation independent of conversation; the header and tabs below apply to the venture file as a document, not to the product's navigation.
THE HEADER
Rule | Detail
The lockup sits above the tab bar | Horizontal full-colour on dark, at 180px — its minimum size. Sticky, so it never scrolls away.
The lockup is placed, never rebuilt | From the supplied artwork. Never re-typed, re-spaced or redrawn.
Clear space is 1 X on all four sides | X is the height of the mark. No tab, rule or text enters it.
A meta block may sit opposite | Venture name and edition, in mono, Graphite. It yields before the logo does.
Pattern is permitted behind it | Blob Field or Lattice, below 15% contrast. Never behind the lockup itself.
MAIN TABS
Rule | Detail
All nine always visible | Horizontally scrollable on narrow screens. Never collapsed into a menu.
State is shown | Completed sections are legible. The current section carries the Lime underline. Future sections are dimmed but readable.
Sticky | The tab bar remains fixed below the header while scrolling.
Numbered | Each carries its two-digit number.
Lime is correct here | A tab is a control. This is Lime doing its job.
SUB-TABS
Rule | Detail
One row, wrapping | Never scrollable. If a section has more sub-sections than fit, they wrap to a second row.
Numbered | 3.1, 3.2, and so on
Switching resets scroll | Moving between sub-tabs returns to the top of the pane
Selected state is unambiguous | Lime border, tinted Lime background and Bone text — not colour alone
THE CONTINUE CONTROL
MANDATORY. Every sub-section ends with a primary button that moves to the next sub-section. The last sub-section of a main section moves to the next main section.
Field | Rule
Position | End of the pane, after the conclusion and any decision block, above the footer
Label | "Continue to [number] [name]" — always names the destination, never "Next"
Style | Primary: Carbon text on a Lime field. Never light-on-lime.
One per pane | Never competes with a decision button
Where a decision is pending | The decision buttons appear first, in their own block. The continue control still appears below them.

## 4 Components

4 · COMPONENTS
Content shape decides the component. Choosing wrongly is the most common cause of an unreadable output.
SELECTION RULE
Ask what shape the content is before asking what looks good. A table is for values that align across rows. Anything else — prose, mixed-length fields, one entity described by many attributes — is not a table.
Content shape | Component | Never use
Same 3–6 short values compared across many items | Table | —
One entity described by many attributes | Card with definition list | A table with one row per attribute
Several entities each with many attributes | Grid of cards, one per entity | A wide table — it will overflow
A sentence-length statement or warning | Flag (block, tinted, with a dot) | A chip — chips do not wrap
A short status label (2–4 words) | Chip | —
Prose, argument, reasoning | Paragraphs in a panel | A table with a single wide column
A key insight worth stopping on | Finding block with a Lime left border | —
A verbatim quote from a person | Quote block | A table cell
Up to four headline numbers | Hero stat strip | —
A proportion or score across items | Bar rows — Pale Lime fill | A table of percentages
A question with its answer options | Question block | A table
A choice the founder must make | Action buttons in their own block | A sentence asking them to decide
PRESENTATION COMPONENTS
Used where the output IS the artifact rather than a description of it. The founder must see the thing they are approving, at the size it will be seen.
Content shape | Component | Rules
One slide of a pitch deck | Slide block — number rail, kicker, headline, body, evidence line, source footer | Every slide renders. A table of slide titles is an outline, not a deck.
A logo concept under evaluation | Concept card — mark at full size, at minimum size, in one colour, plus scored criteria row | Rendered on the ground it will appear on. Never described.
A colour palette option | Palette block — full swatch range by role, the selected logo applied positive and reversed, contrast line | Swatches alone are not a palette. The mark must be shown in it.
A single colour value | Swatch — colour field, name, hex, and RGB or CMYK where the palette is final | —
An incorrect use of an asset | Misuse figure — the actual error rendered, with a diagonal strike | Shown, never described.
How much of each colour a layout uses | Proportion bar with a key | Mandatory in any brand manual
The QuidQuo lockup | Placed artwork at 180px, or the mark at 32px minimum | THE VENTURE'S OWN ASSETS ARE NOT RESTYLED. Section 08 renders the venture's brand in the venture's colours, inside QuidQuo chrome.
CHIP VERSUS FLAG — THE MOST COMMON ERROR
A chip is a pill-shaped label that does not wrap. It is correct for "Verified", "Simulated", "seg_01", "Pass". It is wrong for any full sentence — the text runs out of the frame. Sentence-length content is a flag.
Test | If yes | If no
Is it under about 40 characters? | Chip is allowed | Use a flag
Would it still make sense as a one-word label? | Chip | Flag
Does it contain a full stop? | Flag, always | —
TABLE LIMITS
Limit | Value | If exceeded
Columns on a full-width table | 6 | Split into two tables, or convert to cards
Columns inside a card | 3 | Convert to a definition list
Characters in a cell | ~120 | Move the content to a card or a finding block
Rows before a table needs a summary line | 12 | Add a summary row or split by category

## 5 Layout Rules

5 · LAYOUT RULES
Column counts and widths are decided by the longest value in the group, not by how many items there are.
COLUMN COUNT
THE RULE: count the characters in the longest value in the group. Divide the container width by the column count. If any value would render in a column narrower than about 240px, reduce the column count.
Longest value in the group | Columns at ~980px | Notes
Under 40 characters | 4 | Hero stats, short labels
40–100 characters | 3 | Short descriptive cards
100–250 characters | 2 | Cards with a few attributes
Over 250 characters | 1 | Full width. Prose is always one column.
Mixed within one group | Use the count for the longest | Never mix column widths inside a group
ALIGNMENT
Element | Alignment | Notes
Body text | Left | Never justified — it creates rivers on narrow columns
Numbers in a table | Right | JetBrains Mono, tabular figures
Labels in a definition list | Left, fixed column | Wraps to above the value below 1000px
Table headers | Match the column they head | Numeric headers right-aligned
Chips and flags | Left | Never centred
Continue control | Right on wide, full-width on narrow | —
The lockup | Left in the header, left in the footer | Never centred, never repeated on the same surface
OVERFLOW — NOTHING LEAVES THE FRAME
Text running outside the visible frame is the single most damaging output error. It looks broken and it hides content.
Cause | Fix
A chip containing a sentence | Use a flag. Chips never wrap.
A table wider than the container | Wrap the table in a horizontally scrollable region with a stated minimum width
A long unbroken string, such as a URL or an ID | Allow the word to break
A grid column narrower than its content | Reduce the column count per the table above
A fixed-width logo inside a flex row | Set it flex:0 0 auto so it is never compressed below its minimum size
DENSITY
Rule | Value
Maximum content width | 980px
Hero stat figures | Never more than 4
Findings between two tables | At least 1 — never stack tables directly
Blocks per sub-section | Between 3 and 8
Consecutive tables without prose | Never more than 2

## 6 Content Rules

6 · CONTENT RULES
What the words do. Applies to every framework equally.
TITLES
Rule | Right | Wrong
Titles name the content, plainly | Market sizing | Counting what nobody counted
No wordplay, no reveals, no headlines | Recommendations | What has to change first
No numbers as titles | Segments | Thirty-four buyers
A founder scanning can tell what each block contains | Existing spend | The budget nobody mentions
TONE
The brand voice is accountable, not clever. It never speaks like a broker, and no side of an exchange is the hero. Applied to output, that means the finding leads and the method follows.
Rule | Notes
Plain language | If a common word exists, use it. No unexplained jargon and no invented terms.
Explain any framework term on first use | PFEUI, SOM, evidence tier — one line, in the founder's words, at the point of use
State the finding before the method | The founder wants the answer; the method supports it
Never soften a negative finding | A weak result reported strongly is the product working
Never inflate a positive one | Say what the evidence supports and no more
Never write as an advocate for either side | Fairness both ways is a brand rule, and it is also what makes the output trustworthy
NUMBERS
Rule | Notes
Every figure carries its source | Named source and date, or the computation shown
Every figure carries its deduction | How it was reached, even where the source is direct
Ranges are shown as ranges | Never a midpoint presented as a fact
A gap is a gap | Never silently estimated. Recorded as unknown.
Currency stated every time | No bare numbers
Computed and claimed shown side by side | Where they differ, the difference is explained
Figures are set in JetBrains Mono | So a column of numbers aligns and a zero is not read as an O
CONFIDENCE
Rule | Notes
Score and confidence are never separated | Reporting one without the other is the most misleading thing an output can do
Simulated and real evidence are never merged | Shown in separate columns. Never averaged.
Assumption-grade values are marked at the point of use | Not collected in an appendix nobody reads
Evidence tier is stated where it caps something | And what it caps is named

## 7 Responsive

7 · RESPONSIVE
The output is read on a phone as often as on a laptop. Mobile is not a degraded view.
BREAKPOINTS
Width | What changes
Above 1000px | Full layout. Definition-list labels sit in a fixed left column.
1000px and below | Definition-list labels move above their values. Four-column grids become two.
720px and below | All grids become one column. Section headers stack. Tables scroll horizontally inside their own region with per-cell labels. Buttons become full width. Header padding tightens; the lockup does not change.
560px and below | The header meta block is dropped so the lockup keeps its clear space. The footer lockup stacks above the statement.
420px and below | Hero stats become one column.
THE LOCKUP ACROSS BREAKPOINTS
The horizontal lockup at its 180px minimum needs 212px including page padding. That fits every viewport down to 320px, so the wordmark is never dropped and the lockup is never scaled below its floor. What yields is the meta text beside it.
Width | Lockup | What yields instead
Above 560px | Horizontal, 180px | Nothing
560px and below | Horizontal, 180px | The meta block is hidden
320px | Horizontal, 180px — 108px of room to spare | —
Below 320px | Mark alone, 32px minimum | Only here. The mark never otherwise carries the wordmark's job.
MANDATORY
Rule | Reason
Viewport meta tag present | Without it nothing else works
Body prevents horizontal overflow | Stops a single wide element scrolling the whole page
Tables scroll inside a wrapper, never the page | The page never moves sideways
Every table cell carries a label attribute | Used when the table becomes a stacked list on narrow screens
Headings scale with viewport | A 30px heading is too large on a 360px screen
Touch targets at least 44px tall | Buttons and tabs
Reduced-motion preference respected | Animations disabled where requested
Sticky offsets computed, not guessed | The tab bar sits at exactly the header height. A mismatch leaves content sliding under it.
TEST BEFORE RELEASE
Width | Check
320px | The lockup is intact and legible. No horizontal page scroll.
360px | No truncated text. Every button reachable.
768px | Grids have collapsed sensibly. Tables scroll rather than squeeze.
1280px | Content is centred and does not stretch beyond 980px.

## 8 Dos & Donts

8 · DOS & DON'TS
Run this before any output is released. Every item is a failure seen in a real output.
DO
Do | Why
Name every section plainly | A founder scanning the page can find what they need
End every sub-section with a conclusion in prose | A table does not tell anyone what it means
End every sub-section with a continue control naming its destination | The founder never has to hunt for what is next
Choose the component from the content shape | Most unreadable outputs are the right content in the wrong component
Reduce the column count when values are long | Three columns of prose is a vertical ribbon
Use a flag for any statement with a full stop | Chips do not wrap
Show the source and the deduction for every figure | A founder must be able to check it
Report simulated and real evidence separately | Merging them destroys the meaning of both
Put a finding between two tables | Consecutive tables are unreadable
State what a weak result changes | A negative finding without a consequence is noise
Place the lockup from the supplied artwork | It is never re-typed, re-spaced or redrawn
Pair every signal colour with a word | Colour alone fails for 1 in 12 users
Keep Lime on controls | Buttons, active tabs, action borders
Test at 320px and 360px before release | Half the readers are on a phone
DO NOT
Do not | Instead
Use creative or teasing titles | Name the content
Put a sentence inside a chip | Use a flag
Force non-tabular content into a table | Use cards with definition lists
Use three columns for values over 250 characters | Use one
Let any text render outside the frame | Fix the component or the column count
End a sub-section on a table | Add a conclusion
Make the founder scroll back to a tab bar to continue | Add the continue control
Stack more than two tables without prose between them | Add a finding or a paragraph
Present a midpoint as a fact | Show the range
Report a score without its confidence | Show both, together, always
Average simulated results with real ones | Two columns
Hide assumptions in an appendix | Mark them where they appear
Introduce a framework term without explaining it | One line, at the point of use
Use colour alone to carry meaning | Colour plus a label or a dot
Exceed four figures in a hero strip | Choose the four that matter
Let a table squeeze below readability | Let it scroll inside its own region
Put Lime on a number, a chip or a status | Pale Lime for data, Signal Up for gain
Set light text on a Lime field | Carbon on Lime, always
Use pure white anywhere | Bone #F4F6EE
Rebuild the mark from primitives | Place the supplied file
Restyle the venture's own brand assets in section 08 | Render them in the venture's colours inside QuidQuo chrome

## 9 Tokens

9 · TOKENS · LIME & CARBON
Fixed values, from the QuidQuo Brand Manual. Not open to per-framework interpretation.
COLOUR
Token | Value | Brand name | Use
Surface | #0A0B0A | Carbon | Page background. Not pure black — pure black is fatiguing at session length and crushes the border.
Raised | #151714 | Carbon 800 | Cards and panels
Recessed | #101310 | Carbon 850 | Nested blocks inside a card
Border | #282B26 | Carbon 600 | Section rules and card borders
Divider | #23261F | Carbon 650 | Table rows and list dividers
Accent | #C6FF34 | Lime | CONTROLS ONLY — primary action, active tab, action border
Accent partner | #A8E01F | Acid | Gradient partner and back blob. Never used alone.
Data / links | #E4FFA6 | Pale Lime | Identifiers, references, agent voice, value bars
Body text | #F4F6EE | Bone | All body and display text. Replaces pure white.
Secondary text | #8A8A85 | Graphite | Labels, captions, sources
Body dim | #C9CCC2 | Bone 700 | Finding body text
Positive | #00E5A0 | Signal Up | Gain, filled, confirmed, agent succeeded
Caution | #FFB020 | Signal Hold | Pending, awaiting approval, agent working
Negative | #FF3B5C | Signal Down | Loss, rejected, risk flag, agent blocked
Light surface | #F4F6EE | Bone | Print and export — AND any surface where an asset must be judged as it will be seen (logo concepts, palettes, manual pages). Outside those, never.
COLOUR IN PROPORTION
The palette is a hierarchy, not an even split. A surface where Lime exceeds roughly 12% has stopped being a data product and started being a campaign.
Colour | Share of a typical layout
Carbon | 52%
Carbon 800 | 20%
Lime | 12%
Pale Lime | 8%
Carbon 600 | 5%
Bone | 3%
TYPE
Role | Family | Size
Headings | Sora, weight 400 | 30px page · 19px section · 15px block, scaling down on narrow screens
Body | Inter, weight 400 | 13.5px, line height 1.62
Numbers and identifiers | JetBrains Mono | Tabular figures, always
Labels | Inter, weight 500 | 10px, uppercase, letter-spacing 0.14em
Never | — | Body copy in Sora. A number in Inter where it sits in a column. Tracked lowercase.
Fallback | Arial | Where a face cannot be installed. Never a lookalike.
SPACING
Element | Value
Content max width | 980px
Page padding | 28px desktop · 16px mobile
Header height | 65px desktop · 59px mobile — lockup plus padding, computed
Between sections | 36px
Card padding | 16–20px
Grid gap | 12px
Corner radius | 14px cards · 9px buttons · 20px chips
Logo clear space | 1 X on all four sides, where X is the height of the mark

## 10 Brand Rules

10 · BRAND RULES
What the brand manual adds to a data product. These are not style preferences.
THE RULE THAT MATTERS MOST
LIME NEVER CARRIES A VALUE. Lime is a green, and green already means gain. Gain therefore belongs to the teal Signal Up, and Lime appears only on things the user can act on. A Lime figure in a P&L column is not a styling error — it is a misread waiting to happen.
Surface | Lime permitted | Correct colour
Primary button | yes | Lime field, Carbon text
Active main tab / sub-tab | yes | Lime underline or border
Finding block accent border | yes | Lime left border
A number in a table | no | Bone, or Pale Lime where it is an identifier
A score, percentage or value bar | no | Pale Lime
A gain figure or positive delta | no | Signal Up #00E5A0
A status chip | no | The matching signal colour, with a word
A P&L or data column | no | Bone for values, Mono for alignment
COLOUR NEVER CARRIES MEANING ALONE
Every signal is a colour AND a word. Colour alone fails for roughly 1 in 12 users, and in a palette built on one green it would fail for everyone.
Component | Requirement
Chip | A dot and a word, never a bare colour
Value bar | A numeric value beside it
Row highlight | A label in the row, not a tint alone
Flag | A leading dot plus the full sentence
THE LOCKUP
Rule | Detail
Placed, never rebuilt | From the supplied artwork. Never re-typed, re-spaced or redrawn from primitives.
Minimum sizes | Horizontal lockup 180px · stacked 132px · mark alone 32px · app icon 1024px master
Clear space | 1 X on all four sides, X being the height of the mark. Increase on dense layouts; never reduce.
Choose by space, not preference | If the wordmark would fall below its floor, drop to the mark — not a shrunken lockup.
The mark never carries the wordmark's job | If the viewer has not already seen the full lockup in that context, use a lockup.
Approved grounds | Carbon (preferred) · Carbon 800 · Carbon 600 · Bone · Lime with a Carbon mark
Never | Pale Lime. The mark loses separation between the two blobs.
PATTERN AND IMAGERY
Rule | Detail
Pattern is atmosphere, not decoration | Blob Field, Depth Field, Signal Grid or Lattice
Below 15% contrast against its ground | Always
Bleeds off the edge | Never sits in a box
Never behind the logo, body copy or an image | Lattice is the quiet ground where type must sit on pattern
Imagery is abstract and lit from within | Flow, density, depth, motion. Never a literal chart.
Never | Stock photography, people at desks, glass towers, or anything a bank would use
CONFIDENTIALITY — QUIDQUO'S OWN MARKETING
This rule governs QuidQuo's own marketing and showcase material: no real venture's positions or counterparties appear in it. Inside a venture, the founder decides what leaves, under a Permission and the Seal.
Never place in a shareable output | Reason
A named counterparty | Even obliquely, even without the name
A live position or a deal size | Same
A product screenshot containing real data | Screenshots use the demo dataset only
Anything a founder has not approved for release | The founder owns what goes out under their name
THE VENTURE'S OWN BRAND IS NOT RESTYLED
Section 08 renders the venture's logo concepts, palettes and manual pages. Those are the artifact, not the chrome. They are shown in the venture's own colours, on the ground they will actually appear on, inside QuidQuo-branded chrome. Recolouring them in Lime and Carbon would destroy the thing the section exists to show.

## 11 Working Panel

11 · THE WORKING PANEL
Where a draft is read, discussed and approved
THE LAYOUT
Conversation on the left, the draft on the right. The founder reads the actual section beside the agent explaining it. A conversation that describes a document the founder cannot see is a conversation about nothing.
Region | Contains | Behaviour
Centre | The conversation | Scrolls independently. The agent explains, asks, and responds.
Right panel | The draft section | Opens automatically when a step produces a draft. Collapsible, expandable to full width.
Panel header | Title, framework reference, state badge | The badge reads DRAFT, IN REVIEW, APPROVED or STALE.
Panel footer | Approve · Amend · Reject | Present only while the state is draft or in_review.
STATE BADGES
State | Colour | Rule
DRAFT | Signal Hold amber | Never Lime. A draft is not an action, it is a status.
IN REVIEW | Signal Hold amber | Same treatment. The distinction is in the word, not the colour.
APPROVED | Signal Up teal | Matches every other positive state in the system.
STALE | Signal Down red | A dependency moved. The section is still shown.
RULES
Rule | Reason
The panel opens on its own when a draft is produced | The founder should not have to discover that work exists.
The draft is the real section, styled as it will appear | A preview that differs from the final is not a preview.
Approve is a Lime control | It is an action the founder takes, so Lime is correct here.
The state badge is never Lime | A status is not a control. This is the rule most often broken.
On re-run the panel shows the change against the approved version | Approving a rewrite blind is not approval.
On mobile the panel is full screen with a back control | A draft crammed into a third of a phone screen will not be read, and unread drafts get approved.