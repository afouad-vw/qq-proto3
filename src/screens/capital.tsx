"use client";
// S11 to S15: capital formation, the investor's view, the Seal, Investor Relations, Intelligence and Presence.
import { useState } from "react";
import { last, reached, recordedBefore, type Snapshot } from "@/contract/contract";
import { FlagBadge, Action, Agent, Confirm, Fig, Panel, Signal, cx, usd } from "@/components/ui";
import { outcomeOf, useHas, useRecord, useConfirmed } from "@/lib/store";
import { AnimatePresence, motion } from "motion/react";
import { label, partyName, ownerName } from "./names";
import { EscalationCard } from "./home";

const dealState: Record<string, string> = { contact_logged: "Contact logged", in_conversation: "In conversation", data_room_shared: "Data room shared", terms: "Terms", closed: "Closed", declined: "Declined" };

/** S11. Capital Formation (D1, D2, D3, D4, D5, D7, X14). */
export function S11({ snap }: { snap: Snapshot }) {
  const p = snap.record.pipeline;
  // The raise opens only once both hold: the founders' agreement signed and the company formed (D1).
  const formed = snap.venture.company_formed && reached(snap, "agreement.signed");
  const [drawer, setDrawer] = useState<string | null>("deal_basalt");
  const cut = useHas("link.cut");
  const { push, events, undoId } = useRecord();
  const [move, setMove] = useState<{ to: string; reason: string }>({ to: "", reason: "" });
  // A member's confirmed moves apply on top of the replayed record; a reversed move stops applying, and nothing is deleted.
  const deals = snap.deals.map((d) => {
    const mine = [...events].reverse().find((e) => e.type === "confirm" && e.target?.startsWith(`move:${d.id}:`) && outcomeOf(events, e.target) === "confirmed");
    return mine ? { ...d, positions: { ...d.positions, founder: { ...d.positions.founder, state: mine.target!.split(":")[2] } }, last_reason: mine.reason } : d;
  });
  if (!formed) {
    return (
      <Panel title="The raise">
        <Signal s="down">The raise opens once the founders&apos; agreement is signed and the company is formed</Signal>
        <ul className="mt-2 list-disc pl-5 text-sm">{p.blocked_until.map((b, k) => <li key={b}>{b}: {(k === 0 ? reached(snap, "agreement.signed") : snap.venture.company_formed) ? "done" : "not yet"}</li>)}</ul>
      </Panel>
    );
  }
  return (
    <div className="grid gap-6 xl:grid-cols-[1fr_340px]">
      <div className="space-y-4">
        <Panel title={<>The raise, with <Agent name="Deal Flow" /></>} aside={<span className="flex items-center gap-2 text-xs"><FlagBadge flag={snap.flags.capital_formation} capability="Capital Formation" /><span className="opacity-70">{label(snap.venture.raise.round)} · <Fig v={usd(snap.venture.raise.target)} /></span></span>}>
          <div className="grid gap-3 sm:grid-cols-3 xl:grid-cols-6">
            {p.state_ids.map((s) => (
              <div key={s}>
                <p className="mb-2 text-xs uppercase tracking-wide opacity-70">{dealState[s]}</p>
                <ul className="space-y-2">{deals.filter((d) => d.positions.founder.state === s).map((d) => (
                  <motion.li layout layoutId={d.id} transition={{ duration: 0.32 }} key={d.id}><button onClick={() => { setDrawer(d.id); setMove({ to: "", reason: "" }); }} className={cx("w-full rounded-md border p-2 text-left text-sm", drawer === d.id ? "border-action" : "border-border")}>{partyName(snap, d.counterparty)}{d.last_reason && <span className="block text-xs opacity-70">{label(d.last_reason)}</span>}</button></motion.li>))}</ul>
              </div>
            ))}
          </div>
          <p className="mt-3 text-xs opacity-70">Every move carries a reason and can be undone. No weighted forecast, quotas or leaderboard.</p>
        </Panel>
        {reached(snap, "deal.movement") && snap.events.some((e) => e.type === "deal.movement" && (e as { reason?: string }).reason === "terms_received") ? (
        <Panel title={<>Received terms, read by <Agent name="Deal Terms" /></>} aside={<span className="text-xs opacity-70">From {snap.record.received_terms.from} · day <span className="font-mono">{snap.record.received_terms.day}</span></span>}>
          <table className="w-full text-sm"><thead><tr className="text-left opacity-70"><th className="py-1">Provision</th><th>Read against market</th><th>Status</th></tr></thead><tbody>
            {snap.record.received_terms.provisions.map((p) => <tr key={p.name} className="border-t border-border"><td className="py-1.5 pr-3">{p.name}</td><td className="pr-3">{p.read}</td><td>{p.flag ? <Signal s="hold">Question for counsel</Signal> : <Signal s="up">Read</Signal>}</td></tr>)}
          </tbody></table>
          <Ownership snap={snap} />
          <p className="mt-2 text-sm">Questions for counsel, from the counsel-cleared list:</p>
          <ul className="list-disc pl-5 text-sm">{snap.record.received_terms.counsel_questions.map((q) => <li key={q}>{q}</li>)}</ul>
          <p className="mt-2 text-xs opacity-70">Deal Terms drafts no clause and proposes no counter without your confirmation.</p>
        </Panel>
        ) : <Panel title={<>Received terms, with <Agent name="Deal Terms" /></>}><p className="text-sm">No term sheet yet. When one arrives, Deal Terms reads it provision by provision and shows what it does to ownership.</p></Panel>}
        <LogContact snap={snap} />
      </div>
      {drawer && (() => {
        const d = deals.find((x) => x.id === drawer);
        if (!d) return null;
        const isBasalt = drawer === "deal_basalt";
        const expiresOn = p.link.shared_on_day + p.link.expires_after_days;
        const expired = snap.record.chapters.find((c) => c.id === snap.at)!.day > expiresOn;
        return (
          <Panel title={partyName(snap, d.counterparty)}>
            <p className="text-sm">{dealState[d.positions.founder.state ?? ""] ?? label(d.positions.founder.state ?? "")}</p>
            {d.last_reason && <p className="mt-1 text-xs">Last move: {label(d.last_reason)}</p>}
            <p className="mt-1 text-xs opacity-60">Their side of the deal: not active until investors join.</p>
            {d.positions.founder.state !== "closed" && <div className="mt-3 grid gap-2 text-sm">
              <p className="font-medium">Move this deal</p>
              <label className="grid gap-1"><span>Move to</span><select aria-label="Move to" value={move.to} onChange={(e) => setMove({ ...move, to: e.target.value })} className="rounded border border-border bg-surface px-2 py-1"><option value="">Choose</option>{p.state_ids.filter((s) => s !== d.positions.founder.state && s !== "closed").map((s) => <option key={s} value={s}>{dealState[s]}</option>)}</select></label>
              <label className="grid gap-1"><span>Reason for the move</span><select aria-label="Reason for the move" value={move.reason} onChange={(e) => setMove({ ...move, reason: e.target.value })} className="rounded border border-border bg-surface px-2 py-1"><option value="">Choose</option>{p.reasons.map((r) => <option key={r} value={r}>{label(r)}</option>)}</select></label>
              {move.to && move.reason && <Confirm who={ownerName(snap)} id={`move:${d.id}:${move.to}`} meta={{ reason: move.reason, confirmed_by: snap.record.memberships.find((m) => m.access === "owner")!.party }}
                action={`Move ${partyName(snap, d.counterparty)} to ${dealState[move.to]}`} values={[["Reason", label(move.reason)], ...(move.to === "data_room_shared" ? [["Shares", `${p.link.scope.join(", ")}, by verified-email link, ${p.link.expires_after_days} days`] as [string, string]] : [])]}
                consequence="Deal state is your assertion. Undo records a move back; nothing is deleted." affirm="Move" />}
            </div>}
            {isBasalt && (
              <div className="mt-3 text-sm">
                <p className="font-medium">Verified-email link</p>
                <p>Purpose: {p.link.purpose}. Scope: {p.link.scope.join(", ")}. {expired ? <>Expired on day <span className="font-mono">{expiresOn}</span>; holders are reached by their own updates now.</> : <>Expires on day <span className="font-mono">{expiresOn}</span>.</>}</p>
                <p className="mt-1 text-xs opacity-70">Opened: {p.link.opened.join(", ")}. No open tracking on updates.</p>
                {expired ? null : cut ? <div className="mt-2 flex items-center justify-between"><Signal s="down">Access cut</Signal><Action kind="quiet" onClick={() => { const ev = events.find((e) => e.type === "link.cut"); if (ev) undoId(ev.id); }}>Undo</Action></div>
                     : <div className="mt-2"><Action onClick={() => push({ type: "link.cut", label: "Cut Basalt's access" })}>Cut access</Action></div>}
              </div>
            )}
          </Panel>
        );
      })()}
    </div>
  );
}

