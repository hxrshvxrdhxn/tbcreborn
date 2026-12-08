import type { Metadata } from "next";
import Link from "next/link";
import ReadinessQuiz from "./ReadinessQuiz";

const TITLE = "Free AI Readiness Score for Your Business | Turbo Bytes Consulting";
const DESC =
  "Eight questions, two minutes. Find out whether your company is ready for its own private AI model, and get the three next steps that fit your score.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESC,
  alternates: { canonical: "/ai-readiness-score" },
  openGraph: {
    title: { absolute: TITLE },
    description: DESC,
    url: "https://turbobytesconsulting.com/ai-readiness-score",
    images: [{ url: "/img/og-default.png", width: 1200, height: 630 }],
  },
};

export default function AiReadinessScorePage() {
  return (
    <>
      <section className="bg-forest pt-s7 pb-s6">
        <div className="container-tbc max-w-3xl">
          <hr className="gold-rule mb-6" />
          <h1 className="font-display font-bold text-[clamp(32px,4.5vw,52px)] text-white leading-[1.1] mb-6 text-balance">
            How ready is your company for its own AI?
          </h1>
          <p className="text-[clamp(17px,1.2vw,20px)] text-white/80 leading-relaxed text-pretty">
            Eight questions about your records, your processes and how your team works. You get a score out of 100 and the three
            next steps that fit it. It takes about two minutes and you do not need to share an email to see the result.
          </p>
        </div>
      </section>

      <section className="bg-ivory py-s6 md:py-s7 border-b border-light-grey">
        <div className="container-tbc max-w-4xl">
          <ReadinessQuiz />
          <p className="text-[14px] text-mid-grey mt-10">
            Prefer to see it working? <Link href="/free-ai-brain-demo" className="text-royal underline underline-offset-2">Ask for a free demo built on sample data shaped like your business</Link>.
          </p>
        </div>
      </section>
    </>
  );
}
