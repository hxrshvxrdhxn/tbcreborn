import type { Metadata } from "next";
import CallProcess from "@/components/CallProcess";
import { Breadcrumb, Hero, Block, Items, Steps, Faqs, CtaBand, FactBand, ColourTiles, jsonLd } from "@/components/page/Sections";
import LlmFlowDiagram from "@/components/LlmFlowDiagram";
import ServiceFooter from "@/components/ServiceFooter";
import { BrainRoadmap, RetainerPricing } from "@/components/page/BrainSections";
import { BRAIN_TAGLINE, LAUNCH_MODEL } from "@/lib/brainPlan";

const TITLE = "Heili by TBC: A Company Brain for Any Business, Trained on Your Own Data | Turbo Bytes Consulting";
const DESCRIPTION =
  "Every company deserves its own brain. Heili, powered by TBC, is a private AI trained on your company's own records, in any industry, and run on your servers. Heili Medulla answers with sources and routes approvals, and the owner holds the keys. One annual retainer from ₹10 lakh.";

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
    items: [
      "Usage dashboard showing who asks what, and how often answers are used",
      "Weekly usage reports displaying most queried topics and unanswered questions",
      "Quarterly knowledge health reviews to locate outdated or conflicting data",
      "Escalation flagging for queries falling outside current model training scope",
    ],
  },
  {
    title: "Ongoing improvement",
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
  { subtitle: "10 to 500 employees", title: "Owner-led and family businesses", description: "Where critical knowledge and decisions still depend on a small number of people." },
  { subtitle: "Manufacturing, trading and retail", title: "Companies that make and sell", description: "Where specifications, price lists, stock and orders change every week." },
  { subtitle: "Healthcare, education, hospitality and logistics", title: "Service businesses", description: "Where SOPs, schedules and records must be right at every branch, campus or outlet." },
  { subtitle: "Construction, EPC and real estate", title: "Project businesses", description: "Where every new bid or site draws on estimates, drawings and lessons from past projects." },
  { subtitle: "Law, accounting and consulting", title: "Professional firms", description: "Where expertise, regulation and precedent are the product and must be found instantly." },
  { subtitle: "Continuity of knowledge", title: "Succession and transition", description: "Where long-serving people are moving on and their knowledge must remain with the business." },
];

const privacyProps = [
  { title: "Your data remains on your infrastructure", description: "It is not sent to train external models, not used to improve any vendor's product and not stored in a shared environment." },
  { title: "Minimal external dependencies", description: "We build in-house wherever practical, so you are not exposed to a vendor's outages, price changes or product decisions." },
  { title: "Aligned with your governance", description: "Role-based access, a full audit log and complete export or deletion on request support your compliance obligations." },
  { title: "Something competitors can't buy", description: "A model trained on years of your company's knowledge cannot be replicated with a software subscription." },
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
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
  const list = "list-disc pl-5 marker:text-royal space-y-2 text-[15px] text-mid-grey leading-relaxed";
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(faqSchema) }} />

      <Breadcrumb trail={[{ href: "/", label: "Home" }, { href: "/services", label: "Services" }, { label: "Company brain" }]} />

      <Hero
        accent="blue"
        label={BRAIN_TAGLINE}
        bgWord="BRAIN"
        title="Every company deserves its own brain"
        lead={`${LAUNCH_MODEL} is a private AI trained on your own documents, records and operating history, whatever your industry, and run on your own servers. It answers your team with the source attached and routes approvals. The owner holds the keys, and you own all of it.`}
        cta={{ href: "/book-consultation", label: "Book a consultation" }}
        secondary={{ href: "#pricing", label: "See pricing" }}
        aside={
          <figure className="bg-white rounded-[2px] p-6 text-ink">
            <figcaption className="text-[13px] text-mid-grey mb-4">An example, on sample data</figcaption>
            <p className="text-[13px] text-mid-grey mb-1">A sales engineer asks</p>
            <p className="font-display font-semibold text-[16px] leading-snug mb-4">
              Which gasket material did we approve for the high-temperature valves we quoted last year?
            </p>
            <p className="text-[13px] text-mid-grey mb-1">The company brain answers</p>
            <p className="text-[15px] leading-relaxed mb-4">
              Graphite with a stainless steel insert. The design team switched from PTFE after the pressure test failed at the higher temperature.
            </p>
            <p className="text-[13px] text-mid-grey">Source: design review notes, page 4, and the test report on the same job</p>
          </figure>
        }
      />

      <section className="bg-forest py-s6 md:py-s7" aria-labelledby="flow-heading">
        <div className="container-tbc">
          <h2 id="flow-heading" className="font-display font-semibold text-[clamp(28px,3.2vw,46px)] text-white leading-[1.04] tracking-[-0.04em] mb-12 max-w-3xl text-balance">
            How your records <span className="text-[#7B95FF]">become a brain</span>
          </h2>
          <LlmFlowDiagram />
        </div>
      </section>

      <Block
        id="pilot"
        title="What the first stage covers"
        intro="Every retainer starts with one function and one result you can measure. It takes six to eight weeks, and you keep everything we build."
      >
        <Items items={pilot} />
      </Block>

      <FactBand
        title="The pilot, in plain numbers"
        facts={[
          { big: "1", text: "function and one measurable result to start, chosen with you" },
          { big: "3", text: "data sources connected, cleaned and indexed in the pilot" },
          { big: "100+", text: "real business questions used to test accuracy before go-live" },
          { big: "30 days", text: "of hands-on support after launch, then a review against the agreed measures" },
        ]}
      />

      <Block title="The problems it deals with" tone="ivory">
        <Items items={problems.map((p) => ({ title: p.title, text: p.description }))} />
      </Block>

      <Block
        id="what-we-build"
        title="Applications that run on it"
        intro="Once the brain is in place, these applications can be switched on in weeks. Each one is already built."
      >
        <ColourTiles cols={2} tiles={agents.map((a) => ({ label: a.product, title: a.title, text: a.text, href: a.href }))} />
      </Block>

      <Block title="What a full deployment includes" tone="ivory">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10">
          {includedFeatures.map((feat) => (
            <div key={feat.title}>
              <h3 className="font-display font-semibold text-[18px] text-ink mb-3">{feat.title}</h3>
              <ul className={list}>
                {feat.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Block>

      <Block title="How we work" intro="We start with one function, show the result, then extend it across the business.">
        <Steps steps={timelineSteps.map((t) => ({ title: `${t.caption} ${t.title.charAt(0).toLowerCase()}${t.title.slice(1)}`, text: t.description }))} />
      </Block>

      <Block
        title="Why it stays private"
        tone="ivory"
        intro="The alternative is sending your procedures, customer data and prices to someone else's cloud. Many companies can't accept that, and it never gives you anything your competitors can't also buy."
      >
        <Items items={privacyProps.map((p) => ({ title: p.title, text: p.description }))} />
      </Block>

      <BrainRoadmap tone="white" />

      <RetainerPricing tone="ivory" />

      <Block title="Who it's for">
        <Items items={targetAudience.map((a) => ({ title: a.title, text: `${a.description} (${a.subtitle.charAt(0).toLowerCase()}${a.subtitle.slice(1)})` }))} />
      </Block>

      <Faqs faqs={faqs} tone="ivory" />

      <ServiceFooter />
      <CallProcess />

      <CtaBand
        title="See what a company brain could do for your business"
        text="In a 30-minute call we look at where your company's knowledge sits, what a pilot would cover and what it needs from your team. If it isn't the right fit, we'll say so."
        cta={{ href: "/book-consultation", label: "Book a consultation" }}
      />
    </>
  );
}
