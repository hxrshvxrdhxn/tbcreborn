import type { Metadata } from "next";
import Link from "next/link";
import HeroLines from "@/components/HeroLines";
import YouTubeLite from "@/components/YouTubeLite";
import LlmFlowDiagram from "@/components/LlmFlowDiagram";

const TITLE = "Your Company Brain: A Private AI Model Trained on Your Data | Turbo Bytes Consulting";
const DESCRIPTION =
  "We train a private AI model on your company's own data and deploy it on your premises or private cloud. It becomes your company brain for decisions, forecasts, dashboards, reports and automated processes. You own all of it.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: "/" },
  openGraph: {
    title: { absolute: TITLE },
    description: DESCRIPTION,
    url: "https://turbobytesconsulting.com",
    images: [{ url: "/img/og-default.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image" as const,
    title: { absolute: TITLE },
    description: DESCRIPTION,
  },
};

const faqs = [
  {
    question: "What is a company brain?",
    answer:
      "A company brain is a private AI model trained on your organisation's own documents, records and operating history, and deployed on your servers or a private cloud account in your name. It answers questions with the source attached, supports decisions, produces forecasts, dashboards and reports, and runs automated processes. Unlike public AI tools, it understands how your business works and remains entirely under your control.",
  },
  {
    question: "Where does the model run, and is our data safe?",
    answer:
      "The model runs on your own premises or in a private cloud account registered to your company. Your data never leaves your control and is never used to train a public model or a model for another client. Access follows each user's role, every query is logged, and you can export or delete everything at any time.",
  },
  {
    question: "What data do we need to start?",
    answer:
      "The data your teams already work with: shared drives, manuals and SOPs, emails, spreadsheets, ERP or Tally exports, past proposals and transaction history. We work with every team, from the MD to the interns, to identify where the valuable knowledge sits, then clean and structure it before any training begins.",
  },
  {
    question: "How does an engagement start?",
    answer:
      "With a fixed-scope pilot covering one function: its data, a private model in production, one priority process automated end to end and a live management dashboard, typically delivered in six to eight weeks. The pilot is fixed-price, quoted after a scoping call. Once it has proved its value, we extend the brain to further teams and processes.",
  },
  {
    question: "Do we need to buy servers or GPUs?",
    answer:
      "Not necessarily. We size the infrastructure to your data volumes and usage. The model can run on hardware you already own, a server we help you specify, or a private cloud account in your company's name. You own it in every case.",
  },
  {
    question: "What happens after deployment?",
    answer:
      "We remain accountable for it. We monitor accuracy and outcomes, retrain the model as your business changes, automate further processes and support your teams, so the brain becomes more valuable every quarter.",
  },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: { "@type": "Answer", text: faq.answer },
  })),
};

export const revalidate = 300;

const TEAMS = [
  { team: "Decision support", text: "Ask a business question and receive an answer grounded in your own records, with the evidence attached." },
  { team: "Forecasting and prediction", text: "Anticipate demand, cash flow, delays and risk from your operating history before they affect the business." },
  { team: "Dashboards and reporting", text: "Live dashboards and weekly management reports produced automatically, every figure traceable to its source." },
  { team: "Process automation", text: "Quotations, order follow-ups, approvals and reconciliations run end to end, with people reviewing exceptions." },
  { team: "Institutional knowledge", text: "Procedures, specifications and past decisions available to every employee, so expertise no longer sits with a few people." },
  { team: "Ready-made applications", text: "Pre-built applications for proposals, orders, quality and service that run on the same brain and deploy in weeks." },
];

const TRUST = [
  { title: "On your premises", text: "Deployed on servers you own, or a private cloud account registered to your company." },
  { title: "No external training", text: "Your data is never used to train public models or models for other clients." },
  { title: "Traceable by design", text: "Every answer cites its source record, and access follows each user's role." },
  { title: "Full ownership", text: "You own the model, the code and the data. Export or delete everything at any time." },
];

const STEPS = [
  { step: "01", title: "Understand every function", text: "We work with every team, from the MD to the interns, to map where knowledge sits and where work stalls." },
  { step: "02", title: "Prepare your data", text: "Consolidate, clean and structure documents, records and operating history." },
  { step: "03", title: "Train the model", text: "Train a private model on your data and validate it against real business questions." },
  { step: "04", title: "Automate and integrate", text: "Connect the brain to your systems, automate priority processes and deploy the applications each team needs." },
  { step: "05", title: "Operate and improve", text: "Monitor accuracy and outcomes, retrain as the business changes and extend to further processes." },
];

