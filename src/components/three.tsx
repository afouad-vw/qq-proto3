"use client";
// The two 3D scenes (Prototype Brief v1.2, section 7: React Three Fiber for the twin and the team ring).
// Each renders its still first, then fades the live scene in once loaded. Reduced motion, no WebGL or a
// low-power device keeps the still (same page, same rhythm). Budget: one draw call per layer, capped DPR.
import dynamic from "next/dynamic";
import { useEffect, useState, type ReactNode } from "react";

export function useLiveScene() {
  const [ok, setOk] = useState(false);
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const nav = navigator as Navigator & { deviceMemory?: number };
    const lowPower = (nav.deviceMemory !== undefined && nav.deviceMemory < 4) || (navigator.hardwareConcurrency ?? 8) < 4;
    let webgl = false;
    try { const c = document.createElement("canvas"); webgl = !!(c.getContext("webgl2") || c.getContext("webgl")); } catch { webgl = false; }
    const q = new URLSearchParams(location.search);
    // ?still forces the still (visual tests); ?live forces the scene where allowed (3D test on small machines).
    setOk(!reduced && webgl && !q.has("still") && (q.has("live") || !lowPower));
  }, []);
  return ok;
}

/** Still first; the live scene fades in over it when it is allowed and loaded. */
export function WithLive({ still, live, size }: { still: ReactNode; live: ReactNode; size: number }) {
  const ok = useLiveScene();
  const [shown, setShown] = useState(false);
  useEffect(() => { if (ok) { const t = setTimeout(() => setShown(true), 50); return () => clearTimeout(t); } }, [ok]);
  return (
    <div className="relative" style={{ width: size }}>
      <div style={{ opacity: ok && shown ? 0 : 1, transition: "opacity var(--qq-motion-slow)" }}>{still}</div>
      {ok && <div className="absolute inset-0" style={{ opacity: shown ? 1 : 0, transition: "opacity var(--qq-motion-slow)" }} aria-hidden>{live}</div>}
    </div>
  );
}

export const TwinLive = dynamic(() => import("./threeScenes").then((m) => m.TwinScene), { ssr: false });
export const RingLive = dynamic(() => import("./threeScenes").then((m) => m.RingScene), { ssr: false });