/** D8: ownership through the next round, computed from the ownership events and the instrument as received. */
function Ownership({ snap }: { snap: Snapshot }) {
  const eq = snap.record.onboarding.equity; const rounds = snap.record.venture_file.investment.rounds;
  const conv = snap.record.received_terms.conversion;
  const pool = rounds[0].dilution; const seed = rounds[2].dilution;
  const rows = eq.map((e) => { const today = e.share; const afterConv = e.share * (1 - pool) * (1 - conv.stake_on_conversion); return { name: partyName(snap, e.party), today, afterConv, afterSeed: afterConv * (1 - seed) }; });
  rows.push({ name: conv.holder, today: 0, afterConv: conv.stake_on_conversion, afterSeed: conv.stake_on_conversion * (1 - seed) });
  const pct = (x: number) => `${(x * 100).toFixed(1)}%`;
  return (
    <div className="mt-3">
      <p className="text-sm font-medium">Ownership through the next round</p>
      <table className="mt-1 w-full text-sm"><thead><tr className="text-left text-xs opacity-70"><th>Holder</th><th>Today</th><th>After conversion, with a {Math.round(pool * 100)}% pool</th><th>After a seed round at {Math.round(seed * 100)}%</th></tr></thead><tbody>
        {rows.map((r) => <tr key={r.name} className="border-t border-border"><td className="py-1 pr-2">{r.name}</td><td><Fig v={pct(r.today)} /></td><td><Fig v={pct(r.afterConv)} /></td><td><Fig v={pct(r.afterSeed)} /></td></tr>)}
      </tbody></table>
      <p className="mt-1 text-xs opacity-70">{snap.record.received_terms.dilution_note} {snap.record.venture_file.investment.rounds_note}.</p>
    </div>
  );
}

