"use client";
// The demo engine: a time control through the chapters of the year, each a real state of the seed,
// with Pause and Replay and keyboard steps (Prototype Brief v1.2, section 3, X4).
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState, useRef } from "react";
import type { Snapshot } from "@/contract/contract";
import { SCREENS } from "@/screens/registry";
import { cx } from "@/components/ui";
import { useRecord } from "@/lib/store";
import { MotionConfig, motion, useReducedMotion } from "motion/react";

type Screen = { id: string; title: string; chapter: string | null };

export default function Shell({ snap, screens, screen }: { snap: Snapshot; screens: Screen[]; screen: string }) {
  const router = useRouter();
  const chapters = snap.record.chapters;
  const seq = useMemo(() => [...chapters.flatMap((c) => c.screens.map((s) => ({ chapter: c.id, screen: s }))), { chapter: "between", screen: "S17" }], [chapters]);
  const idx = Math.max(0, seq.findIndex((x) => x.chapter === snap.at && x.screen === screen));
  // Where the member is heading: a key pressed before the server answers steps from there, not from the old screen.
  const target = useRef(idx);
  useEffect(() => { target.current = idx; }, [idx]);
  const go = (k: number) => { const n = (k + seq.length) % seq.length; target.current = n; const t = seq[n]; router.push(`/?chapter=${t.chapter}&screen=${t.screen}`); };
  const [playing, setPlaying] = useState(false);
  // Follows the device setting until the member chooses; then the choice holds.
  const [mode, setMode] = useState<"dark" | "light" | null>(null);
  const [systemLight, setSystemLight] = useState(false);
  useEffect(() => { const m = window.matchMedia("(prefers-color-scheme: light)"); setSystemLight(m.matches); const f = () => setSystemLight(m.matches); m.addEventListener("change", f); return () => m.removeEventListener("change", f); }, []);
  const effective = mode ?? (systemLight ? "light" : "dark");
  const { events, undo } = useRecord();
  const reduce = useReducedMotion();

  useEffect(() => { if (mode) document.documentElement.dataset.mode = mode; else delete document.documentElement.dataset.mode; }, [mode]);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement)?.closest("input,textarea,select")) return;
      if (e.key === "ArrowRight") go(target.current + 1);
      if (e.key === "ArrowLeft") go(target.current - 1);
      if (e.key === " ") { e.preventDefault(); setPlaying((p) => !p); }
    };
    window.addEventListener("keydown", onKey); return () => window.removeEventListener("keydown", onKey);
  });
  useEffect(() => { if (!playing) return; const t = setTimeout(() => go(idx + 1), 8000); return () => clearTimeout(t); });

  const Screen = SCREENS[screen];
  const meta = screens.find((s) => s.id === screen);
  const chapter = chapters.find((c) => c.id === snap.at)!;
  const inChapter = screen === "S17" ? ["S17"] : chapter.screens;
  return (
    <MotionConfig reducedMotion="user">
    <div className="min-h-screen">
      <header className="sticky top-0 z-10 border-b border-border bg-surface/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-3 px-4 py-2">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={effective === "dark" ? "/brand/QQ_Horizontal_FullColour-OnDark.svg" : "/brand/QQ_Horizontal_FullColour-OnLight.svg"} alt="QuidQuo" width={108} height={22} className="h-[22px] w-auto" />
          <span className="text-sm opacity-80">Sanad</span>
          <span className="rounded border border-border px-2 py-0.5 text-xs">{snap.record.label}</span>
          <div className="ml-auto flex items-center gap-2 text-sm">
            <button onClick={() => setMode(effective === "dark" ? "light" : "dark")} className="rounded border border-border px-2 py-1" aria-label="Switch light or dark mode">{effective === "dark" ? "Light" : "Dark"}</button>
            <button onClick={undo} disabled={!events.length} className="rounded border border-border px-2 py-1 disabled:opacity-40">Undo last</button>
            <Link href="/status" className="rounded border border-border px-2 py-1">Build status</Link>
          </div>
        </div>
        <nav aria-label="The year" className="mx-auto flex max-w-7xl flex-wrap items-center gap-1 px-4 pb-2">
          <button onClick={() => go(idx - 1)} className="rounded border border-border px-2 py-1 text-sm" aria-label="Previous step">←</button>
          <button onClick={() => setPlaying(!playing)} className="rounded bg-action px-3 py-1 text-sm text-surface" aria-label={playing ? "Pause" : "Play"}>{playing ? "Pause" : "Play"}</button>
          <button onClick={() => go(idx + 1)} className="rounded border border-border px-2 py-1 text-sm" aria-label="Next step">→</button>
          <button onClick={() => router.push("/?chapter=day1&screen=S1")} className="rounded border border-border px-2 py-1 text-sm">Replay</button>
          <span className="mx-2 h-5 w-px bg-border" aria-hidden />
          {chapters.map((c) => (
            <Link key={c.id} href={`/?chapter=${c.id}&screen=${c.screens[0]}`} aria-current={c.id === snap.at && screen !== "S17" ? "step" : undefined}
              className={cx("rounded px-2 py-1 text-sm", c.id === snap.at && screen !== "S17" ? "bg-panel text-action" : "opacity-80")}>{c.title}</Link>
          ))}
          <Link href="/?chapter=between&screen=S17" className={cx("ml-auto rounded px-2 py-1 text-sm", screen === "S17" ? "bg-panel text-action" : "opacity-60")}>Control Plane (internal)</Link>
        </nav>
        <div className="mx-auto flex max-w-7xl flex-wrap gap-1 px-4 pb-2">
          {inChapter.map((s) => (
            <Link key={s} href={`/?chapter=${snap.at}&screen=${s}`} className={cx("rounded-md border px-2 py-1 text-xs", s === screen ? "border-action" : "border-border")}>
              <span className="font-mono">{s}</span> {screens.find((x) => x.id === s)?.title}
            </Link>
          ))}
        </div>
      </header>
      <main className="mx-auto max-w-7xl px-4 py-6">
        <h1 className="mb-4 font-display text-2xl"><span className="font-mono text-base opacity-70">{screen}</span> {meta?.title}</h1>
        <motion.div key={`${snap.at}-${screen}`} initial={reduce ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.2 }}>
          {Screen ? <Screen snap={snap} /> : <p>Unknown screen.</p>}
        </motion.div>
      </main>
    </div>
    </MotionConfig>
  );
}
