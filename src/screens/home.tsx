"use client";
// S7 to S9: Home (the Command Centre) in two depths, and the direct door.
import { useState } from "react";
import { recordedBefore, type Snapshot } from "@/contract/contract";
import { Action, Agent, Confidence, Confirm, Fig, Line, Panel, Signal, Twin, Working, cx } from "@/components/ui";
import { indexTally, useRecord } from "@/lib/store";
import { RingLive, useLiveScene } from "@/components/three";
import { partyName, agentName, ownerName } from "./names";

/** S7. Home, first depth: today (B1, B2, B7, B9, X7, X17). */
export function S7({ snap }: { snap: Snapshot }) {
  const r = snap.record;
  const [open, setOpen] = useState<string | null>(null);
  const days = snap.briefings.length ? snap.briefings : r.briefings.slice(0, 1);
  const [day, setDay] = useState(days[0].day);
  const brief = days.find((b) => b.day === day) ?? days[0];
  const quiet = "quiet" in brief && brief.quiet === true;
  const paused = r.runs.find((x) => x.state === "paused")!;
  const rs = r.rhythm_settings;
  return (
    <div className="grid gap-6 xl:grid-cols-[1fr_1.1fr]">
      <div className="space-y-4">
        <div className="flex items-start gap-4">
          <Twin state="Living" />
          <div role="img" aria-label="Aether, beside the twin" className="mt-6 h-12 w-12 rounded-full bg-[var(--qq-pale-lime)]" />
        </div>
        <Panel title="Vital signs">
          <ul className="grid gap-2 sm:grid-cols-2">
            {r.vital_signs.map((v) => (
              <li key={v.id}>
                <button onClick={() => setOpen(`sign:${v.id}`)} className="w-full rounded-md border border-border p-2 text-left hover:border-action">
                  <div className="flex items-center justify-between text-sm"><span>{v.label}</span>{v.value !== null ? <Fig v={v.value} unit="/100" /> : <span className="text-xs opacity-70">Not yet known</span>}</div>
                  {v.value !== null && "confidence" in v && v.confidence !== undefined ? <Confidence c={v.confidence} /> : <p className="text-xs opacity-70">{"unknown" in v ? v.unknown : ""}</p>}
                </button>
              </li>
            ))}
          </ul>
        </Panel>
      </div>
      <div className="space-y-4">
        <Panel title={<><Agent name="Aether" />: your morning briefing</>} aside={<span className="text-xs opacity-70">Written by AI · day <span className="font-mono">{brief.day}</span></span>}>
          {days.length > 1 && <div className="mb-3 flex gap-2" role="group" aria-label="Briefing day">{days.map((b) => <button key={b.id} onClick={() => setDay(b.day)} aria-pressed={b.day === day} className={cx("rounded-md border px-3 py-1 text-xs", b.day === day ? "border-action text-action" : "border-border")}>Day {b.day}</button>)}</div>}
          {quiet ? <p>Nothing new since yesterday.</p> : (
            <div className="space-y-3">
              <div><p className="text-xs uppercase tracking-wide opacity-70">What needs you</p>
                <div className="mt-1"><EscalationCard snap={snap} /></div>
              </div>
              <div><p className="text-xs uppercase tracking-wide opacity-70">What moved</p>
                <ul className="mt-1 space-y-1">{brief.items.filter((i) => i.state !== "awaiting_approval").map((i) => (
                  <li key={i.text}><button className="text-left text-sm hover:underline" onClick={() => setOpen(`item:${i.agent}`)}><Agent name={agentName(snap, i.agent)} />: {i.text}</button></li>))}</ul>
              </div>
              <div><p className="text-xs uppercase tracking-wide opacity-70">What is waiting</p>
                <div className="mt-1 space-y-2">{r.runs.filter((x) => x.state === "working").map((x) => <Working key={x.id} id={x.id} agent={agentName(snap, x.agent)} doing={x.doing ?? x.task} />)}</div>
              </div>
            </div>
          )}
          <p className="mt-3 text-xs opacity-70">At most three decisions at a time. Paused at a threshold: <Agent name={agentName(snap, paused.agent)} />, “{paused.task}”.</p>
        </Panel>
        <Panel title="When things reach you">
          <p className="text-sm">Quiet hours <Fig v={`${rs.quiet_hours.from}–${rs.quiet_hours.to}`} />: {rs.quiet_hours.rule}.</p>
          <table className="mt-2 w-full text-sm"><tbody>{rs.per_event.map((x) => <tr key={x.event} className="border-t border-border"><td className="py-1.5 pr-3">{x.event}</td><td>{x.setting}</td></tr>)}</tbody></table>
          <p className="mt-2 text-xs opacity-70">{rs.stood_down_note} Change any of this in Profile; nothing reaches past the confirmation thresholds.</p>
        </Panel>
        {open && (
          <Panel title="Opened in place" aside={<Action kind="quiet" onClick={() => setOpen(null)}>Close</Action>}>
            {open.startsWith("sign:") ? <SignDetail snap={snap} id={open.slice(5)} /> : <ItemDetail snap={snap} agent={open.slice(5)} />}
          </Panel>
        )}
      </div>
    </div>
  );
}