/** D3, X14: log a contact with structured fields, the notice, and a removal route. */
function LogContact({ snap }: { snap: Snapshot }) {
  const p = snap.record.pipeline; const opts = p.contact_options as Record<string, string[]>;
  const [vals, setVals] = useState<Record<string, string>>({});
  const [notice, setNotice] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const { push, events } = useRecord();
  const logged = events.filter((e) => e.type === "contact.logged");
  const removed = (id: string) => events.some((e) => e.type === "contact.removal_requested" && e.target === id);
  return (
    <Panel title="Log a contact">
      <form className="grid gap-2 sm:grid-cols-2" onSubmit={(e) => { e.preventDefault();
        if (!vals.Name?.trim() || !vals.Organisation?.trim()) return setErr("Add a name and an organisation.");
        if (!notice) return setErr("Tick that the contact was given the notice.");
        setErr(null); push({ type: "contact.logged", target: `c_${logged.length + 1}`, label: `Logged ${vals.Name}`, value: { ...vals }, activity: "pa_counterparties" }); setVals({}); setNotice(false); }}>
        {p.contact_fields.filter((f) => f !== "Notice given").map((f) => <label key={f} className="text-sm">{f}
          {opts[f] ? <select value={vals[f] ?? ""} onChange={(e) => setVals({ ...vals, [f]: e.target.value })} className="mt-1 w-full rounded-md border border-border bg-surface px-2 py-1"><option value="">Choose</option>{opts[f].map((o) => <option key={o}>{o}</option>)}</select>
            : <input value={vals[f] ?? ""} onChange={(e) => setVals({ ...vals, [f]: e.target.value })} className="mt-1 w-full rounded-md border border-border bg-surface px-2 py-1" />}</label>)}
        <label className="flex items-center gap-2 text-sm sm:col-span-2"><input type="checkbox" checked={notice} onChange={() => setNotice(!notice)} />Notice given: they were told who holds their details and why</label>
        {err && <p role="alert" className="text-sm text-down sm:col-span-2">{err}</p>}
        <div className="sm:col-span-2"><Action submit>Log contact</Action></div>
      </form>
      {logged.length > 0 && <ul className="mt-3 space-y-1 text-sm">{logged.map((c) => { const v = c.value as Record<string, string>; return (
        <li key={c.id} className="flex flex-wrap items-center justify-between gap-2 rounded-md border border-border p-2"><span>{removed(c.target!) ? "A contact (details deleted at their request)" : `${v.Name}, ${v.Organisation}`} <span className="text-xs opacity-70">· {snap.record.processing_activities.find((x) => x.id === "pa_counterparties")?.purpose}</span></span>
          {removed(c.target!) ? <Signal s="down">Removal requested: details deleted, you were told</Signal> : <Action kind="quiet" onClick={() => push({ type: "contact.removal_requested", target: c.target, label: "Removal requested", activity: "pa_counterparties" })}>They asked to be removed</Action>}</li>); })}</ul>}
      <p className="mt-2 text-xs opacity-70">Structured fields only, under the processing activity for investors you log; counsel confirms its basis at onboarding.</p>
    </Panel>
  );
}

