# PL_02_Daily_Rhythm_and_Briefing

> **Round 2 · 16 December 2026.** New platform framework (Framework and Agent Updates v1.3, part 5; FC14). Written to FOUNDATION_05, with its step map and requirement document; for Fouad's review and the CTO's build.

## Overview

PL_02 — DAILY RHYTHM AND BRIEFING
PURPOSE
The team works with the venture every day. Aether's morning briefing is its one scheduled run, summarising what is already in the feed; everything else is triggered by events. Each member decides how often they hear from the team; no setting reaches an escalation threshold.
Attribute | Value
framework_id | PL_02
Owner | Aether
Release | 1
Produces | Each member's morning briefing; real-time messages; the weekly summary; the monthly recap; the year in review; the stood-down weekly note
Reads | The feed; rhythm settings on each membership; the venture twin's vital signs
Writes | rhythm.*
Gate to enter | A Membership exists
Governing sources | Product Story v3.9 · Stage Anatomy v3.10 · Roster and Orchestration v1.9 · Entity and Data Model Brief v5.9 · The Product Scope: Round One v5.5 · My Product Decisions for the Extended Scope (16 December 2026)

## 1 Rhythm Settings

1 RHYTHM SETTINGS
Setting | Means
Real-time | Tell me as it happens
Daily | In my morning briefing
Weekly | In a weekly summary
Off | Keep it in the feed; do not notify me
Settings sit on each membership, per agent and per event, with quiet hours, time zone and channels. Presets by situation are offered. The threshold check runs before and independently of the settings.

## 2 What Aether Writes

2 WHAT AETHER WRITES
Output | Content
Morning briefing | What moved, what is waiting, what needs the member; one line, without a notification, when nothing happened
Real-time message | When an event touches the case
Weekly summary | For anything set to Weekly
Monthly recap | The month's picture across the team, with the member's Human–Machine Index reading; feeds Investor Relations updates
Year in review | The year across the record; feeds the annual update
Stood-down weekly note | Built from a template at almost no cost; keeps the venture close between rounds
Before purchase | The briefing previews what the team would have done; none of it runs

## Method

METHOD
Step | Action | Output | Rule
1 | Read each member's rhythm settings | Delivery plan | Thresholds checked first, independently
2 | Collect feed events since the last briefing | Event set | From the feed only; nothing invented
3 | Write the morning briefing | rhythm.briefings[] | One scheduled run
4 | Send real-time messages for events set to Real-time | rhythm.messages[] | Event-triggered
5 | Write the weekly summary, monthly recap and year in review | rhythm.summaries[] | On their dates
6 | Write the stood-down weekly note from its template | rhythm.weekly_note | Template, near-zero cost

## Step Map

STEP MAP
Step | Action | Runs as
1 | Read each member's rhythm settings | code
2 | Collect feed events since the last briefing | code
3 | Write the morning briefing | single call
4 | Send real-time messages for events set to Real-time | code
5 | Write the weekly summary, monthly recap and year in review | single call
6 | Write the stood-down weekly note from its template | code

## Decision Rules

DECISION RULES
Rule | Threshold | Action | Rationale
Thresholds first | Every delivery | The threshold check runs before and independently of rhythm settings | No setting, preset or plan can switch a threshold off
Nothing invented | Every briefing line | Traced to a feed event | A briefing that invents is worse than none
Never a plan feature | Every plan | Same briefing, same rhythm, same settings | Pricing rule 3

## Output Contract

OUTPUT CONTRACT
Field path | Type | Confidence | Notes
rhythm.settings[] | array | recorded | Per membership, per agent and per event
rhythm.briefings[] | array | computed | Date, member, lines, source events
rhythm.summaries[] | array | computed | Weekly, monthly, yearly
rhythm.weekly_note | object | computed | For a stood-down venture

## Quality & Anti-Patterns

PASS CRITERIA
1 | Every briefing line traces to a feed event
2 | No escalation suppressed by a setting
3 | Briefing identical across plans
4 | Stood-down note produced weekly
ANTI-PATTERNS
Anti-pattern | Why it fails
A briefing that asks for nothing and reports nothing | Noise that trains members to ignore it
A setting that silences a threshold | The most dangerous possible bug

## Requirement Document

REQUIREMENT DOCUMENT
Element | Content
Business problem | Founders lose track of what their team did and what needs them
Current workflow | Scattered notifications and status emails
Scope | As above
Guardrails and human review | Thresholds independent of settings
Acceptance criteria | Acceptance criteria locked before the build; cases in the evaluation set (trajectory and cross-side leak cases where an agent is involved); shadow mode in Stage 0; regression evaluations on every change, a model upgrade included; briefings opened and actions confirmed read in the closed beta
Security and governance | One short-lived, scoped credential per run; personal data tokenised in Egypt before any model call outside it; one fixed model region; every record carries the agent and version that produced it. Channels beyond the app are a tracked regulatory question (R-18)
Owner | The CTO (owner until further notice); Fouad second signatory and reviewer of appeals; a named backup
