// The seed is canonical: it must validate and match the landing page's fact sheet (Prototype Brief v1.3, X1).
import { describe, expect, it } from "vitest";
import raw from "../seed";
import { Seed } from "../seed/schema";

const s = Seed.parse(raw);

describe("seed file", () => {
  it("validates against the entity schema", () => expect(() => Seed.parse(raw)).not.toThrow());
  it("matches the fact sheet", () => {
    expect(s.venture.name).toBe("Pharma Cold Chain Record");
    expect(s.venture.price.amount).toBe(20);
    expect(s.venture.market.counted.units).toBe(9000);
    expect(s.venture.market.counted.annual_value).toBe(2_200_000);
    expect(s.venture.market.wider_regional_annual_value).toBe(29_000_000);
    expect(s.venture.market.deck_claim.annual_value).toBe(7_000_000);
    expect(s.venture.traction.paid_pilots.map((p) => [p.amount, p.renewed])).toEqual([[1800, false], [1800, false]]);
    expect(s.venture.traction.interviews).toBe(11);
    expect(s.venture.traction.subscribers).toBe(0);
    expect(s.venture.raise.target).toBe(400_000);
    expect(s.assessment.composite).toBe(48);
    expect(s.assessment.confidence).toBe(0.38);
    expect(s.assessment.dimensions.flatMap((d) => d.held_back ?? [])).toHaveLength(1);
    expect(s.assessment.finding.statement).toBe("Nobody has yet paid for the subscription the model sells");
    const names = s.parties.filter((p) => !p.counterparty_of).map((p) => p.name);
    expect(names).toEqual(["Nour Ghoneimy", "Hazem Ellethy", "Salma Wardany"]);
    expect(s.memberships.map((m) => m.equity_intended)).toEqual([0.5, 0.35, 0.15]);
  });
  it("records the model version on every score and Finding", () => {
    expect(s.assessment.model_version).toBeTruthy();
    expect(s.assessment.finding.model_version).toBeTruthy();
  });
  it("keeps the improvement permission off by default", () => {
    expect(s.consents.every((c) => c.improvement_permission === false)).toBe(true);
    expect(s.processing_activities.find((p) => p.id === "pa_improvement")?.default).toBe("off");
  });
  it("models every deal with two Positions, only the founder's active", () => {
    for (const d of s.deals) { expect(d.positions.founder.active).toBe(true); expect(d.positions.investor.active).toBe(false); }
  });
  it("has events in order", () => {
    const seqs = s.events.map((e) => e.seq);
    expect(seqs).toEqual([...seqs].sort((a, b) => a - b));
  });
  it("issues every Seal from the platform", () => expect(s.seals.every((x) => x.issued_by === "platform")).toBe(true));
  it("prices the pool at eight credits per dollar, on the plan it holds now (Full team)", () => expect(s.capacity.pool_credits).toBe(499 * 8));
});

describe("the full venture case", () => {
  const r = raw as any;
  it("runs all ten Venture Development modules, with the Build Kit in both modes", () => {
    for (const id of ["orientation", "knowledge", "problem", "ideation", "ai_validation", "real_validation", "market", "business_model", "financial", "brand", "product", "setup", "investment"])
      expect(r.modules.map((m: any) => m.id)).toContain(id);
    const kit = r.modules.find((m: any) => m.id === "product").build_kit;
    expect(kit.mode_default).toBe("A");
    expect(kit.outputs.map((o: any) => o.mode).sort()).toEqual(["A", "B"]);
  });
  it("stops and asks at every escalation threshold", () => {
    const seen = new Set(r.escalations.map((e: any) => e.threshold));
    for (const t of ["something_leaves_the_platform", "money_committed_or_charged", "irreversible", "deal_state", "low_confidence", "senior_conflict", "prior_correction"]) expect(seen.has(t)).toBe(true);
  });
  it("carries the reverse paths, the limit's three choices and a venture stood down", () => {
    expect(r.reverse_paths.map((x: any) => x.what)).toEqual(["Pivot", "A senior released", "A deal moved back", "A permission withdrawn"]);
    expect(r.capacity.limit_example.choices).toHaveLength(3);
    expect(r.standing_down_example.state).toBe("Stood down");
  });
  it("uses no name of a real venture", () => {
    const text = JSON.stringify(raw);
    for (const n of ["Sanad", "Wasla", "Tayseer", "Qalam", "Masar", "Baraka", "Basalt", "Nile Angels", "Harbour Capital"]) expect(text).not.toContain(n);
  });
});

describe("the full venture case's numbers", () => {
  const r = raw as any;
  it("records its first close in Investor Relations, as holdings, a recap and a year in review", () => {
    expect(r.investor_relations.holdings).toEqual([expect.objectContaining({ holder: "Mariam Zidany", amount: 50000 })]);
    expect(r.investor_relations.monthly_recap.length).toBeGreaterThanOrEqual(4);
    expect(r.investor_relations.year_in_review.map((y: any) => y.on)).toEqual([...r.investor_relations.year_in_review.map((y: any) => y.on)].sort());
  });
  it("walks the commercial journey: Team first, Full team only after the raise gate", () => {
    const ev = r.events as any[];
    const on = (t: string) => ev.find((e) => e.type === t)?.on as string;
    expect(ev.find((e) => e.type === "purchase.confirmed").plan).toBe("team");
    const full = ev.find((e) => e.type === "plan.changed" && e.plan === "full_team");
    for (const t of ["agreement.signed", "venture.entity_formed"]) expect(on(t) < full.on).toBe(true);
    expect(ev.filter((e) => e.type === "assessment.rerun" && e.confidence >= 0.4 && e.on < full.on)).toHaveLength(1);
    expect(r.capacity.limit_example.choices).toContain("Change plan");
  });
  it("keeps the vital signs in step with the latest reassessment", () => {
    const vit = Object.fromEntries(r.vital_signs.filter((v: any) => typeof v.value === "number").map((v: any) => [v.id, v.value]));
    const composite = 0.25 * vit.desirability + 0.35 * vit.viability + 0.30 * vit.feasibility + 0.10 * vit.impact;
    expect(Math.round(composite)).toBe(52);
  });
});

describe("the first read's arithmetic", () => {
  it("gives the composite of 48 from the four dimensions at the stage weights", () => {
    const d = Object.fromEntries((raw as any).assessment.dimensions.map((x: any) => [x.id, x.score]));
    expect(Math.round(0.25 * d.desirability + 0.35 * d.viability + 0.3 * d.feasibility + 0.1 * d.impact)).toBe(48);
  });
});
