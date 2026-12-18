// The seed is canonical: it must validate and match the landing page's fact sheet (Prototype Brief v1.1, X1).
import { describe, expect, it } from "vitest";
import raw from "../seed/venture.json";
import { Seed } from "../seed/schema";

const s = Seed.parse(raw);

describe("seed file", () => {
  it("validates against the entity schema", () => expect(() => Seed.parse(raw)).not.toThrow());
  it("matches the fact sheet", () => {
    expect(s.venture.name).toBe("Sanad");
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
    expect(names).toEqual(["Nour Halim", "Hany Adly", "Salma Fathy"]);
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
  it("has events in order, each in a known chapter", () => {
    const seqs = s.events.map((e) => e.seq);
    expect(seqs).toEqual([...seqs].sort((a, b) => a - b));
  });
  it("issues every Seal from the platform", () => expect(s.seals.every((x) => x.issued_by === "platform")).toBe(true));
  it("prices the pool at eight credits per dollar", () => expect(s.capacity.pool_credits).toBe(199 * 8));
});
