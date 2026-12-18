"use client";
// The landing page (Landing Page Brief): ten sections on normal scrolling, one 3D scene behind them,
// built only from the prototype's parts (its tokens, modes and twin scene). Static answers, no model call.
import { useEffect, useRef, useState, type ReactNode } from "react";
import { TwinLive, WithLive, useLiveScene } from "@/components/three";
import { TwinStill, cx, type TwinState } from "@/components/ui";
import { ASK, CHANGES, DEFINITIONS, FOOTER, HERO, HOW, JOIN, NEWS_OPTIN, NOTICE, ROLES, STAGES, TEAM, WHAT_IS, WHO, type Role, type Stage } from "./content";

type Finding = { statement: string; why_it_matters: string; what_would_change_it: string; evidence: { text: string; source: string }[] };
type Briefing = { items: { agent: string; text: string }[] };
type Run = { agent: string; task: string; state: string; doing?: string };
type Handoff = { from: string; to: string; what: string; day: number };
type HeldBack = { label: string; reason: string };
const LABEL = "Illustrative example. Not a real venture's data.";
const sourceWord: Record<string, string> = { own_documents: "The founder's own documents", public_source: "Public source" };
const agentName: Record<string, string> = { aether: "Aether", identity: "Identity", staffing: "Staffing", market: "Market", build: "Build", assessment: "Assessment", presence: "Presence", deal_flow: "Deal Flow", deal_terms: "Deal Terms", investor_relations: "Investor Relations" };

/** A term with a one-line definition on tap. */
function Term({ t, children }: { t: keyof typeof DEFINITIONS | string; children?: ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <span className="relative">
      <button type="button" onClick={() => setOpen(!open)} aria-expanded={open} className="underline decoration-dotted underline-offset-4">{children ?? t}</button>
      {open && <span role="note" className="absolute left-0 top-full z-20 mt-1 w-64 rounded-md border border-border bg-panel p-2 text-sm shadow">{DEFINITIONS[t]}</span>}
    </span>
  );
}

/** Text always sits on solid panels, never on the moving scene. */
function Section({ id, title, children, className }: { id: string; title?: string; children: ReactNode; className?: string }) {
  return (
    <section id={id} data-section={id} className={cx("scroll-mt-24 py-10", className)}>
      <div className="rounded-xl border border-border bg-panel/95 p-6 md:p-8">
        {title && <h2 className="mb-4 font-display text-2xl md:text-3xl">{title}</h2>}
        {children}
      </div>
    </section>
  );
}

const TWIN_BY_SECTION: Record<string, TwinState> = { hero: "Seed", finding: "Scanned", what: "Scanned", how: "Staffed", morning: "Living", team: "Living", changes: "Living", who: "Living", ask: "Living", join: "Living" };

const SECTIONS = ["hero", "finding", "what", "how", "morning", "team", "changes", "who", "ask", "join"];

/** One fixed scene behind the page; the camera glides to a new viewpoint as each section arrives. */
function Backdrop({ state, view, paused }: { state: TwinState; view: number; paused: boolean }) {
  const live = useLiveScene();
  const size = 620;
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 flex items-center justify-center overflow-hidden xl:justify-end xl:pr-[3vw]">
      {live && !paused
        ? <WithLive size={size} still={<TwinStill state={state} size={size} />} live={<TwinLive state={state} size={size} view={view} />} />
        : <div key={state} className="qq-crossfade"><TwinStill state={state} size={size} /></div>}
    </div>
  );
}

/** Dark and light, following the visitor's setting, with a switch. */
function useMode() {
  const [mode, setMode] = useState<"dark" | "light" | null>(null);
  const [systemLight, setSystemLight] = useState(false);
  useEffect(() => { const m = window.matchMedia("(prefers-color-scheme: light)"); setSystemLight(m.matches); const f = () => setSystemLight(m.matches); m.addEventListener("change", f); return () => m.removeEventListener("change", f); }, []);
  useEffect(() => { if (mode) document.documentElement.dataset.mode = mode; else delete document.documentElement.dataset.mode; }, [mode]);
  const effective = mode ?? (systemLight ? "light" : "dark");
  return { effective, toggle: () => setMode(effective === "dark" ? "light" : "dark") };
}

