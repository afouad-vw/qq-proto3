"use client";
// S10 the venture record and S16 the workspace underneath.
import { Fragment, useState } from "react";
import { last, reached, type Snapshot } from "@/contract/contract";
import { Action, Agent, Confidence, Confirm, Fig, Grade, Held, Panel, Signal, Tabs, Twin, cx, usd } from "@/components/ui";
import { label, partyName, ownerName } from "./names";
import { runway } from "@/lib/finance";
import { outcomeOf, useHas, useRecord, useValue, useConfirmed } from "@/lib/store";

const statusWord: Record<string, [string, "up" | "hold" | "down"]> = {
  confirmed: ["Confirmed", "up"], done: ["Done", "up"], draft: ["Draft", "hold"], stale: ["Stale after the pivot", "hold"],
  awaiting_founder: ["Waiting for you", "hold"], blocked: ["Blocked", "down"],
};


const fxLine = (snap: Snapshot, usdValue: number) => {
  const fx = snap.record.fx;
  return snap.record.coverage.markets.map((mk) => { const cur = fx.currency_by_market[mk as keyof typeof fx.currency_by_market]; const rate = fx.per_usd[cur as keyof typeof fx.per_usd]; return `${cur} ${Math.round(usdValue * rate).toLocaleString("en-US")}`; }).join(" · ");
};

