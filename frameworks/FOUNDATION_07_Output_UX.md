# FOUNDATION_07_Output_UX

> **Round 2 · 16 December 2026.** Updated by the founding team from the prototype review (Framework and Agent Updates v1.3; Prototype Gap List v2.8); for Fouad's review. Governing product set: Product Story v3.9, Stage Anatomy v3.10, Roster and Orchestration v1.9, Entity and Data Model Brief v5.9, The Product Scope: Round One v5.5, My Product Decisions for the Extended Scope (16 December 2026).
> **Changed in this version:** navigation replaced by the conversational interface rule (no navigation independent of conversation; checkout and the feed the two exceptions); Arabic and right-to-left rules added: layout, Arabic type, lang and dir, alt text (FC19).


## Overview

FOUNDATION_07 — OUTPUT UX
How every agent output looks. Universal across all nine stages and all frameworks.
IDENTITY
Attribute | Value
framework_id | FOUNDATION_07_UX
Applies to | Every framework output rendered for a founder, in every stage
Owner | Deterministic render layer — agents write state, this governs presentation
Reads | packages.json · stage_groups · the output contract of the framework being rendered
Overrides | Nothing. Where a framework and this document disagree, this document wins on presentation and the framework wins on content.
THE ONE RULE
The founder must be able to read any output on a phone, in one pass, without horizontal scrolling, without truncated text, and without wondering where they are or what happens next. Everything below exists to enforce that.
SHEET GUIDE
Sheet | Covers
1 Structure | The eight main sections, sub-sections, and the required order of a section
2 Navigation | Main tabs, sub-tabs, and the continue control at the end of every sub-section
3 Components | Which component to use for which shape of content — and which never to use
4 Layout Rules | Column counts, width thresholds, alignment, and the overflow rules
5 Content Rules | Titles, tone, numbers, sources and confidence
6 Responsive | Breakpoints and what changes at each
7 Dos & Donts | The checklist. Run before any output is released.
8 Tokens | Colour, type and spacing values. Fixed.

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
4 | Conclusion | yes | What the section establishes, in prose. See below.
5 | Decision or handoff | where applicable | Recommendations, gates, or the next action
6 | Continue control | yes | See sheet 2
THE CONCLUSION BLOCK
Every sub-section ends with a conclusion before any decision or handoff. It states in prose what the work establishes, names the strongest finding, names the weakest input, and names the binding constraint if one exists. A sub-section that ends on a table ends without telling the founder what it means.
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

## 2 Navigation

2 · NAVIGATION
The founder always knows where they are, what came before, and what happens next. Round 2: there is no navigation independent of conversation. The founder moves by talking to Aether or a senior; the venture file's sections are artefacts that open beside the conversation and update in place. The tab rules below apply to the venture file as an exported document, not to the product's navigation. The two exceptions are checkout and the intelligence feed.
MAIN TABS
Rule | Detail
All nine always visible | Horizontally scrollable on narrow screens. Never collapsed into a menu.
State is shown | Completed sections are legible. The current section is highlighted with the accent underline. Future sections are dimmed but still readable.
Sticky | The tab bar remains fixed at the top while scrolling.
Numbered | Each carries its two-digit number.
Never disabled visually to the point of illegibility | A founder must be able to see the whole journey from any point.
SUB-TABS
Rule | Detail
One row, wrapping | Never scrollable. If a section has more sub-sections than fit, they wrap to a second row.
Numbered | 3.1, 3.2, and so on
Switching resets scroll | Moving between sub-tabs returns to the top of the pane
Selected state is unambiguous | Accent background, accent border and full-white text — not colour alone
THE CONTINUE CONTROL
MANDATORY. Every sub-section ends with a primary button that moves to the next sub-section. The last sub-section of a main section moves to the next main section. A founder should never have to scroll back to a tab bar to proceed.
Field | Rule
Position | End of the pane, after the conclusion and any decision block, above the footer
Label | "Continue to [number] [name]" — always names the destination, never "Next"
Style | Primary. One per pane. Never competes with a decision button.
Where a decision is pending | The decision buttons appear first, in their own block. The continue control still appears below them.
On the final sub-section | Names the next main section

