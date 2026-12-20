// Pharma Cold Chain Record's record must tell one story: every fact follows from the events before it. Time is real time:
// every record carries real dates, never day counts, and each sample venture sits at its own present (X4).
import { describe, expect, it } from "vitest";
import { seed, seedAdapter } from "../src/contract/seedAdapter";
import { aetherAnswer } from "../src/lib/aether";

const ev = seed.events as (typeof seed.events[number] & Record<string, unknown>)[];
const onOf = (type: string, where: (e: Record<string, unknown>) => boolean = () => true) => ev.find((e) => e.type === type && where(e))?.on as string;

describe("one story on Pharma Cold Chain Record's record", () => {
  it("keeps events in date order, none after the venture's present", () => {
    const dates = ev.map((e) => e.on as string);
    expect([...dates].sort()).toEqual(dates);
    for (const d of dates) expect(d <= seed.present.on, d).toBe(true);
  });
  it("seals the data room before anyone opens it", () => {
    const shared = onOf("deal.movement", (e) => e.to === "disclose");
    expect(onOf("seal.issued") < shared).toBe(true);
    expect(seed.seal_check.issued_on).toBe(onOf("seal.issued"));
    expect(seed.seal_check.issued_on <= seed.pipeline.link.shared_on).toBe(true);
    expect(seed.pipeline.link.expires_on > seed.pipeline.link.shared_on).toBe(true);
  });
  it("staffs the raise seniors only after confidence 0.40, the signed agreement and the formed company", () => {
    const staffed = onOf("plan.changed");
    const rerun = ev.find((e) => e.type === "assessment.rerun" && typeof e.confidence === "number" && (e.confidence as number) >= 0.4)!;
    expect((rerun.on as string) < staffed).toBe(true);
    expect(onOf("agreement.signed") < staffed).toBe(true);
    expect(onOf("venture.entity_formed") < staffed).toBe(true);
    expect(staffed < onOf("deal.movement")).toBe(true);
  });
  it("sits at its present: the raise open, a first close recorded, Obsidra's lead terms in", async () => {
    expect(onOf("deal.movement", (e) => e.reason === "terms_received")).toBeTruthy();
    const closed = ev.filter((e) => e.type === "deal.closed");
    expect(closed.map((e) => e.deal)).toEqual(["deal_mariam"]);
    expect(closed[0].amount).toBe(50000);
    expect(onOf("venture.entity_formed") < String(closed[0].on)).toBe(true);
    expect((await seedAdapter.assessment("pharma_cold_chain"))!.confidence).toBe(0.44);
    expect((await seedAdapter.roster("pharma_cold_chain")).staffed).toContain("deal_flow");
    expect(seed.escalations.filter((e) => e.state === "awaiting_approval").map((e) => e.id)).toEqual(["esc_2"]);
  });
  it("carries no day counts anywhere in the seed", () => {
    const text = JSON.stringify(seed);
    expect(text).not.toMatch(/"day"\s*:|_day"\s*:\s*\d|\bday \d+|\bDay \d+|\bweek ?1\b|month3/i);
    expect("chapters" in seed).toBe(false);
  });
  it("carries no day counts in the evaluation cases either", async () => {
    const { readFileSync } = await import("node:fs");
    expect(readFileSync("seed/evals.json", "utf8")).not.toMatch(/\bday \d+|\bDay \d+/);
  });
});

describe("the briefings", () => {
  it("gives every member a morning briefing by default, and noon or night only when switched on", () => {
    for (const m of seed.memberships.filter((x) => "rhythm" in x && x.rhythm)) expect(m.rhythm!.briefings.morning).toBe(true);
    const nour = seed.memberships.find((m) => m.id === "mem_nour")!;
    const slots = new Set(seed.briefings.filter((b) => b.membership === "mem_nour").map((b) => b.slot));
    expect(slots.has("noon")).toBe(nour.rhythm!.briefings.noon);
    expect(slots.has("night")).toBe(nour.rhythm!.briefings.night);
  });
  it("keeps a quiet briefing on the record", () => expect(seed.briefings.some((b) => "quiet" in b && b.quiet)).toBe(true));
  it("routes a reply to the section it is about, and never past a threshold", () => {
    expect(aetherAnswer("Where are we with Obsidra?", { venture: seed.venture } as never).open?.[0]).toBe("S11");
    expect(aetherAnswer("show me the holders", { venture: seed.venture } as never).open?.[0]).toBe("S14");
    expect(aetherAnswer("open the connectors", { venture: seed.venture } as never).open?.[0]).toBe("S16");
    expect(aetherAnswer("send it to Obsidra now", { venture: seed.venture } as never).a).toMatch(/stops for your confirmation/);
  });
});

describe("the original prototype's ventures", () => {
  it("lists Pharma Cold Chain Record first, then the five others, each at a real point in its year", async () => {
    const v = await seedAdapter.ventures();
    expect(v.map((x) => x.name)).toEqual(["Pharma Cold Chain Record", "Haulvine", "Approqa", "Harfora", "Routanza Freight", "Crunavi Foods"]);
    const states = seed.sample_ventures.map((s) => s.state);
    expect(states).toEqual(expect.arrayContaining(["raising", "after_close", "between_rounds"]));
  });
  it("keeps each venture's dates in order and none after its present", () => {
    for (const s of seed.sample_ventures) {
      const dates = [...(s.ir?.holdings.map((h) => h.on) ?? []), ...(s.ir?.year_in_review.map((y) => y.on) ?? []), ...(s.deals?.map((d) => d.on) ?? []), ...s.briefings.map((b) => b.on), ...(s.intelligence?.map((i) => i.on) ?? [])];
      for (const d of dates) expect(d <= s.present_on, `${s.name} ${d}`).toBe(true);
      if (s.ir) expect(s.ir.holdings.reduce((a, h) => a + h.amount, 0)).toBe(s.round.target);
      if (s.ir?.update.state === "awaiting_approval") expect(s.escalations.some((e) => e.agent === "investor_relations" && e.state === "awaiting_approval")).toBe(true);
      expect(s.home.decisions).toBe(s.escalations.filter((e) => e.state === "awaiting_approval").length);
    }
  });
  it("switches the whole workspace with the venture", async () => {
    const t = await seedAdapter.snapshot("approqa");
    expect(t.venture.name).toBe("Approqa");
    expect(t.sample?.ir?.holdings.length).toBe(2);
    expect(t.events).toEqual([]);
    expect(t.present).toBe("2026-12-14");
  });
});
