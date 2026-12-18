// The year with Sanad must tell one story: every chapter's facts follow from the events before it.
import { describe, expect, it } from "vitest";
import { seed, seedAdapter } from "../src/contract/seedAdapter";

const ev = seed.events as (typeof seed.events[number] & Record<string, unknown>)[];
const dayOf = (type: string, where: (e: Record<string, unknown>) => boolean = () => true) => ev.find((e) => e.type === type && where(e))?.day;

describe("one story across the year", () => {
  it("keeps events in day order, each inside its chapter", () => {
    const days = ev.map((e) => e.day);
    expect([...days].sort((a, b) => a - b)).toEqual(days);
    const chapterDay = Object.fromEntries(seed.chapters.map((c) => [c.id, c.day]));
    for (const e of ev) expect(e.day, `${e.type} on day ${e.day} after its chapter ${e.chapter}`).toBeLessThanOrEqual(chapterDay[e.chapter]);
  });
  it("seals the data room before anyone opens it", () => {
    const shared = dayOf("deal.movement", (e) => e.to === "data_room_shared")!;
    expect(dayOf("seal.issued")!).toBeLessThan(shared);
    expect(seed.seal_check.issued_on_day).toBe(dayOf("seal.issued"));
    expect(seed.seal_check.issued_on_day).toBeLessThan(seed.pipeline.link.shared_on_day + 1);
  });
  it("staffs the raise seniors only after confidence 0.40, the signed agreement and the formed company", () => {
    const staffed = dayOf("plan.changed")!;
    const rerun = ev.find((e) => e.type === "assessment.rerun" && typeof e.confidence === "number" && (e.confidence as number) >= 0.4)!;
    expect(rerun.day).toBeLessThan(staffed);
    expect(dayOf("agreement.signed")!).toBeLessThan(staffed);
    expect(dayOf("venture.entity_formed")!).toBeLessThan(staffed);
    expect(staffed).toBeLessThan(dayOf("deal.movement")!);
  });
  it("receives terms before the close, and closes before the update to holders", () => {
    expect(dayOf("deal.movement", (e) => e.reason === "terms_received")!).toBeLessThan(dayOf("deal.closed")!);
    expect(dayOf("deal.closed")!).toBeLessThan(dayOf("update.released")!);
  });
  it("replays the score and the team by chapter", async () => {
    expect((await seedAdapter.assessment("month3"))!.confidence).toBe(0.38);
    expect((await seedAdapter.assessment("raise"))!.confidence).toBe(0.44);
    expect((await seedAdapter.assessment("between"))!.composite).toBe(61);
    expect((await seedAdapter.roster("month3")).staffed).not.toContain("deal_flow");
    expect((await seedAdapter.roster("raise")).staffed).toContain("deal_flow");
  });
  it("says in the year in review only what the events record", () => {
    const yir = seed.investor_relations.year_in_review.join(" ");
    const last = ev.filter((e) => e.type === "assessment.rerun").at(-1)!;
    expect(yir).toContain(`reassessed at ${last.composite}, confidence ${last.confidence}`);
    for (const m of yir.matchAll(/Day (\d+)/g)) expect(ev.some((e) => e.day === Number(m[1])), `no event on day ${m[1]}`).toBe(true);
  });
  it("shows the quiet day inside week 1", async () => {
    const b = (await seedAdapter.snapshot("week1")).briefings;
    expect(b.some((x) => "quiet" in x && x.quiet)).toBe(true);
  });
});