/** S10. Venture Development (C1 to C20, X2, X12, X18, X19): the modules and the fifteen sections of the venture file. */
export function S10({ snap }: { snap: Snapshot }) {
  const mods = snap.record.modules;
  const vf = snap.record.venture_file;
  const [sel, setSel] = useState("real_validation");
  const m = mods.find((x) => x.id === sel)!;
  const [pick, setPick] = useState<string | null>(null);
  const allEv = useRecord((st) => st.events);
  // The verdict is the founder's, confirmed on a card: the latest confirmed verdict card decides.
  const ownEv = [...allEv].reverse().find((e) => e.type === "confirm" && e.target?.startsWith("verdict:") && outcomeOf(allEv, e.target) === "confirmed");
  const own = ownEv ? ownEv.target!.slice(8) : undefined;
  const seedVerdict = last(snap, "validation.verdict.chosen");
  const verdict = own ?? (seedVerdict ? label(String(seedVerdict.verdict)) : undefined);
  const { push } = useRecord();
  const pivot = reached(snap, "pivot");
  const boundary = last(snap, "boundary.confirmed");
  const allEvents = useRecord((st) => st.events);
  const ai = allEvents.filter((e) => e.type === "ai.recommendation");
  const statusOf = (x: (typeof mods)[number]) =>
    x.id === "investment" ? (readyForRaise(snap) ? "done" : "blocked")
    : x.id === "real_validation" ? (verdict ? "done" : "awaiting_founder")
    : x.id === "orientation" ? (boundary ? "confirmed" : "awaiting_founder")
    : x.status === "stale" ? (pivot ? "stale" : "done") : x.status;
  return (
    <div className="space-y-6">
      <div className="grid gap-6 xl:grid-cols-[320px_1fr]">
        <Panel title="Modules">
          <ul className="space-y-1">
            {mods.map((x) => {
              const [w, sg] = statusWord[statusOf(x)] ?? [x.status, "hold"];
              return (
                <li key={x.id}><button onClick={() => setSel(x.id)} className={cx("w-full rounded-md border p-2 text-left text-sm", sel === x.id ? "border-action" : "border-border")}>
                  <div className="flex items-center justify-between gap-2"><span>{x.label}</span><Grade g={x.tier} /></div>
                  <div className="mt-1"><Signal s={sg}>{w}</Signal></div>
                </button></li>
              );
            })}
          </ul>
        </Panel>
        <Panel title={m.label} aside={<span className="text-xs opacity-70">Owned by <Agent name="Build" /></span>}>
          <p className="text-sm">Evidence tier: <Grade g={m.tier} /> {"simulated" in m && m.simulated && <span className="ml-2 rounded border border-dashed border-hold px-1.5 text-xs">Simulated evidence</span>}</p>
          {m.id === "orientation" && (boundary
            ? <p className="mt-2 text-sm"><Signal s="up">Boundary confirmed by {partyName(snap, String(boundary.actor))} on day {boundary.day}</Signal> <span className="ml-1">{String(boundary.boundary)}</span></p>
            : <div className="mt-3"><Confirm who={ownerName(snap)} id="boundary" action="Confirm the market boundary" values={[["Boundary", vf.ideation.thesis[0][1]]]} consequence="Every module sizes the market inside this boundary." affirm="Confirm boundary" /></div>)}
          {m.id === "problem" && (
            <div className="mt-3 space-y-3 text-sm">
              <div><p className="font-medium">Market opportunities</p><ul className="list-disc pl-5">{vf.ideation.opportunities.map((o) => <li key={o}>{o}</li>)}</ul></div>
              {vf.ideation.problems.map((pr) => (
                <div key={pr.text} className={cx("rounded-md border p-2", pr.shortlisted ? "border-border" : "border-down/60")}>
                  <div className="flex flex-wrap items-center justify-between gap-2"><span>{pr.text}</span>{pr.shortlisted ? <Signal s="up">Shortlisted: {pr.passed} of {vf.ideation.checks_total} checks</Signal> : <Signal s="down">{pr.blocked}</Signal>}</div>
                  <dl className="mt-1 grid grid-cols-[auto_1fr] gap-x-3 text-xs">{pr.checks.map(([k, v]) => <Fragment key={k}><dt className="opacity-70">{k}</dt><dd>{v}</dd></Fragment>)}</dl>
                </div>))}
              <div><p className="font-medium">The thesis, in five parts</p><dl className="grid grid-cols-[auto_1fr] gap-x-3">{vf.ideation.thesis.map(([k, v]) => <Fragment key={k}><dt className="opacity-70">{k}</dt><dd>{v}</dd></Fragment>)}</dl></div>
            </div>)}
          {m.id === "ai_validation" && (
            <div className="mt-3 space-y-2 text-sm">
              <p>Recommendations from simulated personas. You apply or skip each; nothing is used until you do.</p>
              {vf.ideation.ai_recommendations.map((rc) => { const d = [...ai].reverse().find((e) => e.target === rc.id)?.value as string | undefined; return (
                <div key={rc.id} className="flex flex-wrap items-center justify-between gap-2 rounded-md border border-border p-2">
                  <span>{rc.text} <span className="text-xs opacity-70">· {rc.effect}</span></span>
                  {d ? <Signal s={d === "applied" ? "up" : "hold"}>{d === "applied" ? "Applied" : "Skipped"}</Signal>
                     : <span className="flex gap-2"><Action kind="quiet" onClick={() => push({ type: "ai.recommendation", target: rc.id, label: `Applied: ${rc.text}`, value: "applied" })}>Apply</Action><Action kind="quiet" onClick={() => push({ type: "ai.recommendation", target: rc.id, label: `Skipped: ${rc.text}`, value: "skipped" })}>Skip</Action></span>}
                </div>); })}
              <p className="rounded-md border border-dashed border-hold p-2"><span className="text-xs opacity-70">Conclusion, simulated evidence: </span>{vf.ideation.ai_conclusion}</p>
            </div>)}
          {"gate" in m && m.gate && m.id !== "orientation" && <p className="mt-2 text-sm">{m.gate}</p>}
          <p className="mt-2 text-sm">Next: {m.id === "investment" && readyForRaise(snap) ? "The valuation, once its own gate is met (section 11)" : m.id === "real_validation" && verdict ? "—" : m.next}</p>
          {"verdict_options" in m && m.verdict_options && (
            <div className="mt-3">
              <p className="text-sm">The real-world verdict is yours. Nothing downstream uses a recommendation until you choose.</p>
              {seedVerdict && !own && <p className="mt-1 text-sm"><Signal s="up">Chosen by {partyName(snap, String(seedVerdict.actor))} on day {seedVerdict.day}: {verdict}</Signal></p>}
              <div className="mt-2 flex flex-wrap gap-2">{m.verdict_options.map((o) => <button key={o} onClick={() => setPick(o)} aria-pressed={(pick ?? verdict) === o} className={cx("rounded-md border px-3 py-1.5 text-sm", (pick ?? verdict) === o ? "border-action text-action" : "border-border")}>{o}</button>)}</div>
              {pick && pick !== own && <div className="mt-2"><Confirm who={ownerName(snap)} id={`verdict:${pick}`} action={`Record the real-world verdict: ${pick}`} values={[["Verdict", pick], ["Evidence", "Interviews and the two pilots, real, not simulated"]]} consequence="Downstream modules use this verdict from now on. You can record a different one later; this one stays in the history." affirm="Record verdict" /></div>}
              {own && <p className="mt-2 text-sm"><Signal s="up">Verdict recorded: {own}</Signal></p>}
            </div>
          )}
          {"methods" in m && m.methods && (
            <div className="mt-3 text-sm">
              <p>Two methods, side by side:</p>
              <ul className="mt-1">{m.methods.map((x) => <li key={x.name}>{x.name}: <Fig v={usd(x.value)} unit="a year" /></li>)}</ul>
              <p className="mt-1 opacity-80">Where they disagree: {m.disagreement}.</p>
              {pivot && <p className="mt-1"><Signal s="hold">Stale after the pivot: {String(last(snap, "pivot")?.what_moved)}</Signal></p>}
            </div>
          )}
          {m.id === "business_model" && <div className="mt-3 space-y-2 text-sm">
            <p>Price: <Fig v={`USD ${snap.venture.price.amount}`} unit={`per ${snap.venture.price.unit} per ${snap.venture.price.period}`} /> · <Signal s="hold">{vf.strategic.price_label}</Signal> <span className="text-xs opacity-70">{vf.strategic.price_note}</span></p>
            <Confirm who={ownerName(snap)} id="pricing" action={`Keep the price at USD ${snap.venture.price.amount} per ${snap.venture.price.unit} per ${snap.venture.price.period}`} values={[["Price", <Fig key="p" v={`USD ${snap.venture.price.amount}`} unit={`/ ${snap.venture.price.unit} / ${snap.venture.price.period}`} />], ["Evidence", vf.strategic.price_label]]} consequence="A pricing change cascades into the financial plan and the teaser." affirm="Keep price" />
          </div>}
          {"metrics" in m && m.metrics && <div className="mt-3 grid gap-2 sm:grid-cols-3">{m.metrics.map((x) => <Held key={x.name} label={x.name} reason={x.unknown ?? ""} />)}</div>}
          {"unblock" in m && m.unblock && readyForRaise(snap) && (
            <div className="mt-3 text-sm">
              <Signal s="up">Unblocked: the deck and the data room are produced and sealed</Signal>
              <p className="mt-2">Confidence reads <Fig v={(snap.assessment ?? snap.record.assessment).confidence.toFixed(2)} />, the founders&apos; agreement is signed and the company is formed. The valuation stays blocked until its own gate (section 11).</p>
            </div>
          )}
          {"unblock" in m && m.unblock && !readyForRaise(snap) && (
            <div className="mt-3">
              <Signal s="down">Blocked: the deck, valuation and data room are not produced</Signal>
              <p className="mt-2 text-sm">Against the pre-seed bar, what would unblock it:</p>
              <ul className="mt-1 list-disc pl-5 text-sm">{m.unblock.filter((u) => !(u.startsWith("Sign") && reached(snap, "agreement.signed")) && !(u.startsWith("Form") && reached(snap, "venture.entity_formed")) && !(u.startsWith("Raise confidence") && (snap.assessment ?? snap.record.assessment).confidence >= 0.4)).map((u) => <li key={u}>{u}</li>)}</ul>
            </div>
          )}
        </Panel>
      </div>
      <Panel title="The module map">
        <ul className="grid gap-1 text-sm sm:grid-cols-2">{mods.map((x) => <li key={x.id}><button onClick={() => setSel(x.id)} className="underline-offset-2 hover:underline">{x.label}</button> <span className="text-xs opacity-70">{x.depends_on.length ? `needs ${x.depends_on.map((d) => mods.find((y) => y.id === d)?.label).join(", ")}` : "starts here"}</span></li>)}</ul>
        <p className="mt-2 text-xs opacity-70">A change upstream marks the modules that depend on it stale, as the pivot did.</p>
      </Panel>
      {reached(snap, "pivot") && <AfterPivot snap={snap} />}
      <VentureFile snap={snap} />
      <Coverage snap={snap} />
    </div>
  );
}

