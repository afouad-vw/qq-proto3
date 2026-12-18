# Handover: aligning the landing page and the prototype with the product sources

**From:** P2 (Fundraising and Investor Relations), with Karim
**To:** P5 (Product and Engineering)
**Date:** 8 December 2026
**Audience:** internal. Fouad, who built both surfaces, and the CTO for anything technical.
**Surfaces reviewed:**
- Landing page: https://qq-land2.vercel.app/
- Prototype: https://qq-proto2.vercel.app/

---

## 1. Why this comes to you

P2 reviewed both surfaces on 7 December 2026, in a browser, on desktop and on a phone-sized screen. They are strong, and above the usual pre-seed standard. The prototype in particular puts the product's evidence discipline on screen.

The gaps are alignment, not craft. In several places the surfaces say something the product sources have already decided otherwise. That is P5's to fix, because the product sources are P5's and they win over any other document.

**The job:** make both surfaces reflect the product sources and the Product design (F_04C2) faithfully, on desktop and on a phone. Then send them back to P2 for a second review against the checklist in section 7.

**Not the job:**
- Redesigning the visual identity, unless a fix requires it.
- Deciding anything still open. Section 5 lists what is open and how to word around it.

## 2. What you have with this handover

Karim is sharing these alongside this note.

| Group | Documents |
|---|---|
| Product sources (these govern) | My Product Decisions for the Extended Scope (27 November 2026); Product Story v3.7; The Product Scope: Round One v5.3; Product Release Strategy v6; Roster and Orchestration v1.7; Stage Anatomy v3.8; Entity and Data Model Brief v5.7; Experience and Visual Brief v3; MAD Section 5 v24; Release Dates and Roadmap Workshop v1 |
| Product design | QuidQuo_04C2_Product_Design v0.1 and its annex |
| Business context | Market context v0.23; Strategic context v0.6; Commercial plan v0.14 with Cost Model v0.10 |
| Supporting | Brand Manual (Edition 03); the Terminology Glossary in the knowledge file |

**Rule of precedence:** product sources, then Product design, then the business context. Where a surface and a product source disagree, the product source wins unless Karim decides otherwise.

## 3. Landing page: what to change

### Must fix before it goes live

| # | What the page does now | What the sources say | Source |
|---|---|---|---|
| L1 | Spells out "quid pro quo" ("QuidQuo takes its name from quid pro quo…") | The Latin phrase is never spelled out in external copy. In English it often means an improper, hidden exchange. Explain the name by what it does: something for something, given and confirmed by both sides, in the open | Product Decisions §2.2; MAD Section 5 |
| L2 | The "Eleven seniors" list numbers Aether as senior 01 | Aether is the chief of staff, not one of the eleven. The roster is Aether plus eleven named seniors: seven shared, two per side | Product Decisions §4; Roster v1.7 |
| L3 | "Nine sub-agents, from the idea to investment readiness" | Build works ten development modules. In Release 1 a founder's team is nine seniors. Use either fact correctly, never "nine sub-agents" | Product Scope v5.3; Stage Anatomy v3.8 §10 |
| L4 | The request-access form sends nothing. It says so honestly in the preview | Before go-live: a privacy notice, a stated purpose and a storage location cleared by P4. If the form tool stores data outside Egypt, that is a cross-border transfer | Release Strategy §2, §3.5 |
| L5 | The form's stage options are Idea, Prototype, Early revenue, Growing | Use the stages the free assessment reads: wannabe (no idea yet), idea, building, traction or raising. One vocabulary everywhere (see P11) | Stage Anatomy §7.1 |
| L6 | The privacy policy names QuidQuo the controller of the investor contacts founders log | Leave this open (decision D-A in section 5). Hold any wording that commits to controller or processor until Karim decides | Entity Brief §3; Product design annex |

### Should fix

