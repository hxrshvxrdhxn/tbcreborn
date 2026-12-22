import type { Metadata } from "next";
import ReelRow from "@/components/heili/ReelRow";
import { reelsFor } from "@/lib/heiliReels";
import { Breadcrumb, Hero, Faqs, CtaBand, jsonLd } from "@/components/page/Sections";
import HeiliFlow from "@/components/heili/HeiliFlow";
import AskDemo from "@/components/heili/AskDemo";
import { IconGrid, StepRail } from "@/components/heili/IconGrid";
import { BrainRoadmap, RetainerPricing } from "@/components/page/BrainSections";
import { LAUNCH_MODEL } from "@/lib/brainPlan";

const TITLE = "Heili Medulla: The Core of Your Company Brain | Turbo Bytes Consulting";
const DESCRIPTION =
  "Heili Medulla is the first Heili model: a private AI trained on your company's own records and run on your servers. It answers your team with the source attached, routes approvals and gives the owner one view of everything. From ₹10 lakh a year.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: "/heili/medulla" },
  openGraph: {
    title: { absolute: TITLE },
    description: DESCRIPTION,
    url: "https://turbobytesconsulting.com/heili/medulla",
    images: [{ url: "/img/og-default.png", width: 1200, height: 630 }],
  },
  twitter: { card: "summary_large_image" as const, title: { absolute: TITLE }, description: DESCRIPTION },
};

const productSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Heili Medulla",
  serviceType: "Private company AI trained on the company's own records, deployed on its own servers",
  provider: { "@id": "https://turbobytesconsulting.com/#organization" },
  url: "https://turbobytesconsulting.com/heili/medulla",
  areaServed: "Worldwide",
  description: DESCRIPTION,
};

const faqs = [
  {
    q: "What is Heili Medulla?",
    a: "Heili Medulla is the first and simplest Heili model. It learns from your company's own records, answers your team with the source attached, routes approvals and gives the owner one view of everything. Heili Cerebellum, Heili Thalamus and Heili Amygdala follow.",
  },
  {
    q: "Which businesses is it for?",
    a: "Any company whose know-how sits in documents, registers, email and a few people's heads, whatever the industry or size.",
  },
  {
    q: "What does it cost?",
    a: "One annual retainer: ₹10 lakh a year for up to 50 people, plus ₹5,000 a year for each person above 50. It covers setting up and training Medulla, the tools your team needs around it and maintenance. Server costs and finance tools are not included.",
  },
  {
    q: "Can we see it before we commit?",
    a: "Yes. We build a free working version on sample data shaped like your business, so your team can try the questions they ask every day.",
  },
];

export default function HeiliMedullaPage() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(productSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(faqSchema) }} />

      <Breadcrumb trail={[{ href: "/", label: "Home" }, { href: "/heili", label: "Heili" }, { label: "Medulla" }]} />

      <Hero
        accent="blue"
        label="Heili Medulla · Available now"
        bgWord="MEDULLA"
        title="The core of your company brain"
        lead="Learns your records. Answers with the source. Routes approvals. Runs on your server."
        cta={{ href: "/book-consultation", label: "Book a consultation" }}
        secondary={{ href: "#pricing", label: "See pricing" }}
        aside={<AskDemo />}
      />

      <section className="bg-forest py-s6 md:py-s7" aria-labelledby="medulla-flow-heading">
        <div className="container-tbc">
          <h2 id="medulla-flow-heading" className="font-display font-semibold text-[clamp(28px,3.2vw,46px)] text-white leading-[1.04] tracking-[-0.04em] mb-12 max-w-3xl text-balance">
            Your records go in. <span className="text-[#7B95FF]">Answers come out.</span>
          </h2>
          <HeiliFlow model={LAUNCH_MODEL} />
        </div>
      </section>

      {reelsFor(["medulla", "approvals", "sources"]).length > 0 && (
        <section className="bg-ivory py-s6 md:py-s7" aria-labelledby="medulla-reels-heading">
          <div className="container-tbc">
            <div className="max-w-2xl mb-10">
              <h2 id="medulla-reels-heading" className="font-display font-semibold text-[clamp(28px,3vw,42px)] text-ink leading-[1.06] tracking-[-0.035em] mb-4 text-balance">
                Heili Medulla, <span className="headline-muted">in short films</span>
              </h2>
              <p className="text-body text-mid-grey text-pretty">The first Heili model: answers with the source, and approvals that move on their own.</p>
            </div>
            <ReelRow reels={reelsFor(["medulla", "approvals", "sources"])} />
          </div>
        </section>
      )}

      <section className="bg-white py-s6 md:py-s7" aria-labelledby="medulla-does-heading">
        <div className="container-tbc">
          <h2 id="medulla-does-heading" className="font-display font-semibold text-[clamp(28px,3vw,42px)] text-ink leading-[1.06] tracking-[-0.035em] mb-10 text-balance">
            What Medulla does
          </h2>
          <IconGrid
            items={[
              { icon: "doc", title: "Learns from your records", text: "Documents, email, registers, ERP or Tally." },
              { icon: "search", title: "Answers with the source", text: "Plain-language questions, answered in seconds." },
              { icon: "approve", title: "Routes approvals", text: "Nobody approves their own request." },
              { icon: "eye", title: "One view for the owner", text: "Who asked what, who approved what." },
              { icon: "lock", title: "Access by role", text: "Every question is logged." },
              { icon: "server", title: "On your own server", text: "Never trains anyone else's AI." },
            ]}
          />
        </div>
      </section>

      <section className="bg-ivory py-s6 md:py-s7" aria-labelledby="medulla-steps-heading">
        <div className="container-tbc">
          <h2 id="medulla-steps-heading" className="font-display font-semibold text-[clamp(28px,3vw,42px)] text-ink leading-[1.06] tracking-[-0.035em] mb-12 text-balance">
            Live in six to eight weeks
          </h2>
          <StepRail
            steps={[
              { icon: "users", title: "Talk to every team", text: "From the MD to the interns", when: "Week 1" },
              { icon: "database", title: "Connect your data", text: "Cleaned, with access set by role", when: "Weeks 2 to 3" },
              { icon: "spark", title: "Train and test", text: "Checked on 100+ real questions", when: "Weeks 4 to 6" },
              { icon: "rocket", title: "Go live", text: "With 30 days of hands-on support", when: "Weeks 6 to 8" },
            ]}
          />
        </div>
      </section>

      <RetainerPricing tone="white" />

      <BrainRoadmap tone="ivory" />

      <Faqs faqs={faqs} tone="white" />

      <CtaBand
        title="See what Heili Medulla could do for your business"
        text="A 30-minute call. If it isn't the right fit, we'll say so."
        cta={{ href: "/book-consultation", label: "Book a consultation" }}
      />
    </>
  );
}
