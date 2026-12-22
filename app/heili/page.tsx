import type { Metadata } from "next";
import ReelRow from "@/components/heili/ReelRow";
import { reelsFor } from "@/lib/heiliReels";
import {
  Breadcrumb,
  Hero,
  Faqs,
  CtaBand,
  ColourTiles,
  jsonLd,
} from "@/components/page/Sections";
import HeiliFlow from "@/components/heili/HeiliFlow";
import CompanyMap from "@/components/heili/CompanyMap";
import AskDemo from "@/components/heili/AskDemo";
import { IconGrid, StepRail, IndustryRow } from "@/components/heili/IconGrid";
import { BrainRoadmap, RetainerPricing } from "@/components/page/BrainSections";
import { BRAIN_NAME, BRAIN_TAGLINE, LAUNCH_MODEL } from "@/lib/brainPlan";

const TITLE =
  "Heili by TBC: A Company Brain for Any Business, Trained on Your Own Data | Turbo Bytes Consulting";
const DESCRIPTION =
  "Every company deserves its own brain. Heili, powered by TBC, is a private AI trained on your company's own records, in any industry, and run on your servers. Heili Medulla answers with sources and routes approvals, and the owner holds the keys. One annual retainer from ₹10 lakh.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: "/heili" },
  openGraph: {
    title: { absolute: TITLE },
    description: DESCRIPTION,
    url: "https://turbobytesconsulting.com/heili",
    images: [{ url: "/img/og-default.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image" as const,
    title: { absolute: TITLE },
    description: DESCRIPTION,
  },
};

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Company brain: private AI model trained on your company data",
  serviceType:
    "Private AI model training, on-premise deployment and process automation",
  provider: { "@id": "https://turbobytesconsulting.com/#organization" },
  url: "https://turbobytesconsulting.com/heili",
  areaServed: "Worldwide",
  description:
    "A private AI model trained on one company's own data and deployed on its premises or private cloud. It acts as the company brain for decision support, forecasting, dashboards, reporting and automated processes. The company owns the model, the code and the data.",
};

const apps = [
  { label: "Distil", title: "Proposals and quotes", href: "/products/distil" },
  {
    label: "Vantage",
    title: "Answers from your documents",
    href: "/products/vantage",
  },
  {
    label: "Cadence",
    title: "Orders and delivery dates",
    href: "/products/cadence",
  },
  {
    label: "Meridian",
    title: "All of it on one platform",
    href: "/products/meridian",
  },
];

const faqs = [
  {
    q: "What is a company brain?",
    a: "A private AI model trained on your organisation's documents, records and operating history, deployed on your own servers or a private cloud account in your name. It answers questions with sources, supports decisions, produces forecasts, dashboards and reports, and runs automated processes. Your teams use it through a secure interface, and the applications we build connect to it.",
  },
  {
    q: "How is this different from using ChatGPT with uploaded documents?",
    a: "Uploading files to a public assistant sends your data to a third party and helps only within one conversation. A company brain is built around your knowledge permanently, understands your terminology and conventions, runs privately on your infrastructure, and powers automated processes rather than isolated answers.",
  },
  {
    q: "Do you fine-tune a model or connect it to our documents?",
    a: "Usually both. Retrieval connects the model to your current documents and records so answers reflect the latest information and cite their source. Fine-tuning teaches it your terminology, formats and judgement where that adds accuracy. We decide per use case, based on evaluation results.",
  },
  {
    q: "What does the first stage include?",
    a: "The first stage covers one function: discovery with every team in it, up to three data sources, a private model in production, an evaluation against at least 100 real questions, one process automated end to end, a live management dashboard, training, and 30 days of hands-on support after launch. It is part of the annual retainer.",
  },
  {
    q: "What does it cost?",
    a: "One annual retainer, priced by team size: ₹10 lakh a year for up to 50 people, plus ₹5,000 a year for each person above 50. A 100-person company pays ₹12.5 lakh a year. It covers setting up and training the brain, the tools your team needs around it, such as a CRM or your website, and maintenance. Server costs and finance tools are not included: you keep Tally or whatever you use for accounts.",
  },
  {
    q: "What is Heili?",
    a: "Heili, powered by TBC, is our company brain. The name is Icelandic for brain. It comes in four models, from the simplest to the most advanced: Heili Medulla, available now, then Heili Cerebellum, Heili Thalamus and Heili Amygdala, which follow.",
  },
  {
    q: "Does the brain watch my employees?",
    a: "No. It watches the business: dues, deadlines, approvals and figures that look wrong. Any later link to device or security logs is set up with your IT team, a written policy and clear notice to your staff.",
  },
  {
    q: "What data formats can you work with?",
    a: "PDF, Word, Excel and PowerPoint files, email archives, Google Drive, SharePoint, Notion and Confluence exports, ERP and Tally data, and database exports. Where knowledge sits elsewhere, we build the connector.",
  },
  {
    q: "What if our documentation is incomplete or out of date?",
    a: "That is common. Identifying gaps is part of the engagement. We close the critical ones with your team before training and record the remainder in the roadmap.",
  },
  {
    q: "How do you control who sees what?",
    a: "Access follows each user's role and the permissions in your source systems, so sales sees sales information and finance sees finance data. Every query is logged.",
  },
  {
    q: "Do we need to buy servers or GPUs?",
    a: "Not necessarily. We size the infrastructure to your data volumes and usage. The model can run on hardware you already own, a server we help you specify, or a private cloud account in your company's name. You own it in every case.",
  },
];

