import type { CSSProperties } from "react";

/**
 * Letter roll: on hover of the parent link (class "roll-host"), each letter rolls up
 * and the same letter rolls in from below, one after another.
 * Screen readers get the plain word; the letter spans are hidden from them.
 */
export default function RollText({ text }: { text: string }) {
  return (
    <span className="roll">
      <span className="sr-only">{text}</span>
      <span aria-hidden="true" className="roll-letters">
        {Array.from(text).map((ch, i) => {
          const glyph = ch === " " ? "\u00a0" : ch;
          return (
            <span key={i} className="roll-l" style={{ "--i": i } as CSSProperties}>
              <span className="roll-i" data-l={glyph}>
                {glyph}
              </span>
            </span>
          );
        })}
      </span>
    </span>
  );
}
