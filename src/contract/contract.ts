// The typed contract every screen calls (Prototype Brief v1.2, section 7).
// The seed adapter answers it now; the CTO's backend answers it later, with no screen rebuilt.
import type { SeedT } from "../../seed/schema";

export type ChapterId = SeedT["chapters"][number]["id"];
export type Venture = SeedT["venture"];
export type Assessment = SeedT["assessment"];
export type Briefing = SeedT["briefings"][number];
export type Deal = SeedT["deals"][number] & { last_reason?: string };
export type AgentT = SeedT["agents"][number];
export type Event = SeedT["events"][number];

export interface QuidQuoContract {
  chapters(): Promise<SeedT["chapters"]>;
  venture(at: ChapterId): Promise<Venture>;
  assessment(at: ChapterId): Promise<Assessment | null>;
  roster(at: ChapterId): Promise<{ agents: AgentT[]; staffed: string[] }>;
  briefings(at: ChapterId, membership: string): Promise<Briefing[]>;
  deals(at: ChapterId): Promise<Deal[]>;
  events(upTo: ChapterId): Promise<Event[]>;
  capabilityFlag(market: string, capability: string): Promise<"off" | "beta_only" | "released">;
  /** Everything a screen needs at a chapter, replayed from events. */
  snapshot(at: ChapterId): Promise<Snapshot>;
}

export interface Snapshot {
  at: ChapterId;
  record: import("./seedAdapter").Record;
  venture: Venture;
  assessment: Assessment | null;
  staffed: string[];
  events: Event[];
  deals: Deal[];
  briefings: Briefing[];
  /** The venture's home market and its capability flags, from the Licence Decision Record. */
  market: string;
  flags: Record<string, "off" | "beta_only" | "released">;
}

/** Whether a seed event of this type has happened by the snapshot's chapter. */
export const reached = (snap: Pick<Snapshot, "events">, type: string) => snap.events.some((e) => e.type === type);
/** The latest seed event of this type by the snapshot's chapter, if any. */
export const last = (snap: Pick<Snapshot, "events">, type: string) => [...snap.events].reverse().find((e) => e.type === type);
/** A seed event of this type from a chapter before the snapshot's: already history when the member arrives. */
export const recordedBefore = (snap: Pick<Snapshot, "events" | "at">, type: string) => {
  const order = ["day1", "week1", "month3", "raise", "close", "between"];
  return [...snap.events].reverse().find((e) => e.type === type && order.indexOf(e.chapter) < order.indexOf(snap.at));
};
