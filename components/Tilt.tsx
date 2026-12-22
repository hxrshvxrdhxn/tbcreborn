"use client";

import { ReactNode, useRef } from "react";

/**
 * Tilts its child very slightly towards the cursor for a sense of depth.
 * Desktop pointers only, at most a few degrees, and nothing at all when the
 * visitor has asked for reduced motion.
 */
export default function Tilt({
  children,
  max = 3,
  lift = 0,
  className = "",
}: {
  children: ReactNode;
  max?: number;
  /** Pixels to raise the child while the pointer is over it (lift and tilt). */
  lift?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const frame = useRef<number | null>(null);

  function allowed() {
    return (
      typeof window !== "undefined" &&
      window.matchMedia("(pointer: fine)").matches &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches
    );
  }

  function onMove(e: React.MouseEvent<HTMLDivElement>) {
    const el = ref.current;
    if (!el || !allowed()) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    if (frame.current) cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => {
      el.style.transform = `perspective(900px) translateY(${-lift}px) rotateX(${(-y * max).toFixed(2)}deg) rotateY(${(x * max).toFixed(2)}deg)`;
    });
  }

  function onLeave() {
    const el = ref.current;
    if (!el) return;
    if (frame.current) cancelAnimationFrame(frame.current);
    el.style.transform = "";
  }

  return (
    <div
      ref={ref}
      data-tilt
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className={`transition-transform duration-300 ease-out will-change-transform ${className}`}
    >
      {children}
    </div>
  );
}
