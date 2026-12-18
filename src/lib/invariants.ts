// Invariants the build must never break (Prototype Brief v1.2, section 7).
// Checked on every write in the store (src/lib/store.ts) and in the tests.
import { seed } from "../contract/seedAdapter";

export class InvariantError extends Error {}

/** No personal data is written without resolving to a Processing Activity. */
export function assertProcessingActivity(activityId: string | undefined) {
  if (!activityId || !seed.processing_activities.some((p) => p.id === activityId))
    throw new InvariantError("Personal data write without a processing activity");
}

/** A Seal is issued by the platform service, never by an agent. */
export function assertSealIssuer(issuer: string | undefined) {
  if (issuer !== "platform") throw new InvariantError("Seals are issued by the platform only");
}

/** Deal state changes only through a Movement with a structured reason, confirmed by a person. */
export function assertMovement(m: { reason?: string; confirmed_by?: string }) {
  if (!m.reason || !m.confirmed_by) throw new InvariantError("Deal movement needs a structured reason and a person's confirmation");
}

/** Event types that write personal data, and so must name their processing activity. */
export const PERSONAL_DATA_EVENTS = new Set([
  "invitation.accepted", "improvement_permission", "onboarding.profile", "contact.logged", "contact.removal_requested",
]);

/** Every write passes here before it reaches the record. */
export function checkWrite(e: { type: string; target?: string; activity?: string; issuer?: string; reason?: string; confirmed_by?: string }) {
  if (PERSONAL_DATA_EVENTS.has(e.type) || (e.type === "confirm" && e.target === "onboarding.end")) assertProcessingActivity(e.activity);
  if (e.type === "seal.issued") assertSealIssuer(e.issuer);
  if (e.type === "deal.movement" || (e.type === "confirm" && e.target?.startsWith("move:"))) assertMovement(e);
}