/** S12. The investor's view of the data room (D6): no Aether for investors. */
export function S12({ snap }: { snap: Snapshot }) {
  const dr = snap.record.data_room;
  const [q, setQ] = useState(""); const [sent, setSent] = useState(false);
  const [opts, setOpts] = useState(dr.optins.map((o) => o.default));
  return (
    <div className="mx-auto max-w-3xl space-y-4 rounded-lg bg-[var(--qq-bone)] p-5 text-[var(--qq-carbon)]">
      <p className="text-xs">Shared with {partyName(snap, "pty_inv_basalt")} by {ownerName(snap)} · {snap.record.label}</p>
      <h3 className="font-display text-xl">{snap.venture.name}: {label(snap.venture.raise.round).toLowerCase()} data room</h3>
      <ul className="space-y-2">{dr.sections.map((s) => (
        <li key={s.id} className="flex items-center justify-between rounded-md border border-[var(--qq-bone-line)] bg-[var(--qq-paper)] p-3 text-sm">
          <span>{s.label}</span>{s.granted ? <span className="text-xs">Sealed on QuidQuo · <span className="font-mono">{s.sealed}</span></span> : <span className="text-xs opacity-60">Not shared with you</span>}
        </li>))}</ul>
      <div>
        <label htmlFor="q" className="text-sm font-medium">Ask the founder a question</label>
        <textarea id="q" value={q} onChange={(e) => setQ(e.target.value)} className="mt-1 w-full rounded-md border border-[var(--qq-bone-line)] bg-[var(--qq-paper)] p-2 text-sm" rows={2} />
        <button onClick={() => q.trim() && setSent(true)} className="mt-1 rounded-md bg-[var(--qq-olive)] px-3 py-1.5 text-sm text-[var(--qq-bone)]">Send to {ownerName(snap).split(" ")[0]}</button>
        {sent && <p className="mt-1 text-sm">Sent. {ownerName(snap).split(" ")[0]} answers directly; your question is kept as a structured field on the deal.</p>}
      </div>
      <fieldset className="text-sm"><legend className="font-medium">Your choices</legend>
        {dr.optins.map((o, k) => <label key={o.label} className="mt-1 flex items-center gap-2"><input type="checkbox" checked={opts[k]} onChange={() => setOpts(opts.map((x, j) => (j === k ? !x : x)))} />{o.label}</label>)}
      </fieldset>
      <p className="text-xs">QuidQuo holds your email to give you this access, at the founder&apos;s request. Ask the founder or QuidQuo to remove it at any time.</p>
    </div>
  );
}

