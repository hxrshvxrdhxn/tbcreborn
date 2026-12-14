import type { Metadata } from "next";
import Link from "next/link";
import ServiceFooter from "@/components/ServiceFooter";
import ProcessTimeline from "@/components/ProcessTimeline";
import SectionInk from "@/components/SectionInk";
import CallProcess from "@/components/CallProcess";

const TITLE = "Company Brain: Private AI Model Training on Your Company Data | Turbo Bytes Consulting";
const DESCRIPTION =
  "We train a private AI model on your company's data and deploy it on your premises. It becomes your company brain for decision support, forecasting, dashboards, reporting and process automation, with ready-made applications on top.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: "/services/custom-llm" },
  openGraph: {
    title: { absolute: TITLE },
    description: DESCRIPTION,
    url: "https://turbobytesconsulting.com/services/custom-llm",
    images: [{ url: "/img/og-default.png", width: 1200, height: 630 }],
  },
  twitter: { card: "summary_large_image" as const, title: { absolute: TITLE }, description: DESCRIPTION },
};

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Company brain: private AI model trained on your company data",
  serviceType: "Private AI model training, on-premise deployment and process automation",
  provider: { "@id": "https://turbobytesconsulting.com/#organization" },
  url: "https://turbobytesconsulting.com/services/custom-llm",
  areaServed: "Worldwide",
  description:
    "A private AI model trained on one company's own data and deployed on its premises or private cloud. It acts as the company brain for decision support, forecasting, dashboards, reporting and automated processes. The company owns the model, the code and the data.",
};

const problems = [
  {
    title: "Knowledge concentrated in a few people",
    description:
      "Critical answers sit with a handful of senior colleagues or in documents few people can find. When those people are unavailable or leave, the business slows.",
  },
  {
    title: "Decisions made without the full picture",
    description:
      "Sales, operations and finance data sit in separate systems and spreadsheets, so management decisions rely on partial, delayed or manually compiled information.",
  },
  {
    title: "Reporting consumes skilled time",
    description:
      "Weekly reports and dashboards are assembled by hand from several sources. The effort is high, the figures arrive late and they are difficult to verify.",
  },
  {
    title: "Routine processes depend on manual effort",
    description:
      "Quotations, follow-ups, reconciliations and approvals pass through inboxes and spreadsheets, creating delays, inconsistencies and avoidable errors.",
  },
];

const agents = [
  { title: "Proposals and quotations", text: "Drafts techno-commercial proposals from your approved sections, past bids and current rates.", href: "/products/distil", product: "Distil" },
  { title: "Technical answers", text: "Answers product and specification questions from your catalogues and manuals, citing the page.", href: "/products/vantage", product: "Vantage" },
  { title: "Order management", text: "Tracks every order from confirmation to dispatch and flags risk to a promised date before it slips.", href: "/products/cadence", product: "Cadence" },
  { title: "Quality and compliance", text: "Checks results against specifications and assembles audit evidence on request.", href: "/products/assay", product: "Assay" },
  { title: "Service and renewals", text: "Maintains your installed base and flags renewals, service visits and spares before they fall due.", href: "/products/steward", product: "Steward" },
  { title: "The integrated platform", text: "All applications share one private company brain, so every function works from the same knowledge.", href: "/products/meridian", product: "Meridian" },
];

const pilot = [
  { title: "Discovery and success measures", text: "Structured sessions with every team in the chosen function, a process map, and success measures agreed in writing before build begins." },
  { title: "Data foundation", text: "Up to three data sources connected, cleaned and indexed (for example documents, ERP or Tally, and email) with role-based access." },
  { title: "Private model in production", text: "A model trained and grounded on your data, deployed on your server or private cloud, with source citations on every answer." },
  { title: "Independent evaluation", text: "A test set of at least 100 real business questions built with your team. Accuracy is measured and reported before go-live." },
  { title: "One process automated end to end", text: "A priority process such as quotation drafting, order follow-up or report preparation, running with people reviewing exceptions." },
  { title: "A live management dashboard", text: "Key figures for the function produced automatically from live data, each traceable to its source record." },
  { title: "Training and handover", text: "Training for users and administrators, full documentation, and source code and model weights handed to you." },
  { title: "30 days of post-launch support", text: "Hands-on support after go-live, an outcomes review against the agreed measures, and a roadmap for the next processes." },
];

