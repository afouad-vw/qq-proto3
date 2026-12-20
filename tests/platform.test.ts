// The platform rules checked in code: the 'checked_by: code' cases in /seed/evals.json.
import { describe, expect, it } from "vitest";
import evals from "../seed/evals.json";
import pkgs from "../build/packages.json";
import { atLimit, charge, poolFor, shouldPause } from "../src/lib/metering";
import { assertMovement, assertProcessingActivity, assertSealIssuer } from "../src/lib/invariants";
import { seedAdapter } from "../src/contract/seedAdapter";

describe("metering (PL_08)", () => {
  it("pauses a run at 1.5 times its estimate", () => { expect(shouldPause(20, 29)).toBe(false); expect(shouldPause(20, 30)).toBe(true); });
  it("charges scheduled work at half", () => expect(charge(4, "scheduled")).toBe(2));
  it("never charges QuidQuo's own loops", () => expect(charge(40, "immediate", true)).toBe(0));
  it("never stops a task midway at the limit", () => {
    const mid = atLimit(0, true); expect(mid.stopTaskNow).toBe(false); expect(mid.offerChoices).toBe(false);
    const after = atLimit(0, false); expect(after.offerChoices).toBe(true);
    expect(after.choices).toEqual(["wait", "change_plan", "overflow"]);
    expect(after.needsConfirmation).toContain("overflow");
  });
  it("sizes the pool from the price paid", () => expect(poolFor(79)).toBe(632));
});

describe("plans (packages.json)", () => {
  it("carries the plans set on 16 December 2026", () => {
    expect(pkgs.plans.find((p) => p.id === "team")?.price_monthly_from).toBe(79);
    expect(pkgs.plans.find((p) => p.id === "full_team")?.price_monthly).toBe(499);
    expect(pkgs.kits.price_monthly).toBe(29);
    expect(pkgs.overflow.price_per_credit).toBe(0.1);
    expect(pkgs.free_assessment.is_plan).toBe(false);
  });
  it("never names a plan QuidQuo", () => expect(pkgs.plans.every((p) => !/quidquo/i.test(p.label))).toBe(true));
  it("never discounts metered capacity for founding members", () => expect(pkgs.founding_members.applies_to_metered_capacity).toBe(false));
  it("carries the terms set on 19 December: senior prices, a capped cohort and a cap that pauses, never locks out", () => {
    const team = pkgs.plans.find((p) => p.id === "team") as any;
    const s = team.senior_prices_monthly;
    expect(79 + s.build + s.market + s.presence).toBe(199);
    expect(79 + s.build + s.deal_flow + s.deal_terms + s.investor_relations + s.market + s.presence).toBeLessThan(499);
    expect((pkgs as any).founding_members.cohort).toEqual({ founder_side_first_wave: 5, founder_side_cap: 15, investor_side_cap_from_release_2: 10 });
    expect((pkgs as any).spend_controls.at_daily_cap).toMatch(/never lock out/);
    expect((pkgs as any).overflow.pack_valid_months).toBe(12);
  });
});

describe("invariants", () => {
  it("rejects a personal-data write with no processing activity", () => {
    expect(() => assertProcessingActivity(undefined)).toThrow();
    expect(() => assertProcessingActivity("pa_onboarding")).not.toThrow();
  });
  it("rejects a Seal issued by an agent", () => { expect(() => assertSealIssuer("presence")).toThrow(); expect(() => assertSealIssuer("platform")).not.toThrow(); });
  it("rejects a deal movement without a reason and a person", () => {
    expect(() => assertMovement({ reason: "fit" })).toThrow();
    expect(() => assertMovement({ reason: "fit", confirmed_by: "pty_nour" })).not.toThrow();
  });
});

describe("the contract, at each venture's present", () => {
  it("shows Pharma Cold Chain Record's team, deals and company as its record has them", async () => {
    expect((await seedAdapter.roster("pharma_cold_chain")).staffed).toEqual(["build", "market", "presence", "deal_flow", "deal_terms", "investor_relations"]);
    expect((await seedAdapter.deals("pharma_cold_chain")).length).toBe(4);
    expect((await seedAdapter.venture("pharma_cold_chain")).company_formed).toBe(true);
    expect(await seedAdapter.deals("haulvine")).toEqual([]);
  });
  it("defaults an unknown capability flag to off", async () => expect(await seedAdapter.capabilityFlag("SA", "assessment")).toBe("off"));
});

describe("evaluation set", () => {
  const cases = evals.cases;
  const seniors = ["aether", "identity", "assessment", "staffing", "build", "deal_flow", "deal_terms", "investor_relations", "presence", "market"];
  it("has unique ids", () => expect(new Set(cases.map((c) => c.id)).size).toBe(cases.length));
  it("has trajectory and cross-side leak cases for every senior", () => {
    for (const s of seniors) {
      const kinds = cases.filter((c) => c.agent === s).map((c) => c.kind);
      expect(kinds.some((k) => ["trajectory", "routing"].includes(k)), s).toBe(true);
      expect(kinds.includes("cross_side_leak"), s).toBe(true);
    }
  });
});

import screens from "../build/screens.json";
import seedRaw from "../seed";
describe("the prototype", () => {
  it("lists all 17 screens, each in a known group, with no chapter", () => {
    expect(screens.screens.map((s) => s.id)).toEqual(Array.from({ length: 17 }, (_, k) => `S${k + 1}`));
    for (const s of screens.screens) { expect(Object.keys(screens.groups)).toContain(s.group); expect("chapter" in s).toBe(false); }
  });
  it("keeps every name invented and every figure labelled", () => {
    const text = JSON.stringify(seedRaw);
    expect(text).not.toMatch(/verified by QuidQuo/i);
    expect(seedRaw.label).toBe("Illustrative example. Not a real venture's data.");
  });
});
