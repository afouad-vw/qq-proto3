// The store enforces the invariants on every write and records Human–Machine Index events;
// the contract reads each venture at its present and resolves the per-market flags.
import { beforeEach, describe, expect, it } from "vitest";
import { indexTally, useRecord } from "../src/lib/store";
import { seedAdapter } from "../src/contract/seedAdapter";
import { last, reached } from "../src/contract/contract";
import { runway } from "../src/lib/finance";

beforeEach(() => useRecord.setState({ events: [], index: [] }));

describe("the store", () => {
  it("refuses a personal-data write with no processing activity", () => {
    expect(() => useRecord.getState().push({ type: "invitation.accepted", label: "x" })).toThrow();
    expect(() => useRecord.getState().push({ type: "contact.logged", label: "x", activity: "nope" })).toThrow();
    expect(() => useRecord.getState().push({ type: "contact.logged", label: "x", activity: "pa_counterparties" })).not.toThrow();
  });
  it("refuses a deal movement without a reason and a person", () => {
    expect(() => useRecord.getState().push({ type: "confirm", target: "move:deal_kalvessa", label: "x" })).toThrow();
    expect(() => useRecord.getState().push({ type: "confirm", target: "move:deal_kalvessa", label: "x", reason: "asked_for_materials", confirmed_by: "pty_nour" })).not.toThrow();
  });
  it("refuses a Seal issued by anyone but the platform", () => {
    expect(() => useRecord.getState().push({ type: "seal.issued", label: "x", issuer: "presence" })).toThrow();
  });
  it("honours a removal request by deleting the contact's details from the record", () => {
    const s = useRecord.getState();
    s.push({ type: "contact.logged", target: "c_1", label: "Logged Lina", value: { Name: "Lina" }, activity: "pa_counterparties" });
    s.push({ type: "contact.removal_requested", target: "c_1", label: "x", activity: "pa_counterparties" });
    expect(JSON.stringify(useRecord.getState().events)).not.toContain("Lina");
  });
  it("records what was prepared and what a person did with it", () => {
    const s = useRecord.getState();
    s.prepared("esc_1"); s.prepared("esc_1");
    s.push({ type: "confirm", target: "esc_1", label: "Publish" });
    const ev = useRecord.getState().events[0]; useRecord.getState().undoId(ev.id);
    s.push({ type: "stop", target: "run_build_2", label: "Stop Build" });
    expect(indexTally(useRecord.getState().index)).toMatchObject({ prepared: 1, confirmed: 1, undone: 1, stopped: 1 });
  });
});

describe("the store, Index events", () => {
  it("counts applying or skipping an AI recommendation as a person acting on prepared work", () => {
    const s = useRecord.getState();
    const before = indexTally(s.index);
    s.push({ type: "ai.recommendation", target: "rec_test_a", label: "Applied", value: "applied" });
    s.push({ type: "ai.recommendation", target: "rec_test_b", label: "Skipped", value: "skipped" });
    const after = indexTally(useRecord.getState().index);
    expect(after.confirmed - before.confirmed).toBe(1);
    expect(after.declined - before.declined).toBe(1);
  });
});

describe("the contract", () => {
  it("resolves the per-market flags: the direct door is off in Egypt", async () => {
    const s = await seedAdapter.snapshot("pharma_cold_chain");
    expect(s.market).toBe("EG");
    expect(s.flags.direct_door).toBe("off");
    expect(s.flags.assessment).toBe("beta_only");
  });
  it("reads Pharma Cold Chain Record's record at its present", async () => {
    const s = await seedAdapter.snapshot("pharma_cold_chain");
    expect(last(s, "validation.verdict.chosen")?.verdict).toBe("proceed");
    expect(reached(s, "pivot")).toBe(true);
    expect(last(s, "deal.closed")?.deal).toBe("deal_mariam");
    expect(s.present).toBe("2026-12-17");
  });
  it("records the invitation as accepted by the person it was sent to", async () => {
    const s = await seedAdapter.snapshot("pharma_cold_chain");
    expect(last(s, "invitation.accepted")?.actor).toBe("pty_hazem");
  });
});

describe("history is never deleted", () => {
  it("undoing a confirmation records a reversal instead of deleting it", async () => {
    const { outcomeOf } = await import("../src/lib/store");
    const s = useRecord.getState();
    s.push({ type: "confirm", target: "move:deal_kalvessa:disclose", label: "Move", reason: "asked_for_materials", confirmed_by: "pty_nour" });
    const id = useRecord.getState().events[0].id;
    useRecord.getState().undoId(id);
    const evs = useRecord.getState().events;
    expect(evs.length).toBe(2);
    expect(evs[1].type).toBe("reverse");
    expect(outcomeOf(evs, "move:deal_kalvessa:disclose")).toBeUndefined();
  });
  it("replays each deal's movements to the present: Obsidra at negotiate, Tamer passed", async () => {
    const st = async (id: string) => (await seedAdapter.deals("pharma_cold_chain")).find((d) => d.id === id)!.positions.founder.state;
    expect(await st("deal_obsidra")).toBe("negotiate");
    expect(await st("deal_tamer")).toBe("passed");
    expect(await st("deal_mariam")).toBe("closed");
    expect(await st("deal_kalvessa")).toBe("connect");
  });
});

describe("the venture file's arithmetic", () => {
  it("computes runway from cash, burn and a revenue ramp", () => {
    expect(runway(430000, 28000, 2000, null)).toBe(15);
    expect(runway(430000, 28000, 1000, 7)).toBeGreaterThan(runway(430000, 28000, 1000, 10));
  });
});

import { cashModel } from "../src/lib/finance";
describe("the linked financial model", () => {
  it("reads year-3 revenue of about USD 0.9M from the case's assumptions, and the same runway as the scenario table", () => {
    const m = cashModel({ price: 20, add: 153, from: 7, burn: 28000, cash: 430000 });
    expect(Math.round(m.byYear[2] / 1000)).toBe(900);
    expect(m.trough).toBeGreaterThan(0);
    expect(runway(430000, 28000, 20 * 153, 7)).toBe(Infinity);
    expect(cashModel({ price: 20, add: 153, from: null, burn: 28000, cash: 430000 }).cash.findIndex((c) => c < 0)).toBe(16);
  });
});
