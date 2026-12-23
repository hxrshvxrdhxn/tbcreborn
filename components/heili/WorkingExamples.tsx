import Link from "next/link";
import Icon, { type IconName } from "@/components/heili/Icon";
import { SIGNAL, type Signal } from "@/lib/colours";

type Example = {
  icon: IconName;
  colour: Signal;
  title: string;
  line: string;
  points: string[];
};

const EXAMPLES: Example[] = [
  {
    icon: "truck",
    colour: "sun",
    title: "A paper trader",
    line: "Buys from paper mills and sells to businesses, with stock, purchase and payments run by different teams.",
    points: [
      "Stock watched against a target, with a reorder raised to the mill when it runs low",
      "Payments and purchase orders routed by amount, and decided from a phone or laptop",
      "One company view for the MD: what is late and who is holding it",
      "Audit flags for duplicate payments, missing bills and payments split under a limit",
      "Suggestions from the records, such as an approval limit that is always approved",
    ],
  },
  {
    icon: "gear",
    colour: "mint",
    title: "An industrial controls firm",
    line: "A growing team where every decision used to wait for the owner.",
    points: [
      "Each process mapped with the team: who raises it, who checks it, who approves it",
      "Every request reaches the owner in one place, with a notification",
      "Approved from a laptop or phone, without a chain of calls",
      "Answers from the company's own documents, with the source attached",
    ],
  },
];

/** Two Heili set-ups built for real businesses, shown on sample data with no client named. */
export default function WorkingExamples() {
  return (
    <section className="bg-forest py-s6 md:py-s7" aria-labelledby="examples-heading">
      <div className="container-tbc">
        <h2
          id="examples-heading"
          className="font-display font-semibold text-[clamp(28px,3vw,42px)] text-white leading-[1.06] tracking-[-0.035em] mb-4 max-w-3xl text-balance"
        >
          Heili, set up for two businesses
        </h2>
        <p className="text-body text-white/70 text-pretty mb-10 max-w-2xl">
          Both run today on made-up records, so each company can try it before its own data goes in. Our team can walk
          you through either one on a call.
        </p>
        <ul className="grid grid-cols-1 lg:grid-cols-2 gap-px bg-white/15 border border-white/15">
          {EXAMPLES.map((ex) => {
            const c = SIGNAL[ex.colour];
            return (
              <li key={ex.title} className="bg-forest p-6 md:p-8 flex flex-col">
                <div className="flex items-start gap-4 mb-6">
                  <span
                    className="flex h-12 w-12 shrink-0 items-center justify-center"
                    style={{ backgroundColor: c.fill, color: c.ink }}
                  >
                    <Icon name={ex.icon} size={24} />
                  </span>
                  <span>
                    <h3 className="font-display font-semibold text-white text-[clamp(20px,2vw,26px)] leading-[1.1] tracking-[-0.03em]">
                      {ex.title}
                    </h3>
                    <p className="mt-2 text-[15px] text-white/70 leading-snug text-pretty">{ex.line}</p>
                  </span>
                </div>
                <ul className="border-t border-white/15">
                  {ex.points.map((p) => (
                    <li key={p} className="flex gap-4 py-3.5 border-b border-white/15 text-[15px] text-white leading-relaxed">
                      <span aria-hidden="true" className="mt-[7px] h-2.5 w-2.5 shrink-0" style={{ backgroundColor: c.fill }} />
                      <span className="text-pretty">{p}</span>
                    </li>
                  ))}
                </ul>
              </li>
            );
          })}
        </ul>
        <p className="mt-8 text-[15px] text-white/70">
          <Link
            href="/book-consultation"
            prefetch={false}
            className="font-semibold text-white underline underline-offset-4 decoration-white/40 hover:decoration-white"
          >
            Ask for a walkthrough
          </Link>{" "}
          and we will show you the one closest to your business.
        </p>
      </div>
    </section>
  );
}
