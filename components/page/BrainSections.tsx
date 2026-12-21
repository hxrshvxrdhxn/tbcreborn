import RetainerCalculator from "@/components/RetainerCalculator";
import { SIGNAL, type Signal } from "@/lib/colours";
import {
  BRAIN_NAME,
  RETAINER,
  RETAINER_EXAMPLES,
  RETAINER_EXCLUDES,
  RETAINER_INCLUDES,
  ROADMAP,
  inLakh,
  inRupees,
  retainerFor,
} from "@/lib/brainPlan";

const ROADMAP_SIGNAL: Signal[] = ["blue", "sun", "vermilion"];

/** The three stages of the brain: what works today, what is being built, what is planned. */
export function BrainRoadmap({ tone = "white" }: { tone?: "white" | "ivory" }) {
  return (
    <section id="roadmap" className={`${tone === "ivory" ? "bg-ivory" : "bg-white"} py-s6 md:py-s7 scroll-mt-24`} aria-labelledby="roadmap-heading">
      <div className="container-tbc">
        <div className="max-w-3xl mb-10">
          <h2 id="roadmap-heading" className="font-display font-semibold text-[clamp(28px,3vw,42px)] text-ink leading-[1.06] tracking-[-0.035em] mb-4 text-balance">
            Where {BRAIN_NAME} is going <span className="headline-muted">and what works today</span>
          </h2>
          <p className="text-body text-mid-grey text-pretty">
            We say plainly what is ready now and what is still being built. Our founding clients help shape the next stages.
          </p>
        </div>
        <ol className="grid grid-cols-1 md:grid-cols-3 gap-px bg-ink/15 border border-ink/15">
          {ROADMAP.map((r, i) => {
            const c = SIGNAL[ROADMAP_SIGNAL[i % ROADMAP_SIGNAL.length]];
            return (
              <li key={r.stage} className="bg-paper-light p-6 md:p-7 flex flex-col">
                <span aria-hidden="true" className="block h-2 mb-5" style={{ backgroundColor: c.fill }} />
                <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-mid-grey mb-3">
                  {r.stage} · {r.status}
                </span>
                <h3 className="font-display font-semibold text-[21px] leading-snug tracking-[-0.01em] text-ink mb-2">{r.title}</h3>
                <p className="text-[15px] text-mid-grey leading-relaxed text-pretty">{r.text}</p>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

/** One annual retainer, priced by team size, with a calculator and worked examples. */
export function RetainerPricing({ tone = "ivory" }: { tone?: "white" | "ivory" }) {
  return (
    <section id="pricing" className={`${tone === "ivory" ? "bg-ivory" : "bg-white"} py-s6 md:py-s7 scroll-mt-24`} aria-labelledby="pricing-heading">
      <div className="container-tbc">
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] gap-10 lg:gap-16">
          <div>
            <h2 id="pricing-heading" className="font-display font-semibold text-[clamp(28px,3vw,42px)] text-ink leading-[1.06] tracking-[-0.035em] mb-4 text-balance">
              One annual retainer, <span className="headline-muted">priced by the size of your team</span>
            </h2>
            <p className="text-body text-mid-grey text-pretty mb-6">
              {inLakh(RETAINER.base)} a year covers a team of up to {RETAINER.baseTeam} people. Above {RETAINER.baseTeam}, each extra person adds{" "}
              {inRupees(RETAINER.perExtraPerson)} a year.
            </p>

            <table className="w-full max-w-md text-left text-[15px] border-collapse mb-8">
              <caption className="sr-only">Annual retainer by team size</caption>
              <thead>
                <tr className="border-b-2 border-ink/80">
                  <th scope="col" className="py-2 pr-4 font-display font-semibold text-ink">Team size</th>
                  <th scope="col" className="py-2 font-display font-semibold text-ink">Per year</th>
                </tr>
              </thead>
              <tbody>
                {RETAINER_EXAMPLES.map((n) => (
                  <tr key={n} className="border-b border-light-grey">
                    <td className="py-3 pr-4 text-mid-grey">{n === RETAINER.baseTeam ? `Up to ${n} people` : `${n} people`}</td>
                    <td className="py-3 font-display font-semibold text-ink">{inLakh(retainerFor(n))}</td>
                  </tr>
                ))}
              </tbody>
            </table>

            <h3 className="font-display font-semibold text-[17px] text-ink mb-2">Included</h3>
            <ul className="list-disc pl-5 marker:text-royal space-y-1.5 text-[15px] text-mid-grey leading-relaxed mb-6">
              {RETAINER_INCLUDES.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
            <h3 className="font-display font-semibold text-[17px] text-ink mb-2">Not included</h3>
            <ul className="list-disc pl-5 marker:text-mid-grey space-y-1.5 text-[15px] text-mid-grey leading-relaxed">
              {RETAINER_EXCLUDES.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>
          <div className="lg:pt-2">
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
