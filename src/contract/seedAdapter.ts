// Answers the contract from /seed/venture.json, replaying events up to a chapter.
import raw from "../../seed/venture.json";
import { Seed, type SeedT } from "../../seed/schema";
import type { ChapterId, QuidQuoContract } from "./contract";

// The record as parsed (validated core) plus the screen data it carries, typed from the JSON itself.
// Validated on load (a seed that fails never reaches a screen); the record keeps every field it carries.
Seed.parse(raw);
export const seed = raw as unknown as SeedT & typeof raw;
export type Record = typeof seed;

const order: ChapterId[] = seed.chapters.map((c) => c.id);
const owner = seed.memberships.find((m) => m.access === "owner")!.id;
const dayOf = (c: ChapterId) => seed.chapters.find((x) => x.id === c)!.day;
const reached = (at: ChapterId, type: string) =>
  seed.events.some((e) => e.type === type && order.indexOf(e.chapter) <= order.indexOf(at));

export const seedAdapter: QuidQuoContract = {
  async chapters() { return seed.chapters; },
  async venture(at) {
    return { ...seed.venture, company_formed: reached(at, "venture.entity_formed"),
      status: reached(at, "venture.entity_formed") ? "formed" : "in_formation" };
  },
  async assessment(at) {
    if (!reached(at, "assessment.scored")) return null;
    // The latest re-run with figures stands; the first read's dimensions and Finding stay as recorded.
    const re = [...seed.events].reverse().find((e) => order.indexOf(e.chapter) <= order.indexOf(at) && e.type === "assessment.rerun" && "composite" in e) as { composite?: number; confidence?: number } | undefined;
    return re ? { ...seed.assessment, composite: re.composite ?? seed.assessment.composite, confidence: re.confidence ?? seed.assessment.confidence } : seed.assessment;
  },
  async roster(at) {
    if (!reached(at, "purchase.confirmed")) return { agents: seed.agents, staffed: [] };
    const adds = seed.events.filter((e) => e.type === "plan.changed" && order.indexOf(e.chapter) <= order.indexOf(at)).flatMap((e) => ((e as { adds?: string[] }).adds ?? []));
    return { agents: seed.agents, staffed: [...seed.subscription.seniors, ...adds] };
  },
  async briefings(at, membership) {
    return seed.briefings.filter((b) => b.membership === membership && b.day <= dayOf(at));
  },
  async deals(at) {
    if (order.indexOf(at) < order.indexOf("raise")) return [];
    // Each deal's founder position replays its movements and closing up to the chapter; nothing is deleted.
    const evs = seed.events.filter((e) => order.indexOf(e.chapter) <= order.indexOf(at));
    return seed.deals.map((d) => {
      let state = d.positions.founder.state as string; let reason: string | undefined;
      for (const e of evs) {
        const x = e as typeof e & { deal?: string; to?: string; reason?: string };
        if (x.deal !== d.id) continue;
        if (e.type === "deal.movement") { state = x.to!; reason = x.reason; }
        if (e.type === "deal.closed") { state = "closed"; reason = "all four milestones"; }
      }
      return { ...d, positions: { ...d.positions, founder: { ...d.positions.founder, state } }, last_reason: reason };
    });
  },
  async events(upTo) { return seed.events.filter((e) => order.indexOf(e.chapter) <= order.indexOf(upTo)); },
  async capabilityFlag(market, capability) {
    const m = (seed.capability_flags as { [k: string]: { [c: string]: "off" | "beta_only" | "released" } })[market];
    return m?.[capability] ?? "off";
  },
  async snapshot(at) {
    const [venture, assessment, roster, events] = await Promise.all([
      this.venture(at), this.assessment(at), this.roster(at), this.events(at)]);
    const market = seed.venture.home_market;
    const flags: { [c: string]: "off" | "beta_only" | "released" } = {};
    for (const cap of Object.keys(seed.capability_flags[market as keyof typeof seed.capability_flags] ?? {}))
      flags[cap] = await this.capabilityFlag(market, cap);
    return { at, record: seed, venture, assessment, staffed: roster.staffed, events,
             deals: await this.deals(at), briefings: seed.briefings.filter((b) => b.membership === owner && b.day <= dayOf(at)),
             market, flags };
  },
};