/** The raise can be prepared: confidence at least 0.40, the agreement signed and the company formed (A11, D1). */
export function readyForRaise(snap: Snapshot) {
  return (snap.assessment ?? snap.record.assessment).confidence >= snap.record.staffing.rule.min_confidence && reached(snap, "agreement.signed") && reached(snap, "venture.entity_formed");
}
/** A seed value that changes once an event has happened, keyed by event type. */
function byEvent<T>(snap: Snapshot, base: T, map?: Record<string, T>): T {
  let v = base; if (map) for (const [type, val] of Object.entries(map)) if (reached(snap, type)) v = val; return v;
}

/** After the pivot: Assessment re-runs and Staffing proposes the team again (X32). */
function AfterPivot({ snap }: { snap: Snapshot }) {
  const pv = last(snap, "pivot"); const re = snap.events.find((e) => e.type === "assessment.rerun" && (e as { trigger?: string }).trigger === "pivot"); const sp = snap.events.find((e) => e.type === "staffing.proposal" && (e as { trigger?: string }).trigger === "pivot");
  return (
    <Panel title="After the pivot">
      <p className="text-sm">Day <span className="font-mono">{pv?.day}</span>: {String(pv?.what_moved)}. Stale: {((pv?.stale_modules as string[]) ?? []).map((x) => label(x)).join(", ")}.</p>
      {re ? <p className="mt-2 text-sm"><Agent name="Assessment" />, day <span className="font-mono">{re.day}</span>: {String(re.note)}. See section 12 for what moved and what did not.</p> : <p className="mt-2 text-sm opacity-80">Assessment re-runs on the narrowed target.</p>}
      {sp && <div className="mt-2 text-sm"><p><Agent name="Staffing" />, day <span className="font-mono">{sp.day}</span>: keep {((sp.keep as string[]) ?? []).map((x) => snap.record.agents.find((a) => a.id === x)?.name ?? x).join(", ")}{((sp.add as string[]) ?? []).length ? `; add ${(sp.add as string[]).map((x) => snap.record.agents.find((a) => a.id === x)?.name ?? x).join(", ")}` : "; add no one yet"}.</p><p className="text-xs opacity-80">{String(sp.why)}</p></div>}
      <p className="mt-2 text-xs opacity-70">Staffing&apos;s proposal is advice; a change to the team is your confirmation at checkout.</p>
    </Panel>
  );
}

/** The fifteen sections of the venture file, each written by its frameworks (FOUNDATION_07). */
function VentureFile({ snap }: { snap: Snapshot }) {
  const vf = snap.record.venture_file;
  const [n, setN] = useState(11);
  const sec = vf.sections.find((x) => x.n === n)!;
  return (
    <Panel title="The venture file" aside={<span className="text-xs opacity-70">Fifteen sections; one version of each document</span>}>
      <div className="grid gap-4 lg:grid-cols-[260px_1fr]">
        <ol className="space-y-1">{vf.sections.map((x) => { const [w, sg] = statusWord[x.n === 11 ? (readyForRaise(snap) ? "draft" : "blocked") : x.n === 13 ? (reached(snap, "deal.closed") ? "done" : "draft") : x.n === 12 && reached(snap, "assessment.rerun") ? "done" : x.status] ?? [x.status, "hold"]; return (
          <li key={x.n}><button onClick={() => setN(x.n)} aria-pressed={n === x.n} className={cx("flex w-full items-center justify-between gap-2 rounded-md border px-2 py-1 text-left text-sm", n === x.n ? "border-action" : "border-border")}>
            <span><span className="font-mono text-xs">{String(x.n).padStart(2, "0")}</span> {x.name}</span><Signal s={sg}>{w}</Signal></button></li>); })}</ol>
        <div className="text-sm">
          <p className="text-xs opacity-70">Section {String(sec.n).padStart(2, "0")} · written by {sec.by}</p>
          <h4 className="mt-1 font-display text-base">{sec.name}</h4>
          {"items" in sec && sec.items && <dl className="mt-2 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1">{sec.items.map(([k, v]) => <Fragment key={k}><dt className="opacity-70">{k}</dt><dd>{v}</dd></Fragment>)}</dl>}
          <SectionBody snap={snap} n={sec.n} />
        </div>
      </div>
    </Panel>
  );
}

