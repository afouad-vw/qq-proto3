// Capacity metering as PL_08 sets it, driven by build/packages.json.
import pkgs from "../../build/packages.json";

export const CREDITS_PER_DOLLAR = pkgs.credits_per_dollar;            // 8
export const SCHEDULED_RATE = pkgs.scheduled_work_rate;               // 0.5
export const PAUSE_MULTIPLE = pkgs.pause_at_estimate_multiple;        // 1.5

export const poolFor = (monthlyPrice: number) => Math.round(monthlyPrice * CREDITS_PER_DOLLAR);
export const charge = (credits: number, mode: "immediate" | "scheduled", ownLoop = false) =>
  ownLoop ? 0 : mode === "scheduled" ? credits * SCHEDULED_RATE : credits;

/** A run reaching 1.5 times its estimate pauses for approval. */
export const shouldPause = (estimate: number, spent: number) => spent >= estimate * PAUSE_MULTIPLE;

export type LimitChoice = "wait" | "change_plan" | "overflow";
/** At the limit the task finishes first; the three choices come after. Overflow and plan change are money: confirm. */
export function atLimit(remaining: number, taskInFlight: boolean) {
  return {
    stopTaskNow: false,
    offerChoices: remaining <= 0 && !taskInFlight,
    choices: ["wait", "change_plan", "overflow"] as LimitChoice[],
    needsConfirmation: ["change_plan", "overflow"] as LimitChoice[],
  };
}
