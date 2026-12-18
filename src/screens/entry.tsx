"use client";
// S1 to S6: the entry sequence on day 1 (Prototype Brief v1.2, section 4).
import { useEffect, useState } from "react";
import { useReducedMotion } from "motion/react";
import pkgs from "../../build/packages.json";
import { last, reached, type Snapshot } from "@/contract/contract";
import { FlagBadge, Action, Agent, Confidence, Confirm, Fig, Grade, Held, Line, Panel, Signal, Source, Twin, cx, usd } from "@/components/ui";
import { useHas, useRecord, useValue, useConfirmed } from "@/lib/store";
import { agentName, partyName, ownerName } from "./names";

/** S1. Sign-up: accepting the invitation (A1, A2, A18). */
export function S1({ snap }: { snap: Snapshot }) {
  const inv = snap.record.invitation;
  const accepted = useHas("invitation.accepted");
  const { push } = useRecord();
  return (
    <div className="grid gap-6 md:grid-cols-[1fr_auto]">
      <Panel title={`You're invited to ${snap.venture.name}`}>
        <p>{inv.from} invited you to join <strong>{inv.venture}</strong> on QuidQuo, where the venture is run with its own team of agents.</p>
        <p className="mt-2 text-sm opacity-80">The invitation went to <span className="font-mono">{inv.sent_to}</span>. You can accept with any of these, including a QuidQuo login you already have under another address.</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {inv.logins.map((l) => <Action key={l} kind={l === "Google" ? "primary" : "quiet"} disabled={accepted} onClick={() => push({ type: "invitation.accepted", label: `Accepted with ${l}`, value: l, activity: "pa_onboarding" })}>Continue with {l}</Action>)}
        </div>
        {accepted && <div className="mt-4"><Signal s="up">Invitation accepted. You are a member of {snap.venture.name}.</Signal></div>}
        <p className="mt-4 text-xs opacity-70">Closed beta: the only way in is an invitation. Nothing from an access request fills in your account.</p>
      </Panel>
      <Twin state="Seed" />
    </div>
  );
}

/** S2. The notice and the improvement permission (A3): a notice, never a gate. */
export function S2({ snap }: { snap: Snapshot }) {
  const n = snap.record.notice;
  const answer = useValue<boolean>("improvement_permission");
  const { push } = useRecord();
  return (
    <div className="grid gap-6 md:grid-cols-[1fr_auto]">
      <div className="space-y-4">
        <Panel title="Before we start">
          <p>{n.holder} holds your data. {n.why}</p>
          <ul className="mt-2 flex flex-wrap gap-3 text-sm">{n.links.map((l) => <li key={l.label}><a className="text-agent underline" href={l.href}>{l.label}</a></li>)}</ul>
          <p className="mt-2 text-xs opacity-70">Notice version <span className="font-mono">{n.version}</span>. This is information, not a gate: your team starts either way.</p>
        </Panel>
        <Panel title="Who sees what">
          <table className="w-full text-sm"><tbody>
            {n.walls.map((w) => <tr key={w.role} className="border-t border-border"><td className="py-1.5 pr-3">{w.role}</td><td>{w.sees}</td></tr>)}
          </tbody></table>
        </Panel>
        <Panel title={<><Agent name="Identity" /> asks one question</>}>
          <p className="text-sm">May QuidQuo use {snap.venture.name}&apos;s work to improve its agents? It&apos;s off unless you say yes, nothing changes if you say no, and you can change it any time in Profile.</p>
          <div className="mt-3 flex gap-2">
            <Action kind="quiet" onClick={() => push({ type: "improvement_permission", label: "Declined", value: false, activity: "pa_improvement" })}>No, thanks</Action>
            <Action kind="quiet" onClick={() => push({ type: "improvement_permission", label: "Granted", value: true, activity: "pa_improvement" })}>Yes</Action>
          </div>
          {answer !== undefined && <p className="mt-2 text-sm">{answer ? "Granted. You can withdraw it in Profile." : "Declined. Your team works exactly the same."}</p>}
        </Panel>
      </div>
      <Twin state="Walls drawn" />
    </div>
  );
}

