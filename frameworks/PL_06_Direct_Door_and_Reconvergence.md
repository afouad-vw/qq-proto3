# PL_06_Direct_Door_and_Reconvergence

> **Round 2 · 16 December 2026.** New platform framework (Framework and Agent Updates v1.3, part 5; FC14). Written to FOUNDATION_05, with its step map and requirement document; for Fouad's review and the CTO's build.

## Overview

PL_06 — DIRECT DOOR AND RECONVERGENCE
PURPOSE
Both doors ship in Release 1: Aether-brokered by default, and direct to any senior. Work done through the direct door reconverges with Aether by summary on completion, with an immediate notice when a redirect touches work in flight, including events from the other side.
Attribute | Value
framework_id | PL_06
Owner | Aether (reconvergence) and every senior (completion summaries)
Release | 1, switched on for closed-beta users at its gate
Produces | Completion summaries; immediate notices; surfaced conflicts
Reads | Runs in flight and their dependencies
Writes | Run records (door, summaries, notices)
Gate to enter | Reconvergence passes its evaluation (D10)
Governing sources | Product Story v3.9 · Stage Anatomy v3.10 · Roster and Orchestration v1.9 · Entity and Data Model Brief v5.9 · The Product Scope: Round One v5.5 · My Product Decisions for the Extended Scope (16 December 2026)

## 1 Reconvergence

1 RECONVERGENCE
Case | What Aether receives | Why
Direct work completes | A summary of what changed | Aether must coordinate on what it knows
A redirect touches another senior's run in flight | An immediate notice, before completion | Completion is too late
Two seniors' work conflicts | The conflict, surfaced to the user | Aether does not arbitrate inside a domain
An event from the other side touches in-flight work | An immediate notice | The other side moves too

## 2 The Gate

2 THE GATE
Requirement | Detail
Runs addressable in flight | With dependencies known
A completion-summary contract per senior | The same shape from every senior
Routing precedence | Explicit request > stage > standing condition
Evaluation | Reconvergence cases pass, redirects touching work in flight and pause-and-ask cases included; then the door switches on for closed-beta users
Gates unchanged | Going direct never bypasses a gate or threshold

## Method

METHOD
Step | Action | Output | Rule
1 | Record the door each run came through | run.door | Always
2 | Detect a redirect touching a run in flight | Dependency check | From the run graph
3 | Send an immediate notice to Aether | Notice | Before completion
4 | Write the completion summary | Summary | Per the senior's contract
5 | Surface a conflict to the user | Conflict card | Aether never arbitrates

## Step Map

STEP MAP
Step | Action | Runs as
1 | Record the door each run came through | code
2 | Detect a redirect touching a run in flight | code
3 | Send an immediate notice to Aether | code
4 | Write the completion summary | single call
5 | Surface a conflict to the user | code

## Decision Rules

DECISION RULES
Rule | Threshold | Action | Rationale
Immediate notice | Redirect touching in-flight work | Notify before completion | Completion is too late
Gates on both doors | Every run | Same gates and thresholds | Going direct is not a shortcut

## Output Contract

OUTPUT CONTRACT
Field path | Type | Confidence | Notes
runs[].door | enum | recorded | brokered / direct
runs[].completion_summary | object | computed | Per contract
runs[].notices[] | array | computed | Immediate notices

## Quality & Anti-Patterns

PASS CRITERIA
1 | Every direct run reconverges
2 | Every redirect touching work in flight produces a notice
3 | The door switches on only after its evaluation passes
ANTI-PATTERNS
Anti-pattern | Why it fails
A direct run Aether never hears about | Coordination on stale knowledge
A conflict resolved silently | A decision nobody made

## Requirement Document

REQUIREMENT DOCUMENT
Element | Content
Business problem | Founders who know whom they need want to go straight to them without breaking coordination
Current workflow | Not available
Scope | As above
Guardrails and human review | Unchanged gates and thresholds on both doors
Acceptance criteria | Acceptance criteria locked before the build; cases in the evaluation set (trajectory and cross-side leak cases where an agent is involved); shadow mode in Stage 0; regression evaluations on every change, a model upgrade included; reconvergence cases in the evaluation set
Security and governance | One short-lived, scoped credential per run; personal data tokenised in Egypt before any model call outside it; one fixed model region; every record carries the agent and version that produced it
Owner | The CTO (owner until further notice); Fouad second signatory and reviewer of appeals; a named backup