export default function Landing({ finding, briefing, runs, handoffs, heldBack }: { finding: Finding; briefing: Briefing; runs: Run[]; handoffs: Handoff[]; heldBack: HeldBack }) {
  const [stage, setStage] = useState<Stage | null>(null);
  const [role, setRole] = useState<Role>("A founder");
  const [section, setSection] = useState("hero");
  const [paused, setPaused] = useState(false);
  const [pastHero, setPastHero] = useState(false);
  const [after, setAfter] = useState(100);
  const { effective, toggle } = useMode();
  const formRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const els = [...document.querySelectorAll<HTMLElement>("[data-section]")];
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) if (e.isIntersecting) setSection(e.target.getAttribute("data-section")!);
    }, { rootMargin: "-45% 0px -45% 0px" });
    els.forEach((el) => io.observe(el));
    const onScroll = () => setPastHero(window.scrollY > window.innerHeight * 0.8);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { io.disconnect(); window.removeEventListener("scroll", onScroll); };
  }, []);

  const toForm = (r?: Role) => { if (r) setRole(r); document.getElementById("join")?.scrollIntoView({ behavior: "smooth" }); setTimeout(() => formRef.current?.querySelector<HTMLInputElement>("input")?.focus(), 500); };
  const asks = stage ? [...ASK].sort((a, b) => Number(b.first.includes(stage)) - Number(a.first.includes(stage))) : ASK;

  return (
    <div className="relative min-h-screen">
      <Backdrop state={TWIN_BY_SECTION[section] ?? "Living"} view={Math.max(0, SECTIONS.indexOf(section))} paused={paused} />

      <header className="sticky top-0 z-30 border-b border-border bg-surface/95 backdrop-blur">
        <nav aria-label="Main" className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-5 gap-y-2 px-4 py-3">
          <a href="#hero" className="mr-auto min-w-[180px]">{/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={effective === "dark" ? "/brand/QQ_Horizontal_FullColour-OnDark.svg" : "/brand/QQ_Horizontal_FullColour-OnLight.svg"} alt="QuidQuo" width={123} height={25} className="inline-block h-[25px] w-auto align-middle" /> <span className="ml-1 text-sm opacity-80">{HERO.descriptor}</span></a>
          <a href="#how" className="text-sm">How it works</a>
          <a href="#team" className="text-sm">Your team</a>
          <a href="#who" className="text-sm">Who it&apos;s for</a>
          <a href="#ask" className="text-sm">Ask Aether</a>
          <button onClick={() => setPaused(!paused)} className="rounded border border-border px-2 py-1 text-sm" aria-pressed={paused}>{paused ? "Play motion" : "Pause motion"}</button>
          <button onClick={toggle} className="rounded border border-border px-2 py-1 text-sm" aria-label="Switch light or dark mode">{effective === "dark" ? "Light" : "Dark"}</button>
          <button onClick={() => toForm()} className="rounded-md bg-action px-3 py-1.5 text-sm font-medium text-surface">Request access</button>
        </nav>
      </header>

      <main className="mx-auto max-w-3xl px-4 pb-28 xl:ml-[6vw] xl:max-w-2xl">
        <Section id="hero">
          <h1 className="font-display text-4xl leading-tight md:text-5xl">Capital formation, run with your own specialised team of AI agents.</h1>
          <p className="mt-4 text-lg">{HERO.support}</p>
          <fieldset className="mt-6">
            <legend className="font-medium">{HERO.question}</legend>
            <div className="mt-2 flex flex-wrap gap-2">
              {STAGES.map((s) => <button key={s} type="button" onClick={() => setStage(s)} aria-pressed={stage === s}
                className={cx("min-h-[40px] rounded-md border px-3 py-2", stage === s ? "border-action text-action" : "border-border")}>{s}</button>)}
            </div>
          </fieldset>
          <div className="mt-6 flex flex-wrap gap-3">
            <button onClick={() => toForm()} className="rounded-md bg-action px-4 py-2 font-medium text-surface">Request access</button>
            <a href="#finding" className="rounded-md border border-border px-4 py-2">See a sample Finding</a>
          </div>
          <p className="mt-4 text-sm opacity-80">{HERO.small}</p>
        </Section>

        <Section id="finding" title="A sample Finding">
          <p className="text-xs opacity-80">{LABEL}</p>
          <p className="mt-3 font-display text-xl">{finding.statement}</p>
          <p className="mt-2">{finding.why_it_matters}</p>
          <p className="mt-1 opacity-90">What would change it: {finding.what_would_change_it}</p>
          <ul className="mt-3 space-y-1.5 text-sm">{finding.evidence.map((e) => <li key={e.text}><span className="mr-2 rounded border border-border px-1.5 py-0.5 text-xs">{sourceWord[e.source] ?? e.source}</span>{e.text}</li>)}</ul>
          <div className="mt-4 rounded-md border border-dashed border-border p-3 text-sm">Customer retention: {heldBack.label.charAt(0).toLowerCase() + heldBack.label.slice(1)}. {heldBack.reason}.</div>
          <p className="mt-3 text-sm font-semibold">Sealed on QuidQuo</p>
          <p className="mt-1 text-xs opacity-80">A <Term t="Finding" /> shows the quality of the evidence. The morning briefing below shows the relationship.</p>
        </Section>

        <Section id="what" title="What is QuidQuo">
          {WHAT_IS.lines.map((l) => <p key={l} className="mt-2">{l}</p>)}
          <p className="mt-3 font-display text-lg">{WHAT_IS.close}</p>
          <p className="mt-1 text-sm opacity-80">{WHAT_IS.signed}</p>
        </Section>

        <Section id="how" title="How it works">
          <p className="text-sm opacity-80">Two steps you pass through once, then one you live in.</p>
          <ol className="mt-4 space-y-4">
            {HOW.map((h, k) => (
              <li key={h.title} className="rounded-lg border border-border p-4">
                <p className="font-medium"><span className="mr-2 font-mono">{k + 1}</span>{h.title}</p>
                <p className="mt-1">{h.text}</p>
                {"parts" in h && h.parts && <ul className="mt-3 flex flex-wrap gap-2">{h.parts.map((p) => {
                  const lit = stage ? (p.stages as readonly string[]).includes(stage) : false;
                  return <li key={p.label} className={cx("rounded-md border px-2 py-1 text-sm", lit ? "border-[var(--qq-text)] font-medium" : "border-border")}>{p.label}{lit && <span className="sr-only"> (where you are)</span>}</li>;
                })}</ul>}
              </li>))}
          </ol>
        </Section>

        <Section id="morning" title="A morning with your team">
          <p className="text-xs opacity-80">{LABEL} Written by AI.</p>
          <div className="mt-3 rounded-lg border border-border p-4">
            <p className="text-sm"><span className="text-agent font-medium">Aether</span>: your morning briefing</p>
            <ul className="mt-2 space-y-1.5">{briefing.items.map((i) => <li key={i.text}><span className="text-agent font-medium">{agentName[i.agent] ?? i.agent}</span>: {i.text}</li>)}</ul>
          </div>
          <p className="mt-3">On the rhythm you choose: a morning briefing, and real-time when it matters. Your agents hand work to each other, and nothing goes out without you.</p>
        </Section>

        <Section id="team" title="Your team">
          <p>Aether, your chief of staff, briefs you every morning and brings in whoever owns the job. Nine agents on your side, each with what it does while you are away:</p>
          <table className="mt-4 w-full text-left"><thead><tr className="text-sm opacity-80"><th className="py-1">Agent</th><th>While you are away</th></tr></thead>
            <tbody>{TEAM.map(([a, d]) => <tr key={a} className="border-t border-border"><td className="py-2 pr-4"><span className="text-agent font-medium">{a}</span></td><td>{d}</td></tr>)}</tbody></table>
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            <div className="rounded-md border border-border p-3"><p className="text-xs uppercase tracking-wide opacity-80">At work now</p>
              <ul className="mt-2 space-y-1.5 text-sm">{runs.filter((r) => r.state !== "done").map((r) => <li key={r.task}><span aria-hidden className={cx("mr-1.5 inline-block h-2 w-2 rounded-full", r.state === "paused" ? "bg-hold" : "bg-hold qq-pulse")} /><span className="text-agent font-medium">{agentName[r.agent] ?? r.agent}</span>: {r.state === "paused" ? `waiting for you: ${r.task.toLowerCase()}` : r.doing ?? r.task}</li>)}</ul></div>
            <div className="rounded-md border border-border p-3"><p className="text-xs uppercase tracking-wide opacity-80">Recent handoffs</p>
              <ul className="mt-2 space-y-1.5 text-sm">{handoffs.slice(-3).map((h) => <li key={h.what}><span className="text-agent font-medium">{agentName[h.from] ?? h.from}</span> → <span className="text-agent font-medium">{agentName[h.to] ?? h.to}</span>: {h.what}</li>)}</ul></div>
          </div>
          <p className="mt-1 text-xs opacity-80">{LABEL}</p>
          <p className="mt-4">Talk to Aether, or straight to the agent you need; either way the team stays in step.</p>
          <p className="mt-2">Anything that matters waits for you: money, anything sent outside, anything that can&apos;t be undone. The same rules hold when your agents work with each other.</p>
          <p className="mt-3 font-display text-lg">Aether is on your side. QuidQuo is on both.</p>
        </Section>

        <Section id="changes" title="What changes">
          <div className="mb-4 flex items-center gap-3 text-sm">
            <span aria-hidden>Today</span>
            <input type="range" min={0} max={100} step={1} value={after} onChange={(e) => setAfter(Number(e.target.value))} aria-label="Slide from today to with QuidQuo" aria-valuetext={after >= 50 ? "With QuidQuo" : "Today"} className="h-6 flex-1 accent-[var(--qq-action)]" />
            <span aria-hidden>With QuidQuo</span>
          </div>
          <ul className="space-y-2">{CHANGES.map(([b, a]) => <li key={b} className="relative grid rounded-md border border-border p-3">
            <span className="[grid-area:1/1]" style={{ opacity: 1 - after / 100 }} aria-hidden={after >= 50}>{b}</span>
            <span className="[grid-area:1/1]" style={{ opacity: after / 100 }} aria-hidden={after < 50}>{a}</span></li>)}</ul>
          <p className="mt-4">Bring your adviser, mentor or programme manager into your team, free, with the access you choose.</p>
        </Section>

        <Section id="who" title="Who it's for">
          <ul className="space-y-3">{WHO.map(([t, l, r]) => (
            <li key={t} className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-3">
              <div><p className="font-medium">{t}</p><p className="text-sm">{l}</p></div>
              <button onClick={() => toForm(r as Role)} className="rounded-md border border-border px-3 py-1.5 text-sm">Talk to us</button>
            </li>))}</ul>
        </Section>

        <Section id="ask" title="Ask Aether">
          <p className="text-xs opacity-80">Sample answers, written in advance.</p>
          <div className="mt-3 space-y-2">{asks.map((x) => (
            <details key={x.q} className="rounded-md border border-border p-3">
              <summary className="cursor-pointer font-medium">{x.q}</summary>
              <p className="mt-2">{x.a}</p>
            </details>))}</div>
          <p className="mt-3 text-sm">New to the words? <Term t="capital formation" />, <Term t="venture" />, <Term t="private markets" />, <Term t="data room" />.</p>
        </Section>

        <Section id="join" title="Join the closed beta">
          <p>{JOIN.intro}</p>
          <div ref={formRef} className="mt-5"><AccessForm stage={stage} role={role} setRole={setRole} /></div>
        </Section>
      </main>

      <footer className="border-t border-border bg-surface">
        <div className="mx-auto grid max-w-6xl gap-4 px-4 py-8 text-sm md:grid-cols-3">
          <div>{FOOTER.lines.map((l) => <p key={l}>{l}</p>)}</div>
          <div><p><a href={`mailto:${FOOTER.email}`}>{FOOTER.email}</a></p><p>{FOOTER.place}</p>
            <ul className="mt-2 flex flex-col gap-1">{FOOTER.social.map((x) => <li key={x.label}>{x.href ? <a href={x.href} rel="noopener">{x.label}</a> : <span className="opacity-80">{x.label}</span>}</li>)}</ul></div>
          <div className="flex flex-col gap-1"><a href="/landing/privacy">Privacy</a><a href="/landing/terms">Terms</a><a href="/landing/data">How we handle your data</a></div>
        </div>
      </footer>

      {pastHero && <div className="fixed inset-x-0 bottom-0 z-30 border-t border-border bg-surface/95 p-3 md:hidden">
        <button onClick={() => toForm()} className="w-full rounded-md bg-action py-2.5 font-medium text-surface">Request access</button>
      </div>}
    </div>
  );
}