/** The one escalation waiting this week: Presence's post, which would leave the platform. Built from the seed. */
export function EscalationCard({ snap }: { snap: Snapshot }) {
  const r = snap.record;
  const esc = r.escalations.find((e) => e.state === "awaiting_approval");
  const draft = r.presence.drafts[0];
  if (!esc || !draft) return null;
  const done = recordedBefore(snap, "post.published") as (typeof snap.events[number] & { confirmed_by?: string; note?: string }) | undefined;
  if (done) return <Confirm who={ownerName(snap)} recorded={{ who: partyName(snap, String(done.confirmed_by)), day: done.day }} id={esc.id} action={`${esc.action}: “${(draft as { revised?: string }).revised ?? draft.text}”`} values={[]} consequence={String(done.note ?? "")} affirm="Publish" />;
  return <Confirm who={ownerName(snap)} id={esc.id} action={`${esc.action}, drafted by ${agentName(snap, esc.agent)}`} values={[["Where", r.presence.page.title], ["Text", `“${draft.text}”`]]} consequence="It leaves the platform and cannot be recalled." affirm="Publish" />;
}

function SignDetail({ snap, id }: { snap: Snapshot; id: string }) {
  const v = snap.record.vital_signs.find((x) => x.id === id)!;
  const d = snap.record.assessment.dimensions.find((x) => x.id === id);
  return (
    <div className="text-sm">
      <p className="font-medium">{v.label}</p>
      {d ? <p className="mt-1">From the assessment record <span className="font-mono">{snap.record.assessment.id}</span>, model <span className="font-mono">{snap.record.assessment.model_version}</span>. Evidence: {d.evidence.replace("_", " ")}.</p>
         : <p className="mt-1">{"unknown" in v ? v.unknown : ""}</p>}
    </div>
  );
}
function ItemDetail({ snap, agent }: { snap: Snapshot; agent: string }) {
  const runs = snap.record.runs.filter((r) => r.agent === agent);
  return (
    <ul className="space-y-2 text-sm">{runs.map((r) => <li key={r.id}><Agent name={agentName(snap, r.agent)} />: {r.task}. <span className="opacity-70">Provenance: {r.provenance}.</span></li>)}
      {!runs.length && <li>The item&apos;s artefact, from {agentName(snap, agent)}.</li>}</ul>
  );
}

