"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

// A field of points rippling like a sound wave, shaded from Graceful blue to
// sunrise yellow. All motion happens in the vertex shader (no per-frame JS
// geometry work); it pauses when scrolled offscreen and renders a single
// still frame for prefers-reduced-motion. Plain three.js — no eval, so it
// runs under the app's nonce-based CSP.

const VERTEX = /* glsl */ `
  uniform float uTime;
  uniform vec2 uPointer;
  attribute float aMix;
  varying float vMix;
  varying float vLift;

  void main() {
    vec3 p = position;
    float wave =
      sin(p.x * 0.55 + uTime * 0.9) * 0.55 +
      sin(p.z * 0.8 + uTime * 0.6) * 0.35 +
      sin((p.x + p.z) * 0.3 + uTime * 0.4) * 0.45;
    float d = distance(p.xz, uPointer * vec2(9.0, 4.0));
    wave += exp(-d * d * 0.08) * 1.2 * sin(uTime * 2.0 - d);
    p.y += wave;
    vMix = aMix;
    vLift = wave;
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_PointSize = (2.2 + wave * 0.9) * (14.0 / -mv.z);
    gl_Position = projectionMatrix * mv;
  }
`;

const FRAGMENT = /* glsl */ `
  uniform vec3 uBlue;
  uniform vec3 uYellow;
  varying float vMix;
  varying float vLift;

  void main() {
    vec2 c = gl_PointCoord - 0.5;
    float r = length(c);
    if (r > 0.5) discard;
    float glow = smoothstep(0.5, 0.0, r);
    vec3 color = mix(uBlue, uYellow, smoothstep(0.35, 1.0, vMix + vLift * 0.25));
    gl_FragColor = vec4(color, glow * (0.55 + vLift * 0.2));
  }
`;

export function WaveField({ className }: { className?: string }) {
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "low-power" });
    } catch {
      return; // no WebGL: the CSS gradient behind the canvas stays as the hero art
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    host.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(50, 1, 0.1, 100);
    camera.position.set(0, 4.2, 11);
    camera.lookAt(0, 0, 0);

    const cols = 140;
    const rows = 56;
    const positions = new Float32Array(cols * rows * 3);
    const mix = new Float32Array(cols * rows);
    for (let i = 0; i < cols; i++) {
      for (let j = 0; j < rows; j++) {
        const k = i * rows + j;
        positions[k * 3] = (i / (cols - 1) - 0.5) * 22;
        positions[k * 3 + 1] = 0;
        positions[k * 3 + 2] = (j / (rows - 1) - 0.5) * 9;
        mix[k] = i / (cols - 1);
      }
    }
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute("aMix", new THREE.BufferAttribute(mix, 1));

    const uniforms = {
      uTime: { value: 0 },
      uPointer: { value: new THREE.Vector2(0.4, 0) },
      uBlue: { value: new THREE.Color("#3d6bff") },
      uYellow: { value: new THREE.Color("#ffcf33") },
    };
    const material = new THREE.ShaderMaterial({
      uniforms,
      vertexShader: VERTEX,
      fragmentShader: FRAGMENT,
      transparent: true,
      depthWrite: false,
    });
    const points = new THREE.Points(geometry, material);
    points.rotation.x = -0.05;
    scene.add(points);

    const resize = () => {
      const { clientWidth: w, clientHeight: h } = host;
      renderer.setSize(w, h, false);
      camera.aspect = w / Math.max(h, 1);
      camera.updateProjectionMatrix();
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(host);

    const target = new THREE.Vector2(0.4, 0);
    const onPointer = (e: PointerEvent) => {
      const rect = host.getBoundingClientRect();
      target.set(((e.clientX - rect.left) / rect.width) * 2 - 1, ((e.clientY - rect.top) / rect.height) * 2 - 1);
    };
    window.addEventListener("pointermove", onPointer, { passive: true });

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let visible = true;
    const io = new IntersectionObserver(([entry]) => {
      visible = entry?.isIntersecting ?? true;
    });
    io.observe(host);

    const clock = new THREE.Clock();
    let raf = 0;
    const tick = () => {
      raf = requestAnimationFrame(tick);
      if (!visible) return;
      uniforms.uTime.value = clock.getElapsedTime();
      uniforms.uPointer.value.lerp(target, 0.05);
      renderer.render(scene, camera);
    };
    if (reduced) {
      uniforms.uTime.value = 2.4;
      renderer.render(scene, camera);
    } else {
      tick();
    }

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("pointermove", onPointer);
      geometry.dispose();
      material.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return <div ref={hostRef} className={className} aria-hidden="true" />;
}
