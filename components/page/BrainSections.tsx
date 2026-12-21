import Link from "next/link";
import RetainerCalculator from "@/components/RetainerCalculator";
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
          <h2 id="roadmap-heading" className="font-display font-semibold text-[clamp(28px,3vw,42px)] text-ink leading-[1.06] tracking-[-0.035em] mb-4 text-balance">
            {BRAIN_TAGLINE}, <span className="headline-muted">launching with {LAUNCH_MODEL}</span>
          </h2>
          <p className="text-body text-mid-grey text-pretty">
            One brain in four models, from the simplest to the most advanced. Medulla is available now, and our founding clients help shape the
            models that follow. Every model runs on your own server, on open models we adapt and keep, so no outside provider can switch it off.
          </p>
        </div>
        <ol className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-ink/15 border border-ink/15">
          {ROADMAP.map((r) => {
            return (
              <li key={r.stage} className="bg-paper-light p-6 md:p-7 flex flex-col">
                <span aria-hidden="true" className="block h-2 mb-5" style={{ backgroundColor: r.colour }} />
                <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-mid-grey mb-1">{r.status}</span>
                <span className="font-display font-semibold text-[15px] text-royal mb-3">{r.stage}</span>
                <h3 className="font-display font-semibold text-[21px] leading-snug tracking-[-0.01em] text-ink mb-2">{r.title}</h3>
                <p className="text-[15px] text-mid-grey leading-relaxed text-pretty">{r.text}</p>
                {r.href && (
                  <Link href={r.href} prefetch={false} className="mt-4 text-[14px] font-semibold text-royal underline underline-offset-4">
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

/** One annual retainer, priced by team size, with a calculator and worked examples. */
export function RetainerPricing({ tone = "ivory" }: { tone?: "white" | "ivory" }) {
  return (
    <section id="pricing" className={`${tone === "ivory" ? "bg-ivory" : "bg-white"} py-s6 md:py-s7 scroll-mt-24`} aria-labelledby="pricing-heading">
      <div className="container-tbc">
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] gap-10 lg:gap-16">
          <div>
            <h2 id="pricing-heading" className="font-display font-semibold text-[clamp(28px,3vw,42px)] text-ink leading-[1.06] tracking-[-0.035em] mb-4 text-balance">
              {LAUNCH_MODEL} on one annual retainer, <span className="headline-muted">priced by the size of your team</span>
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
