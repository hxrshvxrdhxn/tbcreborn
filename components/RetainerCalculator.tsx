"use client";

import { useState } from "react";
import { RETAINER, RETAINER_EXAMPLES, inLakh, inRupees, retainerFor } from "@/lib/brainPlan";

/** Team size in, annual retainer out. Same maths as lib/brainPlan, so the page and the calculator agree. */
export default function RetainerCalculator() {
  const [people, setPeople] = useState<number>(100);
  const total = retainerFor(people);
  const extra = Math.max(0, Math.floor(people || 0) - RETAINER.baseTeam);

  return (
    <div className="bg-paper-light border border-ink/15 p-6 md:p-8">
      <label htmlFor="team-size" className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-mid-grey mb-3">
        People in your company
      </label>
      <input
        id="team-size"
        type="number"
        inputMode="numeric"
        min={1}
        max={100000}
        value={Number.isFinite(people) ? people : ""}
        onChange={(e) => setPeople(Math.min(100000, Math.max(0, parseInt(e.target.value, 10) || 0)))}
        className="w-full max-w-[220px] min-h-[52px] px-4 border border-ink/30 bg-white font-display font-semibold text-[22px] text-ink focus:outline-none focus:border-royal"
      />
      <div className="flex flex-wrap gap-2 mt-3" role="group" aria-label="Example team sizes">
        {RETAINER_EXAMPLES.map((n) => (
          <button
            key={n}
            type="button"
            onClick={() => setPeople(n)}
            aria-pressed={people === n}
            className={`min-h-[40px] px-4 text-[14px] font-semibold border ${people === n ? "bg-ink text-white border-ink" : "bg-white text-ink border-ink/30 hover:border-ink"}`}
          >
            {n} people
          </button>
        ))}
      </div>

      <p className="mt-8 text-[13px] text-mid-grey">Annual retainer</p>
      <p className="font-display font-semibold text-ink text-[clamp(34px,4vw,52px)] leading-[1] tracking-[-0.04em]" aria-live="polite">
        {inLakh(total)}
        <span className="text-[16px] text-mid-grey font-sans font-normal tracking-normal"> a year</span>
      </p>
      <p className="mt-2 text-[14px] text-mid-grey">
        {inRupees(total)}
        {extra > 0
          ? `: ${inLakh(RETAINER.base)} for the first ${RETAINER.baseTeam} people, plus ${inRupees(RETAINER.perExtraPerson)} for each of the other ${extra}.`
          : `: the base retainer covers a team of up to ${RETAINER.baseTeam}.`}
      </p>
    </div>
  );
}
