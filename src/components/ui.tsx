"use client";
// Primitives every screen is built from. Brand rules: Lime only on actions; Signal colours always with a word;
// Pale Lime is the agent voice; figures in JetBrains Mono with their word and unit (CLAUDE.md).
import { Fragment, type ReactNode, useEffect, useState } from "react";
import { outcomeOf, useHas, useRecord } from "@/lib/store";
import { TwinLive, WithLive } from "./three";
import { motion, useReducedMotion } from "motion/react";

/** Motion tokens (tokens.json motion.base = 200 ms). Motion only when data changes. */
export const settle = { initial: { opacity: 0, y: 4 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.2, ease: "easeOut" as const } };

export const cx = (...c: (string | false | undefined | null)[]) => c.filter(Boolean).join(" ");

export function Panel({ title, children, className, aside }: { title?: ReactNode; children: ReactNode; className?: string; aside?: ReactNode }) {
  return (
    <section className={cx("rounded-lg border border-border bg-panel p-4", className)}>
      {title && (
        <header className="mb-3 flex items-baseline justify-between gap-3">
          <h3 className="font-display text-base">{title}</h3>
          {aside}
        </header>
      )}
      {children}
    </section>
  );
}

export function Action({ children, onClick, disabled, kind = "primary", label, submit }: { children: ReactNode; onClick?: () => void; disabled?: boolean; kind?: "primary" | "quiet"; label?: string; submit?: boolean }) {
  return (
    <button type={submit ? "submit" : "button"} onClick={onClick} disabled={disabled} aria-label={label}
      className={cx("min-h-[32px] rounded-md px-3 py-1.5 text-sm font-medium transition-colors disabled:opacity-40",
        kind === "primary" ? "bg-action text-surface hover:opacity-90" : "border border-border hover:border-action")}>
      {children}
    </button>
  );
}

type Sig = "up" | "hold" | "down";
const sigColor: Record<Sig, string> = { up: "bg-up", hold: "bg-hold", down: "bg-down" };
/** A state: always a dot AND a word. */
export function Signal({ s, children }: { s: Sig; children: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-1.5 text-sm">
      <span aria-hidden className={cx("inline-block h-2 w-2 rounded-full", sigColor[s])} />
      {children}
    </span>
  );
}

/** A figure: mono, with its word and unit. */
export function Fig({ v, unit, word }: { v: string | number; unit?: string; word?: string }) {
  return (
    <span>
      {word && <span className="mr-1 text-sm opacity-80">{word}</span>}
      <span className="font-mono">{typeof v === "number" ? v.toLocaleString("en-US") : v}</span>
      {unit && <span className="ml-1 text-sm opacity-80">{unit}</span>}
    </span>
  );
}

export const usd = (v: number) => (v >= 1_000_000 ? `USD ${(v / 1_000_000).toFixed(1)}M` : v >= 1000 ? `USD ${(v / 1000).toFixed(0)}K` : `USD ${v}`);

/** Confidence as a band, never hidden. */
export function Confidence({ c }: { c: number }) {
  return (
    <span className="inline-flex items-center gap-2" title="Confidence">
      <span className="relative inline-block h-1.5 w-20 rounded bg-border" aria-hidden>
        <span className="absolute inset-y-0 left-0 rounded bg-agent/70" style={{ width: `${Math.round(c * 100)}%` }} />
      </span>
      <span className="font-mono text-xs">{c.toFixed(2)}</span><span className="text-xs opacity-70">confidence</span>
    </span>
  );
}

const sourceWord: Record<string, string> = { own_documents: "Own material", public_source: "Market and public", simulated: "Simulated", real: "Real" };
export function Source({ s }: { s: string }) {
  return <span className={cx("rounded border px-1.5 py-0.5 text-xs", s === "simulated" ? "border-dashed border-hold" : "border-border")}>{sourceWord[s] ?? s}</span>;
}
const gradeWord: Record<string, string> = { primary: "Primary", supported: "Supported", interview: "Interview", estimated: "Estimated", gap: "Gap", simulated: "Simulated" };
export function Grade({ g }: { g: string }) {
  return <span className={cx("rounded px-1.5 py-0.5 font-mono text-xs", g === "gap" ? "border border-dashed border-border" : "bg-border")}>{gradeWord[g] ?? g}</span>;
}

