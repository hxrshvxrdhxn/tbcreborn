import type { ReactNode } from "react";

/**
 * Pen underline: a hand-drawn line that draws itself under a key word, once, after the
 * headline has settled. With reduced motion the line is simply there.
 */
export default function Pen({ children, colour = "#7B95FF" }: { children: ReactNode; colour?: string }) {
  return (
    <span className="pen">
      {children}
      <svg className="pen-line" viewBox="0 0 200 12" preserveAspectRatio="none" aria-hidden="true" focusable="false">
        <path d="M3 8.5 C 38 4.5, 74 10.5, 112 6.5 S 172 4, 197 7" pathLength={1} style={{ stroke: colour }} />
      </svg>
    </span>
  );
}