/** S3. Onboarding (A19, A4, A5, A6, A7): conversation left; twin and profiles above the record, right. */
export function S3({ snap }: { snap: Snapshot }) {
  const o = snap.record.onboarding;
  const [step, setStep] = useState(o.script.length);
  const preset = useValue<string>("rhythm.preset") ?? o.chosen_preset;
  const { push } = useRecord();
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <Panel title="Conversation">
        <div className="space-y-2">
          {o.script.slice(0, step).map((l, k) => l.who === "handoff"
            ? <p key={k} className="py-1 text-center text-xs opacity-80"><Agent name="Aether" /> introduces <Agent name="Identity" />, who takes over this conversation</p>
            : <Line key={k} who={l.who}>{l.text}</Line>)}
        </div>
        {step < o.script.length && <div className="mt-3"><Action kind="quiet" onClick={() => setStep(step + 1)}>Next line</Action></div>}
        <div className="mt-4">
          <p className="text-sm">Your team&apos;s pace</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {o.presets.map((p) => <button key={p} onClick={() => push({ type: "rhythm.preset", label: p, value: p })}
              className={cx("rounded-md border px-3 py-1.5 text-sm", preset === p ? "border-action text-action" : "border-border")} aria-pressed={preset === p}>{p}</button>)}
          </div>
          <p className="mt-1 text-xs opacity-70">You can change this in Profile. Anything that needs your confirmation always reaches you.</p>
        </div>
      </Panel>
      <div className="grid gap-4">
        <Panel title="The team building">
          <div className="grid items-center gap-4 sm:grid-cols-[auto_1fr]">
            <Twin state="Walls drawn" size={150} />
            <ul className="space-y-2 text-sm">
              {o.profiles.map((p) => <li key={p.party}><strong>{partyName(snap, p.party)}</strong>: {p.role}. {p.background} <span className="text-xs opacity-70">({p.source})</span></li>)}
            </ul>
          </div>
        </Panel>
        <Panel title="The record">
          <table className="w-full text-sm"><thead><tr className="text-left opacity-70"><th>Founder</th><th>Intended equity</th><th>Vesting</th></tr></thead><tbody>
            {o.equity.map((e) => <tr key={e.party} className="border-t border-border"><td className="py-1.5">{partyName(snap, e.party)}</td><td><Fig v={`${Math.round(e.share * 100)}%`} /></td><td>{e.vesting}{e.note ? ` (${e.note})` : ""}</td></tr>)}
          </tbody></table>
          <dl className="mt-3 space-y-1 text-sm">{o.three_questions.map((q) => <div key={q.q} className="flex gap-2"><dt className="opacity-70">{q.q}</dt><dd>{q.a}</dd></div>)}</dl>
          <p className="mt-3 rounded-md border border-border p-2 text-xs">Private to each founder: {o.divergence.note}</p>
          <h4 className="mt-4 text-sm font-medium">Collaborators, roles and access</h4>
          <table className="mt-1 w-full text-sm"><tbody>{o.captures.collaborators.map((c) => <tr key={c.party} className="border-t border-border"><td className="py-1.5 pr-3">{partyName(snap, c.party)}</td><td className="pr-3">{c.role}</td><td>{c.access}</td></tr>)}</tbody></table>
          <dl className="mt-3 space-y-1 text-sm">
            <div className="flex gap-2"><dt className="opacity-70">The five shifts</dt><dd>Read <Fig v={`${o.captures.shifts.read} of ${o.captures.shifts.of}`} /> from {o.captures.shifts.from}. {o.captures.shifts.shown}.</dd></div>
            <div className="flex gap-2"><dt className="opacity-70">Character dimensions</dt><dd><Fig v={o.captures.character.answers} unit="answers" />. {o.captures.character.shown}.</dd></div>
            <div className="flex gap-2"><dt className="opacity-70">Weekly framework read</dt><dd>{o.captures.weekly_framework_read}</dd></div>
          </dl>
          <p className="mt-2 text-xs opacity-70">Character data is never shown on anyone&apos;s seat. A member who joins later is confirmed by an admin.</p>
          <div className="mt-3"><Confirm id="onboarding.end" action="Confirm what Identity captured" meta={{ activity: "pa_onboarding" }}
            values={[["Founders", o.equity.map((e) => partyName(snap, e.party) + (e.note ? " (by proxy)" : "")).join(", ")], ["Equity intended", <Fig key="eq" v={o.equity.map((e) => `${Math.round(e.share * 100)}%`).join(" · ")} />], ["Pace", preset]]}
            consequence="Every later step builds on this. You can correct it any time." affirm="Confirm" who={partyName(snap, o.captures.confirmer)} /></div>
        </Panel>
      </div>
    </div>
  );
}

