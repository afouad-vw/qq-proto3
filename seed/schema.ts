// Zod schema for /seed/venture.json, in the entity model's shape (Entity and Data Model Brief v5.10).
// The seed is validated on load and in the tests; a seed that fails never reaches a screen.
import { z } from "zod";

const usd = z.number().nonnegative();
const id = z.string().min(1);
const evidenceSource = z.enum(["own_documents", "public_source", "simulated", "real"]);
const flag = z.enum(["off", "beta_only", "released"]);

export const Chapter = z.object({
  id: z.enum(["day1", "week1", "month3", "raise", "close", "between"]),
  title: z.string(), day: z.number().int().positive(),
  screens: z.array(z.string().regex(/^S\d{1,2}$/)), key_moments: z.array(z.string()),
});

export const Party = z.object({
  id, name: z.string(), kind: z.enum(["person", "organisation"]), is_user: z.boolean(),
  capture_route: z.enum(["direct", "proxy"]).optional(), counterparty_of: id.optional(),
});

export const Membership = z.object({
  id, party: id, venture: id, role: z.string(), access: z.string(),
  commitment: z.string().optional(), equity_intended: z.number().min(0).max(1).optional(),
  domain: z.string().optional(), note: z.string().optional(),
  rhythm: z.object({ morning_briefing: z.boolean(), realtime: z.string(), weekly_summary: z.array(z.string()) }).optional(),
});

export const Agent = z.object({
  id, name: z.string(), version: z.string(),
  tier: z.enum(["orchestrator", "senior", "control_plane"]),
  exposure: z.string(), autonomy: z.string(),
});

export const Finding = z.object({
  id, statement: z.string(), why_it_matters: z.string(), what_would_change_it: z.string(),
  evidence: z.array(z.object({ text: z.string(), source: evidenceSource })).min(1),
  model_version: z.string().min(1), sealed: z.boolean(),
});

export const Assessment = z.object({
  id, venture: id, depth: z.enum(["readiness", "idea", "building", "full"]), model_version: z.string().min(1),
  composite: z.number().min(0).max(100), out_of: z.literal(100), confidence: z.number().min(0).max(1),
  dimensions: z.array(z.object({
    id: z.enum(["desirability", "viability", "feasibility", "impact"]),
    score: z.number().min(0).max(100), confidence: z.number().min(0).max(1), evidence: evidenceSource,
    held_back: z.array(z.object({ area: z.string(), label: z.string(), reason: z.string() })).optional(),
  })).length(4),
  dimension_scores_note: z.string().optional(),
  finding: Finding,
  team_preview: z.array(z.object({ senior: id, first_three_tasks: z.array(z.string()).length(3) })),
});

export const Event = z.object({
  seq: z.number().int().positive(), day: z.number().int().positive(),
  chapter: Chapter.shape.id, type: z.string(),
}).passthrough();

export const Seed = z.looseObject({
  label: z.literal("Illustrative example. Not a real venture's data."),
  schema_version: z.string(),
  chapters: z.array(Chapter).length(6),
  venture: z.object({
    id, name: z.string(), status: z.enum(["in_formation", "formed"]), company_formed: z.boolean(),
    description: z.string(), home_market: z.string().length(2), city: z.string(), expansion_markets: z.array(z.string().length(2)),
    stage: z.enum(["no_idea_yet", "idea", "building", "traction_or_raising"]), stage_label: z.string(), stage_evidence: z.string(),
    price: z.object({ amount: usd, currency: z.literal("USD"), unit: z.string(), period: z.literal("month") }),
    market: z.object({
      counted: z.object({ units: z.number().int(), unit: z.string(), countries: z.number().int(), annual_value: usd, currency: z.literal("USD") }),
      wider_regional_annual_value: usd,
      deck_claim: z.object({ annual_value: usd, basis: z.string() }), correction: z.string(),
    }),
    traction: z.object({
      paid_pilots: z.array(z.object({ id, amount: usd, currency: z.literal("USD"), renewed: z.boolean() })),
      interviews: z.number().int(), subscribers: z.number().int(),
    }),
    raise: z.object({ round: z.string(), target: usd, currency: z.literal("USD") }),
    brand_exists: z.boolean(),
  }),
  parties: z.array(Party), memberships: z.array(Membership),
  processing_activities: z.array(z.object({ id, purpose: z.string(), lawful_basis: z.string(), flag: z.string().optional(), default: z.string().optional() })),
  consents: z.array(z.object({ membership: id, improvement_permission: z.boolean(), asked_on_day: z.number().int() })),
  agents: z.array(Agent), assessment: Assessment,
  subscription: z.object({ venture: id, plan: z.enum(["team", "full_team", "organisation"]), seniors: z.array(id), kits: z.array(id), founding_member: z.boolean(), price_note: z.string() }),
  capacity: z.object({ venture: id, pool_credits: z.number().int(), used_credits: z.number().int(), units_shown: z.array(z.string()), ledger_sample: z.array(z.object({ run: id, agent: id, credits: z.number(), mode: z.enum(["immediate", "scheduled"]) })) }),
  briefings: z.array(z.object({ id, membership: id, day: z.number().int(), written_by_ai: z.literal(true), agent: z.literal("aether"), items: z.array(z.object({ agent: id, text: z.string(), state: z.string().optional() })) })),
  escalations: z.array(z.object({ id, day: z.number().int(), agent: id, threshold: z.string(), action: z.string(), state: z.string() })),
  deals: z.array(z.object({ id, counterparty: id, positions: z.object({ founder: z.object({ active: z.boolean(), state: z.string().optional() }), investor: z.object({ active: z.boolean(), state: z.string().optional() }) }) })),
  permissions: z.array(z.object({ id, granted_by: id, to: id, scope: z.array(z.string()).min(1), metered: z.boolean(), link: z.string(), expires_after_days: z.number().int().positive() })),
  seals: z.array(z.object({ id, subject: id, issued_by: z.literal("platform"), service_version: z.string(), code: z.string() })),
  capability_flags: z.record(z.string(), z.record(z.string(), flag)),
  events: z.array(Event),
});

export type SeedT = z.infer<typeof Seed>;
