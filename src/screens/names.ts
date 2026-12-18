import type { Snapshot } from "@/contract/contract";
export const agentName = (snap: Snapshot, id: string) => snap.record.agents.find((a) => a.id === id)?.name ?? id;
export const partyName = (snap: Snapshot, id: string) => snap.record.parties.find((p) => p.id === id)?.name ?? id;
export const label = (id: string) => id.replace(/_/g, " ").replace(/^\w/, (c) => c.toUpperCase());
/** The member who owns the venture and signs its confirmations, from the memberships. */
export const ownerName = (snap: Snapshot) => partyName(snap, snap.record.memberships.find((m) => m.access === "owner")?.party ?? "");