export default function CustomLLMPage() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(serviceSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(faqSchema) }}
      />

      <Breadcrumb trail={[{ href: "/", label: "Home" }, { label: "Heili" }]} />

      <Hero
        accent="blue"
        label={BRAIN_TAGLINE}
        bgWord="HEILI"
        title="Every company deserves its own brain"
        lead={`${LAUNCH_MODEL} learns your business from your own records and answers your team with the source attached. It runs on your server, and you hold the keys.`}
        cta={{ href: "/book-consultation", label: "Book a consultation" }}
        secondary={{ href: "#pricing", label: "See pricing" }}
        aside={<AskDemo />}
      />

      <section
        className="bg-forest py-s6 md:py-s7"
        aria-labelledby="flow-heading"
      >
        <div className="container-tbc">
          <h2
            id="flow-heading"
            className="font-display font-semibold text-[clamp(28px,3.2vw,46px)] text-white leading-[1.04] tracking-[-0.04em] mb-12 max-w-3xl text-balance"
          >
            Your records go in.{" "}
            <span className="text-[#7B95FF]">Answers come out.</span>
          </h2>
          <HeiliFlow model={LAUNCH_MODEL} />
        </div>
      </section>

      {reelsFor(["knowledge", "sources", "approvals", "control"]).length > 0 && (
        <section className="bg-ivory py-s6 md:py-s7" aria-labelledby="reels-heading">
          <div className="container-tbc">
            <div className="max-w-2xl mb-10">
              <h2 id="reels-heading" className="font-display font-semibold text-[clamp(28px,3vw,42px)] text-ink leading-[1.06] tracking-[-0.035em] mb-4 text-balance">
                See it work, <span className="headline-muted">in 15 seconds each</span>
              </h2>
              <p className="text-body text-mid-grey text-pretty">Four short films on what your team gets from day one.</p>
            </div>
            <ReelRow reels={reelsFor(["knowledge", "sources", "approvals", "control"])} />
          </div>
        </section>
      )}

      <section
        className="bg-white py-s6 md:py-s7"
        aria-labelledby="map-heading"
      >
        <div className="container-tbc grid grid-cols-1 lg:grid-cols-[minmax(0,4fr)_minmax(0,7fr)] gap-10 lg:gap-16 items-center">
          <div>
            <h2
              id="map-heading"
              className="font-display font-semibold text-[clamp(28px,3vw,42px)] text-ink leading-[1.06] tracking-[-0.035em] mb-4 text-balance"
            >
              Where {BRAIN_NAME} sits{" "}
              <span className="headline-muted">in your company</span>
            </h2>
            <p className="text-body text-mid-grey text-pretty">
              Every team asks the same brain. Each person sees only their part.
            </p>
          </div>
          <CompanyMap model={BRAIN_NAME} />
        </div>
      </section>

      <section
        className="bg-ivory py-s6 md:py-s7"
        aria-labelledby="gets-heading"
      >
        <div className="container-tbc">
          <h2
            id="gets-heading"
            className="font-display font-semibold text-[clamp(28px,3vw,42px)] text-ink leading-[1.06] tracking-[-0.035em] mb-10 max-w-3xl text-balance"
          >
            What your team gets
          </h2>
          <IconGrid
            items={[
              {
                icon: "search",
                title: "Answers with the source",
                text: "Ask in plain words, get the document behind the answer.",
              },
              {
                icon: "approve",
                title: "Approvals routed",
                text: "Quotes, purchases and leave go to the right person.",
              },
              {
                icon: "eye",
                title: "One view for the owner",
                text: "Every question asked and every approval given.",
              },
              {
                icon: "lock",
                title: "Access by role",
                text: "Sales sees sales. Finance sees finance.",
              },
              {
                icon: "server",
                title: "On your own server",
                text: "Your data never trains anyone else's AI.",
              },
              {
                icon: "retrain",
                title: "Keeps learning",
                text: "Retrained as your business changes.",
              },
            ]}
          />
        </div>
      </section>

      <BrainRoadmap tone="white" />

      <section
        className="bg-forest py-s6 md:py-s7"
        aria-labelledby="steps-heading"
      >
        <div className="container-tbc">
          <h2
            id="steps-heading"
            className="font-display font-semibold text-[clamp(28px,3vw,42px)] text-white leading-[1.06] tracking-[-0.035em] mb-12 max-w-3xl text-balance"
          >
            Live in six to eight weeks
          </h2>
          <StepRail
            dark
            steps={[
              {
                icon: "users",
                title: "Talk to every team",
                text: "From the MD to the interns",
                when: "Week 1",
              },
              {
                icon: "database",
                title: "Connect your data",
                text: "Cleaned, with access set by role",
                when: "Weeks 2 to 3",
              },
              {
                icon: "spark",
                title: "Train and test",
                text: "Checked on 100+ real questions",
                when: "Weeks 4 to 6",
              },
              {
                icon: "rocket",
                title: "Go live",
                text: "With 30 days of hands-on support",
                when: "Weeks 6 to 8",
              },
            ]}
          />
        </div>
      </section>

      <section
        className="bg-white py-s6 md:py-s7"
        aria-labelledby="apps-heading"
      >
        <div className="container-tbc">
          <h2
            id="apps-heading"
            className="font-display font-semibold text-[clamp(28px,3vw,42px)] text-ink leading-[1.06] tracking-[-0.035em] mb-3 max-w-3xl text-balance"
          >
            Tools built on the same brain
          </h2>
          <p className="text-body text-mid-grey text-pretty mb-10 max-w-2xl">
            Your CRM, website and internal apps come with the retainer. These
            are already running.
          </p>
          <ColourTiles cols={4} tiles={apps} />
        </div>
      </section>

      <RetainerPricing tone="ivory" />

      <section
        className="bg-white py-s6 md:py-s7"
        aria-labelledby="who-heading"
      >
        <div className="container-tbc">
          <h2
            id="who-heading"
            className="font-display font-semibold text-[clamp(28px,3vw,42px)] text-ink leading-[1.06] tracking-[-0.035em] mb-10 max-w-3xl text-balance"
          >
            Built for any company{" "}
            <span className="headline-muted">that runs on records</span>
          </h2>
          <IndustryRow />
        </div>
      </section>

      <Faqs faqs={faqs} tone="ivory" />


      <CtaBand
        title="See what Heili could do for your business"
        text="A 30-minute call. If it isn't the right fit, we'll say so."
        cta={{ href: "/book-consultation", label: "Book a consultation" }}
      />
    </>
  );
}