/** S4. The free assessment (A8, A9, A10, X10): a scan, approved step by step, ending in the Command Centre in preview. */
export function S4({ snap }: { snap: Snapshot }) {
  const a = snap.assessment ?? snap.record.assessment;
  const r = snap.record.assessment;
  const b = r.bridge;
  const [rail, setRail] = useState(true);
  const { push } = useRecord();
  const approvedSteps = useRecord((st) => st.events.filter((e) => e.type === "assessment.step").length);
  const ended = useConfirmed("assessment.end");
  const low = a.confidence < r.low_confidence.threshold;
  return (
    <div className="space-y-4">
      <div className="grid gap-4 lg:grid-cols-[auto_1fr]">
        <Twin state="Scanned" />
        <Panel title="Know Your Venture: the first read" aside={<span className="flex items-center gap-2 text-xs"><FlagBadge flag={snap.flags.assessment} capability="The free assessment" /><span className="opacity-70">Depth: {a.depth} · model <span className="font-mono">{a.model_version}</span></span></span>}>
          <p><Fig v={a.composite} word="Score" unit="out of 100" /> <span className="ml-3"><Confidence c={a.confidence} /></span></p>
          {low && <div className="mt-2 rounded-md border border-dashed border-hold p-2 text-sm"><Signal s="hold">Low confidence: read this as uncertain</Signal><p className="mt-1">{r.low_confidence.statement}</p><p className="mt-1 text-xs opacity-80">What would raise it: {r.low_confidence.would_raise_it}.</p></div>}
          <ol className="mt-3 space-y-1.5 text-sm">{r.steps.map((st, k) => (
            <li key={st} className="flex flex-wrap items-center justify-between gap-2 rounded border border-border px-2 py-1">
              <span><span className="font-mono">{k + 1}</span> {st}</span>
              {k < approvedSteps ? <span className="inline-flex items-center gap-1 text-xs"><span aria-hidden className="inline-block h-1.5 w-1.5 rounded-full bg-up" />You agreed</span>
                : k === approvedSteps ? <Action kind="quiet" onClick={() => push({ type: "assessment.step", target: st, label: `Agreed: ${st}` })}>Agree and continue</Action>
                : <span className="text-xs opacity-60">Next</span>}
            </li>))}</ol>
          <div className={cx("mt-4 grid gap-3 sm:grid-cols-2", low && "opacity-90")}>
            {a.dimensions.map((d) => (
              <div key={d.id} className={cx("rounded-md border p-3", d.confidence < r.low_confidence.threshold ? "border-dashed border-border" : "border-border")}>
                <div className="flex items-center justify-between"><span className="capitalize">{d.id}</span><Fig v={d.score} unit="/100" /></div>
                <div className="mt-1"><Confidence c={d.confidence} /></div>
                {d.confidence < r.low_confidence.threshold && <p className="mt-1 text-xs opacity-80">Uncertain: below {r.low_confidence.threshold.toFixed(2)}</p>}
                {d.held_back?.map((h) => <div key={h.area} className="mt-2"><Held label={`Customer retention: ${h.label}`} reason={h.reason} /></div>)}
              </div>
            ))}
          </div>
          <div className="mt-3 grid gap-2 sm:grid-cols-2">
            {r.unscanned.map((u) => <div key={u.measure} className="rounded-md border border-dashed border-border p-2 text-sm"><span>{u.measure}: unscanned.</span> <span className="opacity-70">{u.why}. Would fill it: {u.would_fill}.</span></div>)}
          </div>
        </Panel>
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        <Panel title="The Finding" aside={<span className="text-xs">Sealed on QuidQuo</span>}>
          <p className="font-display text-lg">{a.finding.statement}</p>
          <p className="mt-2 text-sm">{a.finding.why_it_matters}</p>
          <p className="mt-1 text-sm opacity-80">What would change it: {a.finding.what_would_change_it}</p>
          <button className="mt-3 text-sm text-agent underline" onClick={() => setRail(!rail)} aria-expanded={rail}>{rail ? "Hide" : "Show"} the evidence</button>
          {rail && <ul className="mt-2 space-y-1.5">{r.evidence_rail.map((e) => <li key={e.text} className="flex flex-wrap items-center gap-2 text-sm"><Grade g={e.grade} /><Source s={e.source} /><span>{e.text}</span></li>)}</ul>}
        </Panel>
        <Panel title="Market correction">
          <Bridge from={b.from} to={b.to} steps={b.steps} />
          <p className="mt-2 text-xs opacity-70">{b.to.basis}</p>
        </Panel>
      </div>
      <Panel title="The end of the read">
        {approvedSteps < r.steps.length
          ? <p className="text-sm opacity-80">Agree each step above first. The read ends with one confirmation.</p>
          : <Confirm who={ownerName(snap)} id="assessment.end" action="Approve the first read" meta={{ activity: "pa_assessment" }} values={[["Score", <Fig key="s" v={`${a.composite} / ${a.out_of}`} />], ["Confidence", <Fig key="c" v={a.confidence.toFixed(2)} />], ["Finding", a.finding.statement]]} consequence="Staffing recommends a team from this read. Nothing runs before you choose." affirm="Approve" />}
      </Panel>
      {ended && <CommandCentrePreview snap={snap} />}
    </div>
  );
}

