# PL_05_Landing

> **Round 2 · 16 December 2026.** New platform framework (Framework and Agent Updates v1.3, part 5; FC14). Written to FOUNDATION_05, with its step map and requirement document; for Fouad's review and the CTO's build.

## Overview

PL_05 — LANDING
PURPOSE
The landing page answers with pre-written answers only, with no model call, and holds access requests apart from users until an invitation is accepted (Entity and Data Model Brief v5.9, 2.25).
Attribute | Value
framework_id | PL_05
Owner | Aether (pre-written answers only)
Release | 1
Produces | The landing page's answers; access requests
Reads | The canonical fact sheet in the Landing Page Brief v2.0
Writes | Access requests in the admin system, outside the product's records
Gate to enter | None; public
Governing sources | Product Story v3.9 · Stage Anatomy v3.10 · Roster and Orchestration v1.9 · Entity and Data Model Brief v5.9 · The Product Scope: Round One v5.5 · My Product Decisions for the Extended Scope (16 December 2026)

## 1 Rules

1 RULES
Rule | Detail
Pre-written answers only | No model call on the landing page; Aether stands behind the answers, with the first live answer after sign-up
Claims ledger | Every claim on the page traces to the canonical fact sheet
Access requests are leads | Kept only to review and follow up; nothing flows into the product's records before an invitation
Invitation | Accepted, it creates the Party and the Membership; only what the person confirms carries over
Never "exchange" in the present tense | Descriptor until licensed: "Private markets, run with agents."

## Method

METHOD
Step | Action | Output | Rule
1 | Serve a pre-written answer | Answer | No model call
2 | Record an access request | Access request | Outside the product's records
3 | A person reviews and invites | Invitation | HUMAN GATE
4 | On acceptance, create the Party and Membership | party, membership | Only confirmed data carries over

## Step Map

STEP MAP
Step | Action | Runs as
1 | Serve a pre-written answer | code
2 | Record an access request | code
3 | A person reviews and invites | person
4 | On acceptance, create the Party and Membership | code

## Decision Rules

DECISION RULES
Rule | Threshold | Action | Rationale
No model call | Every visitor question | Pre-written answers only | Cost and control before a visitor is a user
Leads apart | Every access request | Never in product records before an invitation | Lawful basis

## Output Contract

OUTPUT CONTRACT
Field path | Type | Confidence | Notes
access_requests[] | array | recorded | In the admin system, with its own retention

## Quality & Anti-Patterns

PASS CRITERIA
1 | Zero model calls on the landing page
2 | Every claim in the claims ledger
3 | No access request in product records
ANTI-PATTERNS
Anti-pattern | Why it fails
A chatbot on the landing page | Cost and claims outside control
Copying a lead into the product | Data without a basis

## Requirement Document

REQUIREMENT DOCUMENT
Element | Content
Business problem | Visitors need answers and a way in before they are users
Current workflow | Waitlist forms
Scope | As above
Guardrails and human review | Invitations by a person; Fouad's sign-off before launch
Acceptance criteria | Acceptance criteria locked before the build; cases in the evaluation set (trajectory and cross-side leak cases where an agent is involved); shadow mode in Stage 0; regression evaluations on every change, a model upgrade included
Security and governance | Hosting of the admin system, email sender and booking tool is a tracked regulatory question (R-29)
Owner | The CTO (owner until further notice); Fouad second signatory and reviewer of appeals; a named backup
