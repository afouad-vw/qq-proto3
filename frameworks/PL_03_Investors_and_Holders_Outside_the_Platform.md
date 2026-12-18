# PL_03_Investors_and_Holders_Outside_the_Platform

> **Round 2 · 16 December 2026.** New platform framework (Framework and Agent Updates v1.3, part 5; FC14). Written to FOUNDATION_05, with its step map and requirement document; for Fouad's review and the CTO's build.

## Overview

PL_03 — INVESTORS AND HOLDERS OUTSIDE THE PLATFORM
PURPOSE
In Release 1 investors and holders do not have accounts. They reach the venture through one channel: a verified-email link with a notice, structured capture of what they do, and "Ask a question to the founder". No agent answers an outside investor or holder.
Attribute | Value
framework_id | PL_03
Owner | Deal Flow (investors) and Investor Relations (holders); the founder sends
Release | 1
Produces | Verified-email links with their notice; questions routed to the founder; structured capture
Reads | access.permissions[]; holdings.*; the granted sections
Writes | access.links[], access.questions[]
Gate to enter | A founder-granted Permission
Governing sources | Product Story v3.9 · Stage Anatomy v3.10 · Roster and Orchestration v1.9 · Entity and Data Model Brief v5.9 · The Product Scope: Round One v5.5 · My Product Decisions for the Extended Scope (16 December 2026)

## 1 The Link

1 THE LINK
Element | Rule
Verified-email link | Sent to the named person; opens only after their email is verified; no password, no credentials
Notice | Who holds the data, why, and how to ask for it to be removed
Scope | Only the sections the Permission grants; changing a live link is not permitted
Structured capture | Opens, views and downloads by section, recorded and metered
Ask a question to the founder | The question reaches the founder; Deal Flow or Investor Relations drafts an answer from the granted sections; the founder edits and sends
Revocation | Instant; the link stops resolving; the record of what was shared is kept

## 2 Who Uses It

2 WHO USES IT
Party | For
An investor in the raise | Teaser, deck, data room sections, proposals sent by the founder (F_06F, F_06H)
A holder after the close | Updates, reports, requests, governance actions (F_09)
A grantee after a material change | The notice of a new composite (F_06E; FOUNDATION_02 NOTIFY)

## Method

METHOD
Step | Action | Output | Rule
1 | Founder grants a Permission | access.permissions[] | HUMAN GATE
2 | Send the verified-email link with its notice | access.links[] | On the founder's confirmation
3 | Capture opens, views and downloads | access.events[] | Metered
4 | Route a question to the founder | access.questions[] | No agent answers
5 | Draft an answer from the granted sections | Draft | For the founder to edit and send
6 | Founder sends the answer | Sent answer | HUMAN GATE

## Step Map

STEP MAP
Step | Action | Runs as
1 | Founder grants a Permission | person
2 | Send the verified-email link with its notice | code
3 | Capture opens, views and downloads | code
4 | Route a question to the founder | code
5 | Draft an answer from the granted sections | single call
6 | Founder sends the answer | person

## Decision Rules

DECISION RULES
Rule | Threshold | Action | Rationale
No agent answers | Any outside investor or holder | Route to the founder | An agent speaking for the venture creates commitments
Granted sections only | Every draft | Draw only on what the Permission grants | Silent widening of access
Verified email | Every link | No password or credential | Fewer secrets, clearer identity

## Output Contract

OUTPUT CONTRACT
Field path | Type | Confidence | Notes
access.links[] | array | recorded | Grantee, scope, expiry, status
access.events[] | array | computed | Opens, views, downloads
access.questions[] | array | recorded | Question, draft, sent answer, who sent it

## Quality & Anti-Patterns

PASS CRITERIA
1 | No outside party ever receives an agent's words directly
2 | Every link has a notice and a scope
3 | Every question reaches the founder
ANTI-PATTERNS
Anti-pattern | Why it fails
An agent replying to an investor | Makes QuidQuo a party to the relationship
A link with credentials | A password to lose and a weaker identity

## Requirement Document

REQUIREMENT DOCUMENT
Element | Content
Business problem | Founders need to share and answer before investors have accounts, without losing control
Current workflow | Email attachments and data-room links with passwords
Scope | As above, Release 1; investors gain accounts in Release 2
Guardrails and human review | Every share and every answer is the founder's
Acceptance criteria | Acceptance criteria locked before the build; cases in the evaluation set (trajectory and cross-side leak cases where an agent is involved); shadow mode in Stage 0; regression evaluations on every change, a model upgrade included
Security and governance | One short-lived, scoped credential per run; personal data tokenised in Egypt before any model call outside it; one fixed model region; every record carries the agent and version that produced it. The controller position and the notice are a tracked regulatory question (R-17)
Owner | The CTO (owner until further notice); Fouad second signatory and reviewer of appeals; a named backup
