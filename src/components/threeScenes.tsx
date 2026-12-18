"use client";
// The live scenes. Loaded only on the client, only when allowed (see three.tsx).
import { Canvas, useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";

const css = (name: string, fallback: string) =>
  typeof window === "undefined" ? fallback : getComputedStyle(document.documentElement).getPropertyValue(name).trim() || fallback;

const STATES = ["Seed", "Walls drawn", "Scanned", "Staffed", "Living"] as const;

/** The venture twin: a body of points that grows with the record. Neutral until the venture has a brand. */
function Body({ level }: { level: number }) {
  const ref = useRef<THREE.Points>(null);
  const count = 220 + level * 260;
  const geo = useMemo(() => {
    const g = new THREE.BufferGeometry();
    const p = new Float32Array(count * 3);
    for (let k = 0; k < count; k++) {
      const y = 1 - (k / (count - 1)) * 2; const r = Math.sqrt(1 - y * y); const th = k * 2.399963;
      const jitter = 0.86 + ((k * 37) % 100) / 700;
      p[k * 3] = Math.cos(th) * r * jitter; p[k * 3 + 1] = y * 0.9 * jitter; p[k * 3 + 2] = Math.sin(th) * r * jitter;
    }
    g.setAttribute("position", new THREE.BufferAttribute(p, 3));
    return g;
  }, [count]);
  useFrame((_, dt) => { if (ref.current) { ref.current.rotation.y += dt * (level >= 4 ? 0.18 : 0.08); ref.current.rotation.x = Math.sin(performance.now() / 4000) * 0.08; } });
  return (
    <points ref={ref} geometry={geo}>
      <pointsMaterial size={0.022} color={css("--qq-text", "#F4F6EE")} transparent opacity={0.75} sizeAttenuation />
    </points>
  );
}

/** The walls: a faint boundary once onboarding has drawn them. */
function Walls() {
  return (
    <mesh>
      <sphereGeometry args={[1.25, 24, 16]} />
      <meshBasicMaterial color={css("--qq-border", "#282B26")} wireframe transparent opacity={0.35} />
    </mesh>
  );
}

/** Staffed: the seniors as small lights around the body, in the agent voice colour. */
function Team({ n }: { n: number }) {
  const ref = useRef<THREE.Group>(null);
  useFrame((_, dt) => { if (ref.current) ref.current.rotation.y -= dt * 0.12; });
  return (
    <group ref={ref}>
      {Array.from({ length: n }, (_, k) => { const a = (k / n) * Math.PI * 2;
        return <mesh key={k} position={[Math.cos(a) * 1.45, Math.sin(a * 2) * 0.1, Math.sin(a) * 1.45]}><sphereGeometry args={[0.05, 12, 12]} /><meshBasicMaterial color={css("--qq-agent", "#E4FFA6")} /></mesh>; })}
    </group>
  );
}

/** Viewpoints the camera glides between, one per landing section (Landing Page Brief, the 3D backdrop). */
const VIEWS: [number, number, number][] = [[0, 0.2, 3.6], [1.6, 0.6, 3.1], [-1.4, 0.9, 3.3], [0.4, -0.7, 3.0], [-0.6, 0.3, 2.8], [1.2, -0.2, 3.4]];

/** Eases the camera towards the chosen viewpoint every frame; scrolling itself is never touched. */
function Glide({ view }: { view: number }) {
  const target = useMemo(() => new THREE.Vector3(...VIEWS[view % VIEWS.length]), [view]);
  useFrame(({ camera }, dt) => { camera.position.lerp(target, Math.min(1, dt * 1.6)); camera.lookAt(0, 0, 0); });
  return null;
}

export function TwinScene({ state, size, view }: { state: (typeof STATES)[number]; size: number; view?: number }) {
  const level = STATES.indexOf(state);
  return (
    <Canvas style={{ width: size, height: size }} dpr={[1, 1.5]} camera={{ position: [0, 0.2, 3.6], fov: 45 }} gl={{ antialias: true, alpha: true, powerPreference: "low-power" }}>
      {view !== undefined && <Glide view={view} />}
      <Body level={level} />
      {level >= 1 && <Walls />}
      {level >= 3 && <Team n={6} />}
    </Canvas>
  );
}

/** The team ring: agents around the venture, handoffs travelling between them. */
function Ring({ names, selected, handoffs }: { names: string[]; selected: number; handoffs: [number, number][] }) {
  const pulses = useRef<THREE.Mesh[]>([]);
  // Matches the SVG ring drawn over it: radius 130 of 160 px, angle 0 at the right, clockwise on screen.
  const R = Math.tan((22.5 * Math.PI) / 180) * 4.6 * (130 / 160);
  const pos = (i: number) => { const a = (i / names.length) * Math.PI * 2; return new THREE.Vector3(Math.cos(a) * R, -Math.sin(a) * R, 0); };
  const curves = useMemo(() => handoffs.map(([a, b]) => new THREE.QuadraticBezierCurve3(pos(a), new THREE.Vector3(0, 0, 0.6), pos(b))), [handoffs, names.length]); // eslint-disable-line react-hooks/exhaustive-deps
  useFrame(() => { const t = (performance.now() / 2400) % 1; pulses.current.forEach((m, k) => m && m.position.copy(curves[k].getPoint((t + k * 0.37) % 1))); });
  return (
    <group>
      <mesh><torusGeometry args={[R, 0.006, 8, 96]} /><meshBasicMaterial color={css("--qq-border", "#282B26")} /></mesh>
      {names.map((_, i) => <mesh key={i} position={pos(i)}><sphereGeometry args={[i === selected ? 0.16 : 0.12, 20, 20]} /><meshBasicMaterial color={css("--qq-agent", "#E4FFA6")} transparent opacity={i === selected ? 1 : 0.55} /></mesh>)}
      {curves.map((c, k) => (
        <group key={k}>
          <mesh><tubeGeometry args={[c, 40, 0.008, 6, false]} /><meshBasicMaterial color={css("--qq-agent", "#E4FFA6")} transparent opacity={0.4} /></mesh>
          <mesh ref={(m) => { if (m) pulses.current[k] = m; }}><sphereGeometry args={[0.045, 12, 12]} /><meshBasicMaterial color={css("--qq-agent", "#E4FFA6")} /></mesh>
        </group>
      ))}
    </group>
  );
}

export function RingScene({ names, selected, handoffs, size }: { names: string[]; selected: number; handoffs: [number, number][]; size: number }) {
  return (
    <Canvas style={{ width: size, height: size }} dpr={[1, 1.5]} camera={{ position: [0, 0, 4.6], fov: 45 }} gl={{ antialias: true, alpha: true, powerPreference: "low-power" }}>
      <Ring names={names} selected={selected} handoffs={handoffs} />
    </Canvas>
  );
}