/** Two steps into QuidQuo's admin system: request, then screening; then the interview slot picker. */
function AccessForm({ stage, role, setRole }: { stage: Stage | null; role: Role; setRole: (r: Role) => void }) {
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [email, setEmail] = useState("");
  const [st, setSt] = useState<Stage | "">(stage ?? "");
  const [err, setErr] = useState<string | null>(null);
  const [fe, setFe] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState(false);
  const fieldErr = (k: string) => fe[k] ? <p id={`err-${k}`} role="alert" className="text-sm text-down">{fe[k]}</p> : null;
  const [ref, setRef] = useState<string | null>(null);
  useEffect(() => { if (stage) setSt(stage); }, [stage]);
  const founder = role === "A founder";
  const booking = process.env.NEXT_PUBLIC_BOOKING_URL;

  async function send(body: Record<string, unknown>) {
    setBusy(true); setErr(null);
    const src = new URLSearchParams(location.search).get("utm_source") ?? undefined;
    const r = await fetch("/api/access-request", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ ...body, source: src }) }).catch(() => null);
    setBusy(false);
    if (!r || !r.ok) { const j = r ? await r.json().catch(() => ({})) : {}; setErr(j.error ?? "Your request didn't go through. Please try again."); return null; }
    return r.json();
  }

  if (step === 4) return (
    <div>
      <p className="font-medium">Request received.</p>
      <p className="mt-1">Investors join in the next release. We hold your request in our own admin system and write to you from hello@quidquo.com when investors can join; nothing more is asked of you now.</p>
    </div>
  );

  if (step === 3) return (
    <div>
      <p className="font-medium">Request received.</p>
      <p className="mt-1">Book a short interview below. A named person from the QuidQuo team replies from hello@quidquo.com within one working day.</p>
      {booking ? <iframe title="Book an interview" src={booking} className="mt-3 h-[520px] w-full rounded-md border border-border bg-[var(--qq-paper)]" />
        : <p className="mt-3 rounded-md border border-dashed border-border p-3 text-sm">The interview slot picker is served by the admin system and appears here once it is connected.</p>}
    </div>
  );

  if (step === 2) return (
    <form className="grid min-w-0 gap-4" onSubmit={async (e) => {
      e.preventDefault(); const f = new FormData(e.currentTarget);
      const e2: Record<string, string> = {};
      if (!String(f.get("name") ?? "").trim()) e2.name = "Add your name.";
      if (founder && (!f.get("documents") || !f.get("interview"))) e2.ticks = "Both ticks are needed to be considered for the closed beta.";
      if (!founder && !f.get("interview")) e2.ticks = "The interview tick is needed to be considered for the closed beta.";
      setFe(e2); if (Object.keys(e2).length) return;
      const ok = await send(founder
        ? { step: 2, ref, role, name: f.get("name"), venture: f.get("venture"), sector: f.get("sector"), documents: !!f.get("documents"), interview: !!f.get("interview"), referred_by: f.get("referred_by"), news: !!f.get("news") }
        : { step: 2, ref, role, name: f.get("name"), organisation: f.get("organisation"), ventures_count: f.get("ventures_count"), interview: !!f.get("interview"), referred_by: f.get("referred_by"), news: !!f.get("news") });
      if (ok) setStep(3);
    }}>
      <p className="font-medium">Request received. These questions are needed to be considered for the closed beta.</p>
      <label className="grid min-w-0 gap-1">Name<input name="name" autoComplete="name" aria-invalid={!!fe.name} aria-describedby={fe.name ? "err-name" : undefined} className="w-full min-w-0 rounded-md border border-border bg-surface px-3 py-2" /></label>
      {fieldErr("name")}
      {founder ? <>
        <label className="grid min-w-0 gap-1">Venture name {st === "No idea yet" && <span className="text-sm opacity-80">(leave blank if there isn&apos;t one yet)</span>}<input name="venture" className="w-full min-w-0 rounded-md border border-border bg-surface px-3 py-2" /></label>
        <label className="grid min-w-0 gap-1">Sector<input name="sector" className="w-full min-w-0 rounded-md border border-border bg-surface px-3 py-2" /></label>
        <label className="flex items-start gap-2"><input type="checkbox" name="documents" className="mt-1 h-5 w-5" aria-describedby={fe.ticks ? "err-ticks" : undefined} />I can share real documents during the beta</label>
        <label className="flex items-start gap-2"><input type="checkbox" name="interview" className="mt-1 h-5 w-5" aria-describedby={fe.ticks ? "err-ticks" : undefined} />I can join a short interview</label>
        {fieldErr("ticks")}
      </> : <>
        <label className="grid min-w-0 gap-1">{role === "A programme or accelerator" ? "Programme name" : "Organisation"}<input name="organisation" className="w-full min-w-0 rounded-md border border-border bg-surface px-3 py-2" /></label>
        <label className="grid min-w-0 gap-1">How many ventures do you work with?<input name="ventures_count" inputMode="numeric" pattern="[0-9]*" className="w-full min-w-0 rounded-md border border-border bg-surface px-3 py-2" /></label>
        <label className="flex items-start gap-2"><input type="checkbox" name="interview" className="mt-1 h-5 w-5" aria-describedby={fe.ticks ? "err-ticks" : undefined} />I can join a short interview</label>
        {fieldErr("ticks")}
      </>}
      <label className="grid min-w-0 gap-1">Who referred you? <span className="text-sm opacity-80">(optional)</span><input name="referred_by" className="w-full min-w-0 rounded-md border border-border bg-surface px-3 py-2" /></label>
      <label className="flex items-start gap-2"><input type="checkbox" name="news" className="mt-1 h-5 w-5" /><span>{NEWS_OPTIN.en}<br /><span lang="ar" dir="rtl" className="block text-right">{NEWS_OPTIN.ar}</span></span></label>
      {err && <p role="alert" className="text-sm text-down">{err}</p>}
      <div><button disabled={busy} className="rounded-md bg-action px-4 py-2 font-medium text-surface disabled:opacity-50">{JOIN.close}</button></div>
      <Notice />
    </form>
  );

  return (
    <form className="grid min-w-0 gap-4" onSubmit={async (e) => {
      e.preventDefault();
      const e1: Record<string, string> = {};
      if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) e1.email = "Enter a valid work email.";
      if (founder && !st) e1.stage = "Choose your stage.";
      setFe(e1); if (Object.keys(e1).length) return;
      const hp = (new FormData(e.currentTarget).get("company_website") as string) || undefined;
      const ok = await send({ step: 1, email, role, stage: founder ? st : undefined, company_website: hp });
      if (ok) { setRef(ok.ref ?? null); setStep(role.startsWith("An investor") ? 4 : 2); }
    }}>
      <label className="grid min-w-0 gap-1">Work email<input type="email" required autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full min-w-0 rounded-md border border-border bg-surface px-3 py-2" aria-invalid={!!fe.email} aria-describedby={fe.email ? "err-email" : undefined} /></label>
      {fieldErr("email")}
      <label className="grid min-w-0 gap-1">I am
        <select value={role} onChange={(e) => setRole(e.target.value as Role)} className="w-full min-w-0 rounded-md border border-border bg-surface px-3 py-2">{ROLES.map((r) => <option key={r}>{r}</option>)}</select></label>
      {founder && <label className="grid min-w-0 gap-1">Stage
        <select value={st} onChange={(e) => setSt(e.target.value as Stage)} aria-invalid={!!fe.stage} aria-describedby={fe.stage ? "err-stage" : undefined} className="w-full min-w-0 rounded-md border border-border bg-surface px-3 py-2"><option value="">Choose</option>{STAGES.map((s) => <option key={s}>{s}</option>)}</select></label>}
      {founder && fieldErr("stage")}
      <input type="text" name="company_website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
      {err && <p id="form-err" role="alert" className="text-sm text-down">{err}</p>}
      <div><button disabled={busy} className="rounded-md bg-action px-4 py-2 font-medium text-surface disabled:opacity-50">Request access</button></div>
      <Notice />
    </form>
  );
}

function Notice() {
  return (
    <div className="text-xs opacity-90">
      <p>{NOTICE.en} <a href="/landing/privacy" className="underline">{NOTICE.link.en}</a></p>
      <p lang="ar" dir="rtl" className="mt-1 text-right">{NOTICE.ar} <a href="/landing/privacy" className="underline">{NOTICE.link.ar}</a></p>
    </div>
  );
}