/** S13. The Seal and its public check page (X5). */
export function S13({ snap }: { snap: Snapshot }) {
  const c = snap.record.seal_check;
  const seal = snap.record.seals.find((x) => x.code === c.code)!;
  const [result, setResult] = useState(c.shown);
  const words: Record<string, [string, "up" | "hold" | "down"]> = { authentic_and_unchanged: ["Verified on QuidQuo: authentic and unchanged", "up"], altered: ["Altered since it was sealed", "down"], superseded: ["Superseded by a newer version", "hold"], withdrawn: ["Withdrawn by the issuer", "down"], unknown: ["Unknown code", "down"] };
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <Panel title="On the document">
        <div className="rounded-md bg-[var(--qq-bone)] p-4 text-[var(--qq-carbon)]">
          <p className="font-display">{snap.venture.name} · {label(snap.venture.raise.round)} summary</p>
          <div className="mt-6 flex items-end justify-between">
            <div><p className="text-sm font-semibold">Sealed on QuidQuo</p><p className="font-mono text-xs">{c.code} · day {c.issued_on_day}</p></div>
            <svg width="44" height="44" aria-label="QR code to the check page"><rect width="44" height="44" fill="var(--qq-paper)" />{Array.from({ length: 36 }, (_, k) => (k * 7) % 3 === 0 ? <rect key={k} x={(k % 6) * 7 + 1} y={Math.floor(k / 6) * 7 + 1} width="6" height="6" fill="var(--qq-carbon)" /> : null)}</svg>
          </div>
        </div>
        <p className="mt-2 text-xs opacity-70">Issued by the platform, never by an agent (service <span className="font-mono">{seal.service_version}</span>). The Seal states origin, integrity, time and evidence on record; never merit.</p>
        <div className="mt-3"><Confirm who={ownerName(snap)} recorded={(() => { const e = snap.events.find((x) => x.type === "deal.movement" && (x as { deal?: string }).deal === "deal_basalt" && (x as { to?: string }).to === "data_room_shared"); return e ? { who: partyName(snap, String((e as { confirmed_by?: string }).confirmed_by)), day: e.day } : undefined; })()} id="send:summary" action="Send the sealed summary to Basalt Seed Fund" values={[["To", "Basalt Seed Fund, by verified-email link"], ["Document", <span key="d" className="font-mono">{c.code}</span>], ["Link", <span key="l" className="font-mono">{snap.record.pipeline.short_link}</span>], ["Expires", `${snap.record.pipeline.link.expires_after_days} days`]]} consequence="It leaves the platform. You can cut access, but what was opened stays read." affirm="Send" /></div>
      </Panel>
      <Panel title="The public check page">
        <p className="text-sm">Anyone with the short link <span className="font-mono">{snap.record.pipeline.short_link}</span> or the QR code, no account needed.</p>
        <div className="mt-3"><Signal s={words[result][1]}>{words[result][0]}</Signal></div>
        <dl className="mt-3 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 text-sm"><dt className="opacity-70">Code</dt><dd className="font-mono">{c.code}</dd><dt className="opacity-70">Origin</dt><dd>{c.origin}</dd><dt className="opacity-70">Evidence</dt><dd>{c.evidence}</dd><dt className="opacity-70">Issued</dt><dd>Day <span className="font-mono">{c.issued_on_day}</span> · service <span className="font-mono">{seal.service_version}</span></dd></dl>
        <p className="mt-3 text-xs opacity-70">Every result the page can give:</p>
        <div className="mt-1 flex flex-wrap gap-2">{c.results.map((r) => <button key={r} onClick={() => setResult(r)} className={cx("rounded border px-2 py-1 text-xs", result === r ? "border-action" : "border-border")}>{words[r][0].replace("Verified on QuidQuo: ", "")}</button>)}</div>
      </Panel>
    </div>
  );
}

/** S14. Investor Relations (C21, C24). */
export function S14({ snap }: { snap: Snapshot }) {
  const ir = snap.record.investor_relations;
  const closed = snap.events.some((e) => e.type === "deal.closed");
  const between = snap.at === "between";
  if (!closed) return <Panel title="Investor Relations"><p className="text-sm">No holders yet. A deal closes only with all four milestones and a formed company.</p></Panel>;
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <Panel title="The close">
        <ul className="space-y-1">{((last(snap, "deal.closed")?.milestones as string[] | undefined) ?? []).map((m) => <li key={m}><Signal s="up">{label(m)}</Signal></li>)}</ul>
        <p className="mt-1 text-xs opacity-70">Closed on day <span className="font-mono">{last(snap, "deal.closed")?.day}</span>, from the closing record.</p>
        <h4 className="mt-4 text-sm font-medium">Holdings, as events</h4>
        <ul className="text-sm">{ir.holdings.map((h) => <li key={h.event}>Day <span className="font-mono">{h.day}</span>: {h.event}, {h.holder}, <Fig v={usd(h.amount)} /></li>)}</ul>
        <p className="mt-2 text-xs opacity-70">Governance actions are also formalised outside the platform until counsel confirms.</p>
      </Panel>
      <div className="space-y-4">
        <Panel title={<>Monthly recap, from <Agent name="Aether" /></>}>
          <ul className="list-disc pl-5 text-sm">{ir.monthly_recap.map((x) => <li key={x}>{x}</li>)}</ul>
        </Panel>
        <Panel title={<>{ir.update.title}, drafted by <Agent name="Investor Relations" /></>}>
          <p className="text-sm">Built from the recap, for holders only, reached outside the platform by verified-email link. No open tracking.</p>
          <div className="mt-3"><Confirm who={ownerName(snap)} recorded={(() => { const e = recordedBefore(snap, "update.released"); return e ? { who: partyName(snap, String(e.confirmed_by)), day: e.day } : undefined; })()} id="update.release" action="Release the month 1 update to holders" values={[["To", "Basalt Seed Fund"], ["Sealed", "Yes, by the platform"]]} consequence="Holders act on what they receive; a correction later needs your confirmation too." affirm="Release update" /></div>
        </Panel>
        {between && <Panel title="At the edge of the next release"><p className="text-sm">{ir.closing_frame}</p><p className="mt-1 text-xs opacity-70">Investors join in the next release.</p></Panel>}
        {between && <Panel title="The year in review"><ol className="space-y-1 text-sm">{ir.year_in_review.map((y) => <li key={y}>{y}</li>)}</ol></Panel>}
      </div>
    </div>
  );
}