const ALSO = [
  { href: "/services/business-automation", title: "Process automation", text: "Eliminate manual entry and hand-offs between teams and systems." },
  { href: "/services/custom-software-development", title: "Custom software", text: "Bespoke software engineered in-house around your operating model." },
  { href: "/services/aeo-seo-geo", title: "AEO, SEO & GEO", text: "Visibility in Google and citation in ChatGPT, Gemini and Perplexity answers." },
  { href: "/digital-transformation", title: "Digital transformation", text: "End-to-end modernisation, from diagnosis to systems in production and trained teams." },
];

const heroVideoSchema = {
  "@context": "https://schema.org",
  "@type": "VideoObject",
  name: "Turbo Bytes Consulting: we build the brain behind your business",
  description:
    "What TBC does in 30 seconds: a private AI model trained on your company data, the company brain, with automation and tools built around it.",
  thumbnailUrl: "https://turbobytesconsulting.com/videos/tbc-what-we-do-poster.jpg",
  uploadDate: "2026-12-02",
  duration: "PT31S",
  contentUrl: "https://www.youtube.com/watch?v=JSyYLWjX9D4",
  embedUrl: "https://www.youtube-nocookie.com/embed/JSyYLWjX9D4",
  publisher: { "@id": "https://turbobytesconsulting.com/#organization" },
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(heroVideoSchema) }}
      />

      {/* ── 1. HERO (Layout & animation unchanged) ── */}
      <section className="relative bg-forest overflow-hidden flex flex-col md:flex-row min-h-[600px]">
        <HeroLines />

        <div className="container-tbc py-s5 md:py-s7 relative z-10 flex-1 flex flex-col justify-center order-first">
          <div className="max-w-[620px]">
            <hr className="gold-rule mb-8 hero-1" />
            <h1 className="font-display font-bold text-white text-[clamp(32px,8vw,52px)] leading-[1.1] tracking-[-0.5px] mb-6 hero-2 text-balance">
              The intelligence layer your business has been missing.
            </h1>
            <p className="font-sans text-[18px] text-mid-grey leading-relaxed mb-10 hero-3 text-pretty">
              We train a private AI model on your company&apos;s own data and deploy it
              on your premises. It becomes your company brain, supporting decisions,
              forecasts, reporting and automated processes across every team.
            </p>
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 hero-4">
              <Link href="/book-consultation" prefetch={false} className="btn-primary min-h-[48px] px-8 text-center flex items-center justify-center text-[16px] shadow-sm">
                Book a consultation
              </Link>
              <Link href="/services/custom-llm" prefetch={false} className="inline-flex items-center justify-center min-h-[48px] px-6 text-[15px] font-display font-semibold text-white/90 hover:text-white transition-colors gap-2">
                How the company brain works <span aria-hidden="true">&rarr;</span>
              </Link>
            </div>
          </div>
        </div>

        <div className="container-tbc md:pl-0 pb-s5 md:py-s7 relative z-10 flex-1 flex items-center">
          <figure className="w-full max-w-[600px] mx-auto hero-4">
            <YouTubeLite
              id="JSyYLWjX9D4"
              title="Turbo Bytes Consulting: we build the brain behind your business"
              poster="/videos/tbc-what-we-do-poster.jpg"
            />
            <figcaption className="mt-3 text-[13px] text-white/70 font-sans">
              What we do, in 30 seconds
            </figcaption>
          </figure>
        </div>
      </section>

      {/* ── 1b. GENERAL AI VS YOUR OWN ── */}
      <section className="bg-white pt-s6 md:pt-s7 pb-2" aria-labelledby="why-own-heading">
        <div className="container-tbc">
          <div className="max-w-2xl mb-8">
            <hr className="gold-rule mb-4" />
            <h2 id="why-own-heading" className="font-display font-bold text-[clamp(26px,2.5vw,34px)] text-ink leading-[1.2] mb-3 text-balance">
              Public AI knows the internet. Your business runs on what only you know.
            </h2>
            <p className="text-body text-mid-grey text-pretty">
              General-purpose assistants give every company the same answers and require your data to leave your control. Lasting advantage comes from a model that has learned how your organisation operates.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="rounded-[8px] border border-light-grey bg-ivory p-6">
              <h3 className="font-display font-bold text-[17px] text-ink mb-3">General-purpose AI tools</h3>
              <ul className="space-y-2 text-[14px] text-mid-grey leading-relaxed list-disc pl-5">
                <li>No knowledge of your products, pricing, customers or procedures</li>
                <li>Company data is pasted into a third-party service</li>
                <li>Answers cannot be traced to a verifiable source</li>
                <li>The same capability every competitor already has</li>
              </ul>
            </div>
            <div className="rounded-[8px] border border-forest bg-forest p-6">
              <h3 className="font-display font-bold text-[17px] text-white mb-3">Your company brain</h3>
              <ul className="space-y-2 text-[14px] text-white/85 leading-relaxed list-disc pl-5">
                <li>Trained on your documents, records and operating history</li>
                <li>Deployed on your premises or private cloud; data never leaves</li>
                <li>Every answer and figure traceable to its source record</li>
                <li>Owned by you, and improving as your business evolves</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ── 2. DATA TO BRAIN ── */}
      <section id="how-it-works" className="bg-white py-s6 md:py-s7 border-b border-light-grey scroll-mt-24" aria-labelledby="llm-heading">
        <div className="container-tbc">
          <div className="max-w-2xl mb-8">
            <hr className="gold-rule mb-4" />
            <h2 id="llm-heading" className="font-display font-bold text-[clamp(26px,2.5vw,34px)] text-ink leading-[1.2] mb-3 text-balance">
              From company data to company brain.
            </h2>
            <p className="text-body text-mid-grey text-pretty">
              A private model trained on your records, connected to your systems and put to work on decisions and processes.
            </p>
          </div>

          <LlmFlowDiagram />
        </div>
      </section>

      {/* ── 3. WHAT IT DOES FOR EACH TEAM ── */}
      <section className="bg-ivory py-s6 md:py-s7 border-b border-light-grey" aria-labelledby="teams-heading">
        <div className="container-tbc">
          <div className="max-w-2xl mb-8">
            <hr className="gold-rule mb-4" />
            <h2 id="teams-heading" className="font-display font-bold text-[clamp(26px,2.5vw,34px)] text-ink leading-[1.2] mb-3 text-balance">
              What the brain delivers.
            </h2>
            <p className="text-body text-mid-grey text-pretty">
              One model that understands your business, available to every function under role-based access.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {TEAMS.map((t) => (
              <div key={t.team} className="bg-white border border-light-grey rounded-[8px] p-5">
                <h3 className="font-display font-bold text-[17px] text-ink mb-1.5">{t.team}</h3>
                <p className="text-[14px] text-mid-grey leading-relaxed">{t.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 4. YOUR DATA STAYS YOURS ── */}
      <section className="bg-forest py-s6 md:py-s7" aria-labelledby="trust-heading">
        <div className="container-tbc">
          <div className="max-w-2xl mb-8">
            <hr className="gold-rule mb-4" />
            <h2 id="trust-heading" className="font-display font-bold text-[clamp(26px,2.5vw,34px)] text-white leading-[1.2] mb-3 text-balance">
              Your data never leaves your control.
            </h2>
            <p className="text-body text-white/80 text-pretty">
              A private model only has value if it remains private. Every deployment follows these principles.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {TRUST.map((t) => (
              <div key={t.title} className="rounded-[8px] border border-white/20 bg-white/5 p-5">
                <h3 className="font-display font-bold text-[16px] text-white mb-1.5">{t.title}</h3>
                <p className="text-[14px] text-white/75 leading-relaxed">{t.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 5. TOOLS WE BUILD ON TOP ── */}
      <section className="bg-white py-s6 md:py-s7 border-b border-light-grey" aria-labelledby="tools-heading">
        <div className="container-tbc">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div className="max-w-2xl">
              <hr className="gold-rule mb-4" />
              <h2 id="tools-heading" className="font-display font-bold text-[clamp(26px,2.5vw,34px)] text-ink leading-[1.2] mb-3 text-balance">
                Ready-made applications on the same brain.
              </h2>
              <p className="text-body text-mid-grey text-pretty">
                Alongside the processes we automate for you, we offer pre-built applications that run on your company brain and deploy in weeks. Several are already in production.
              </p>
            </div>
            <Link prefetch={false} href="/products" className="text-[15px] font-semibold text-royal hover:underline shrink-0">
              View all applications &rarr;
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-ivory border border-light-grey rounded-[8px] p-5 flex flex-col justify-between">
              <div>
                <div className="mb-4 aspect-video rounded overflow-hidden bg-white border border-light-grey">
                  <YouTubeLite id="a2w512JHBOk" title="Distil: from client enquiry to full proposal" />
                </div>
                <h3 className="font-display font-bold text-[18px] text-ink mb-1">Distil</h3>
                <p className="text-[14px] text-mid-grey leading-relaxed mb-4">
                  Converts a client enquiry into a complete techno-commercial proposal from your approved sections and rates, with engineering review on every output.
                </p>
              </div>
              <Link prefetch={false} href="/products/distil" className="text-[14px] font-semibold text-royal hover:underline">
                Explore Distil &rarr;
              </Link>
            </div>

            <div className="bg-ivory border border-light-grey rounded-[8px] p-5 flex flex-col justify-between">
              <div>
                <div className="mb-4 aspect-video rounded overflow-hidden bg-white border border-light-grey flex items-center justify-center">
                  <div className="w-[120px]">
                    <YouTubeLite id="AVOYy42CqBk" title="Vantage: every answer, with the page it came from" isShort={true} />
                  </div>
                </div>
                <h3 className="font-display font-bold text-[18px] text-ink mb-1">Vantage</h3>
                <p className="text-[14px] text-mid-grey leading-relaxed mb-4">
                  Answers technical questions from your catalogues and manuals, citing the exact page behind each answer.
                </p>
              </div>
              <Link prefetch={false} href="/products/vantage" className="text-[14px] font-semibold text-royal hover:underline">
                Explore Vantage &rarr;
              </Link>
            </div>

            <div className="bg-ivory border border-light-grey rounded-[8px] p-5 flex flex-col justify-between">
              <div>
                <div className="mb-4 aspect-video rounded overflow-hidden bg-forest flex items-center justify-center p-4 border border-light-grey">
                  <svg viewBox="0 0 280 150" className="w-full h-full text-white" aria-hidden="true">
                    {/* Central Meridian Hub */}
                    <circle cx="140" cy="75" r="32" fill="#0C3D2A" stroke="#A7EBC8" strokeWidth="2" />
                    <text x="140" y="72" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="bold">Meridian</text>
                    <text x="140" y="85" textAnchor="middle" fill="#A7EBC8" fontSize="8">Core Brain</text>
                    
                    {/* Orbiting nodes */}
                    {/* Orders (Cadence) */}
                    <circle cx="45" cy="45" r="22" fill="#08231A" stroke="rgba(255,255,255,0.25)" strokeWidth="1.5" />
                    <text x="45" y="44" textAnchor="middle" fill="#FFFFFF" fontSize="8" fontWeight="600">Orders</text>
                    <text x="45" y="53" textAnchor="middle" fill="#A7EBC8" fontSize="7">Cadence</text>
                    <line x1="67" y1="52" x2="110" y2="67" stroke="#A7EBC8" strokeWidth="1" strokeDasharray="3 3" />
                    
                    {/* QA Certs (Assay) */}
                    <circle cx="235" cy="45" r="22" fill="#08231A" stroke="rgba(255,255,255,0.25)" strokeWidth="1.5" />
                    <text x="235" y="44" textAnchor="middle" fill="#FFFFFF" fontSize="8" fontWeight="600">Lab QA</text>
                    <text x="235" y="53" textAnchor="middle" fill="#A7EBC8" fontSize="7">Assay</text>
                    <line x1="213" y1="52" x2="170" y2="67" stroke="#A7EBC8" strokeWidth="1" strokeDasharray="3 3" />
                    
                    {/* Service (Steward) */}
                    <circle cx="140" cy="132" r="16" fill="#08231A" stroke="rgba(255,255,255,0.25)" strokeWidth="1.5" />
                    <text x="140" y="135" textAnchor="middle" fill="#A7EBC8" fontSize="7">Steward</text>
                    <line x1="140" y1="107" x2="140" y2="116" stroke="#A7EBC8" strokeWidth="1" strokeDasharray="3 3" />
                  </svg>
                </div>
                <h3 className="font-display font-bold text-[18px] text-ink mb-1">Meridian</h3>
                <p className="text-[14px] text-mid-grey leading-relaxed mb-4">
                  A single platform where orders, quality and service share one private company brain.
                </p>
              </div>
              <Link prefetch={false} href="/products/meridian" className="text-[14px] font-semibold text-royal hover:underline">
                Explore Meridian &rarr;
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── 6. HOW WE WORK ── */}
      <section className="bg-ivory py-s6 md:py-s7 border-b border-light-grey" aria-labelledby="how-we-work-heading">
        <div className="container-tbc">
          <div className="max-w-2xl mb-8">
            <hr className="gold-rule mb-4" />
            <h2 id="how-we-work-heading" className="font-display font-bold text-[clamp(26px,2.5vw,34px)] text-ink leading-[1.2] mb-3 text-balance">
              Our engagement model.
            </h2>
            <p className="text-body text-mid-grey text-pretty">
              Five stages from the first conversation to a company brain in daily use.
            </p>
          </div>

          <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {STEPS.map((s) => (
              <li key={s.step} className="bg-white border border-light-grey rounded-[8px] p-4 flex flex-col">
                <span className="font-mono text-[13px] font-bold text-forest bg-forest/10 px-2 py-0.5 rounded self-start mb-3">{s.step}</span>
                <h3 className="font-display font-bold text-[16px] text-ink mb-1.5">{s.title}</h3>
                <p className="text-[13px] text-mid-grey leading-relaxed">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ── 7. ALSO FROM TBC ── */}
      <section className="bg-white py-s6 md:py-s7 border-b border-light-grey" aria-labelledby="also-heading">
        <div className="container-tbc">
          <div className="max-w-2xl mb-8">
            <hr className="gold-rule mb-4" />
            <h2 id="also-heading" className="font-display font-bold text-[clamp(26px,2.5vw,34px)] text-ink leading-[1.2] mb-3 text-balance">
              Additional services.
            </h2>
            <p className="text-body text-mid-grey text-pretty">
              The same team supports the rest of your technology estate.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {ALSO.map((a) => (
              <Link
                key={a.href}
                href={a.href}
                prefetch={false}
                className="group bg-ivory border border-light-grey rounded-[8px] p-5 hover:border-forest/40 hover:shadow-card transition-all flex flex-col justify-between"
              >
                <div>
                  <h3 className="font-display font-bold text-[17px] text-ink mb-1.5">{a.title}</h3>
                  <p className="text-[14px] text-mid-grey leading-relaxed">{a.text}</p>
                </div>
                <span className="text-[13px] font-semibold text-royal mt-5 inline-flex items-center gap-1 group-hover:translate-x-0.5 transition-transform">
                  Learn more &rarr;
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── 8. FAQS ── */}
      <section className="bg-ivory py-s6 md:py-s7 border-b border-light-grey" aria-labelledby="home-faq-heading">
        <div className="container-tbc max-w-4xl">
          <div className="mb-8">
            <hr className="gold-rule mb-4" />
            <h2 id="home-faq-heading" className="font-display font-bold text-[clamp(24px,2.5vw,32px)] text-ink leading-[1.2] mb-2">
              Frequently asked questions.
            </h2>
          </div>
          <div className="space-y-4">
            {faqs.map((f, i) => (
              <details key={i} className="group bg-white border border-light-grey rounded-[8px] p-5 open:shadow-card transition-all">
                <summary className="font-display font-bold text-[16px] text-ink cursor-pointer list-none flex items-center justify-between gap-4">
                  <span>{f.question}</span>
                  <span className="text-mid-grey text-[18px] transition-transform group-open:rotate-45" aria-hidden="true">+</span>
                </summary>
                <p className="text-mid-grey leading-relaxed mt-3 pt-3 border-t border-light-grey text-pretty text-[14px]">
                  {f.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ── 9. CTA BAND ── */}
      <section className="bg-royal py-s7 text-center">
        <div className="container-tbc">
          <hr className="gold-rule gold-rule--center mb-6" />
          <h2 className="font-display font-bold text-[clamp(24px,3vw,36px)] text-white leading-[1.2] mb-3 text-balance">
            See what a company brain could do for your business.
          </h2>
          <p className="text-body text-white/80 mb-8 text-pretty max-w-2xl mx-auto">
            Book a 30-minute consultation. We will review where your organisation&apos;s knowledge sits and outline what a private model could deliver in a first pilot.
          </p>
          <div className="flex flex-col items-center justify-center gap-3">
            <Link prefetch={false} href="/book-consultation" className="btn-gold min-h-[48px] px-10 text-[16px]">
              Book a consultation
            </Link>
            <Link prefetch={false} href="/free-ai-visibility-check" className="text-white/80 hover:text-white text-[14px] underline underline-offset-4 transition-colors">
              Or request a free AI visibility check &rarr;
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
