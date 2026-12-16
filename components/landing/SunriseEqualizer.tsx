"use client";

import { useEffect, useRef } from "react";

// A rising sun ringed by blue "audio" bars that pulse like a live mix.
// Plain 2D canvas (no WebGL), DPR-aware; pauses offscreen and draws a
// single still frame under prefers-reduced-motion.
export function SunriseEqualizer({ className }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const BARS = 72;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0;
    let h = 0;
    let raf = 0;
    let visible = true;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = (t: number) => {
      ctx.clearRect(0, 0, w, h);
      const cx = w / 2;
      const cy = h * 0.98;
      const sunR = Math.min(w, h) * 0.2;

      // glow
      const glow = ctx.createRadialGradient(cx, cy, sunR * 0.4, cx, cy, sunR * 3.2);
      glow.addColorStop(0, "rgba(255, 201, 51, 0.55)");
      glow.addColorStop(0.45, "rgba(255, 201, 51, 0.12)");
      glow.addColorStop(1, "rgba(255, 201, 51, 0)");
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, w, h);

      // bars fanned across the upper half-circle
      for (let i = 0; i < BARS; i++) {
        const f = i / (BARS - 1);
        const angle = Math.PI + f * Math.PI;
        const mid = 1 - Math.abs(f - 0.5) * 2; // taller toward the middle
        const level =
          0.35 +
          0.3 * Math.sin(t * 0.0021 + i * 0.45) * Math.sin(t * 0.0013 + i * 0.17) +
          0.25 * Math.sin(t * 0.0009 + f * 9) +
          0.1 * mid;
        const len = sunR * 0.35 + Math.max(0.08, level) * sunR * (1.2 + mid * 1.4);
        const r0 = sunR * 1.25;
        const x0 = cx + Math.cos(angle) * r0;
        const y0 = cy + Math.sin(angle) * r0;
        const x1 = cx + Math.cos(angle) * (r0 + len);
        const y1 = cy + Math.sin(angle) * (r0 + len);
        const grad = ctx.createLinearGradient(x0, y0, x1, y1);
        grad.addColorStop(0, "rgba(51, 102, 255, 0.95)");
        grad.addColorStop(1, level > 0.62 ? "rgba(255, 201, 51, 0.95)" : "rgba(112, 149, 255, 0.35)");
        ctx.strokeStyle = grad;
        ctx.lineWidth = Math.max(3, (Math.PI * r0) / BARS - 4);
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(x0, y0);
        ctx.lineTo(x1, y1);
        ctx.stroke();
      }

      // the sun
      const sun = ctx.createRadialGradient(cx, cy - sunR * 0.3, sunR * 0.1, cx, cy, sunR);
      sun.addColorStop(0, "#ffe9a3");
      sun.addColorStop(1, "#ffc933");
      ctx.fillStyle = sun;
      ctx.beginPath();
      ctx.arc(cx, cy, sunR, Math.PI, 0);
      ctx.fill();
    };

    const loop = (t: number) => {
      raf = requestAnimationFrame(loop);
      if (visible) draw(t);
    };

    resize();
    const ro = new ResizeObserver(() => {
      resize();
      if (reduced) draw(1800);
    });
    ro.observe(canvas);
    const io = new IntersectionObserver(([e]) => {
      visible = e?.isIntersecting ?? true;
    });
    io.observe(canvas);

    if (reduced) draw(1800);
    else raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
    };
  }, []);

  return <canvas ref={ref} className={className} aria-hidden="true" />;
}