const includedFeatures = [
  {
    title: "Gathering your knowledge",
    icon: (
      <svg className="w-6 h-6 text-gold" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21V9.75M20.716 14.253A8.99 8.99 0 0021 12V3m0 0l-3 3m3-3l-3-3M3.284 14.253A8.99 8.99 0 013 12V3m0 0l3 3m-3-3L3 0" />
      </svg>
    ),
    items: [
      "Complete audit of your organisation's existing knowledge assets",
      "Structured ingestion of SOPs, policies, product docs, contracts, & history",
      "Data cleaning, deduplication, and categorisation before model training",
      "Custom taxonomy built to match how your organisation communicates",
      "Ongoing ingestion pipeline so new documents are absorbed automatically",
    ],
  },
  {
    title: "Training and running your model",
    icon: (
      <svg className="w-6 h-6 text-gold" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 17.25v1.007a3 3 0 01-.879 2.122L7.5 21h9l-.621-.621A3 3 0 0115 18.257V17.25m6-12V15a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 15V5.25m18 0A2.25 2.25 0 0018.75 3H5.25A2.25 2.25 0 003 5.25m18 0V12a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 12V5.25" />
      </svg>
    ),
    items: [
      "Private model designed, trained and fine-tuned on your knowledge base",
      "Runs on a server you own or a private cloud account in your name",
      "Choice of deployment: fully air-gapped on-premise, private cloud, or hybrid",
      "Model size selected based on infrastructure constraints & query complexity",
      "Natural language interface with source citations included in every response",
    ],
  },
  {
    title: "Access for every team",
    icon: (
      <svg className="w-6 h-6 text-gold" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M13.187 13.404l-1.807-1.807m0 0a3.375 3.375 0 10-4.773-4.773 3.375 3.375 0 004.774 4.774zM21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    items: [
      "Web-based query interface accessible from any internal device or browser",
      "API access for integration with CRM, ERP, Slack, Teams, or intranet platforms",
      "Access by role: each team sees only what it should",
      "Audit log of all queries to identify common questions and knowledge gaps",
      "Optional customer-facing assistant, answering only from your published product information",
    ],
  },
  {
    title: "Usage and quality reporting",
    icon: (
      <svg className="w-6 h-6 text-gold" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z" />
      </svg>
    ),
    items: [
      "Usage dashboard showing who asks what, and how often answers are used",
      "Weekly usage reports displaying most queried topics and unanswered questions",
      "Quarterly knowledge health reviews to locate outdated or conflicting data",
      "Escalation flagging for queries falling outside current model training scope",
    ],
  },
  {
    title: "Ongoing improvement",
    icon: (
      <svg className="w-6 h-6 text-gold" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m.94 3.198l.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0112 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 016 18.719m12 0a5.971 5.971 0 00-.941-3.197m0 0A5.995 5.995 0 0012 12.75a5.995 5.995 0 00-5.058 2.772m0 0a3 3 0 00-4.681 2.72 8.986 8.986 0 003.74.477m.94-3.197a5.971 5.971 0 00-.94 3.197M15 6.75a3 3 0 11-6 0 3 3 0 016 0zm6 3a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0zm-13.5 0a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z" />
      </svg>
    ),
    items: [
      "Model updates and iterative fine-tuning as your organisation evolves",
      "Continuous data expansion to absorb new documents, specifications, and SOPs",
      "Ongoing model performance monitoring and response accuracy benchmarking",
      "One named contact at TBC for technical and strategic support",
    ],
  },
];

const timelineSteps = [
  { number: "01", caption: "Understand", title: "Every function", description: "We work with every team, from the MD to the interns, to map where knowledge sits and where work stalls." },
  { number: "02", caption: "Prepare", title: "Your data", description: "Consolidate, clean and structure documents, records and operating history, and close the critical gaps with your team." },
  { number: "03", caption: "Pilot", title: "One function first", description: "Train the model on one function's data, automate a priority process and validate the results against agreed measures." },
  { number: "04", caption: "Extend", title: "Across the business", description: "Add functions, data sources and processes, and deploy the applications each team needs." },
  { number: "05", caption: "Operate", title: "And improve", description: "Monitor accuracy and outcomes, retrain as the business changes and extend the brain quarter by quarter." },
];

const targetAudience = [
  { subtitle: "10 to 500 employees", title: "Founder-led and family businesses", description: "Where critical knowledge and decisions still depend on a small number of people." },
  { subtitle: "Law, accounting and consulting", title: "Professional services firms", description: "Where expertise, regulation and precedent are the product and must be found instantly." },
  { subtitle: "Specifications and procedures", title: "Manufacturers and distributors", description: "Where specifications, compliance records and operating procedures are extensive and critical." },
  { subtitle: "Scaling operations", title: "Fast-growing companies", description: "Where headcount is rising and every new employee needs to be productive sooner." },
  { subtitle: "Continuity of knowledge", title: "Succession and transition", description: "Where long-serving people are moving on and their knowledge must remain with the business." },
];

const privacyProps = [
  { title: "Your data remains on your infrastructure", description: "It is not sent to train external models, not used to improve any vendor's product and not stored in a shared environment." },
  { title: "Minimal external dependencies", description: "We build in-house wherever practical, so you are not exposed to a vendor's outages, price changes or product decisions." },
  { title: "Aligned with your governance", description: "Role-based access, a full audit log and complete export or deletion on request support your compliance obligations." },
  { title: "An advantage competitors cannot buy", description: "A model trained on years of your company's knowledge cannot be replicated with a software subscription." },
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
    q: "What does the pilot include, and how is it priced?",
    a: "The pilot covers one function: discovery with every team in it, up to three data sources, a private model in production, an evaluation against at least 100 real questions, one process automated end to end, a live management dashboard, training, and 30 days of post-launch support. It is fixed-price and quoted after a scoping call, once we understand your data and the process to be automated.",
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
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
          }),
        }}
      />

      <nav aria-label="Breadcrumb" className="bg-ivory border-b border-light-grey">
        <div className="container-tbc py-3">
          <ol className="flex items-center gap-2 font-display text-[13px] text-mid-grey">
            <li><Link href="/" className="hover:text-ink transition-colors duration-150">Home</Link></li>
            <li aria-hidden="true" className="text-light-grey select-none">/</li>
            <li><Link href="/services" className="hover:text-ink transition-colors duration-150">Services</Link></li>
            <li aria-hidden="true" className="text-light-grey select-none">/</li>
            <li className="text-ink font-bold">Company brain</li>
          </ol>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative bg-forest overflow-hidden border-b border-light-grey">
        <div className="container-tbc py-s6 md:py-s7 relative z-10 grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] gap-10 lg:gap-14 items-center">
          <div>
            <hr className="gold-rule mb-6" />
            <h1 className="font-display font-bold text-[clamp(32px,4.5vw,52px)] text-white leading-[1.1] tracking-[-0.5px] mb-6 text-balance">
              Your company brain, trained on your own data
            </h1>
            <p className="text-[18px] text-white/80 leading-relaxed max-w-2xl mb-8 text-pretty">
              We train a private AI model on your documents, records and operating history and deploy it on your premises.
              It becomes the brain behind your decisions, forecasts, reporting and automated processes. You own all of it.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/book-consultation" prefetch={false} className="btn-gold min-h-[48px] px-8 text-[16px]">
                Book a consultation
              </Link>
              <Link href="#pilot" prefetch={false} className="btn-ghost-white min-h-[48px]">
                See the pilot scope
              </Link>
            </div>
          </div>

          {/* What using it looks like: one question, one answer, the source underneath. Illustrative, sample data. */}
          <figure className="bg-white rounded-[10px] p-5 md:p-6 text-ink shadow-lg">
            <figcaption className="text-[12px] font-semibold uppercase tracking-wide text-mid-grey mb-4">
              Example, on sample data
            </figcaption>
            <p className="text-[13px] font-semibold text-mid-grey mb-1">Sales engineer asks</p>
            <p className="font-display font-semibold text-[16px] leading-snug mb-4">
              Which gasket material did we approve for the high-temperature valves we quoted last year?
            </p>
            <p className="text-[13px] font-semibold text-mid-grey mb-1">Company brain answers</p>
            <p className="text-[15px] leading-relaxed mb-4">
              Graphite with a stainless steel insert. The design team switched from PTFE after the pressure test failed at the higher temperature.
            </p>
            <p className="text-[13px] text-mid-grey border-t border-light-grey pt-3">
              Source: Design review notes, page 4, and test report attached to the same job
            </p>
          </figure>
        </div>
      </section>

      {/* Pilot */}
      <section id="pilot" className="bg-white py-s6 md:py-s7 border-b border-light-grey scroll-mt-24">
        <div className="container-tbc">
          <div className="max-w-2xl mb-8">
            <hr className="gold-rule mb-4" />
            <h2 className="font-display font-bold text-[clamp(26px,3vw,34px)] text-ink leading-[1.2] mb-3 text-balance">What a first pilot includes</h2>
            <p className="text-[16px] text-mid-grey leading-relaxed">
              Every engagement starts with one function and one measurable outcome, delivered in six to eight weeks at a fixed price
              agreed after a scoping call. You keep everything we build.
            </p>
          </div>
          <dl className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-6 max-w-5xl">
            {pilot.map((p) => (
              <div key={p.title} className="border-t border-light-grey pt-4">
                <dt className="font-display font-semibold text-[17px] text-ink mb-1">{p.title}</dt>
                <dd className="text-[15px] text-mid-grey leading-relaxed">{p.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Problems */}
      <section className="bg-ivory py-s6 md:py-s7 border-b border-light-grey">
        <div className="container-tbc">
          <div className="max-w-2xl mb-8">
            <hr className="gold-rule mb-4" />
            <h2 className="font-display font-bold text-[clamp(26px,3vw,34px)] text-ink leading-[1.2] mb-3 text-balance">The problems it addresses</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {problems.map((p) => (
              <div key={p.title} className="bg-white border border-light-grey rounded-[8px] p-6">
                <h3 className="font-display font-bold text-[17px] text-ink leading-snug mb-2">{p.title}</h3>
                <p className="text-[14px] text-mid-grey leading-relaxed">{p.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Agents and tools */}
      <section id="what-we-build" className="bg-white py-s6 md:py-s7 border-b border-light-grey scroll-mt-24">
        <div className="container-tbc">
          <div className="max-w-2xl mb-8">
            <hr className="gold-rule mb-4" />
            <h2 className="font-display font-bold text-[clamp(26px,3vw,34px)] text-ink leading-[1.2] mb-3 text-balance">
              Applications that run on the brain
            </h2>
            <p className="text-body text-mid-grey text-pretty">
              Once the brain is in place, processes can be automated and pre-built applications deployed in weeks. Each of these is already in production.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {agents.map((a) => (
              <Link
                key={a.title}
                href={a.href}
                prefetch={false}
                className="group bg-ivory border border-light-grey rounded-[8px] p-6 hover:border-forest/40 hover:shadow-card transition-all flex flex-col justify-between"
              >
                <div>
                  <h3 className="font-display font-bold text-[17px] text-ink mb-2">{a.title}</h3>
                  <p className="text-[14px] text-mid-grey leading-relaxed">{a.text}</p>
                </div>
                <span className="text-[13px] font-semibold text-royal mt-5 inline-flex items-center gap-1 group-hover:translate-x-0.5 transition-transform">
                  See {a.product} &rarr;
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* What's included */}
      <section className="bg-ivory py-s6 md:py-s7 border-b border-light-grey">
        <div className="container-tbc">
          <div className="max-w-2xl mb-8">
            <hr className="gold-rule mb-4" />
            <h2 className="font-display font-bold text-[clamp(26px,3vw,34px)] text-ink leading-[1.2] mb-3 text-balance">What a full deployment includes</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {includedFeatures.map((feat) => (
              <article key={feat.title} className="bg-white border border-light-grey rounded-[8px] p-6 h-full">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 bg-ivory rounded border border-light-grey">{feat.icon}</div>
                  <h3 className="font-display font-bold text-[17px] text-ink leading-snug">{feat.title}</h3>
                </div>
                <ul className="space-y-2.5">
                  {feat.items.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-[14px] text-mid-grey leading-relaxed">
                      <span className="mt-[8px] flex-shrink-0 w-1.5 h-1.5 rounded-full bg-gold" aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* How we work */}
      <section className="bg-white py-s6 md:py-s7 border-b border-light-grey">
        <div className="container-tbc">
          <div className="max-w-2xl mb-s5">
            <hr className="gold-rule mb-4" />
            <h2 className="font-display font-bold text-[clamp(26px,3vw,34px)] text-ink leading-[1.2] mb-3 text-balance">How we work</h2>
            <p className="text-body text-mid-grey text-pretty">We begin with one function, prove the outcome, then extend across the business.</p>
          </div>
          <ProcessTimeline steps={timelineSteps} />
        </div>
      </section>

      {/* Privacy */}
      <SectionInk>
        <div className="container-tbc">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5">
              <hr className="gold-rule mb-6" />
              <h2 className="font-display font-bold text-[clamp(26px,3.5vw,38px)] text-white leading-[1.15] mb-4 text-balance">Why private matters</h2>
              <p className="text-body text-white/75 leading-relaxed text-pretty">
                The alternative is sending procedures, customer data and pricing to a third-party cloud. For many organisations that is unacceptable, and it never creates an advantage of your own.
              </p>
            </div>
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
              {privacyProps.map((p) => (
                <div key={p.title} className="bg-white/5 border border-white/15 rounded-[8px] p-6 h-full">
                  <h3 className="font-display font-bold text-[15px] text-white leading-snug mb-2">{p.title}</h3>
                  <p className="text-[14px] text-white/70 leading-relaxed">{p.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </SectionInk>

      {/* Who it is for */}
      <section className="bg-white py-s6 md:py-s7 border-b border-light-grey">
        <div className="container-tbc">
          <div className="max-w-2xl mb-8">
            <hr className="gold-rule mb-4" />
            <h2 className="font-display font-bold text-[clamp(26px,3vw,34px)] text-ink leading-[1.2] mb-3 text-balance">Who it is for</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {targetAudience.map((a) => (
              <article key={a.title} className="bg-ivory border border-light-grey rounded-[8px] p-6 h-full">
                <span className="font-display font-semibold text-[13px] text-royal block mb-1">{a.subtitle}</span>
                <h3 className="font-display font-bold text-[17px] text-ink leading-snug mb-2 text-balance">{a.title}</h3>
                <p className="text-[14px] text-mid-grey leading-relaxed text-pretty">{a.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="bg-ivory py-s6 md:py-s7 border-b border-light-grey">
        <div className="container-tbc max-w-4xl">
          <div className="mb-8">
            <hr className="gold-rule mb-4" />
            <h2 className="font-display font-bold text-[clamp(26px,3vw,34px)] text-ink leading-[1.2]">Frequently asked questions</h2>
          </div>
          <div className="space-y-3">
            {faqs.map((f) => (
              <details key={f.q} className="group bg-white border border-light-grey rounded-[8px] p-5 open:shadow-card transition-all">
                <summary className="font-display font-bold text-[16px] text-ink cursor-pointer list-none flex items-center justify-between gap-4">
                  <span>{f.q}</span>
                  <span className="text-mid-grey text-[18px] transition-transform group-open:rotate-45" aria-hidden="true">+</span>
                </summary>
                <p className="text-[14px] text-mid-grey leading-relaxed mt-3 pt-3 border-t border-light-grey text-pretty">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <ServiceFooter />
      <CallProcess />

      <SectionInk className="text-center">
        <div className="container-tbc">
          <hr className="gold-rule gold-rule--center mb-8" />
          <h2 className="font-display font-bold text-[clamp(26px,3.5vw,40px)] text-white leading-[1.2] max-w-3xl mx-auto mb-5 text-balance">
            See what a company brain could do for your business
          </h2>
          <p className="max-w-2xl mx-auto text-white/75 text-body mb-8 text-pretty">
            Book a 30-minute consultation. We will review where your organisation&apos;s knowledge sits, what a pilot would cover and
            what it would require from your team. There is no obligation, and we will tell you plainly if it is not the right fit.
          </p>
          <Link href="/book-consultation" prefetch={false} className="btn-gold min-h-[48px] px-10 text-[16px]">
            Book a consultation
          </Link>
        </div>
      </SectionInk>
    </>
  );
}