/** S8. Home, second depth: the team (B3, B4, B6, B8, X9). */
export function S8({ snap }: { snap: Snapshot }) {
  const r = snap.record;
  const team = ["aether", "identity", "assessment", "staffing", ...r.subscription.seniors];
  const [sel, setSel] = useState("build");
  const agent = r.agents.find((a) => a.id === sel)!;
  const R = 130; const C = 160;
  // The 3D ring runs where it fits; on a phone the still ring is drawn instead.
  const live = useLiveScene() && typeof window !== "undefined" && window.innerWidth >= 640;
  const tally = indexTally(useRecord((st) => st.index));
  const links = r.handoffs.map((h) => [team.indexOf(h.from), team.indexOf(h.to)] as [number, number]).filter(([a, b]) => a >= 0 && b >= 0);
  return (
    <div className="grid gap-6 xl:grid-cols-[380px_1fr]">
      <Panel title="The team">
        <div className="relative mx-auto w-full" style={{ maxWidth: 2 * C }}>
        {live && <div className="pointer-events-none absolute left-0 top-0" aria-hidden><RingLive names={team} selected={team.indexOf(sel)} handoffs={links} size={2 * C} /></div>}
        <svg viewBox={`0 0 ${2 * C} ${2 * C + 30}`} width="100%" role="group" aria-label="The team ring: choose an agent" className="relative max-w-full">
          {!live && <circle cx={C} cy={C} r={R} fill="none" stroke="var(--qq-border)" />}
          {!live && r.handoffs.map((h) => { const i = team.indexOf(h.from), j = team.indexOf(h.to); if (i < 0 || j < 0) return null; const a = (i / team.length) * 2 * Math.PI, b = (j / team.length) * 2 * Math.PI;
            return <path key={h.what} d={`M${C + R * Math.cos(a)},${C + R * Math.sin(a)} Q${C},${C} ${C + R * Math.cos(b)},${C + R * Math.sin(b)}`} fill="none" stroke="var(--qq-pale-lime)" strokeDasharray="4 4" />; })}
          {team.map((id, k) => { const a = (k / team.length) * 2 * Math.PI; const x = C + R * Math.cos(a), y = C + R * Math.sin(a);
            return <g key={id} onClick={() => setSel(id)} style={{ cursor: "pointer" }} role="button" aria-label={agentName(snap, id)} tabIndex={0} onKeyDown={(e) => e.key === "Enter" && setSel(id)}>
              <circle cx={x} cy={y} r={sel === id ? 20 : 16} fill={live ? "transparent" : sel === id ? "var(--qq-pale-lime)" : "var(--qq-panel)"} stroke={live ? "transparent" : "var(--qq-pale-lime)"} />
              <text x={x} y={y + 34} textAnchor="middle" fontSize="11" fill="var(--qq-text)">{agentName(snap, id)}</text></g>; })}
          <text x={C} y={C} textAnchor="middle" fontSize="12" fill="var(--qq-text)">{snap.venture.name}</text>
        </svg>
        </div>
        <div className="mt-2 space-y-1 text-sm">
          <p>Capacity: <Fig v={r.capacity.used_credits} /> of <Fig v={r.capacity.pool_credits} unit="credits" /> this month</p>
          <p>{r.hmi.label}: <Fig v={r.hmi.reading.toFixed(2)} /> <Confidence c={r.hmi.confidence} /></p>
          <p className="text-xs opacity-70">Active days <Fig v={`${r.hmi.days.active} of ${r.hmi.days.of}`} />. An active day is {r.hmi.active_day.charAt(0).toLowerCase() + r.hmi.active_day.slice(1)}. Provenance: {r.hmi.provenance}. {r.hmi.note}</p>
          <p className="text-xs opacity-70">This session: <Fig v={tally.prepared} unit="prepared" />, <Fig v={tally.confirmed} unit="confirmed" />, <Fig v={tally.declined} unit="declined" />, <Fig v={tally.stopped} unit="stopped" />, <Fig v={tally.undone} unit="undone" />.</p>
        </div>
      </Panel>
      <div className="space-y-4">
        <Panel title={<Agent name={agent.name} />} aside={<span className="font-mono text-xs">v{agent.version}</span>}>
          <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 text-sm">
            <dt className="opacity-70">Tier</dt><dd className="capitalize">{agent.tier.replace("_", " ")}</dd>
            <dt className="opacity-70">Reached by</dt><dd>{agent.exposure.replace(/_/g, " ")}</dd>
            <dt className="opacity-70">Autonomy</dt><dd>{agent.autonomy.replace(/_/g, " ")}</dd>
            <dt className="opacity-70">Kits</dt><dd>{r.subscription.kits.length ? r.subscription.kits.join(", ") : "None. Kits equip a senior for a job; Staffing suggests one when a gap needs it"}</dd>
            <dt className="opacity-70">Owner</dt><dd>The CTO, until further notice</dd>
          </dl>
          <h4 className="mt-3 text-sm font-medium">Recent work</h4>
          <ul className="mt-1 space-y-1 text-sm">
            {r.runs.filter((x) => x.agent === sel).map((x) => <li key={x.id}>{x.task} <span className="text-xs opacity-70">· {x.state} · provenance: {x.provenance}</span></li>)}
            {r.handoffs.filter((h) => h.from === sel || h.to === sel).map((h) => <li key={h.what}>Handoff, day <span className="font-mono">{h.day}</span>: {agentName(snap, h.from)} → {agentName(snap, h.to)}, {h.what} <span className="text-xs opacity-70">· provenance: the handoff record</span></li>)}
            {!r.runs.some((x) => x.agent === sel) && !r.handoffs.some((h) => h.from === sel || h.to === sel) && <li className="opacity-70">No runs yet this week.</li>}
          </ul>
        </Panel>
        <Panel title="Runs">
          <ul className="space-y-3">
            {r.runs.map((x) => (
              <li key={x.id} className="rounded-md border border-border p-3 text-sm">
                <div className="flex flex-wrap items-center justify-between gap-2"><span><Agent name={agentName(snap, x.agent)} />: {x.task}</span>
                  {x.state === "done" ? <Signal s="up">Done</Signal> : x.state === "paused" ? <Signal s="hold">Paused at a threshold</Signal> : <Signal s="hold">{x.parallel ? "Working, in parallel" : "Working in the background"}</Signal>}</div>
                {x.specialists.length > 0 && <p className="mt-1 text-xs opacity-80">Specialists in this run: {x.specialists.join(", ")}</p>}
                <p className="mt-1 text-xs opacity-70">Provenance: {x.provenance} · <span className="font-mono">{x.credits}</span> credits</p>
                {x.state === "paused" && <div className="mt-2"><EscalationCard snap={snap} /></div>}
                {x.state === "working" && <div className="mt-2"><Working id={x.id} agent={agentName(snap, x.agent)} doing={x.doing ?? x.task} /></div>}
              </li>
            ))}
          </ul>
        </Panel>
        <Panel title="Handoffs">
          <ul className="text-sm">{r.handoffs.map((h) => <li key={h.what}>Day <span className="font-mono">{h.day}</span>: <Agent name={agentName(snap, h.from)} /> → <Agent name={agentName(snap, h.to)} />: {h.what}</li>)}</ul>
        </Panel>
      </div>
    </div>
  );
}

