import Link from "next/link";
import RetainerCalculator from "@/components/RetainerCalculator";
import Icon, { type IconName } from "@/components/heili/Icon";
import { SIGNAL } from "@/lib/colours";
import {
  BRAIN_TAGLINE,
  LAUNCH_MODEL,
  RETAINER,
  RETAINER_EXAMPLES,
  RETAINER_EXCLUDES,
  RETAINER_INCLUDES,
  ROADMAP,
  inLakh,
  inRupees,
  retainerFor,
} from "@/lib/brainPlan";

/** The four Heili models, simplest first: what works today and what follows. */
export function BrainRoadmap({ tone = "white" }: { tone?: "white" | "ivory" }) {
  return (
    <section id="roadmap" className={`${tone === "ivory" ? "bg-ivory" : "bg-white"} py-s6 md:py-s7 scroll-mt-24`} aria-labelledby="roadmap-heading">
      <div className="container-tbc">
        <div className="max-w-3xl mb-10">
          <h2 id="roadmap-heading" className="font-display font-semibold text-[clamp(28px,3vw,42px)] text-ink leading-[1.06] tracking-[-0.035em] mb-3 text-balance">
            {BRAIN_TAGLINE}, <span className="headline-muted">launching with {LAUNCH_MODEL}</span>
          </h2>
          <p className="text-body text-mid-grey text-pretty">One brain, four models. Each runs on your own server.</p>
        </div>
        <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
          {ROADMAP.map((r, i) => {
            const live = i === 0;
            return (
              <li
                key={r.stage}
                className={`flex flex-col p-6 ${live ? "" : "border border-ink/15 bg-paper-light"}`}
                style={live ? { backgroundColor: SIGNAL.blue.fill, color: SIGNAL.blue.ink } : undefined}
              >
                <div className="mb-8 flex items-center justify-between">
                  <span
                    className="flex h-14 w-14 items-center justify-center"
                    style={live ? { backgroundColor: "#FFFFFF", color: SIGNAL.blue.fill } : { backgroundColor: r.colour, color: r.colour === "#0B0B0C" || r.colour === "#2F5BFF" ? "#FFFFFF" : "#0B0B0C" }}
                  >
                    <Icon name={r.icon} size={30} />
                  </span>
                  <span className={`text-[11px] font-semibold uppercase tracking-[0.16em] ${live ? "text-white" : "text-mid-grey"}`}>{r.status}</span>
                </div>
                <span className={`text-[13px] font-semibold ${live ? "text-white/80" : "text-mid-grey"}`}>Model {i + 1}</span>
                <h3 className={`font-display font-semibold text-[24px] leading-tight tracking-[-0.02em] mb-2 ${live ? "text-white" : "text-ink"}`}>{r.stage}</h3>
                <p className={`text-[15px] leading-snug text-pretty ${live ? "text-white/85" : "text-mid-grey"}`}>{r.short}</p>
                {r.href && (
                  <Link href={r.href} prefetch={false} className="mt-auto pt-6 text-[14px] font-semibold text-white underline underline-offset-4">
                    More about {r.stage}
                  </Link>
                )}
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

const INCLUDE_ICONS: IconName[] = ["medulla", "crm", "retrain", "users"];
const TILE_COLOURS = [SIGNAL.blue, SIGNAL.sun, SIGNAL.mint];

/** One annual retainer, priced by team size, with a calculator and worked examples. */
export function RetainerPricing({ tone = "ivory" }: { tone?: "white" | "ivory" }) {
  return (
    <section id="pricing" className={`${tone === "ivory" ? "bg-ivory" : "bg-white"} py-s6 md:py-s7 scroll-mt-24`} aria-labelledby="pricing-heading">
      <div className="container-tbc">
        <div className="max-w-3xl mb-10">
          <h2 id="pricing-heading" className="font-display font-semibold text-[clamp(28px,3vw,42px)] text-ink leading-[1.06] tracking-[-0.035em] mb-3 text-balance">
            {LAUNCH_MODEL} on one annual retainer, <span className="headline-muted">priced by team size</span>
          </h2>
          <p className="text-body text-mid-grey text-pretty">
            {inLakh(RETAINER.base)} a year for up to {RETAINER.baseTeam} people, then {inRupees(RETAINER.perExtraPerson)} a year for each extra person.
          </p>
        </div>

        <ul className="grid grid-cols-1 sm:grid-cols-3 gap-3 md:gap-4 mb-10" aria-label="Annual retainer by team size">
          {RETAINER_EXAMPLES.map((n, i) => {
            const c = TILE_COLOURS[i % 3];
            return (
              <li key={n} className="flex flex-col justify-between gap-6 p-6 min-h-[150px]" style={{ backgroundColor: c.fill, color: c.ink }}>
                <span className="flex items-center gap-2 text-[14px] font-semibold">
                  <Icon name="users" size={20} />
                  {n === RETAINER.baseTeam ? `Up to ${n} people` : `${n} people`}
                </span>
                <span>
                  <span className="block font-display font-semibold text-[clamp(32px,3.4vw,46px)] leading-none tracking-[-0.04em]">{inLakh(retainerFor(n))}</span>
                  <span className="block mt-1 text-[14px]">per year</span>
                </span>
              </li>
            );
          })}
        </ul>

        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] gap-10 lg:gap-16">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            <div>
              <h3 className="font-display font-semibold text-[17px] text-ink mb-4">Included</h3>
              <ul className="space-y-4">
                {RETAINER_INCLUDES.map((t, i) => (
                  <li key={t} className="flex items-start gap-3 text-[15px] leading-snug text-ink">
                    <Icon name={INCLUDE_ICONS[i] ?? "check"} size={22} className="mt-[-1px] shrink-0 text-royal" />
                    {t}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="font-display font-semibold text-[17px] text-ink mb-4">Not included</h3>
              <ul className="space-y-4">
                {RETAINER_EXCLUDES.map((t) => (
                  <li key={t} className="flex items-start gap-3 text-[15px] leading-snug text-mid-grey">
                    <Icon name="cross" size={22} className="mt-[-1px] shrink-0" />
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div>
            <RetainerCalculator />
            <p className="mt-4 text-[14px] text-mid-grey leading-relaxed text-pretty">
              Not ready to commit? We build a free working version on sample data shaped like your business first.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