/** S15. Intelligence and Presence (C22, C23). */
export function S15({ snap }: { snap: Snapshot }) {
  const { push, events } = useRecord();
  const gone = (t: string) => events.some((e) => e.target === t && (e.type === "dismiss" || e.type === "mute"));
  const pr = snap.record.presence;
  const unpublished = useHas("page.unpublished"); const editing = useHas("page.edit"); const deleting = useHas("page.delete_requested");
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <Panel title={<>Intelligence, from <Agent name="Market" /></>}>
        <ul className="space-y-3"><AnimatePresence initial={false}>{snap.record.intelligence.filter((i) => !gone(i.text)).map((i) => (
          <motion.li key={i.text} layout exit={{ opacity: 0, height: 0 }} transition={{ duration: 0.2 }} className="rounded-md border border-border p-3 text-sm">
            <p>{i.text}</p>
            <p className="mt-1 text-xs opacity-70">{i.source} · day <span className="font-mono">{i.day}</span> · why: {i.why}</p>
            <div className="mt-2 flex gap-2"><Action kind="quiet" onClick={() => push({ type: "dismiss", target: i.text, label: "Dismissed" })}>Dismiss</Action><Action kind="quiet" onClick={() => push({ type: "mute", target: i.text, label: "Muted source" })}>Mute source</Action></div>
          </motion.li>))}</AnimatePresence></ul>
        <p className="mt-2 text-xs opacity-70">Organisations first; partners only in their professional role, from what their firm publishes. No personal profiling.</p>
      </Panel>
      <Panel title={<>Presence, with <Agent name="Presence" /></>}>
        <p className="text-sm font-medium">{pr.page.title}</p>
        <p className="text-xs opacity-70">{pr.page.access}</p>
        <div className="mt-3"><EscalationCard snap={snap} /></div>
        <p className="mt-3 text-sm font-medium">Reverse paths</p>
        <div className="mt-1 flex flex-wrap gap-2">
          <Action kind="quiet" onClick={() => push({ type: "page.unpublished", label: "Unpublished the page" })}>{pr.reverse_paths[0]}</Action>
          <Action kind="quiet" onClick={() => push({ type: "page.edit", label: "Opened the page to edit and republish" })}>{pr.reverse_paths[1]}</Action>
          <Action kind="quiet" onClick={() => push({ type: "page.delete_requested", label: "Asked to delete the page" })}>{pr.reverse_paths[2]}</Action>
        </div>
        {unpublished && <p className="mt-2 text-sm"><Signal s="hold">Unpublished. The page is offline; republish any time.</Signal></p>}
        {editing && <p className="mt-2 text-sm"><Signal s="hold">Editing. Republishing asks for your confirmation again.</Signal></p>}
        {deleting && <div className="mt-2"><Confirm who={ownerName(snap)} id="page.delete" action={`Delete ${snap.venture.name}'s public page`} values={[["Page", pr.page.title]]} consequence="This cannot be undone. Unpublish keeps it restorable instead." affirm="Delete page" /></div>}
        <p className="mt-1 text-xs opacity-70">Nothing mentions the raise before legal review; nothing is labelled as checked by QuidQuo.</p>
      </Panel>
    </div>
  );
}
