# PL_01_Control_Plane

> **Round 2 · 16 December 2026.** New platform framework (Framework and Agent Updates v1.3, part 5; FC14). Written to FOUNDATION_05, with its step map and requirement document; for Fouad's review and the CTO's build.

## Overview

PL_01 — CONTROL PLANE
PURPOSE
QuidQuo's own agents, which keep the platform safe and working. They may pause, never move a user's work, and each has a named human owner. Users never meet them, except Support, which they reach through Aether.
Attribute | Value
framework_id | PL_01
Owner | The Control Plane: six Release 1 agents, each with a named human owner
Release | 1 (six agents); five more across Releases 2 to 4
Produces | Operational routing, test results, evaluation verdicts, pauses, support cases, the ALTI Score
Reads | Runs, evaluation cases, published content, support requests, structured venture fields (impact steward)
Writes | Its own operational records; never a user's work
Gate to enter | Built and tested in the Playground before production
Governing sources | Product Story v3.9 · Stage Anatomy v3.10 · Roster and Orchestration v1.9 · Entity and Data Model Brief v5.9 · The Product Scope: Round One v5.5 · My Product Decisions for the Extended Scope (16 December 2026)

## 1 The Six Agents

1 THE SIX AGENTS
Agent | Tier · exposure · autonomy | May do | Never
Control orchestrator | Senior in authority · internal · rule-based | Route operational work between Control Plane agents; escalate to the owner | Enter a user's team
Quality assurance | Senior in authority · internal | Test every build against expected behaviour before it ships | Change a user's work
Evaluation | Senior in authority · internal | Run the evaluation set, trajectory and cross-side leak cases included, before any agent or version reaches users; hold a version | Ship a change
Trust and safety | Senior in authority · internal | Catch fake profiles and inauthentic Presence content; pause publication; check agent credentials | Decide for a user; send anything on a user's behalf
Support | Specialist in authority · reached through Aether's handoff and help-centre chat, email and calls | Answer platform questions (account, billing, how things work); open and close a case | Act inside a user's venture; act as a senior
Impact steward | Senior in authority · internal · deterministic | Compute the ALTI Score from structured fields, reported beside the Human–Machine Index, never inside it | Write into a venture's state

## 2 Pause and Appeal

2 PAUSE AND APPEAL
Rule | Detail
Pause, never move | A Control Plane agent can freeze, hold or suspend to stop harm. It never changes a deal, decides for a user or sends anything on their behalf.
Every pause is reviewed | The owner reviews each pause; an appeal is reviewed by Fouad as second signatory, and Karim breaks a tie
One face | Anything a user needs to know reaches them through their own Aether, labelled as coming from QuidQuo
Measured | The Control Plane has its own reading of the Human–Machine Index, published once measured

## Method

METHOD
Step | Action | Output | Rule
1 | Route an operational event to the right Control Plane agent | Routed event | Rules only
2 | Test a build against expected behaviour | QA result | Before every release
3 | Run the evaluation set on a new agent or version | Evaluation verdict | Hold on failure
4 | Screen published content and new profiles | Trust and safety flag | Pause publication when flagged
5 | Answer a platform question relayed by Aether | Support case | Open, answer, close; never inside a venture
6 | Compute the ALTI Score | alti.score | Deterministic, from structured fields
7 | Owner reviews every pause | Pause review | HUMAN GATE

## Step Map

STEP MAP
Step | Action | Runs as
1 | Route an operational event to the right Control Plane agent | code
2 | Test a build against expected behaviour | code
3 | Run the evaluation set on a new agent or version | code
4 | Screen published content and new profiles | agent
5 | Answer a platform question relayed by Aether | agent
6 | Compute the ALTI Score | code
7 | Owner reviews every pause | person

## Decision Rules

DECISION RULES
Rule | Threshold | Action | Rationale
Pause, never move | Any Control Plane action | Freeze, hold or suspend only | A platform agent that edits user work breaks the trust model
Owner review | Every pause | Reviewed by the named owner | People stay accountable
Version hold | Any failed evaluation case | The version does not roll out | A regression reaching users is worse than a delay
Support stays outside the venture | Every support case | No reads beyond the account and billing | Support is a Control Plane agent, never a senior

## Output Contract

OUTPUT CONTRACT
Field path | Type | Confidence | Notes
control.events[] | array | computed | Routed operational events
control.pauses[] | array | recorded | Who paused what, why, owner review, appeal
evaluation.runs[] | array | computed | Version, cases, verdict
support.cases[] | array | recorded | Question, answer, status; never venture content
alti.score | object | computed ‡ | Reported beside the Index, never inside it

## Quality & Anti-Patterns

PASS CRITERIA
1 | No Control Plane agent writes a user's work
2 | Every pause has an owner review
3 | No version reaches users without passing the evaluation set
4 | Support never reads venture content
5 | The ALTI Score is computed deterministically
ANTI-PATTERNS
Anti-pattern | Why it fails
A platform agent fixing a user's document | It moves the user's work without consent
An unreviewed pause | Power without accountability
Support answering as a senior | Blurs QuidQuo with the user's team

## Requirement Document

REQUIREMENT DOCUMENT
Element | Content
Business problem | A platform of agents needs its own agents to test, evaluate, police and support it, without ever acting for a user
Current workflow | Manual QA and ad hoc support
Scope | Six Release 1 agents as listed; Compliance operations, Verification operations, Room steward, Fraud and transfer checks and the Improvement agent follow in later releases
Guardrails and human review | Pause, never move; every pause reviewed by its owner
Acceptance criteria | Acceptance criteria locked before the build; cases in the evaluation set (trajectory and cross-side leak cases where an agent is involved); shadow mode in Stage 0; regression evaluations on every change, a model upgrade included
Security and governance | One short-lived, scoped credential per run; personal data tokenised in Egypt before any model call outside it; one fixed model region; every record carries the agent and version that produced it
Owner | The CTO (owner until further notice); Fouad second signatory and reviewer of appeals; a named backup
