import type { Metadata } from "next";
import Link from "next/link";
import DemoRequestForm from "./DemoRequestForm";

const TITLE = "Free Demo: Your Company's Own AI Brain | Turbo Bytes Consulting";
const DESC =
  "We build a working AI brain on sample data shaped like your business and show it answering your team's real questions. Free, no obligation, no real data needed.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESC,
  alternates: { canonical: "/free-ai-brain-demo" },
  openGraph: {
    title: { absolute: TITLE },
    description: DESC,
    url: "https://turbobytesconsulting.com/free-ai-brain-demo",
    images: [{ url: "/img/og-default.png", width: 1200, height: 630 }],
  },
};

const steps = [
  ["You tell us the questions", "Two or three questions your team asks every week, and what your business does."],
  ["We build it on sample data", "We create realistic sample records shaped like yours (quotes, orders, reports) and train a private model on them."],
  ["You see it answer", "In a 20-minute call we show it answering your questions, each answer with the record it came from."],
];

const faqs = [
  ["Is it really free?", "Yes. The demo costs nothing and carries no obligation. If you want it built on your own data afterwards, we quote a fixed-price pilot."],
  ["Do we have to share our data?", "No. The demo uses sample data we create. Your real data is only used in a paid pilot, and then it stays on a server you control."],
  ["How long does it take?", "Usually under a week from your request to the demo call."],
  ["Where would the real version run?", "On your own server or a private cloud you control. Your data is never used to train anyone else's AI."],
];

export default function FreeAiBrainDemoPage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <section className="bg-forest pt-s7 pb-s6">
        <div className="container-tbc max-w-3xl">
          <hr className="gold-rule mb-6" />
          <h1 className="font-display font-bold text-[clamp(32px,4.5vw,52px)] text-white leading-[1.1] mb-6 text-balance">
            See your company&apos;s own AI brain working, free.
          </h1>
          <p className="text-[clamp(17px,1.2vw,20px)] text-white/80 leading-relaxed text-pretty">
            Tell us the questions your team asks every week. We build a working version on sample data shaped like your business
            and show it answering them, with the source of every answer. No cost, no obligation and no real data needed.
          </p>
        </div>
      </section>

      <section className="bg-ivory py-s6 md:py-s7 border-b border-light-grey">
        <div className="container-tbc grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5">
            <h2 className="font-display font-bold text-[clamp(24px,2.5vw,32px)] text-ink mb-6">How it works.</h2>
            <ol className="space-y-6">
              {steps.map(([t, d], i) => (
                <li key={t} className="border-l-2 border-forest pl-4">
                  <p className="font-display font-bold text-royal text-[14px] mb-1">Step {i + 1}</p>
                  <h3 className="font-semibold text-ink text-[17px] mb-1">{t}</h3>
                  <p className="text-[15px] text-mid-grey leading-relaxed">{d}</p>
                </li>
              ))}
            </ol>
            <p className="text-[15px] text-mid-grey mt-8">
              Not sure you are ready? <Link href="/ai-readiness-score" className="text-royal underline underline-offset-2">Take the two-minute AI readiness score</Link>.
            </p>
          </div>
          <div className="lg:col-span-7">
            <DemoRequestForm />
          </div>
        </div>
      </section>

      <section className="bg-white py-s6 md:py-s7">
        <div className="container-tbc max-w-3xl">
          <h2 className="section-heading mb-8">Questions owners ask us.</h2>
          <div className="space-y-3">
            {faqs.map(([q, a]) => (
              <details key={q} className="group border border-light-grey rounded-[8px] bg-white">
                <summary className="cursor-pointer p-6 font-display font-bold text-ink text-[17px]">{q}</summary>
                <p className="px-6 pb-6 text-[15px] text-mid-grey leading-relaxed">{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
