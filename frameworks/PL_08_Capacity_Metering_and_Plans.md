# PL_08_Capacity_Metering_and_Plans

> **Round 2 · 16 December 2026.** New platform framework (Framework and Agent Updates v1.3, part 5; FC14). Written to FOUNDATION_05, with its step map and requirement document; for Fouad's review and the CTO's build.

## Overview

PL_08 — CAPACITY METERING AND PLANS
PURPOSE
Capacity is one monthly credit pool per venture or vehicle, shared by every agent and member, following the price paid, shown in readable units. Scheduled work costs half the credits. At the limit the user has three choices. The plans are those set on 16 December 2026.
Attribute | Value
framework_id | PL_08
Owner | Control Plane (metering); Staffing (recommendation)
Release | 1
Produces | The monthly credit pool, the usage view, pre-run estimates, the three choices at the limit, packages.json
Reads | Runs, plans, kits, founding-member credits
Writes | capacity.*; subscription.* (Staffing)
Gate to enter | A subscription, or the free assessment's cap
Governing sources | Product Story v3.9 · Stage Anatomy v3.10 · Roster and Orchestration v1.9 · Entity and Data Model Brief v5.9 · The Product Scope: Round One v5.5 · My Product Decisions for the Extended Scope (16 December 2026)

## 1 Plans (packages.json)

1 PLANS (PACKAGES.JSON)
Plan | Contains | Price
The free assessment | One per venture; the way in, never called a plan | $0
Team | Base team plus each recommended senior at its price | From $79 a month
Full team | Every senior; stronger working models; priority compute; larger pool; longer runs; early access to released kits | $499 a month
Organisation | Per venture by volume; pooled capacity; roll-up; governance layer; pilot | 30% to 50% off; governance $299 a month; pilot $3,000 for 90 days
Kits | Equip a senior | $29 a month
Overflow | Beyond the pool | $0.10 a credit
packages.json replaces the Foundation, Venture and Capital tiers and every "Price open" placeholder.

## 2 Metering

2 METERING
Rule | Detail
One pool | Per venture or vehicle, shared by every agent and member, following the price paid (eight credits per dollar)
Readable units | Runs, searches, documents read, in the usage view; never token spend; never a percentage used before purchase
Pre-run estimate | Every task shows its cost before it runs; a run reaching 1.5 times its estimate pauses for approval
Scheduled work | Half the credits of immediate work
Three choices at the limit | Wait, change plan, overflow; a task is never stopped midway
QuidQuo's own loops | Never charged
Tags | Usage and cost tagged by venture and cohort
Stood down | A $0 state at the end of a billing period; record kept, weekly note continues

## Method

METHOD
Step | Action | Output | Rule
1 | Estimate the run's cost before it starts | capacity.estimate | Shown to the user
2 | Meter the run against the pool | capacity.ledger | Credits
3 | Apply the scheduled-work rate | capacity.ledger | Half credits
4 | At the limit, present the three choices | Choice card | HUMAN GATE for overflow (money)
5 | Pause a run at 1.5 times its estimate | Pause | Approval needed

## Step Map

STEP MAP
Step | Action | Runs as
1 | Estimate the run's cost before it starts | code
2 | Meter the run against the pool | code
3 | Apply the scheduled-work rate | code
4 | At the limit, present the three choices | person
5 | Pause a run at 1.5 times its estimate | code

## Decision Rules

DECISION RULES
Rule | Threshold | Action | Rationale
Money confirms | Overflow or plan change | Always confirm | Money threshold
Never mid-task | At the limit | Finish the task, then offer the choices | Dignity of the work
Own loops free | Loop detection | Never charged | QuidQuo's failures are QuidQuo's cost

## Output Contract

OUTPUT CONTRACT
Field path | Type | Confidence | Notes
capacity.pool | object | computed ‡ | Size, used, remaining, per period
capacity.ledger[] | array | computed ‡ | Run, credits, scheduled or immediate, tags
capacity.choices[] | array | recorded | At the limit, which choice and who chose

## Quality & Anti-Patterns

PASS CRITERIA
1 | Every run has a pre-run estimate
2 | No task stopped midway
3 | Scheduled work billed at half
4 | No token spend shown to a user
ANTI-PATTERNS
Anti-pattern | Why it fails
A hard cut-off mid-task | Loses work at the worst moment
Showing "61% used" before purchase | Meaningless and alarming

## Requirement Document

REQUIREMENT DOCUMENT
Element | Content
Business problem | Agent work has real cost; users need to see and control it without being rationed
Current workflow | Not applicable
Scope | As above
Guardrails and human review | Money threshold on overflow and plan change
Acceptance criteria | Acceptance criteria locked before the build; cases in the evaluation set (trajectory and cross-side leak cases where an agent is involved); shadow mode in Stage 0; regression evaluations on every change, a model upgrade included
Security and governance | One short-lived, scoped credential per run; personal data tokenised in Egypt before any model call outside it; one fixed model region; every record carries the agent and version that produced it. Refund terms per market are a tracked regulatory question (R-12)
Owner | The CTO (owner until further notice); Fouad second signatory and reviewer of appeals; a named backup