/** An agent's name in its voice colour. */
export function Agent({ id, name }: { id?: string; name: string }) {
  return <span className="font-medium text-agent" data-agent={id}>{name}</span>;
}

/** Held back: drawn empty, never as zero. */
export function Held({ label, reason }: { label: string; reason: string }) {
  return (
    <div className="rounded-md border border-dashed border-border p-3">
      <p className="text-sm">{label}</p>
      <p className="mt-1 text-xs opacity-70">{reason}</p>
    </div>
  );
}

/**
 * The structured confirmation card: the action, the specific values, the consequence and one affirmative.
 * Confirming writes an event; undo reverses it. Used at every escalation threshold.
 */
/** Settle-in for changed data; with reduced motion the new state simply appears. */
export function useSettle() {
  const reduce = useReducedMotion();
  // Always animate to the visible state: the server's first frame can't know the member's motion setting.
  return reduce ? { ...settle, transition: { duration: 0 } } : settle;
}

export function Confirm({ id, action, values, consequence, affirm, who, onDone, meta, recorded }:
  { id: string; action: string; values: [string, ReactNode][]; consequence: string; affirm: string; who: string; onDone?: () => void;
    meta?: { activity?: string; reason?: string; confirmed_by?: string };
    /** Already confirmed in the record before this chapter: shown as history, with no undo. */
    recorded?: { who: string; day: number } }) {
  const outcome = useRecord((s) => outcomeOf(s.events, id));
  const done = outcome === "confirmed" || recorded !== undefined;
  const declined = outcome === "declined";
  const { push, events, undoId, prepared } = useRecord();
  const st = useSettle();
  // The card is work an agent prepared: recorded once for the Human–Machine Index.
  useEffect(() => { prepared(id); }, [id, prepared]);
  if (done || declined) {
    const ev = [...events].reverse().find((e) => e.target === id && (e.type === "confirm" || e.type === "decline"));
    return (
      <motion.div key="resolved" {...st} className="rounded-lg border border-border p-3">
        <div className="flex items-center justify-between gap-3">
          {recorded && outcome === undefined ? <Signal s="up">Confirmed by {recorded.who} on day {recorded.day}</Signal> : done ? <Signal s="up">Confirmed by {who}</Signal> : <Signal s="down">Declined</Signal>}
          {ev && outcome !== undefined && <Action kind="quiet" onClick={() => undoId(ev.id)}>Undo</Action>}
        </div>
        <p className="mt-1 text-sm">{action}</p>
      </motion.div>
    );
  }
  return (
    <motion.div key="pending" {...st} className="rounded-lg border border-hold/60 bg-surface p-3" role="group" aria-label={`Confirmation: ${action}`}>
      <Signal s="hold">Waiting for your confirmation</Signal>
      <p className="mt-2 font-medium">{action}</p>
      <dl className="mt-2 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 text-sm">
        {values.map(([k, v]) => (<Fragment key={k}><dt className="opacity-70">{k}</dt><dd>{v}</dd></Fragment>))}
      </dl>
      <p className="mt-2 text-sm opacity-80">{consequence}</p>
      <div className="mt-3 flex gap-2">
        <Action onClick={() => { push({ type: "confirm", target: id, label: action, ...meta }); onDone?.(); }}>{affirm}</Action>
        <Action kind="quiet" onClick={() => push({ type: "decline", target: id, label: action })}>Not now</Action>
      </div>
    </motion.div>
  );
}

/** A working state: the Hold dot, what the agent is doing, and Stop. Stopping pauses and says what was kept. */
export function Working({ id, agent, doing }: { id: string; agent: string; doing: string }) {
  const stopped = useHas("stop", id);
  const { push, events, undoId } = useRecord();
  const st = useSettle();
  if (stopped) {
    const ev = events.find((e) => e.type === "stop" && e.target === id);
    return (
      <motion.div {...st} className="flex items-center justify-between gap-2">
        <Signal s="down">Stopped. Work so far is kept as a draft.</Signal>
        {ev && <Action kind="quiet" onClick={() => undoId(ev.id)}>Resume</Action>}
      </motion.div>
    );
  }
  return (
    <div className="flex items-center justify-between gap-3">
      <p className="text-sm"><span aria-hidden className="mr-1.5 inline-block h-2 w-2 rounded-full bg-hold" /><Agent name={agent} /> is working: {doing}</p>
      <Action onClick={() => push({ type: "stop", target: id, label: `Stop ${agent}` })}>Stop</Action>
    </div>
  );
}

