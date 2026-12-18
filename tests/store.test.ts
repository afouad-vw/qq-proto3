// The store enforces the invariants on every write and records Human–Machine Index events;
// the contract replays chapters from the seed's events and resolves the per-market flags.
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
    expect(() => useRecord.getState().push({ type: "confirm", target: "move:deal_mariam", label: "x" })).toThrow();
    expect(() => useRecord.getState().push({ type: "confirm", target: "move:deal_mariam", label: "x", reason: "asked_for_materials", confirmed_by: "pty_nour" })).not.toThrow();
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

describe("the contract", () => {
  it("resolves the per-market flags: the direct door is off in Egypt", async () => {
    const s = await seedAdapter.snapshot("week1");
    expect(s.market).toBe("EG");
    expect(s.flags.direct_door).toBe("off");
    expect(s.flags.assessment).toBe("beta_only");
  });
  it("replays the seed's events by chapter", async () => {
    expect(reached(await seedAdapter.snapshot("week1"), "validation.verdict.chosen")).toBe(false);
    const m3 = await seedAdapter.snapshot("month3");
    expect(last(m3, "validation.verdict.chosen")?.verdict).toBe("proceed");
    expect(reached(m3, "pivot")).toBe(true);
    expect(reached(m3, "deal.closed")).toBe(false);
  });
  it("records the invitation as accepted by the person it was sent to", async () => {
    const s = await seedAdapter.snapshot("day1");
    expect(last(s, "invitation.accepted")?.actor).toBe("pty_hany");
  });
});

describe("history is never deleted", () => {
  it("undoing a confirmation records a reversal instead of deleting it", async () => {
    const { outcomeOf } = await import("../src/lib/store");
    const s = useRecord.getState();
    s.push({ type: "confirm", target: "move:deal_mariam:data_room_shared", label: "Move", reason: "asked_for_materials", confirmed_by: "pty_nour" });
    const id = useRecord.getState().events[0].id;
    useRecord.getState().undoId(id);
    const evs = useRecord.getState().events;
    expect(evs.length).toBe(2);
    expect(evs[1].type).toBe("reverse");
    expect(outcomeOf(evs, "move:deal_mariam:data_room_shared")).toBeUndefined();
  });
  it("replays each deal's movements by chapter, through to the close", async () => {
    const st = async (at: "raise" | "close", id: string) => (await seedAdapter.deals(at)).find((d) => d.id === id)!.positions.founder.state;
    expect(await st("raise", "deal_basalt")).toBe("data_room_shared");
    expect(await st("raise", "deal_tarek")).toBe("declined");
    expect(await st("close", "deal_basalt")).toBe("closed");
  });
});

describe("the venture file's arithmetic", () => {
  it("computes runway from cash, burn and a revenue ramp", () => {
    expect(runway(430000, 28000, 2000, null)).toBe(15);
    expect(runway(430000, 28000, 1000, 7)).toBeGreaterThan(runway(430000, 28000, 1000, 10));
  });
});
