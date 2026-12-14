"use client";

import { useEffect, useRef } from "react";

/*
 * The dot sphere from The Brain reel: points on a slowly turning globe with a green core.
 * Drawn on a canvas, paused when off screen, and still (one frame) for reduced motion.
 */
export default function BrainSphere({ className = "", label = "The Brain" }: { className?: string; label?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const N = 900;
    const pts: [number, number, number][] = [];
    for (let i = 0; i < N; i++) {
      const k = i + 0.5;
      const phi = Math.acos(1 - (2 * k) / N);
      const th = Math.PI * (1 + Math.sqrt(5)) * k;
      pts.push([Math.cos(th) * Math.sin(phi), Math.cos(phi), Math.sin(th) * Math.sin(phi)]);
    }

    let w = 0;
    let h = 0;
    let dpr = 1;
    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      const r = canvas.getBoundingClientRect();
      w = r.width;
      h = r.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
    };
    resize();

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    let visible = true;
    const start = performance.now();

    const draw = (now: number) => {
      const t = reduce ? 0.8 : (now - start) / 1000;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      const cx = w / 2;
      const cy = h / 2;
      const R = Math.min(w, h) * 0.4;

      const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, R * 0.75);
      g.addColorStop(0, "rgba(30, 122, 84, 0.95)");
      g.addColorStop(0.35, "rgba(30, 122, 84, 0.45)");
      g.addColorStop(1, "rgba(30, 122, 84, 0)");
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(cx, cy, R * 0.75, 0, Math.PI * 2);
      ctx.fill();

      const a = t * 0.3;
      const ca = Math.cos(a);
      const sa = Math.sin(a);
      const tilt = 0.35;
      const ct = Math.cos(tilt);
      const st = Math.sin(tilt);
      const SIG = ["#8FD3AE", "#FF4A1C", "#FFC22E", "#1FC28B"];
      for (let i = 0; i < pts.length; i++) {
        const [px, py, pz] = pts[i];
        const x = px * ca + pz * sa;
        const z = -px * sa + pz * ca;
        const y = py * ct - z * st;
        const z2 = py * st + z * ct;
        const depth = (z2 + 1) / 2; // 0 back, 1 front
        const s = 0.75 + depth * 0.6;
        ctx.globalAlpha = 0.18 + depth * 0.82;
        ctx.fillStyle = i % 9 === 0 ? SIG[(i / 9) % 4] : "#F0EEE8";
        ctx.beginPath();
        ctx.arc(cx + x * R, cy + y * R, s * (R / 190) * (i % 9 === 0 ? 1.5 : 1), 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      if (!reduce && visible) raf = requestAnimationFrame(draw);
    };

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      cancelAnimationFrame(raf);
      if (visible) raf = requestAnimationFrame(draw);
    });
    io.observe(canvas);
    const onResize = () => {
      resize();
      if (reduce) draw(performance.now());
    };
    window.addEventListener("resize", onResize);
    raf = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return <canvas ref={ref} role="img" aria-label={label} className={`block w-full aspect-square ${className}`} />;
}