/** A spoken line in a conversation. */
export function Line({ who, children }: { who: string; children: ReactNode }) {
  const agent = who !== "member";
  return (
    <div className={cx("max-w-[90%] rounded-lg p-3 text-sm", agent ? "bg-surface" : "ml-auto bg-border")}>
      {agent && <div className="mb-1 text-xs"><Agent name={who[0].toUpperCase() + who.slice(1).replace("_", " ")} /></div>}
      {children}
    </div>
  );
}

const twinStates = ["Seed", "Walls drawn", "Scanned", "Staffed", "Living"] as const;
export type TwinState = (typeof twinStates)[number];
/**
 * The venture twin: the still first, then the 3D scene where motion and the device allow.
 * Neutral Carbon until the venture's brand exists; never the QuidQuo mark inside it.
 */
export function Twin({ state, size = 220 }: { state: TwinState; size?: number }) {
  return (
    <figure className="flex flex-col items-center" role="img" aria-label={`Sanad's venture twin: ${state}`}>
      <WithLive size={size} still={<TwinStill state={state} size={size} />} live={<TwinLive state={state} size={size} />} />
      <figcaption className="mt-1 text-xs opacity-70">Twin: {state}</figcaption>
    </figure>
  );
}

/** The twin's still: the first frame, and the whole picture with reduced motion or on low-power phones. */
export function TwinStill({ state, size }: { state: TwinState; size: number }) {
  const i = twinStates.indexOf(state);
  const pts = Array.from({ length: 18 + i * 14 }, (_, k) => {
    const a = k * 2.399963; const r = 8 + Math.sqrt(k) * (10 + i * 2.2);
    return [size / 2 + Math.cos(a) * r, size / 2 + Math.sin(a) * r * 0.86] as const;
  });
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} aria-hidden>
        {i >= 1 && <circle cx={size / 2} cy={size / 2} r={size * 0.44} fill="none" stroke="var(--qq-border)" strokeDasharray="3 5" />}
        {i >= 3 && Array.from({ length: 6 }, (_, k) => { const a = (k / 6) * Math.PI * 2; return <circle key={k} cx={size / 2 + Math.cos(a) * size * 0.44} cy={size / 2 + Math.sin(a) * size * 0.44} r={4} fill="var(--qq-pale-lime)" />; })}
        {pts.map(([x, y], k) => <circle key={k} cx={x} cy={y} r={i >= 2 && k % 5 === 0 ? 2.6 : 1.8} fill={i >= 4 ? "var(--qq-text)" : "var(--qq-text)"} opacity={0.35 + (k % 7) / 12} />)}
      </svg>
  );
}

export function Tabs({ tabs, initial = 0 }: { tabs: [string, ReactNode][]; initial?: number }) {
  const [t, setT] = useState(initial);
  return (
    <div>
      <div role="tablist" className="mb-3 flex flex-wrap gap-1 border-b border-border">
        {tabs.map(([name], k) => (
          <button key={name} role="tab" aria-selected={t === k} onClick={() => setT(k)}
            className={cx("-mb-px border-b-2 px-3 py-1.5 text-sm", t === k ? "border-action" : "border-transparent opacity-70")}>{name}</button>
        ))}
      </div>
      <div role="tabpanel">{tabs[t][1]}</div>
    </div>
  );
}

/** A capability's flag in the venture's market, from the Licence Decision Record: off, beta only or released. */
export function FlagBadge({ flag, capability }: { flag?: "off" | "beta_only" | "released"; capability: string }) {
  const f = flag ?? "off";
  const word = f === "released" ? "Released" : f === "beta_only" ? "Closed beta" : "Off in this market";
  return <span className="inline-flex items-center gap-1 rounded border border-dashed border-hold px-1.5 py-0.5 text-xs" title={`${capability}: ${word}`}><span className="sr-only">{capability}: </span>{word}</span>;
}