function SectionBody({ snap, n }: { snap: Snapshot; n: number }) {
  const vf = snap.record.venture_file; const v = snap.venture;
  const t = vf.tactical; const f = vf.financial; const inv = vf.investment; const sb = inv.stage_bar;
  if (n === 2) { const a = snap.assessment ?? snap.record.assessment; return <dl className="mt-2 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1"><dt className="opacity-70">Composite</dt><dd><Fig v={`${a.composite} / ${a.out_of}`} />, confidence <Fig v={a.confidence.toFixed(2)} /></dd><dt className="opacity-70">Model</dt><dd className="font-mono">{a.model_version}</dd></dl>; }
  if (n === 15) { const pp = last(snap, "post.published"); return <p className="mt-2">Public page: {pp ? <>public; one post published on day <span className="font-mono">{pp.day}</span> (S15)</> : "draft; nothing published without your confirmation (S15)"}.</p>; }
  if (n === 13) { const c = last(snap, "deal.closed"); const h = snap.record.investor_relations.holdings[0]; return <p className="mt-2">{c ? <>Holders: {h.holder}, from day <span className="font-mono">{c.day}</span> ({h.event.toLowerCase()}). Updates and the year in review are in Investor Relations.</> : "Holders: none until a deal closes. Founders record their own closed rounds here."}</p>; }
  if (n === 1) { const sg = last(snap, "agreement.signed"); return <p className="mt-2">Founders&apos; agreement: {sg ? <>signed on day <span className="font-mono">{sg.day}</span></> : "not signed"}.</p>; }
  if (n === 3) return <p className="mt-2">Opportunities, problems with their checks, the thesis and AI validation: open <em>Problem definition</em> and <em>AI validation</em> on the left.</p>;
  if (n === 4) return <div className="mt-2 space-y-1"><p>Counted: <Fig v={usd(v.market.counted.annual_value)} unit="a year" /> ({v.market.counted.units.toLocaleString("en-US")} {v.market.counted.unit}, {v.market.counted.countries} countries). Two methods; see <em>Market assessment</em>.</p><p className="text-xs opacity-70">{v.market.correction}. SOM lives here; other sections read it.</p></div>;
  if (n === 5) { const s = vf.strategic; return <dl className="mt-2 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1"><dt className="opacity-70">Price</dt><dd>{s.price_note}</dd><dt className="opacity-70">Kill criteria</dt><dd><ul className="list-disc pl-4">{s.kill_criteria.map((k) => <li key={k}>{k}</li>)}</ul></dd><dt className="opacity-70">Runway</dt><dd>{s.runway_check}</dd><dt className="opacity-70">Founders' agreement</dt><dd>{s.founders_agreement}</dd><dt className="opacity-70">Phase 1</dt><dd>{s.phase_1}</dd></dl>; }
  if (n === 6) return (
    <div className="mt-2 space-y-3">
      <p><Signal s="hold">The pricing decision is a founder confirmation</Signal> <span className="ml-1">(Business model and strategy)</span></p>
      <p>{t.som_read}</p>
      <p>Growth tactics: <Fig v={`${t.growth_tactics.active.length} of ${t.growth_tactics.cap}`} unit="active, the cap" />: {t.growth_tactics.active.join("; ")}. Operations tasks: <Fig v={`${t.operations_tasks.count} of ${t.operations_tasks.cap}`} unit="the cap" />.</p>
      <div><p className="font-medium">Legal, items for counsel</p><dl className="grid grid-cols-[auto_1fr] gap-x-4">{t.legal.map(([k, x0]) => { const x = k === "Founders" ? `${x0}, with the agreement ${reached(snap, "agreement.signed") ? "signed" : "unsigned"}` : x0; return <Fragment key={k}><dt className="opacity-70">{k}</dt><dd>{x}</dd></Fragment>; })}</dl></div>
      <div><p className="font-medium">Organisation</p><table className="w-full"><thead><tr className="text-left text-xs opacity-70"><th>Role</th><th>Named owner</th><th>Starts when</th></tr></thead><tbody>{t.org.map((o) => <tr key={o.role} className="border-t border-border"><td className="py-1 pr-2">{o.role}</td><td className="pr-2">{o.owner}</td><td>{o.trigger}</td></tr>)}</tbody></table></div>
      <div><p className="font-medium">Business intelligence</p><p>North star: <strong>{t.north_star}</strong>. KPIs <Fig v={`${t.kpis.count} of ${t.kpis.cap}`} unit="the cap" />. {t.includes_impact}.</p>
        <ul className="mt-1 list-disc pl-4">{t.metrics_2026.map(([k, x]) => <li key={k}>{k}: {x}</li>)}</ul></div>
    </div>);
  if (n === 7) return (
    <div className="mt-2 space-y-2">
      <p>Year-3 revenue <Fig v={usd(f.year3_revenue)} /> is <Fig v={`${Math.round((f.year3_revenue / f.som) * 100)}%`} unit="of SOM" />, read from Market Context. {f.corrected_at_source}.</p>
      <div className="grid gap-2 sm:grid-cols-3">{f.metrics.map((row) => { const o = byEvent<Record<string, string> | undefined>(snap, undefined, f.metrics_by_event as unknown as Record<string, Record<string, string>>); const [k, , why0] = row; const why = o?.[k] ?? why0; return <Held key={k} label={k} reason={why} />; })}</div>
      <p className="font-medium">Downside runway, after the raise</p>
      <table className="w-full"><thead><tr className="text-left text-xs opacity-70"><th>Scenario</th><th>Burn a month</th><th>Runway</th></tr></thead><tbody>{f.scenarios.map((sc) => { const mth = runway(f.cash_after_raise, sc.burn, f.revenue_ramp_per_month, sc.revenue_from_month); return (
        <tr key={sc.name} className="border-t border-border"><td className="py-1 pr-2">{sc.name}</td><td className="pr-2"><Fig v={`USD ${sc.burn.toLocaleString("en-US")}`} /> <span className="block text-xs opacity-70">{fxLine(snap, sc.burn)}</span></td><td><Fig v={mth === Infinity ? "Default alive" : mth} unit={mth === Infinity ? undefined : "months"} /></td></tr>); })}</tbody></table>
      <p className="text-xs opacity-70">Cash after the raise <Fig v={usd(f.cash_after_raise)} />; revenue grows by <Fig v={`USD ${f.revenue_ramp_per_month.toLocaleString("en-US")}`} unit="a month" /> once it starts. Estimated; no investor-facing number is written by AI.</p>
    </div>);
  if (n === 9) { const pd = vf.product; return <dl className="mt-2 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1"><dt className="opacity-70">Build approach</dt><dd><strong>{pd.mode}</strong>: {pd.mode_note}</dd><dt className="opacity-70">Usability test</dt><dd><Fig v={`${pd.participants} of ${pd.participants_needed}`} unit="participants" /></dd><dt className="opacity-70">Threshold</dt><dd>{pd.threshold}</dd></dl>; }
  if (n === 11) {
    const st = sb.stages; const at = st.indexOf(sb.at); const need = st.indexOf(sb.needs);
    const cur = snap.assessment ?? snap.record.assessment;
    const conf = cur.confidence; const comp = cur.composite;
    const stageOk = at >= need; const confOk = conf >= sb.needs_confidence; const compOk = comp >= sb.needs_composite;
    const roundItems = sb.round_bar_items.map(([k, x]) => { const o = byEvent<string[] | undefined>(snap, undefined, sb.round_bar_by_event); return o && o[0] === k ? [k, o[1]] : [k, x]; });
    const produced = reached(snap, "seal.issued");
    const founders = snap.record.onboarding.equity;
    let keep = 1; const after = inv.rounds.map((r) => { keep *= 1 - r.dilution; return { round: r.round, keep }; });
    return (
      <div className="mt-2 space-y-3">
        <div>
          <p className="font-medium">The stage bar</p>
          <ol className="mt-1 flex gap-1" aria-label={`Build stage ${sb.at}; the valuation needs stage ${sb.needs}`}>{st.map((x, k) => <li key={x} className="flex-1 text-center text-[10px]"><span className={cx("block h-2 rounded", k <= at ? "bg-[var(--qq-pale-lime)]" : "bg-border", k === need && "outline outline-1 outline-hold")} /><span className="font-mono">{x}</span></li>)}</ol>
          <p className="mt-1 text-xs">Build stage <Fig v={sb.at} /> ({sb.labels[sb.at as keyof typeof sb.labels]}). The valuation runs at stage <Fig v={sb.needs} />, confidence <Fig v={sb.needs_confidence.toFixed(2)} />, composite <Fig v={sb.needs_composite} /> and a populated profit and loss. {snap.venture.name} reads <Fig v={conf.toFixed(2)} /> and <Fig v={comp} />.</p>
          <p className="mt-2 text-xs font-medium">The {sb.round_bar.toLowerCase()} bar</p>
          <ul className="text-xs">{roundItems.map(([k, x]) => <li key={k}>{x.startsWith("Missing") ? <Signal s="down">{k}</Signal> : <Signal s="up">{k}</Signal>} <span className="opacity-80">{x}</span></li>)}</ul>
        </div>
        <table className="w-full"><thead><tr className="text-left text-xs opacity-70"><th>Document</th><th>Version</th><th>Owner</th><th>State</th></tr></thead><tbody>{inv.documents.map((d) => (
          <tr key={d.id} className="border-t border-border align-top"><td className="py-1 pr-2">{d.name}{"order" in d && d.order && <span className="block text-xs opacity-70">Order: {d.order}</span>}{"pool" in d && d.pool && <span className="block text-xs opacity-70">Pool: {d.pool}</span>}</td><td className="pr-2 font-mono">v{d.version}</td><td className="pr-2">{d.owner}</td>
            <td>{d.id === "F_06B" ? <Signal s="down">Blocked, not produced</Signal> : produced && (d.id === "F_06A" || d.id === "F_06C") ? <Signal s="up">Produced and sealed</Signal> : d.state === "blocked" ? <Signal s="down">Blocked, not produced</Signal> : <Signal s="hold">Draft</Signal>}</td></tr>))}</tbody></table>
        {!(stageOk && confOk && compOk && sb.pnl) && <div className="rounded-md border border-down/60 p-2"><Signal s="down">The valuation is blocked, and not produced</Signal><ul className="mt-1 list-disc pl-5 text-sm">{!stageOk && <li>Reach build stage {sb.needs}: {sb.labels[sb.needs as keyof typeof sb.labels].toLowerCase()}, tested</li>}{!confOk && <li>Raise confidence to {sb.needs_confidence.toFixed(2)}: {reached(snap, "pilot.renewed") ? "connected accounting and more paying subscribers" : "a renewed pilot and connected accounting"}</li>}{!compOk && <li>Raise the composite to {sb.needs_composite}</li>}{!sb.pnl && <li>Populate the profit and loss from connected accounting</li>}</ul></div>}
        <div>
          <p className="font-medium">Ownership across rounds, when the valuation runs</p>
          <table className="w-full"><thead><tr className="text-left text-xs opacity-70"><th>Founder</th><th>Today</th>{after.map((a) => <th key={a.round}>After {a.round.toLowerCase()}</th>)}</tr></thead><tbody>{founders.map((fd) => (
            <tr key={fd.party} className="border-t border-border"><td className="py-1 pr-2">{partyName(snap, fd.party)}</td><td><Fig v={`${(fd.share * 100).toFixed(1)}%`} /></td>{after.map((a) => <td key={a.round}><Fig v={`${(fd.share * a.keep * 100).toFixed(1)}%`} /></td>)}</tr>))}</tbody></table>
          <p className="mt-1 text-xs opacity-70">{inv.rounds_note}.</p>
        </div>
        <div>
          <p className="font-medium">Fundraising strategy</p>
          <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1"><dt className="opacity-70">Latest start</dt><dd>{inv.strategy.latest_start}</dd><dt className="opacity-70">Window</dt><dd>{inv.strategy.window}</dd><dt className="opacity-70">Meeting deck</dt><dd>{produced ? "Produced with the deck" : inv.strategy.meeting_deck}</dd></dl>
          <p className="mt-2">Target list: <Fig v={inv.strategy.target_list.count} unit={`organisations (at least ${inv.strategy.target_list.min})`} />. {inv.strategy.target_list.rule}.</p>
          <ul className="mt-1 list-disc pl-5">{inv.strategy.targets_sample.map((x) => <li key={x.name}>{x.name}: <span className="opacity-80">{x.fit}</span></li>)}</ul>
          <div className="mt-2"><Confirm who={ownerName(snap)} recorded={(() => { const e = last(snap, "targets.approved"); return e ? { who: partyName(snap, String((e as { confirmed_by?: string }).confirmed_by)), day: e.day } : undefined; })()} id="targets" action="Approve the target list" values={[["Organisations", <Fig key="n" v={inv.strategy.target_list.count} />], ["Rule", "Organisations first; partners in their professional role, with sources"]]} consequence="Deal Flow works from this list once the raise opens. Nothing is sent before you confirm each outreach." affirm="Approve list" /></div>
        </div>
      </div>);
  }
  if (n === 12 && !reached(snap, "assessment.rerun")) return <p className="mt-2">The first read stands until Assessment re-runs. A re-run shows what moved and what did not, each with its movement class.</p>;
  if (n === 12) { const re = last(snap, "assessment.rerun") as unknown as { day: number; note: string; composite?: number; confidence?: number; moved: { what: string; from: string | number; to: string | number; class: string; why: string }[]; did_not_move: { what: string; class: string; why: string }[] }; const ra = re; return (
    <div className="mt-2 space-y-2">
      <p className="text-xs opacity-70">The latest re-run, day <span className="font-mono">{re.day}</span>: {re.note}{re.composite !== undefined && <>; composite <Fig v={re.composite} />, confidence <Fig v={(re.confidence ?? 0).toFixed(2)} /></>}.</p>
      <p className="font-medium">What moved</p>
      <ul className="space-y-1">{ra.moved.map((x) => <li key={x.what}><span className="rounded border border-border px-1 text-xs">{x.class}</span> {x.what}: <Fig v={String(x.from)} /> → <Fig v={String(x.to)} /> <span className="text-xs opacity-70">· {x.why}</span></li>)}</ul>
      <p className="font-medium">What did not move</p>
      <ul className="space-y-1">{ra.did_not_move.map((x) => <li key={x.what}><span className="rounded border border-border px-1 text-xs">{x.class}</span> {x.what} <span className="text-xs opacity-70">· {x.why}</span></li>)}</ul>
      <p className="text-xs opacity-70">Movement classes: earned, revealed, degraded, structural.</p>
    </div>); }
  return null;
}

/** X18: the metrics coverage matrix by stage, market and business model; USD beside local currency. */
function Coverage({ snap }: { snap: Snapshot }) {
  const cv = snap.record.coverage;
  return (
    <Panel title="Metrics coverage" aside={<span className="text-xs opacity-70">{cv.business_model} · {cv.markets.join(", ")}</span>}>
      <div className="overflow-x-auto"><table className="w-full min-w-[640px] text-sm"><thead><tr className="text-left text-xs"><th className="py-1 opacity-70">Metric</th>{cv.stages.map((st) => <th key={st} className={cx(st === cv.current ? "underline underline-offset-4" : "opacity-70")}>{st}{st === cv.current && " (Sanad)"}</th>)}<th className="opacity-70">Source and confidence</th></tr></thead><tbody>
        {cv.rows.map((r) => <tr key={r.metric} className="border-t border-border align-top"><th scope="row" className="py-1.5 pr-2 text-left font-normal">{r.metric}</th>
          {r.by_stage.map((x0, k) => { const x = cv.stages[k] === cv.current ? byEvent(snap, x0, "by_event" in r ? r.by_event as unknown as Record<string, string> : undefined) : x0; return <td key={k} className={cx("pr-2", cv.stages[k] === cv.current && "font-medium")}>{x}{cv.stages[k] === cv.current && "usd" in r && r.usd ? <span className="block text-xs font-normal opacity-70">{fxLine(snap, r.usd)}</span> : null}</td>; })}
          <td>{r.source}{r.confidence !== null && <span className="block"><Confidence c={r.confidence} /></span>}</td></tr>)}
      </tbody></table></div>
      <p className="mt-2 text-xs opacity-70">Before revenue, these stand in. Every metric is read with the founders and the market (the Know Your Venture dimensions), never on its own. Local currency at {snap.record.fx.as_of}. No investor-facing number is written by AI.</p>
    </Panel>
  );
}

/** S16. The workspace underneath (E1 to E8, X6, X21). */
export function S16({ snap }: { snap: Snapshot }) {
  const w = snap.record.workspace;
  const { push, events, undoId } = useRecord();
  const archived = (n: string) => { const ev = [...events].reverse().find((e) => e.target === n && (e.type === "archive" || e.type === "restore")); return ev ? ev.type === "archive" : w.knowledge.find((k) => k.name === n)!.state === "archived"; };
  const perm = useValue<boolean>("improvement_permission") ?? false;
  const preset = ([...events].reverse().find((e) => e.type === "rhythm.preset")?.value as string | undefined) ?? snap.record.onboarding.chosen_preset;
  const presets = snap.record.rhythm_presets as Record<string, Record<string, string>>;
  const rhythmOf = (a: string) => ([...events].reverse().find((e) => e.type === "rhythm.set" && e.target === a)?.value as string | undefined) ?? presets[preset]?.[a] ?? w.rhythm_defaults[a as keyof typeof w.rhythm_defaults];
  const today = snap.record.chapters.find((c) => c.id === snap.at)!.day;
  const deleted = useConfirmed("delete:Deck v2");
  const askDelete = useHas("delete.requested", "Deck v2");
  const talk = useHas("help.team_requested");
  const rs = snap.record.rhythm_settings; const org = w.org_rollup;
  return (
    <Tabs tabs={[
      ["Knowledge", (
        <Panel key="k" title="Knowledge Base">
          <ul className="space-y-2">{w.knowledge.filter((k) => !(deleted && k.name === "Deck v2")).map((k) => (
            <li key={k.name} className="flex items-center justify-between gap-2 rounded-md border border-border p-2 text-sm">
              <span>{k.name} {archived(k.name) && <span className="text-xs opacity-70">(archived)</span>}</span>
              <span className="flex gap-2">{archived(k.name)
                ? <Action kind="quiet" onClick={() => push({ type: "restore", target: k.name, label: `Restore ${k.name}` })}>Restore</Action>
                : <Action kind="quiet" onClick={() => push({ type: "archive", target: k.name, label: `Archive ${k.name}` })}>Archive</Action>}</span>
            </li>))}
          </ul>
          {!deleted && !askDelete && archived("Deck v2") && <div className="mt-3"><Action kind="quiet" onClick={() => push({ type: "delete.requested", target: "Deck v2", label: "Asked to delete Deck v2 permanently" })}>Delete Deck v2 permanently</Action></div>}
          {!deleted && askDelete && <div className="mt-3"><Confirm who={ownerName(snap)} id="delete:Deck v2" action="Delete Deck v2 permanently" values={[["File", "Deck v2 (archived)"]]} consequence="This cannot be undone. Archive keeps it restorable instead." affirm="Delete permanently" /></div>}
        </Panel>)],
      ["Tools", (
        <Panel key="t" title="Your team's tools">
          <table className="w-full text-sm"><thead><tr className="text-left opacity-70"><th className="py-1">Connector</th><th>True scope</th><th>Write abilities</th><th>Risky abilities</th><th>Status</th></tr></thead><tbody>
            {w.connectors.map((c) => <tr key={c.name} className="border-t border-border"><td className="py-1.5">{c.name}</td><td>{c.scope}</td><td>{c.write}</td><td>{c.risky}</td><td>{c.status}</td></tr>)}
          </tbody></table>
          <p className="mt-2 text-xs opacity-70">Each agent holds its own short-lived, scoped credential per run. A custom connector needs a test call, authentication, its scopes and your confirmation.</p>
        </Panel>)],
      ["Profile", (
        <Panel key="p" title="Rhythm, permission and access">
          <div className="mb-3 flex flex-wrap items-center gap-2 text-sm"><span>Your team&apos;s pace</span>{Object.keys(presets).map((p) => <button key={p} onClick={() => push({ type: "rhythm.preset", label: p, value: p })} aria-pressed={preset === p} className={cx("rounded-md border px-3 py-1", preset === p ? "border-action text-action" : "border-border")}>{p}</button>)}</div>
          <p className="mb-2 text-xs opacity-70">The pace sets each agent below; change any one of them on its own.</p>
          <table className="w-full text-sm"><tbody>{w.rhythm_agents.map((a) => (
            <tr key={a} className="border-t border-border"><td className="py-1.5"><Agent name={a} /></td><td>
              <label className="sr-only" htmlFor={`r-${a}`}>{a} rhythm</label>
              <select id={`r-${a}`} value={rhythmOf(a)} onChange={(e) => push({ type: "rhythm.set", target: a, label: `${a}: ${e.target.value}`, value: e.target.value })} className="rounded border border-border bg-surface px-2 py-1">{w.rhythm_options.map((o) => <option key={o}>{o}</option>)}</select></td></tr>))}
          </tbody></table>
          <h4 className="mt-4 text-sm font-medium">By event</h4>
          <table className="mt-1 w-full text-sm"><tbody>{rs.per_event.map((x) => (
            <tr key={x.event} className="border-t border-border"><td className="py-1.5 pr-3">{x.event}</td><td>
              {x.event === "Something needs your confirmation" ? <span>{x.setting} <span className="text-xs opacity-70">(fixed: thresholds always reach you)</span></span> : <>
              <label className="sr-only" htmlFor={`ev-${x.event}`}>{x.event}</label>
              <select id={`ev-${x.event}`} value={(([...events].reverse().find((e) => e.type === "event.rhythm.set" && e.target === x.event)?.value) as string) ?? x.setting} onChange={(e) => push({ type: "event.rhythm.set", target: x.event, label: `${x.event}: ${e.target.value}`, value: e.target.value })} className="rounded border border-border bg-surface px-2 py-1">{["Real-time", "In the briefing", "Weekly", "Off"].map((o) => <option key={o}>{o}</option>)}</select></>}
            </td></tr>))}</tbody></table>
          <p className="mt-2 text-sm">Quiet hours <Fig v={`${rs.quiet_hours.from}–${rs.quiet_hours.to}`} />. {rs.quiet_hours.rule}.</p>
          <p className="mt-1 text-sm">Anything that needs your confirmation always reaches you. Every change here is recorded on your membership.</p>
          <div className="mt-4 flex items-center justify-between rounded-md border border-border p-2 text-sm">
            <span>Improvement permission: {perm ? "on" : "off"}</span>
            <Action kind="quiet" onClick={() => push({ type: "improvement_permission", label: perm ? "Withdrawn" : "Granted", value: !perm, activity: "pa_improvement" })}>{perm ? "Withdraw" : "Grant"}</Action>
          </div>
          <h4 className="mt-4 text-sm font-medium">Access review</h4>
          <table className="mt-1 w-full text-sm"><tbody>{w.access_review.filter((x) => !("from_day" in x) || (x.from_day as number) <= today).map((x) => <tr key={x.who} className="border-t border-border"><td className="py-1.5">{x.who}</td><td>{x.kind}</td><td>{x.access}</td></tr>)}</tbody></table>
          <p className="mt-3 text-sm">Usage this month: <Fig v={snap.record.capacity.used_credits} /> of <Fig v={snap.record.capacity.pool_credits} unit="credits" /> ({snap.record.capacity.units_shown.join(", ").replace(/_/g, " ")})</p>
        </Panel>)],
      ["Help", (
        <Panel key="h" title={<>Help, through <Agent name="Aether" /></>}>
          <p className="text-sm">Ask Aether first. Platform questions go to Support, and Aether relays the answer.</p>
          <p className="mt-2 text-sm">Your case: {w.help.case}. <Signal s="up">{w.help.status}</Signal></p>
          <div className="mt-3">{talk ? <Signal s="hold">Requested. {w.help.team_contact}.</Signal> : <Action kind="quiet" onClick={() => push({ type: "help.team_requested", label: "Asked to talk to the QuidQuo team" })}>Talk to the QuidQuo team</Action>}</div>
        </Panel>)],
      ["Ventures", (
        <div key="v" className="grid gap-4 lg:grid-cols-2">
          <Panel title="Your ventures"><div className="flex gap-6">{w.ventures.map((v) => <div key={v.name} className="text-center text-sm"><Twin state={v.state === "Living" ? "Living" : "Seed"} size={120} /><p>{v.name}</p></div>)}</div></Panel>
          <Panel title={`${org.name}: read-only roll-up`}>
            <p className="text-sm">Pooled capacity: <Fig v={org.pooled_credits.used} /> of <Fig v={org.pooled_credits.pool} unit="credits" /> this month</p>
            <table className="mt-2 w-full text-sm"><thead><tr className="text-left opacity-70"><th className="py-1">Venture</th><th>Credits used</th></tr></thead><tbody>{org.ventures.map((v) => <tr key={v.name} className="border-t border-border"><td className="py-1.5">{v.name}</td><td><Fig v={v.credits} /></td></tr>)}</tbody></table>
            <table className="mt-2 w-full text-sm"><thead><tr className="text-left opacity-70"><th className="py-1">Cohort</th><th>Ventures</th><th>Credits used</th></tr></thead><tbody>{org.cohorts.map((c) => <tr key={c.name} className="border-t border-border"><td className="py-1.5">{c.name}</td><td><Fig v={c.ventures} /></td><td><Fig v={c.credits} /></td></tr>)}</tbody></table>
            <h4 className="mt-3 text-sm font-medium">Governance layer</h4>
            <ul className="text-sm">{org.governance.roles.map(([r, x]) => <li key={r}><strong>{r}</strong>: {x}</li>)}</ul>
            <p className="mt-1 text-sm">Connector approval: {org.governance.connector_approval}.</p>
            <p className="mt-1 text-xs opacity-70">Audit</p>
            <ul className="text-sm">{org.governance.audit.map(([d, x]) => <li key={x}><span className="font-mono text-xs">{d}</span> {x}</li>)}</ul>
            <p className="mt-2 text-xs opacity-70">Templates and playbooks are shared; venture data never is.</p>
          </Panel>
        </div>)],
    ]} />
  );
}