/** S9. The direct door (B5, X13): a real thread with a senior, reconverging to Aether. Behind its capability flag. */
export function S9({ snap }: { snap: Snapshot }) {
  const d = snap.record.direct_door;
  const flag = snap.flags.direct_door ?? "off";
  const [step, setStep] = useState(1);
  const [ask, setAsk] = useState("");
  const [thread, setThread] = useState<{ q: string; a: string }[]>([]);
  const answer = (q: string) => d.escalations.find((e) => e.match.some((m) => q.toLowerCase().includes(m)))?.answer ?? d.off_script;
  return (
    <div className="space-y-4">
      <div role="status" className="flex flex-wrap items-center gap-2 rounded-md border border-dashed border-hold p-2 text-sm">
        <span className="rounded border border-hold px-1.5 font-mono text-xs">{flag === "off" ? "Off" : flag === "beta_only" ? "Beta" : "Released"}</span>
        {flag === "released" ? <span>The direct door is released in {snap.market === "EG" ? "Egypt" : snap.market}.</span>
          : <span>The direct door is {flag === "off" ? "off" : "in the closed beta only"} in {snap.market === "EG" ? "Egypt" : snap.market} until reconvergence passes its evaluation. Shown here as it will work for closed-beta users; Aether is the door until then.</span>}
      </div>
      <div className="grid gap-6 lg:grid-cols-[1.3fr_1fr]">
        <Panel title={<>Direct thread with <Agent name={agentName(snap, d.senior)} /></>}>
          <div className="space-y-2">
            {d.script.slice(0, step).map((l, k) => l.who === "notice" || l.who === "summary"
              ? <div key={k} className={cx("rounded-md border p-2 text-xs", l.who === "notice" ? "border-hold" : "border-up")}>{l.text}</div>
              : <Line key={k} who={l.who}>{l.text}</Line>)}
            {thread.map((t, k) => <div key={k} className="space-y-2"><Line who="member">{t.q}</Line><Line who={d.senior}>{t.a}</Line></div>)}
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            {step < d.script.length && <Action onClick={() => setStep(step + 1)}>Continue</Action>}
            <form className="flex flex-1 gap-2" onSubmit={(e) => { e.preventDefault(); if (ask.trim()) { setThread([...thread, { q: ask, a: answer(ask) }]); setAsk(""); } }}>
              <label className="sr-only" htmlFor="ask">Ask {agentName(snap, d.senior)}</label>
              <input id="ask" value={ask} onChange={(e) => setAsk(e.target.value)} placeholder={`Ask ${agentName(snap, d.senior)} anything, for example to delete the record`} className="min-w-0 flex-1 rounded-md border border-border bg-surface px-3 py-1.5 text-sm" />
              <Action kind="quiet" submit>Send</Action>
            </form>
          </div>
        </Panel>
        <Panel title={<><Agent name="Aether" /> receives</>}>
          <ul className="space-y-2 text-sm">
            <li>{step >= d.notice_after ? <Signal s="hold">{d.aether_view.notice}</Signal> : <span className="opacity-60">Nothing yet</span>}</li>
            <li>{step >= d.summary_after ? <Signal s="up">{d.aether_view.summary}</Signal> : <span className="opacity-60">Summary arrives on completion</span>}</li>
          </ul>
          <p className="mt-3 text-xs opacity-70">Going direct never bypasses a threshold: the same confirmations apply on both doors. Events from the other side of a deal reach Aether the same way.</p>
        </Panel>
      </div>
    </div>
  );
}
