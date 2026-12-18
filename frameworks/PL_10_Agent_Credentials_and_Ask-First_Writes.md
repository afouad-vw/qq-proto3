# PL_10_Agent_Credentials_and_Ask-First_Writes

> **Round 2 · 16 December 2026.** New platform framework (Framework and Agent Updates v1.3, part 5; FC14). Written to FOUNDATION_05, with its step map and requirement document; for Fouad's review and the CTO's build.

## Overview

PL_10 — AGENT CREDENTIALS AND ASK-FIRST WRITES
PURPOSE
Every tool call is made with the calling agent's own credential, short-lived and scoped to the run. Every write ability on a connected system asks first or is off. A threshold reached mid-run pauses the run and asks.
Attribute | Value
framework_id | PL_10
Owner | Control Plane (trust and safety)
Release | 1
Produces | One short-lived, scoped credential per agent and run; ask-first confirmations for write abilities
Reads | Agent, run, connected tool
Writes | credentials.*
Gate to enter | Any tool call
Governing sources | Product Story v3.9 · Stage Anatomy v3.10 · Roster and Orchestration v1.9 · Entity and Data Model Brief v5.9 · The Product Scope: Round One v5.5 · My Product Decisions for the Extended Scope (16 December 2026)

## 1 Rules

1 RULES
Rule | Detail
One credential per agent and run | Short-lived, scoped to the tools and actions the run needs, expiring with the run
Write abilities | Each is either ask-first or off; none writes silently
Pause and ask mid-run | A threshold reached in the middle of a task pauses at that step and shows the confirmation card; the run neither guesses nor abandons the work
Publishing | A write ability that asks first (Presence)
Audit | Every credential issued, every write confirmed, recorded

## Method

METHOD
Step | Action | Output | Rule
1 | Issue the run's credential | credentials.issued[] | Scoped, short-lived
2 | Check each tool call against the scope | Scope check | Deny outside scope
3 | Before a write, show the confirmation card | Confirmation | HUMAN GATE
4 | Pause at a mid-run threshold | Pause | Resume on confirmation
5 | Revoke at run end | Revocation | Always

## Step Map

STEP MAP
Step | Action | Runs as
1 | Issue the run's credential | code
2 | Check each tool call against the scope | code
3 | Before a write, show the confirmation card | person
4 | Pause at a mid-run threshold | code
5 | Revoke at run end | code

## Decision Rules

DECISION RULES
Rule | Threshold | Action | Rationale
No silent writes | Every write ability | Ask first or off | External systems belong to the user
Least privilege | Every credential | Only what the run needs | Blast radius

## Output Contract

OUTPUT CONTRACT
Field path | Type | Confidence | Notes
credentials.issued[] | array | recorded | Agent, run, scopes, expiry
credentials.confirmations[] | array | recorded | Write, values, who confirmed, when

## Quality & Anti-Patterns

PASS CRITERIA
1 | Every tool call carries a run-scoped credential
2 | No write without confirmation
3 | Every mid-run threshold pauses
ANTI-PATTERNS
Anti-pattern | Why it fails
A shared long-lived API key | Any leak exposes everything
A write that "seemed safe" | The user's system, the user's call

## Requirement Document

REQUIREMENT DOCUMENT
Element | Content
Business problem | Agents acting on connected systems need power without risk
Current workflow | Shared keys
Scope | As above
Guardrails and human review | Ask-first writes; thresholds
Acceptance criteria | Acceptance criteria locked before the build; cases in the evaluation set (trajectory and cross-side leak cases where an agent is involved); shadow mode in Stage 0; regression evaluations on every change, a model upgrade included
Security and governance | One short-lived, scoped credential per run; personal data tokenised in Egypt before any model call outside it; one fixed model region; every record carries the agent and version that produced it
Owner | The CTO (owner until further notice); Fouad second signatory and reviewer of appeals; a named backup
