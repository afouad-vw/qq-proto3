# FOUNDATION_05_Framework_Template

> **Round 2 · 16 December 2026.** Updated by the founding team from the prototype review (Framework and Agent Updates v1.3; Prototype Gap List v2.8); for Fouad's review. Governing product set: Product Story v3.9, Stage Anatomy v3.10, Roster and Orchestration v1.9, Entity and Data Model Brief v5.9, The Product Scope: Round One v5.5, My Product Decisions for the Extended Scope (16 December 2026).
> **Changed in this version:** adds the step map, the requirement document and the one-model rule; counts corrected (FC1, FC2, FC13).


## Overview

FRAMEWORK TEMPLATE
The structure all 46 frameworks follow (36 venture frameworks and 10 platform frameworks). Edition 03 added Elicitation and Session; Round 2 adds the step map (section 4b) and the requirement document (section 14), and one model per file in the namespace FOUNDATION_01 assigns.
WHY A TEMPLATE
Your source files used three different column layouts. A single structure means one converter, one validator, and one mental model — and it makes the pipeline from workbook to agent prompt automatic.
SHEET GUIDE
Template | The 13 sections and what each must contain
Section Notes | What makes each section good rather than merely present

## Template

THE 13 SECTIONS
# | Section | Contains | Becomes which sheet
1 | Identity | framework_id · stage · owner agent · mode · version · source file | Overview
2 | Purpose & trigger | What it produces · when it runs · when it does NOT run | Overview
3 | Prerequisites | Required state fields with min status · optional fields · blocking behaviour | Overview
4 | Method | Ordered procedure — step, action, output, rule | Method
4b | Step map | Each method step marked code, single call, agent or person (a human gate) | Step Map
5 | Elicitation | Pause points — where the framework stops and asks the founder, the question asked, the options offered, and what happens if they choose otherwise. Plus what the agent must never ask. | Elicitation
6 | Session | The working loop: what each step drafts, how it is shown to the founder, and what it commits to the venture file on approval. | Session
7 | Decision rules | Thresholds and judgment calls | Decision Rules
8 | Output contract | Typed fields written to state, with max array bounds | Output Contract
9 | Evidence & confidence | What confidence each output needs, and what to do when unavailable | Domain sheet or Output Contract
10 | Quality bar | Checkable pass/fail criteria | Quality & Anti-Patterns
11 | Anti-patterns | What bad output looks like, concretely | Quality & Anti-Patterns
12 | Downstream contract | Who consumes this and what they need | Output Contract
13 | Worked example | One complete example at the standard you want | Worked Example
14 | Requirement document | The business problem, the current workflow, scope, guardrails and human review, evaluation and success criteria (acceptance criteria locked before the build), security and governance. For a venture framework it lives in its agent's file; for a platform framework, in the framework | Requirement Document
15 | One model | The sheets are written to the Method, Decision Rules and Output Contract, in one namespace. Two models in one file is a fault (FC1) | All sheets

## Section Notes

WHAT MAKES EACH SECTION GOOD
Section | The difference between present and good
Purpose & trigger | Skip conditions matter as much as run conditions. Not every framework applies to every venture.
Prerequisites | State the fallback for every optional field. "If missing: proceed, mark confidence as assumption" is actionable; silence is not.
Method | An ordered procedure the agent executes — not a description of the topic. Each step has an action and an output.
Step map | Rules are enough wherever they are: a step that can run as code must, because code is cheaper, faster and testable. Reserve agent steps for judgement.
Elicitation | The test: could the agent answer this itself from evidence? If yes, it must not ask. A framework that asks the founder for its own output has failed. Ask only for selection, scope, price, risk appetite and trade-offs — and name the recommendation rather than presenting a neutral menu.
Session | The test: does every step name what it drafts and where that lands in the venture file? A framework whose steps produce decisions but no sections gives the founder a conversation and an empty file. Nothing reaches the Venture Context unapproved.
Decision rules | THE MOST IMPORTANT SECTION. This is where your expertise gets encoded. A framework without decision rules produces a competent-sounding average of everything the model has read about the topic.
Output contract | Typed fields with array bounds, not a prose template. Bounds are what prevent overwhelming output.
Quality bar | Assertions that can be evaluated, not aspirations. Aether validates against these.
Anti-patterns | Higher leverage than tips, because they give the agent something to check its own draft against.
Worked example
THE TEST FOR A DECISION RULE
A good decision rule is DECIDABLE — two people applying it to the same input reach the same answer.  "Consider market size carefully" is not a rule. "SOM > 5% of SAM at year 3 requires explicit justification" is.