/** The founder's own Command Centre, in preview: what the team would have done. No actions; nothing runs. */
function CommandCentrePreview({ snap }: { snap: Snapshot }) {
  const preview = (snap.assessment ?? snap.record.assessment).team_preview;
  return (
    <section aria-label="Your Command Centre, in preview" className="rounded-xl border border-dashed border-hold p-4">
      <div className="flex flex-wrap items-center justify-between gap-2"><h3 className="font-display text-lg">Your Command Centre</h3><Signal s="hold">Preview: what your team would have done</Signal></div>
      <div className="mt-3 grid gap-4 lg:grid-cols-[auto_1fr]">
        <div className="flex flex-col items-center gap-2"><Twin state="Scanned" size={150} /><p className="text-xs opacity-70">Today, in preview</p></div>
        <div className="grid gap-3 md:grid-cols-3">
          {preview.map((t) => (
            <div key={t.senior} className="rounded-md border border-border p-3">
              <Agent name={agentName(snap, t.senior)} />
              <ol className="mt-2 list-decimal space-y-1 pl-4 text-sm">{t.first_three_tasks.map((x) => <li key={x}>{x}</li>)}</ol>
              <p className="mt-2 text-xs opacity-70">Drafted, not run. Runs after you staff the team.</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Bridge({ from, to, steps }: { from: { label: string; value: number }; to: { label: string; value: number }; steps: { label: string; value: number }[] }) {
  const max = from.value; const W = 440; const H = 180; const bw = 74;
  const y = (v: number) => H - 40 - (v / max) * (H - 56);
  let run = from.value;
  const bars = [{ label: from.label, top: from.value, bottom: 0 }];
  for (const st of steps) { bars.push({ label: st.label, top: run, bottom: run + st.value }); run += st.value; }
  bars.push({ label: to.label, top: to.value, bottom: 0 });
  const wrap = (t: string) => { const w = t.split(" "); const lines = [""]; for (const x of w) { if ((lines[lines.length - 1] + " " + x).trim().length > 13 && lines[lines.length - 1]) lines.push(x); else lines[lines.length - 1] = (lines[lines.length - 1] + " " + x).trim(); } return lines.slice(0, 3); };
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full" role="img" aria-label={`From ${usd(from.value)} to ${usd(to.value)}: ${steps.map((x) => x.label).join(", ")}`}>
      {bars.map((b, k) => {
        const x = 10 + k * (bw + 30); const last = k === bars.length - 1; const first = k === 0;
        return (
          <g key={b.label}>
            <rect x={x} y={y(b.top)} width={bw} height={Math.max(2, y(b.bottom) - y(b.top))} fill={first || last ? "var(--qq-text)" : "var(--qq-border)"} opacity={first ? 0.35 : 1} />
            <text x={x + bw / 2} y={y(b.top) - 4} textAnchor="middle" fontSize="11" fontFamily="var(--qq-font-mono)" fill="var(--qq-text)">{first || last ? usd(b.top) : `−${usd(b.top - b.bottom)}`}</text>
            <text x={x + bw / 2} y={H - 28} textAnchor="middle" fontSize="10" fill="var(--qq-text)" opacity={0.85}>{wrap(b.label).map((l, i) => <tspan key={i} x={x + bw / 2} dy={i ? 11 : 0}>{l}</tspan>)}</text>
          </g>
        );
      })}
    </svg>
  );
}

/** Staffing's recommendation, re-run from the assessment on every change (A13). */
export function recommend(snap: Snapshot, confidence: number) {
  const st = snap.record.staffing; const rule = st.rule;
  const met = confidence >= rule.min_confidence && reached(snap, "agreement.signed") && reached(snap, "venture.entity_formed") && !st.dispute;
  return met ? { plan: "full_team", seniors: [...st.recommended.seniors, ...rule.raise_seniors] } : { plan: st.recommended.plan, seniors: st.recommended.seniors };
}

const plan = (id: string) => pkgs.plans.find((p) => p.id === id)!;
const money = (v: number) => `$${v.toLocaleString("en-US", { minimumFractionDigits: v % 1 ? 2 : 0 })}`;

/** S5. Purchase: staffing the team (A11, A13, A14, A16, A17, X15, X16). */
export function S5({ snap }: { snap: Snapshot }) {
  const st = snap.record.staffing; const sub = snap.record.subscription;
  const team = plan("team"); const full = plan("full_team"); const org = plan("organisation");
  const bought = useConfirmed("purchase");
  const [conf, setConf] = useState((snap.assessment ?? snap.record.assessment).confidence);
  const rec = recommend(snap, conf);
  const [asked, setAsked] = useState<number | null>(null);
  const limit = useValue<string>("limit.choice");
  const { push } = useRecord();
  return (
    <div className="space-y-4">
      <Panel title={<><Agent name="Staffing" /> recommends</>} aside={<span className="text-xs opacity-70">From assessment <span className="font-mono">{snap.record.assessment.id}</span>, confidence <span className="font-mono">{conf.toFixed(2)}</span></span>}>
        <p>{rec.plan === "team" ? "Team" : "Full team"}, with {rec.seniors.map((x, k) => <span key={x}>{k ? ", " : ""}<Agent name={agentName(snap, x)} /></span>)}{rec.plan === "team" && <>: <Fig v={money(st.recommended.price)} unit="a month" /> and a pool of <Fig v={st.recommended.pool} unit="credits" /></>}. This is advice; you choose.</p>
        <div className="mt-3 grid gap-3 md:grid-cols-2">
          <div className="text-sm"><p className="opacity-70">Why not higher</p><p>{st.why_not_higher}</p></div>
          <div className="text-sm"><p className="opacity-70">Why not lower</p><p>{st.why_not_lower}</p></div>
        </div>
        <p className="mt-3 text-sm">The raise seniors join once: {st.raise_conditions.join("; ")}.</p>
        <div className="mt-3 rounded-md border border-border p-2 text-sm">
          <p className="opacity-80">Staffing re-runs whenever the assessment changes. Try it:</p>
          <div className="mt-1 flex flex-wrap gap-2">
            {[(snap.assessment ?? snap.record.assessment).confidence, st.what_if_confidence].map((c) => <button key={c} onClick={() => setConf(c)} aria-pressed={conf === c} className={cx("rounded-md border px-3 py-1 text-xs", conf === c ? "border-action text-action" : "border-border")}>Confidence {c.toFixed(2)}</button>)}
          </div>
          {conf >= st.rule.min_confidence && !(reached(snap, "agreement.signed") && reached(snap, "venture.entity_formed")) && <p className="mt-1 text-xs opacity-80">Confidence is enough, but the founders' agreement is not signed and the company is not formed yet, so the raise seniors still wait.</p>}
        </div>
        <p className="mt-2 text-xs opacity-70">{st.dispute ? "A dispute is open on the assessment, so nothing is recommended until it is settled." : st.dispute_note_none}</p>
      </Panel>
      <Panel title="Each gap, and who covers it">
        <table className="w-full text-sm"><thead><tr className="text-left opacity-70"><th className="py-1">Gap</th><th>Answer</th><th>Who</th></tr></thead><tbody>
          {st.gaps.map((g) => <tr key={g.gap} className="border-t border-border"><td className="py-1.5 pr-3">{g.gap}</td><td className="capitalize">{g.answer}</td><td>{g.who}</td></tr>)}
        </tbody></table>
      </Panel>
      <Panel title="The plans, side by side">
        <div className="overflow-x-auto"><table className="w-full min-w-[560px] text-sm"><thead><tr className="text-left"><th className="py-1"></th>
          <th>Team <span className="block font-normal opacity-80"><Fig v={`From ${money(team.price_monthly_from!)}`} unit="a month" /></span></th>
          <th>Full team <span className="block font-normal opacity-80"><Fig v={money(full.price_monthly!)} unit="a month" /></span></th>
          <th>Organisation <span className="block font-normal opacity-80"><Fig v={`${Math.round(org.volume_discount!.min * 100)}% to ${Math.round(org.volume_discount!.max * 100)}%`} unit="off per venture" /></span></th></tr></thead>
          {st.compare.map((g) => <tbody key={g.group}><tr><th colSpan={4} className="pt-3 text-left text-xs uppercase tracking-wide opacity-70">{g.group}</th></tr>
            {g.rows.map((row) => <tr key={row[0]} className="border-t border-border">{row.map((c, k) => k ? <td key={k} className="py-1.5 pr-2">{c}</td> : <th key={k} scope="row" className="py-1.5 pr-2 text-left font-normal opacity-80">{c}</th>)}</tr>)}</tbody>)}
        </table></div>
        <p className="mt-2 text-sm">Organisation adds a governance layer at <Fig v={money(org.governance_monthly!)} unit="a month" /> and a pilot at <Fig v={money(org.pilot!.price)} unit={`for ${org.pilot!.days} days`} />. Kits <Fig v={money(pkgs.kits.price_monthly)} unit="a month" />; overflow <Fig v={money(pkgs.overflow.price_per_credit)} unit="a credit" />; scheduled work at half the credits.</p>
        <div className="mt-3 rounded-md border border-border p-3">
          <p className="text-sm"><Agent name="Aether" />: ask about the plan</p>
          <div className="mt-2 flex flex-wrap gap-2">{st.ask_aether.map((q, k) => <button key={q.q} onClick={() => setAsked(k)} aria-pressed={asked === k} className={cx("rounded-md border px-3 py-1 text-xs", asked === k ? "border-action text-action" : "border-border")}>{q.q}</button>)}</div>
          {asked !== null && <div className="mt-2"><Line who="aether">{st.ask_aether[asked].a}</Line></div>}
        </div>
      </Panel>
      <div className="grid gap-4 lg:grid-cols-2">
        <Panel title="Capacity estimate">
          <p><Fig v={st.capacity_estimate.credits_per_month} unit="credits a month" word="Expected" /> of <Fig v={st.capacity_estimate.of_pool} unit="in the pool" /></p>
          <p className="mt-1 text-sm">About <Fig v={st.capacity_estimate.units.runs} unit="runs" />, <Fig v={st.capacity_estimate.units.searches} unit="searches" /> and <Fig v={st.capacity_estimate.units.documents_read} unit="documents read" />.</p>
          <h4 className="mt-3 text-sm font-medium">At the limit</h4>
          <p className="text-sm opacity-80">Your team finishes the task in hand first. Then you choose:</p>
          <div className="mt-2 flex flex-wrap gap-2">
            <Action kind="quiet" onClick={() => push({ type: "limit.choice", label: "Wait for the next cycle", value: "wait" })}>Wait for the next cycle</Action>
            <Action kind="quiet" onClick={() => push({ type: "limit.choice", label: "Change plan", value: "change_plan" })}>Change plan</Action>
            <Action kind="quiet" onClick={() => push({ type: "limit.choice", label: "Overflow", value: "overflow" })}>Overflow at {money(pkgs.overflow.price_per_credit)} a credit</Action>
          </div>
          {limit === "wait" && <p className="mt-2 text-sm"><Signal s="up">Waiting. Work resumes when the pool refills.</Signal></p>}
          {limit === "change_plan" && <div className="mt-2"><Confirm who={ownerName(snap)} id="limit.change_plan" action={`Move ${snap.venture.name} to Full team`} values={[["New price", <Fig key="p" v={money(full.price_monthly!)} unit="a month" />], ["From", "The next billing cycle"]]} consequence="Money is committed. You can move back at the next cycle." affirm="Change plan" /></div>}
          {limit === "overflow" && <div className="mt-2"><Confirm who={ownerName(snap)} id="limit.overflow" action="Allow overflow this month" values={[["Rate", <Fig key="r" v={money(pkgs.overflow.price_per_credit)} unit="a credit" />], ["Cap", <Fig key="c" v={st.overflow_cap} unit="credits" />]]} consequence="Money is charged as credits are used, up to the cap." affirm="Allow overflow" /></div>}
          <dl className="mt-3 space-y-2 text-sm">{st.faq.map((f) => <div key={f.q}><dt className="font-medium">{f.q}</dt><dd className="opacity-80">{f.a}</dd></div>)}</dl>
        </Panel>
        <Panel title="Checkout">
          <Confirm who={ownerName(snap)} id="purchase" action={`Staff ${snap.venture.name}'s team on Team`} values={[["Seniors", sub.seniors.map((x) => agentName(snap, x)).join(", ")], ["Price", <Fig key="p" v={money(sub.price_monthly_working)} unit="a month" />], ["Founding-member credit", <Fig key="c" v={`−${money(sub.founding_member_credit)}`} unit="during the closed beta" />], ["Charged today", <Fig key="t" v={money(sub.charged_in_closed_beta)} />]]} consequence="Billed to the venture, never to a person. Cancel any time: the team stands down and the record stays." affirm="Staff the team" />
          {bought && <p className="mt-2 text-sm">The team is forming. Open S6.</p>}
        </Panel>
      </div>
    </div>
  );
}

/** S6. The team forms (A15): dignified, one by one, in a ring, no confetti. */
export function S6({ snap }: { snap: Snapshot }) {
  const team = ["aether", "identity", "assessment", "staffing", ...snap.record.subscription.seniors];
  const reduce = useReducedMotion();
  const [shown, setShown] = useState(1);
  const [run, setRun] = useState(0);
  useEffect(() => {
    if (reduce) { setShown(team.length); return; }
    setShown(1);
    const t = setInterval(() => setShown((n) => { if (n >= team.length) { clearInterval(t); return n; } return n + 1; }), 700);
    return () => clearInterval(t);
  }, [reduce, run, team.length]);
  const tasks = (id: string) => snap.record.assessment.team_preview.find((x) => x.senior === id)?.first_three_tasks ?? snap.record.base_team_tasks.find((x) => x.agent === id)?.tasks ?? [];
  const R = 110; const C = 140;
  const pace = useValue<string>("rhythm.preset") ?? snap.record.onboarding.chosen_preset;
  return (
    <div className="grid gap-6 lg:grid-cols-[auto_1fr]">
      <div className="flex flex-col items-center gap-3">
        <Twin state={shown >= team.length ? "Staffed" : "Scanned"} size={160} />
        <svg width={2 * C} height={2 * C} role="img" aria-label={`The team ring: ${team.slice(0, shown).map((x) => agentName(snap, x)).join(", ")}`}>
          <circle cx={C} cy={C} r={R} fill="none" stroke="var(--qq-border)" />
          {team.map((id, k) => { const a = (k / team.length) * 2 * Math.PI - Math.PI / 2; const x = C + R * Math.cos(a), y = C + R * Math.sin(a);
            return k < shown ? <g key={id}><circle cx={x} cy={y} r={14} fill="var(--qq-panel)" stroke="var(--qq-pale-lime)" /><text x={x} y={y + 28} textAnchor="middle" fontSize="10" fill="var(--qq-text)">{agentName(snap, id)}</text></g> : null; })}
          <text x={C} y={C + 4} textAnchor="middle" fontSize="12" fill="var(--qq-text)">{snap.venture.name}</text>
        </svg>
        <Action kind="quiet" onClick={() => setRun(run + 1)}>Replay</Action>
      </div>
      <Panel title="Your team">
        <ol className="space-y-2" aria-live="polite">
          {team.slice(0, shown).map((id) => {
            const senior = snap.record.subscription.seniors.includes(id);
            return (
              <li key={id} className="rounded-md border border-border p-3">
                <div className="flex items-center justify-between"><Agent name={agentName(snap, id)} /><span className="text-xs opacity-70">{senior ? "Senior, staffed today" : id === "aether" ? "Chief of staff" : "Base team"}</span></div>
                <p className="mt-1 text-xs opacity-70">First three tasks</p>
                <ol className="list-decimal pl-4 text-sm">{tasks(id).map((t) => <li key={t}>{t}</li>)}</ol>
              </li>
            );
          })}
        </ol>
        {shown >= team.length && <p className="mt-3 text-sm">First tasks queued on the {pace} pace. Each stops at the thresholds. Your Command Centre is ready.</p>}
      </Panel>
    </div>
  );
}