## 3 Components

3 · COMPONENTS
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
A key insight worth stopping on | Finding block with an accent left border | —
A verbatim quote from a person | Quote block | A table cell
Up to four headline numbers | Hero stat strip | —
A proportion or score across items | Bar rows | A table of percentages
A question with its answer options | Question block | A table
A choice the founder must make | Action buttons in their own block | A sentence asking them to decide
PRESENTATION COMPONENTS
Used where the output IS the artifact rather than a description of it. The founder must see the thing they are approving, at the size it will be seen.
Content shape | Component | Rules
One slide of a pitch deck | Slide block — number rail, kicker, headline, body, evidence line, source footer | Every slide renders. A table of slide titles is an outline, not a deck.
A logo concept under evaluation | Concept card — mark at full size, at minimum size, in one colour, plus scored criteria row | Rendered on the ground it will actually appear on. Never described.
A colour palette option | Palette block — full swatch range by role, the selected logo applied positive and reversed, contrast line | Swatches alone are not a palette. The mark must be shown in it.
A single colour value | Swatch — colour field, name, hex, and RGB or CMYK where the palette is final | —
An incorrect use of an asset | Misuse figure — the actual error rendered, with a diagonal strike | Shown, never described. "Do not distort the logo" prevents nothing.
How much of each colour a layout uses | Proportion bar with a key | Mandatory in any brand manual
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

## 4 Layout Rules

4 · LAYOUT RULES
Column counts and widths are decided by the longest value in the group, not by how many items there are.
COLUMN COUNT
THE RULE: count the characters in the longest value in the group. Divide the container width by the column count. If any value would render in a column narrower than about 240px, reduce the column count. Three cards of long prose in a 980px container is wrong — each gets roughly 300px and the text becomes a vertical ribbon.
Longest value in the group | Columns at ~980px | Notes
Under 40 characters | 4 | Hero stats, short labels
40–100 characters | 3 | Short descriptive cards
100–250 characters | 2 | Cards with a few attributes
Over 250 characters | 1 | Full width. Prose is always one column.
Mixed within one group | Use the count for the longest | Never mix column widths inside a group
ALIGNMENT
Element | Alignment | Notes
Body text | Left | Never justified — it creates rivers on narrow columns
Numbers in a table | Right | Tabular figures, monospaced
Labels in a definition list | Left, fixed column | Wraps to above the value below 1000px
Table headers | Match the column they head | Numeric headers right-aligned
Chips and flags | Left | Never centred
Continue control | Right on wide, full-width on narrow | —
OVERFLOW — NOTHING LEAVES THE FRAME
Text running outside the visible frame is the single most damaging output error. It looks broken and it hides content. Four causes and four fixes:
Cause | Fix
A chip containing a sentence | Use a flag. Chips never wrap.
A table wider than the container | Wrap the table in a horizontally scrollable region with a stated minimum width
A long unbroken string, such as a URL or an ID | Allow the word to break
A grid column narrower than its content | Reduce the column count per the table above
DENSITY
Rule | Value
Maximum content width | 980px
Hero stat figures | Never more than 4
Findings between two tables | At least 1 — never stack tables directly
Blocks per sub-section | Between 3 and 8
Consecutive tables without prose | Never more than 2

## 5 Content Rules

