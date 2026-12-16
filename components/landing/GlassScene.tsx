"use client";

import { useEffect, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Float, Lightformer, MeshTransmissionMaterial } from "@react-three/drei";
import { Color } from "three";
import type { Group } from "three";

const NIGHT = new Color("#1a2a66");

// Nocturne hero: a glass halo orbiting a warm sun, with glass "notes"
// drifting around it. Lighting is built from drei <Lightformer>s inside
// <Environment>, so nothing is fetched from a CDN (CSP: connect-src 'self').

function Halo({ reduced }: { reduced: boolean }) {
  const group = useRef<Group>(null);

  useFrame((state, delta) => {
    const g = group.current;
    if (!g) return;
    const t = reduced ? 0 : state.clock.elapsedTime;
    // a slow sway, eased toward the pointer for gentle parallax
    const tx = Math.sin(t * 0.35) * 0.08 + state.pointer.y * 0.2;
    const ty = Math.cos(t * 0.3) * 0.12 + state.pointer.x * 0.3;
    g.rotation.x += (tx - g.rotation.x) * Math.min(1, delta * 3);
    g.rotation.y += (ty - g.rotation.y) * Math.min(1, delta * 3);
  });

  return (
    <group ref={group} position={[0, 0.55, 0]}>
      {/* the sun */}
      <mesh position={[0, 0, -0.2]}>
        <sphereGeometry args={[0.8, 64, 64]} />
        <meshBasicMaterial color="#ffd54a" toneMapped={false} />
      </mesh>
      {/* the glass halo */}
      <mesh rotation={[1.2, 0.18, 0]}>
        <torusGeometry args={[1.6, 0.3, 64, 160]} />
        <MeshTransmissionMaterial
          samples={6}
          resolution={256}
          thickness={0.9}
          roughness={0.05}
          transmission={1}
          ior={1.35}
          chromaticAberration={0.12}
          anisotropy={0.2}
          distortion={0.25}
          distortionScale={0.4}
          temporalDistortion={0.08}
          color="#c9d8ff"
          background={NIGHT}
        />
      </mesh>
    </group>
  );
}

const ORBS: Array<{ p: [number, number, number]; r: number; tint: string; speed: number }> = [
  { p: [-3.3, 1.2, -0.5], r: 0.42, tint: "#9ab6ff", speed: 1.4 },
  { p: [3.4, -1.1, 0.2], r: 0.55, tint: "#ffe9a6", speed: 1.1 },
  { p: [-2.4, -1.6, 0.8], r: 0.28, tint: "#ffffff", speed: 1.8 },
  { p: [2.6, 1.7, -0.8], r: 0.3, tint: "#7d9dff", speed: 1.6 },
];

function Orbs() {
  return (
    <>
      {ORBS.map((o, i) => (
        <Float key={i} speed={o.speed} rotationIntensity={0.6} floatIntensity={1.2}>
          <mesh position={o.p}>
            <icosahedronGeometry args={[o.r, 8]} />
            <meshPhysicalMaterial
              color={o.tint}
              roughness={0.08}
              metalness={0}
              transmission={0.92}
              thickness={0.6}
              clearcoat={1}
              envMapIntensity={1.4}
            />
          </mesh>
        </Float>
      ))}
    </>
  );
}

export default function GlassScene() {
  const host = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);
  // Client-only component (loaded with ssr: false), so window is available.
  const [reduced] = useState(
    () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );

  useEffect(() => {
    const el = host.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e?.isIntersecting ?? true));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={host} style={{ position: "absolute", inset: 0 }} aria-hidden="true">
      <Canvas
        dpr={[1, 1.75]}
        camera={{ position: [0, 0, 8], fov: 40 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        frameloop={!visible ? "never" : reduced ? "demand" : "always"}
      >
        <ambientLight intensity={0.4} />
        <pointLight position={[0, 0, 1]} intensity={6} color="#ffd54a" distance={6} />
        <Halo reduced={reduced} />
        <Orbs />
        <Environment resolution={256}>
          <Lightformer form="rect" intensity={4} color="#6f96ff" position={[-5, 2, 2]} scale={[6, 3, 1]} />
          <Lightformer form="rect" intensity={3} color="#ffd54a" position={[5, -1, 2]} scale={[4, 4, 1]} />
          <Lightformer form="ring" intensity={2} color="#ffffff" position={[0, 4, -3]} scale={3} />
          <Lightformer form="rect" intensity={1.5} color="#3d63f2" position={[0, -5, 0]} rotation-x={Math.PI / 2} scale={[10, 10, 1]} />
        </Environment>
      </Canvas>
    </div>
  );
}
