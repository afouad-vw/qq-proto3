// Zod schema for the seed in /seed/ventures/ (assembled in seed/index.ts), in the entity model's shape (Entity and Data Model Brief v5.11).
// Time is real time: records carry real dates (ISO), never day counts (Prototype Brief v1.3, X4).
// The seed is validated on load and in the tests; a seed that fails never reaches a screen.
import { z } from "zod";

const usd = z.number().nonnegative();
const id = z.string().min(1);
const evidenceSource = z.enum(["own_documents", "public_source", "simulated", "real"]);
const flag = z.enum(["off", "beta_only", "released"]);

const date = z.string().regex(/^\d{4}-\d{2}-\d{2}$/);
const slot = z.enum(["morning", "noon", "night"]);
const signal = z.object({ id: z.string(), label: z.string(), value: z.number().nullable(), confidence: z.number().optional(), unknown: z.string().optional(), text: z.string().optional() });
const escalation = z.object({ id, on: date.optional(), agent: id, threshold: z.string().optional(), action: z.string(), state: z.string(),
  values: z.array(z.tuple([z.string(), z.string()])).optional(), consequence: z.string().optional(), affirm: z.string().optional() });
const briefingItem = z.object({ agent: id, text: z.string(), state: z.string().optional() });

/** The original prototype's other ventures, each a record of its own at a real point in its year. */
export const SampleVenture = z.object({
  id, name: z.string(), description: z.string(), city: z.string(), sector: z.string(), owner: z.string(), members: z.array(z.string()).min(1),
  state: z.enum(["raising", "after_close", "between_rounds"]), state_label: z.string(), present_on: date,
  round: z.object({ label: z.string(), target: usd, currency: z.literal("USD"), local: z.string().optional(), closed_on: date.optional() }),
  kyv: z.object({ composite: z.number().min(0).max(100), confidence: z.number().min(0).max(1) }),
  vital_signs: z.array(signal).length(6),
  plan: z.enum(["team", "full_team"]), seniors: z.array(id),
  home: z.object({ venture_context: z.string(), agents: z.number().int(), pipeline: z.string(), knowledge_base: z.number().int(), connectors: z.string(), decisions: z.number().int() }),
  modules: z.array(z.object({ name: z.string(), status: z.string() })),
  knowledge: z.array(z.string()), connectors: z.array(z.object({ name: z.string(), status: z.string() })),
  deals: z.array(z.object({ name: z.string(), state: z.string(), reason: z.string().nullable(), on: date })).optional(),
  ir: z.object({ closed_on: date, milestones: z.array(z.string()), holdings: z.array(z.object({ on: date, event: z.string(), holder: z.string(), amount: usd })),
    recap: z.array(z.string()), update: z.object({ title: z.string(), state: z.enum(["released", "awaiting_approval"]), released_on: date.optional(), sealed: z.boolean(), note: z.string().optional() }),
    year_in_review: z.array(z.object({ on: date, what: z.string() })) }).optional(),
  reassessment: z.object({ on: date, note: z.string(), moved: z.array(z.object({ what: z.string(), from: z.number(), to: z.number() })), did_not_move: z.string(), staffing: z.string().optional() }).optional(),
  intelligence: z.array(z.object({ text: z.string(), source: z.string(), on: date, why: z.string() })).optional(),
  presence: z.object({ page: z.string(), last_post: z.string() }).optional(),
  briefings: z.array(z.object({ slot, on: date, items: z.array(briefingItem), quiet: z.boolean().optional() })).min(1),
  escalations: z.array(escalation),
});

export const Party = z.object({
  id, name: z.string(), kind: z.enum(["person", "organisation"]), is_user: z.boolean(),
  capture_route: z.enum(["direct", "proxy"]).optional(), counterparty_of: id.optional(),
});

export const Membership = z.object({
  id, party: id, venture: id, role: z.string(), access: z.string(),
  commitment: z.string().optional(), equity_intended: z.number().min(0).max(1).optional(),
  domain: z.string().optional(), note: z.string().optional(),
  rhythm: z.object({ briefings: z.object({ morning: z.boolean(), noon: z.boolean(), night: z.boolean() }), realtime: z.string(), weekly_summary: z.array(z.string()) }).optional(),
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
  seq: z.number().int().positive(), on: date, type: z.string(),
}).passthrough();

export const Seed = z.looseObject({
  label: z.literal("Illustrative example. Not a real venture's data."),
  schema_version: z.string(),
  present: z.object({ on: date, state: z.string(), state_label: z.string() }),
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
  consents: z.array(z.object({ membership: id, improvement_permission: z.boolean(), asked_on: date })),
  agents: z.array(Agent), assessment: Assessment,
  subscription: z.object({ venture: id, plan: z.enum(["team", "full_team", "organisation"]), seniors: z.array(id), kits: z.array(id), founding_member: z.boolean(), price_note: z.string() }),
  capacity: z.object({ venture: id, pool_credits: z.number().int(), used_credits: z.number().int(), units_shown: z.array(z.string()), ledger_sample: z.array(z.object({ run: id, agent: id, credits: z.number(), mode: z.enum(["immediate", "scheduled"]) })) }),
  briefings: z.array(z.object({ id, membership: id, on: date, slot, written_by_ai: z.literal(true), agent: z.literal("aether"), quiet: z.boolean().optional(), items: z.array(briefingItem) })),
  escalations: z.array(escalation),
  deals: z.array(z.object({ id, counterparty: id, positions: z.object({ founder: z.object({ active: z.boolean(), state: z.string().optional() }), investor: z.object({ active: z.boolean(), state: z.string().optional() }) }) })),
  permissions: z.array(z.object({ id, granted_by: id, to: id, scope: z.array(z.string()).min(1), metered: z.boolean(), link: z.string(), expires_on: date })),
  seals: z.array(z.object({ id, subject: id, issued_by: z.literal("platform"), service_version: z.string(), code: z.string() })),
  capability_flags: z.record(z.string(), z.record(z.string(), flag)),
  events: z.array(Event),
  sample_ventures: z.array(SampleVenture).length(5),
});

export type SeedT = z.infer<typeof Seed>;
