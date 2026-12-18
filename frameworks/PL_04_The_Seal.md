# PL_04_The_Seal

> **Round 2 · 16 December 2026.** New platform framework (Framework and Agent Updates v1.3, part 5; FC14). Written to FOUNDATION_05, with its step map and requirement document; for Fouad's review and the CTO's build.

## Overview

PL_04 — THE SEAL
PURPOSE
The QuidQuo Seal certifies origin, integrity, time and evidence on every document that leaves a team. It never certifies merit. It is issued by the platform from the record, never by an agent (Entity and Data Model Brief v5.9, 2.20).
Attribute | Value
framework_id | PL_04
Owner | The platform (deterministic); never an agent
Release | 1
Produces | A Seal on every document that leaves a team; the public check page
Reads | The document version, its claims and their origin (own material or public)
Writes | seal.*
Gate to enter | A document leaves a team on a person's release
Governing sources | Product Story v3.9 · Stage Anatomy v3.10 · Roster and Orchestration v1.9 · Entity and Data Model Brief v5.9 · The Product Scope: Round One v5.5 · My Product Decisions for the Extended Scope (16 December 2026)

## 1 What a Seal Holds

1 WHAT A SEAL HOLDS
Field | Content
Document | The version sealed and a fingerprint of its content
Issuer | The party and the venture or vehicle
Time | When it was issued
Evidence | A summary per claim: own material or public
Status | Current, superseded or withdrawn
Check page | Public; anyone with the document can confirm what the Seal says; "verified" appears here only

## Method

METHOD
Step | Action | Output | Rule
1 | A person releases the document | Release | HUMAN GATE
2 | Fingerprint the document and collect claim origins | seal.record | Deterministic
3 | Issue the Seal | seal.record | Platform only
4 | Publish the check page entry | seal.check | Public
5 | Supersede or withdraw on a new version | seal.status | Never deleted

## Step Map

STEP MAP
Step | Action | Runs as
1 | A person releases the document | person
2 | Fingerprint the document and collect claim origins | code
3 | Issue the Seal | code
4 | Publish the check page entry | code
5 | Supersede or withdraw on a new version | code

## Decision Rules

DECISION RULES
Rule | Threshold | Action | Rationale
Never merit | Every Seal | Origin, integrity, time, evidence only | A Seal read as a rating would be investment advice
Platform only | Every issue | No agent issues or words a Seal | Integrity of the record
Never deleted | Superseded or withdrawn | Status changes, record stays | Auditability

## Output Contract

OUTPUT CONTRACT
Field path | Type | Confidence | Notes
seal.records[] | array | computed ‡ | As in the table above
seal.check | object | computed ‡ | Public check page entry

## Quality & Anti-Patterns

PASS CRITERIA
1 | Every document leaving a team carries a Seal
2 | No Seal issued by an agent
3 | The check page never states merit
ANTI-PATTERNS
Anti-pattern | Why it fails
"Verified by QuidQuo" on a claim | Reads as endorsement
A Seal edited by hand | Breaks integrity

## Requirement Document

REQUIREMENT DOCUMENT
Element | Content
Business problem | Investors cannot tell whether a founder's document is what it claims to be
Current workflow | PDFs with no provenance
Scope | As above
Guardrails and human review | Issued only after a person's release
Acceptance criteria | Acceptance criteria locked before the build; cases in the evaluation set (trajectory and cross-side leak cases where an agent is involved); shadow mode in Stage 0; regression evaluations on every change, a model upgrade included
Security and governance | One short-lived, scoped credential per run; personal data tokenised in Egypt before any model call outside it; one fixed model region; every record carries the agent and version that produced it. The Seal's wording is a tracked regulatory question (R-15)
Owner | The CTO (owner until further notice); Fouad second signatory and reviewer of appeals; a named backup
