"use client";

import { useEffect, useState } from "react";
import Icon, { type IconName } from "@/components/heili/Icon";

/*
 * A question and answer card that turns through examples from different kinds of business,
 * so a visitor from any industry sees their own work in it. All examples use sample data.
 */

const EXAMPLES: { who: string; icon: IconName; q: string; a: string; source: string }[] = [
  {
    who: "A clinic manager asks",
    icon: "clinic",
    q: "How many follow-up calls are due this week, and who handles them?",
    a: "38 calls. The front desk has 26 and the physiotherapy team has 12, all listed by day.",
    source: "Appointment register and the follow-up SOP",
  },
  {
    who: "A school administrator asks",
    icon: "campus",
    q: "What is our fee refund rule if a student leaves in July?",
    a: "The term fee is refunded in full, less the admission charge, if notice reaches the office by 15 July.",
    source: "Fee policy, section 4",
  },
  {
    who: "A store owner asks",
    icon: "store",
    q: "Which items ran out at the main store last week?",
    a: "Six items, led by drinking water and batteries. A reorder is drafted and waiting for your approval.",
    source: "Store sales and the stock register",
  },
  {
    who: "A sales engineer asks",
    icon: "factory",
    q: "Which gasket did we approve for the high-temperature valves we quoted last year?",
    a: "Graphite with a steel insert. The design team switched from PTFE after the pressure test.",
    source: "Design review notes, page 4",
  },
];

export default function AskDemo() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = window.setInterval(() => setI((n) => (n + 1) % EXAMPLES.length), 6000);
    return () => window.clearInterval(t);
  }, [paused]);

  const ex = EXAMPLES[i];
  return (
    <figure
      className="bg-white p-6 text-ink"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <figcaption className="mb-5 flex items-center justify-between gap-4">
        <span className="text-[12px] font-semibold uppercase tracking-[0.14em] text-mid-grey">Examples on sample data</span>
        <span className="flex gap-1.5">
          {EXAMPLES.map((e, n) => (
            <button
              key={e.who}
              type="button"
              onClick={() => setI(n)}
              aria-label={`Show example ${n + 1}: ${e.who.replace(" asks", "")}`}
              aria-pressed={n === i}
              className={`h-2.5 w-2.5 rounded-full transition-colors ${n === i ? "bg-royal" : "bg-ink/20 hover:bg-ink/40"}`}
            />
          ))}
        </span>
      </figcaption>
      <div key={i} className="heili-fade" aria-live="polite">
        <p className="mb-2 flex items-center gap-2 text-[13px] text-mid-grey">
          <Icon name={ex.icon} size={18} className="text-royal" />
          {ex.who}
        </p>
        <p className="mb-5 bg-ivory px-4 py-3 font-display font-semibold text-[16px] leading-snug">{ex.q}</p>
        <p className="mb-2 flex items-center gap-2 text-[13px] text-mid-grey">
          <Icon name="medulla" size={18} className="text-royal" />
          Heili answers
        </p>
        <p className="mb-4 text-[15px] leading-relaxed">{ex.a}</p>
        <p className="flex items-center gap-2 text-[13px] text-mid-grey">
          <Icon name="doc" size={16} />
          Source: {ex.source}
        </p>
      </div>
    </figure>
  );
}
