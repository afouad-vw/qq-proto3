# CHANGELOG_Round2

> **Round 2 · 16 December 2026.** What changed in the frameworks, foundations and agent files after the prototype review (Framework and Agent Updates v1.3; Prototype Gap List v2.8). Fouad had no comments, so the founding team made the updates; Fouad reviews. Each changed file carries its own "Changed in this version" note at the top. CHANGELOG_Dec2026_Update.md is kept unchanged as history.

## Governing product set

Product Story v3.9 · Stage Anatomy v3.10 · Roster and Orchestration v1.9 · Entity and Data Model Brief v5.9 · The Product Scope: Round One v5.5 · My Product Decisions for the Extended Scope (16 December 2026) · Licence Decision Record and Register v1.

## Items

Item | Status | Where
FC1 One model per file | Partly done. F_06B's duplicated tables removed and its namespace unified on valuation.*; F_04B1 on business_model.*; F_04C5 on operations.*; F_02B on subscription.*. Every other listed framework states that its Method, Decision Rules and Output Contract govern. The generator (v2.0, 17 December 2026) puts those three first in every framework prompt and marks every other sheet as reference that gives way to them; the sheets' own text is rewritten when each framework is next revised. | 21 frameworks
FC2 Counts and numbering | Done in the Master Guide (46 frameworks, Build's 25 modes, 18 gates under eight thresholds) and FOUNDATION_05. | 00_MASTER_GUIDE, FOUNDATION_05
FC3 Leftover lines | Done: F_04C3 (not outcome-priced), F_01, F_02, F_04C4 (no studio network), F_04C6 (EDA line), F_05B (Build Kit; Build Guide is QuidQuo's own), F_06C (post-round cap table out), F_06D (investment.target_list only). | As listed
FC4 SOM | Done (D6): recorded inside the model, blocks every outgoing artefact while revenue exceeds SOM. O1 and O2 adopted as recommended. | F_04A, F_04D, F_06E, F_06A
FC5 Divergence against dispute | Done (D7), registers.conflicts typed. | F_01, F_02B, F_06E, FOUNDATION_01
FC6 F_06F to Round 1 | Done: verified-email link, investors as Parties with a counterparty role, gate at Disclose only, no Aether for investors. | F_06F
FC7 One reliability scale | Done: F_03K's scale everywhere; "verified" only on the Seal check page and in the verified-email link. | F_01, F_02, F_03K, F_04A, F_04V, F_06E, F_06G, F_07
FC8 Agent files lag FOUNDATION_04 | Done: Handoffs and Rhythm sheet added; Presence corrected; both doors in Release 1. The generator (build/build_agent_prompts.py v2.0, 17 December 2026) now reads the Agents, Human Gates, thresholds, both handoff tables and Aether's rhythm, and every generated agent prompt carries them. | FOUNDATION_04, AGENT_*
FC9 Citations | Done: current product set cited throughout. | 8 files
FC10 Metrics | Done: the 2026 investor lens in F_07, F_04C8, F_04D, F_06B; burn formula corrected; burn multiple added; MAGNiTT no longer a revenue benchmark; USD beside local currency (also F_06D). | As listed
FC11 Pricing | Done: F_02B rewritten on the plans set on 16 December 2026; packages.json specified in PL_08. | F_02B, PL_08
FC12 Exits and updates | Done: local exit paths; four-scenario waterfall in F_06G and F_06H with terms.exit.waterfall in the contract; F_09 fed by the monthly recap, holders only. | F_06G, F_06H, F_09
FC13 Anthropic's playbook | Done: requirement document in every agent file; Agent Build Standard in FOUNDATION_04; a step map in every framework (first classification, for the CTO to confirm); template updated. | All
FC14 New frameworks | Done: PL_01 to PL_10 (IDs F_11 to F_14 stay reserved for the investor side and Release 4). | PL_*
FC15 Rule-sets | Done: 30 rule-sets written down in FOUNDATION_08 Rule Sets; PROG renamed the deferred character set. An original supplied later replaces the matching entry. | FOUNDATION_08
FC16 One gate table | Done: owned by F_06E; assessment.readiness_gate moved from investment.*. | F_06E, F_06A to F_06D, FOUNDATION_01/02/06
FC17 The firewall | Done: F_06A no longer re-runs scoring. | F_06A
FC18 Namespaces and paths | Done: assessment.performance.*, subscription.recommendation.*, stale validation.* paths, one dilution engine, five platform namespaces. | FOUNDATION_01/02, F_02B, F_07 and others
FC19 Localisation | Done: Egyptian entity forms and holding routes; PDPL direct-marketing consent; regional accounting and payment tools (read-only API check outstanding, DATA NEEDED from the CTO); Arabic and right-to-left; confidentiality scoped; conversational interface rule. | F_04C6, F_04C4, F_05C, F_07, FOUNDATION_07
FC20 Outside investors and holders | Done: all five places point to PL_03. | F_06E, F_06F, F_06H, F_09, FOUNDATION_02
FC21 Regulatory questions | Done: tracked in each framework against the register (R-06 to R-32). No rule changed. | 14 files
FC22 Smaller faults | Done: F_04V routing, F_06A exit slide and share_events, F_06C scopes renamed Overview, Full and Deep, F_06D organisations first, F_08 feed and sources, F_10 Release 1 and ask-first publishing, Master Guide decisions 5, 6, 7 closed. Open: F_05B's two "six checks" and 6.2 against 9.2, and the unsourced benchmarks in F_06G and F_06H, which need the source workbooks. | As listed
FC23 Build files | Done (17 December 2026): rebuilt by the founding team in the build pack (folder section 05 Build): the generator and its prompts, manifest.json, stepmaps.json, build/packages.json (PL_08), seed/venture.json and seed/evals.json (50 cases), the typed contract and its seed adapter. Nothing is needed from Fouad. | 05 Build
FC24 Fouad's open flags | Answered: the secondaries kit stays a Release 4 decision (no new senior); organisation bands sit inside 30% to 50%, set by the founding team; F_04C8 keeps venture file section 6.8; Team staffs the seniors Staffing recommends and Full team all nine; Fouad's product-module note goes in with "MVP" removed. | This file
FC25 Generator checks | Done (17 December 2026): the generator checks every step map against its Method. One fix: a stray row from F_06A's ordering table removed from its step map. F_06D's output contract sits in its combined Output & Quality sheet and is read from there. | F_06A, F_06D

## Decisions applied

D1 strongest model = best on the evaluation set, same for everyone · D2 pricing rule 1 · D3 investor research · D4 brand names (15 to 25 generated, search on a shortlist of up to 10) · D5 plans staff seniors · D6 SOM · D7 dispute · D8 vital signs · D9 USD beside local currency · D10 direct door gate · D11 real data in the closed beta under the Licence Decision Record.