| # | Issue | Direction | Source |
|---|---|---|---|
| L7 | The hero stays blank for about 3 to 4 seconds before the 3D scene appears, on desktop and on a phone | Show the headline at once, with a still poster frame while the scene loads | Benchmark: state the value in the first screen |
| L8 | The page is about 37 screens long (28,451 px at a 768 px viewport), driven by scrolling a 3D scene | Shorten it. The strongest AI-product landing pages make the case in a few sections | Benchmark |
| L9 | Some text sits over the busy 3D scene and is hard to read | Keep body text on a plain surface | Experience Brief §2 (pattern under 15% contrast, never behind body copy) |
| L10 | The agents are drawn as robots, Aether as a robot with a halo | The brief puts Aether as an avatar held in the Blob, the seniors as line icons, and QuidQuo never as a character or mascot. Either align the visuals or propose a brief change to Karim. Do not leave the two in conflict | Experience Brief §1, §3.7, §4 |
| L11 | The brand signature and the Release 1 chapter line are missing | Add "Fair value, both ways." as the signature and "Every exchange, on the record" for Release 1. The descriptor is "Private markets, run with agents." | Product Decisions §2.2 |
| L12 | No credibility near the call to action | Add team and programme credibility, with no real venture data | Release Strategy §3.5 |
| L13 | 8 of 12 images have no text alternative, and the page declares no language | Add alt text and `lang="en"` | Experience Brief §7 |

**Keep:** the closed-beta line ("Closed beta for founders. Investors join in the next release."), the honest form preview, the document-sharing checkbox, the reduced-motion support and "request access" rather than "sign up".

## 4. Prototype: what to change

### Must fix

| # | What the prototype does now | What the sources say | Source |
|---|---|---|---|
| P1 | Tier and kit prices are shown in EGP (tiers 2,400 / 4,500 / 6,900 a month, kits 900 to 2,200), labelled "indicative" | Prices are an open founder decision, and nothing outside the founding team quotes them. These figures are also about a third of the Commercial plan's (the full founder team at $399, about EGP 21,470 a month). Replace every figure with "Set with founding-member pricing". Keep the structure: tier, kits, capacity | Release Strategy §7; Commercial plan v0.14; P2 standing rule |
| P2 | "Verified" appears about 160 times, mostly as chips on founders' career histories ("Verified", "Registry-verified", "GitHub-verified") | "Verified" appears only on the Seal check page ("Verified on QuidQuo: authentic and unchanged") and, from Release 2, on identities QuidQuo has verified. Show evidence by tier and source instead, for example "Evidenced · company registry" | Entity Brief §2.20, §8; Experience Brief §3.2 |
| P3 | Release 2 and 3 features appear without labels: a Match room and a Diligence room with an investor's agents, a family office deal moved to Closed, an investor sign-up path ("Founders and investors start here") | It is fine as a vision demo, but every screen beyond Release 1 must say which release it belongs to. The Release 1 sign-up is founders only. Rooms are Release 3, information rooms first. Investors arrive in Release 2 | Product Decisions §3; Release Strategy §0 |
| P4 | Onboarding opens with Identity | Aether meets the user first. Partway through, Aether introduces Identity by name. That first handoff is designed to feel like meeting a colleague | Stage Anatomy §6; Product design j_01 |
| P5 | The home screen has no conversation. "Talk to Aether" is two clicks away, and a six-icon top bar acts as a menu of destinations | No navigation independent of conversation. The default view is Aether's conversation beside the Command Centre. Bookmarks to artefacts are fine; a destination menu is not | Product Story; MAD Section 5; Product design Step 4 |
| P6 | "MVP" appears in tier copy ("The whole build, to MVP") and as a venture-development stage | "MVP" is retired. Remove it from the tier copy now. Ask P1 whether a venture's own maturity ladder may use it; until P1 answers, use "working product" | Glossary; Product Decisions (26 November) |
| P7 | The rooms page reads "Agent-to-agent · Level 4.5" with no "Hosted on QuidQuo" | The room header carries the mark at 32 px with "Hosted on QuidQuo". Drop "Level 4.5" from user copy, which is internal language. The steward's notices are impersonal and in mono | Experience Brief §3.3 |

### Should fix

| # | Issue | Direction | Source |
|---|---|---|---|
| P8 | No Stop control is visible on the "Team at work" items | Every agent-working state carries a Signal Hold dot, what the agent is doing, and a Lime Stop control | Experience Brief §3.4 |
| P9 | The consent screen offers "Third-party contact data" as the user's optional toggle | A founder's toggle cannot be the legal basis for holding other people's data. Hold the wording until decision D-A; meanwhile describe what is kept and why, without presenting it as the user's consent | Entity Brief §3 |
| P10 | Consent copy says processing outside Egypt runs "under standard contractual clauses" | That is EU wording. Egypt's cross-border rules run through the PDPC. Ask P4 for the wording | Entity Brief §4; Product Decisions §11 |
| P11 | Three stage vocabularies across the landing page, the prototype and the sources | One vocabulary, the free assessment's stages | Stage Anatomy §7.1 |
| P12 | None of the 31 images has a text alternative; no language attribute; icon-only top navigation | Alt text, `lang`, visible labels or tooltips on icons. Every state carries its words, never colour alone | Experience Brief §7 |
| P13 | Panels take about 3 seconds to open, and text overlaps while they animate | Short, settled motion; content readable at every frame | Experience Brief §2.1, §7 |
| P14 | Demo names (Riverbend Ventures, Medhat Family Office, and others) | Confirm all are fictional, so nothing reads as a real counterparty | P2 confidentiality |

