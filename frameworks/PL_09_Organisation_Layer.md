# PL_09_Organisation_Layer

> **Round 2 · 16 December 2026.** New platform framework (Framework and Agent Updates v1.3, part 5; FC14). Written to FOUNDATION_05, with its step map and requirement document; for Fouad's review and the CTO's build.

## Overview

PL_09 — ORGANISATION LAYER
PURPOSE
Many ventures or vehicles under one roll-up. The roll-up aggregates and never merges context; each venture's record stays the founder's.
Attribute | Value
framework_id | PL_09
Owner | Staffing (plan) and Identity (members and roles)
Release | 1 for programmes, studios, intermediaries and corporates; 2 for funds, family offices and angel networks
Produces | The roll-up, pooled capacity, shared templates, the governance layer
Reads | Each venture's own record, read-only and aggregated
Writes | organisation.*
Gate to enter | A paid pilot or an organisation plan; each founder's consent for a sponsored cohort
Governing sources | Product Story v3.9 · Stage Anatomy v3.10 · Roster and Orchestration v1.9 · Entity and Data Model Brief v5.9 · The Product Scope: Round One v5.5 · My Product Decisions for the Extended Scope (16 December 2026)

## 1 What It Holds

1 WHAT IT HOLDS
Element | Rule
Roll-up | Usage by venture and cohort; read-only; aggregates and never merges context
Pooled capacity | Across the organisation's ventures
Shared templates | Offered to ventures; never imposed on their records
Governance layer ($299 a month) | Audit-log export, compliance reporting, spend limits, single sign-on, organisation-wide admin, an additional hosting region subject to the Regulatory and Compliance workstream
Sponsored cohorts | Each founder consents; no retroactive assessment of founders who never agreed
Slots | Reassignable; the record stays with the founder

## Method

METHOD
Step | Action | Output | Rule
1 | Set up the organisation and its admins | organisation.* | Identity
2 | Sponsor a cohort with each founder's consent | Memberships | HUMAN GATE per founder
3 | Aggregate usage by venture and cohort | Roll-up | Read-only
4 | Apply spend limits and governance settings | organisation.governance | Admin-set

## Step Map

STEP MAP
Step | Action | Runs as
1 | Set up the organisation and its admins | code
2 | Sponsor a cohort with each founder's consent | person
3 | Aggregate usage by venture and cohort | code
4 | Apply spend limits and governance settings | code

## Decision Rules

DECISION RULES
Rule | Threshold | Action | Rationale
Never merge | Roll-up | Aggregate only | Confidentiality between ventures
Founder consent | Sponsored cohort | Required per founder | Lawful basis

## Output Contract

OUTPUT CONTRACT
Field path | Type | Confidence | Notes
organisation.rollup | object | computed | Usage by venture and cohort
organisation.governance | object | recorded | Settings and audit export

## Quality & Anti-Patterns

PASS CRITERIA
1 | No venture's content visible to another venture
2 | Every sponsored founder consented
ANTI-PATTERNS
Anti-pattern | Why it fails
A cohort dashboard showing founders' Findings | Breaks confidentiality

## Requirement Document

REQUIREMENT DOCUMENT
Element | Content
Business problem | Programmes and investors need one view and one bill across many ventures
Current workflow | Spreadsheets of portfolio updates
Scope | As above
Guardrails and human review | Founder consent; admins never see venture content without a Permission
Acceptance criteria | Acceptance criteria locked before the build; cases in the evaluation set (trajectory and cross-side leak cases where an agent is involved); shadow mode in Stage 0; regression evaluations on every change, a model upgrade included
Security and governance | One short-lived, scoped credential per run; personal data tokenised in Egypt before any model call outside it; one fixed model region; every record carries the agent and version that produced it. Additional hosting regions are a tracked regulatory question (R-13)
Owner | The CTO (owner until further notice); Fouad second signatory and reviewer of appeals; a named backup
