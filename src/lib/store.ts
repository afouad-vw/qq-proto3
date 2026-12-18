"use client";
// One Zustand store; every change the member makes is an event, so undo reverses the event
// (Prototype Brief v1.2, section 7). Every write is checked against the invariants first, and every
// confirmation, decline, stop and undo is also recorded as a Human–Machine Index event.
import { create } from "zustand";
import { checkWrite } from "./invariants";

export type UserEvent = {
  id: string; type: string; label: string; target?: string; value?: unknown;
  activity?: string; issuer?: string; reason?: string; confirmed_by?: string;
};

/** Human–Machine Index events: what the agents prepared, and what a person did with it. */
export type IndexEvent = { kind: "prepared" | "confirmed" | "declined" | "stopped" | "corrected" | "undone"; target: string; seq: number };

type State = {
  events: UserEvent[];
  index: IndexEvent[];
  push: (e: Omit<UserEvent, "id">) => void;
  undo: () => void;
  undoId: (id: string) => void;
  prepared: (target: string) => void;
  has: (type: string, target?: string) => boolean;
  valueOf: (type: string, target?: string) => unknown;
};

const KIND: Record<string, IndexEvent["kind"]> = { confirm: "confirmed", decline: "declined", stop: "stopped", correct: "corrected" };

let n = 0; let seq = 0;
export const useRecord = create<State>((set, get) => ({
  events: [],
  index: [],
  push: (e) => {
    checkWrite(e);
    const ev = { ...e, id: `ue_${++n}` };
    // A removal request is honoured in the record: the contact's details are deleted, and the request keeps none of them.
    if (e.type === "contact.removal_requested") {
      set((s) => ({ events: [...s.events.map((x) => x.type === "contact.logged" && x.target === e.target ? { ...x, value: {}, label: "Logged contact (details deleted)" } : x), { ...ev, label: "Removal requested; details deleted" }] }));
      return;
    }
    const k = KIND[e.type];
    set((s) => ({ events: [...s.events, ev], index: k ? [...s.index, { kind: k, target: e.target ?? e.type, seq: ++seq }] : s.index }));
  },
  undo: () => set((s) => {
    const last = s.events[s.events.length - 1];
    return { events: s.events.slice(0, -1), index: last ? [...s.index, { kind: "undone", target: last.target ?? last.type, seq: ++seq }] : s.index };
  }),
  undoId: (id) => set((s) => {
    const ev = s.events.find((e) => e.id === id);
    if (!ev) return s;
    const idx = [...s.index, { kind: "undone" as const, target: ev.target ?? ev.type, seq: ++seq }];
    // A confirmation or decline is never deleted: undoing it records a reversal, so the history stays whole.
    if (ev.type === "confirm" || ev.type === "decline")
      return { events: [...s.events, { id: `ue_${++n}`, type: "reverse", target: ev.target, label: `Reversed: ${ev.label}`, reason: "reversed_by_member", confirmed_by: ev.confirmed_by }], index: idx };
    return { events: s.events.filter((e) => e.id !== id), index: idx };
  }),
  prepared: (target) => { if (!get().index.some((i) => i.kind === "prepared" && i.target === target)) set((s) => ({ index: [...s.index, { kind: "prepared", target, seq: ++seq }] })); },
  has: (type, target) => get().events.some((e) => e.type === type && (target === undefined || e.target === target)),
  valueOf: (type, target) => [...get().events].reverse().find((e) => e.type === type && (target === undefined || e.target === target))?.value,
}));

/** Subscribe to whether an event exists, re-rendering when it changes. */
export const useHas = (type: string, target?: string) =>
  useRecord((s) => s.events.some((e) => e.type === type && (target === undefined || e.target === target)));
export const useValue = <T,>(type: string, target?: string) =>
  useRecord((s) => [...s.events].reverse().find((e) => e.type === type && (target === undefined || e.target === target))?.value as T | undefined);

/** This session's Index events, read beside the seed's reading. The formula stays open (set from closed-beta data). */
export function indexTally(index: IndexEvent[]) {
  const t = { prepared: 0, confirmed: 0, declined: 0, stopped: 0, corrected: 0, undone: 0 };
  for (const i of index) t[i.kind]++;
  return t;
}

/** The standing outcome of a confirmation card: the latest confirm, decline or reversal for it decides. */
export function outcomeOf(events: UserEvent[], target: string): "confirmed" | "declined" | undefined {
  const last = [...events].reverse().find((e) => e.target === target && (e.type === "confirm" || e.type === "decline" || e.type === "reverse"));
  return last?.type === "confirm" ? "confirmed" : last?.type === "decline" ? "declined" : undefined;
}
export const useConfirmed = (target: string) => useRecord((s) => outcomeOf(s.events, target) === "confirmed");
