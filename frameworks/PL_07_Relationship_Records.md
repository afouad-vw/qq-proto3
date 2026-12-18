# PL_07_Relationship_Records

> **Round 2 · 16 December 2026.** New platform framework (Framework and Agent Updates v1.3, part 5; FC14). Written to FOUNDATION_05, with its step map and requirement document; for Fouad's review and the CTO's build.

## Overview

PL_07 — RELATIONSHIP RECORDS
PURPOSE
The relationships a venture carries (advisers, investors, partners, customers who vouch) are a moat. Each is kept as a record with its source and consent, never as a scraped network.
Attribute | Value
framework_id | PL_07
Owner | Identity
Release | 1
Produces | Relationship records: the relationships the venture carries, the fourth moat
Reads | Onboarding, Deal Flow contacts, Presence contacts, holdings
Writes | relationships.*
Gate to enter | A lawful basis for each record
Governing sources | Product Story v3.9 · Stage Anatomy v3.10 · Roster and Orchestration v1.9 · Entity and Data Model Brief v5.9 · The Product Scope: Round One v5.5 · My Product Decisions for the Extended Scope (16 December 2026)

## 1 Record

1 RECORD
Field | Rule
Party | The person or organisation, as a Party
Relationship | What it is (adviser, investor, partner, customer, other)
Source | Where it came from: the founder, a deal, a gathering, a holding
Consent or basis | The lawful basis, and consent where required
Strength | As the founder states it; never inferred from a network
Visibility | The venture's members by Membership; never another venture

## Method

METHOD
Step | Action | Output | Rule
1 | Capture a relationship from its source | relationships[] | Source and basis recorded
2 | Founder confirms the record | Confirmation | HUMAN GATE for anything leaving the venture
3 | Link to deals, holdings or contacts | Links | By reference

## Step Map

STEP MAP
Step | Action | Runs as
1 | Capture a relationship from its source | code
2 | Founder confirms the record | person
3 | Link to deals, holdings or contacts | code

## Decision Rules

DECISION RULES
Rule | Threshold | Action | Rationale
Source and basis | Every record | Required | Relationships are personal data
Never pooled | Across ventures | Barred | Confidentiality

## Output Contract

OUTPUT CONTRACT
Field path | Type | Confidence | Notes
relationships[] | array | recorded | As above

## Quality & Anti-Patterns

PASS CRITERIA
1 | Every record has a source and a basis
2 | No record visible to another venture
ANTI-PATTERNS
Anti-pattern | Why it fails
Importing a whole LinkedIn network | Personal data without a basis
Inferring strength | Profiling a person

## Requirement Document

REQUIREMENT DOCUMENT
Element | Content
Business problem | A venture's relationships are valuable and usually live only in the founder's head
Current workflow | Spreadsheets and memory
Scope | As above
Guardrails and human review | The founder confirms
Acceptance criteria | Acceptance criteria locked before the build; cases in the evaluation set (trajectory and cross-side leak cases where an agent is involved); shadow mode in Stage 0; regression evaluations on every change, a model upgrade included
Security and governance | One short-lived, scoped credential per run; personal data tokenised in Egypt before any model call outside it; one fixed model region; every record carries the agent and version that produced it. Relationships as personal data is a tracked regulatory question (R-27)
Owner | The CTO (owner until further notice); Fouad second signatory and reviewer of appeals; a named backup