**Keep:** the consent screen's structure (unbundled, improvement permission off by default, PDPL cited); the Assessment's voice ("Where I have no data I record a gap rather than estimating one"); Staffing's honesty (capacity is not a kit, ranking is never for sale, Releases 3 and 4 not sold ahead); the feed surfacing contradictions; the simulated committee labelled as simulated. These are the product sources working as written.

## 5. Open decisions: word around them, do not decide them

Karim has these under consideration. Until he decides, the surfaces must not commit to an answer.

| # | Decision | What it touches | Until decided |
|---|---|---|---|
| D-A | QuidQuo's role over the investors founders log (processor for the founder, or controller) and counsel's confirmation | Privacy policy (L6), consent screen (P9) | Neutral wording: what is kept, why, minimised to a business relationship |
| D-B | Hosting location and the Data Protection Officer | Privacy policy, consent screen | Keep "in Egypt or where the Egyptian regulator accepts"; name no provider or officer |
| D-C | The closed beta's thresholds and the readiness-gate definition | Any traction or readiness claim | No readiness or traction claims on either surface |
| D-D | Prices and plan names (founding-member pricing) | Prototype Purchase screen (P1) | Structure only, no figures. Plan names never use "QuidQuo" |
| D-E | Device priority | Where phone design effort goes | Make both surfaces work on a phone. Prototype confirmations must work on a phone |

## 6. What the review did not cover

Please check these yourselves, and they will be in the second review:
- the prototype on a phone, every screen;
- Venture Context, Fundraising Pipeline, Knowledge Base and Connectors in depth;
- whether the QuidQuo Seal, its check page and the confirmation moment ("Both sides confirmed. Recorded.") are built as the Experience Brief specifies;
- the pivot path, and capacity running out mid-cycle (the team slows and says so, rather than stopping).

## 7. Acceptance checklist for the second review

P2 will re-review against this list. Each line should be true on desktop and on a phone.

**Words**
- [ ] No "quid pro quo" in external copy; no "MVP"; no retired terms from the glossary
- [ ] "Verified" only on the Seal check page (and, from Release 2, verified identities)
- [ ] No prices anywhere; no dates, only gates; QuidQuo never called an exchange in the present tense
- [ ] Brand signature, product line and the Release 1 chapter line used as specified
- [ ] One stage vocabulary across both surfaces

**Facts**
- [ ] Aether plus eleven seniors, seven shared, nine on a Release 1 founder team; Build's ten modules
- [ ] Every screen beyond Release 1 labelled with its release; the Release 1 sign-up is founders only
- [ ] The free assessment shown as free, shaped to the stage, the same judge for free and paying users, ending with the team's first three tasks drafted

**Experience**
- [ ] Aether meets the user first and hands to Identity
- [ ] Aether's conversation is the default view beside the Command Centre; no destination menu
- [ ] Stop on every agent-working state; rooms "Hosted on QuidQuo"; steward notices impersonal
- [ ] Visual language either matches the Experience Brief or a brief change has been approved by Karim

**Data and compliance**
- [ ] The landing form has a privacy notice, a purpose and a storage location cleared by P4
- [ ] The privacy policy and consent screen do not pre-empt decisions D-A and D-B

**Quality**
- [ ] The headline is visible at once on load; body text readable over every background
- [ ] Alt text, a language attribute, labelled icons; states carry words, not colour alone
- [ ] Reduced motion respected; panels readable while they animate

## 8. Coming back

When both surfaces are updated, send P2 the links and a short note of what changed against each item number (L1 to L13, P1 to P14), plus anything you chose not to change and why. P2 will re-review against section 7 and come back with a single list: what passed, and anything still open.