5 · CONTENT RULES
What the words do. Applies to every framework equally.
TITLES
Rule | Right | Wrong
Titles name the content, plainly | Market sizing | Counting what nobody counted
No wordplay, no reveals, no headlines | Recommendations | What has to change first
No numbers as titles | Segments | Thirty-four buyers
A founder scanning the page can tell what each block contains | Existing spend | The budget nobody mentions
TONE
Rule | Notes
Plain language | If a common word exists, use it. No unexplained jargon and no invented terms.
Explain any framework term on first use | PFEUI, SOM, evidence tier — one line, in the founder's words, at the point of use
State the finding before the method | The founder wants the answer; the method supports it
Never soften a negative finding | A weak result reported strongly is the product working
Never inflate a positive one | Say what the evidence supports and no more
NUMBERS
Rule | Notes
Every figure carries its source | Named source and date, or the computation shown
Every figure carries its deduction | How it was reached, even where the source is direct
Ranges are shown as ranges | Never a midpoint presented as a fact
A gap is a gap | Never silently estimated. Recorded as unknown.
Currency stated every time | No bare numbers
Computed and claimed shown side by side | Where they differ, the difference is explained
CONFIDENCE
Rule | Notes
Score and confidence are never separated | Reporting one without the other is the most misleading thing an output can do
Simulated and real evidence are never merged | Shown in separate columns. Never averaged.
Assumption-grade values are marked at the point of use | Not collected in an appendix nobody reads
Evidence tier is stated where it caps something | And what it caps is named

## 6 Responsive

6 · RESPONSIVE
The output is read on a phone as often as on a laptop. Mobile is not a degraded view.
BREAKPOINTS
Width | What changes
Above 1000px | Full layout. Definition-list labels sit in a fixed left column.
1000px and below | Definition-list labels move above their values. Four-column grids become two.
720px and below | All grids become one column. Section headers stack. Tables scroll horizontally inside their own region with per-cell labels. Buttons become full width.
420px and below | Hero stats become one column.
MANDATORY
Rule | Reason
Viewport meta tag present | Without it nothing else works
Body prevents horizontal overflow | Stops a single wide element scrolling the whole page
Tables scroll inside a wrapper, never the page | The page never moves sideways
Every table cell carries a label attribute | Used when the table becomes a stacked list on narrow screens
Headings scale with viewport | A 30px heading is too large on a 360px screen
Touch targets at least 44px tall | Buttons and tabs
Reduced-motion preference respected | Animations disabled where requested
TEST BEFORE RELEASE
Width | Check
360px | No horizontal page scroll. No truncated text. Every button reachable.
768px | Grids have collapsed sensibly. Tables scroll rather than squeeze.
1280px | Content is centred and does not stretch beyond 980px.

## 7 Dos & Donts

7 · DOS & DON'TS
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
Test at 360px before release | Half the readers are on a phone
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

## 8 Tokens

8 · TOKENS
Fixed values. Not open to per-framework interpretation.
COLOUR
Token | Value | Use
Surface | #0F0F1E | Page background
Raised | #1D1D3B | Cards and panels
Recessed | #191934 | Nested blocks inside a card
Border | #2C2C5A | Section rules and card borders
Divider | #262650 | Table rows and list dividers
Accent | #6A00FF | Selected state, primary action, accent borders
Accent gradient partner | #7F1FE5 | Primary buttons and bars only
Data / links | #C77DFF | Identifiers, references, agent voice
Secondary text | #8A8AA8 | Labels, captions, sources
Body dim | #c4c4d8 | Finding body text
Positive | #00E5A0 | Pass, verified, improvement
Caution | #FFB020 | Partial, unknown, tension
Negative | #FF4D6D | Fail, blocked, degraded
Light surface | #F4F2FA | Print and export — AND any surface where an asset must be judged as it will be seen (logo concepts, palettes, manual pages). Outside those, never.
TYPE
Role | Family | Size
Headings | Sora, weight 400 | 30px page · 19px section · 15px block, scaling down on narrow screens
Body | Inter, weight 400 | 13.5px, line height 1.62
Numbers and identifiers | JetBrains Mono | Tabular figures, always
Labels | Inter, weight 500 | 10px, uppercase, letter-spacing 0.14em
Never | — | No more than three families. No decorative faces.
SPACING
Element | Value
Content max width | 980px
Page padding | 28px desktop · 16px mobile
Between sections | 36px
Card padding | 16–20px
Grid gap | 12px
Corner radius | 14px cards · 9px buttons · 20px chips