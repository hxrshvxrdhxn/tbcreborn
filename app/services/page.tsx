import type { Metadata } from "next";
import Link from "next/link";
import CallProcess from "@/components/CallProcess";
import { CYCLE } from "@/components/page/Sections";
import { SIGNAL } from "@/lib/colours";

export const metadata: Metadata = {
  title: { absolute: "Services: Company Brain, Process Automation and Software | Turbo Bytes Consulting" },
  description:
    "A private AI model trained on your company data and deployed on your premises as your company brain, with process automation and ready-made applications. Also custom software, digital transformation and AEO/SEO/GEO.",
  alternates: { canonical: "/services" },
  openGraph: {
    title: { absolute: "Services: Company Brain, Process Automation and Software | Turbo Bytes Consulting" },
    description:
      "A private AI model trained on your company data and deployed on your premises as your company brain, with process automation and ready-made applications. Also custom software, digital transformation and AEO/SEO/GEO.",
    url: "https://turbobytesconsulting.com/services",
    images: [{ url: "/img/og-default.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image" as const,
    title: { absolute: "Services: Company Brain, Process Automation and Software | Turbo Bytes Consulting" },
    description:
      "A company brain trained on your data, plus process automation, applications, custom software and AEO/SEO/GEO.",
  },
};

const servicePillars = [
  {
    id: "company-brain",
    heading: "Company brain and applications",
    lead: "Our main work. We train a private language model on your documents, emails, orders and know-how, run it on infrastructure you control, and build the applications each team uses on top of it.",
    items: [
      { title: "Company brain", href: "/services/custom-llm", blurb: "a private AI model trained on your data, deployed on your premises and owned by you" },
      { title: "AI agents and applications", href: "/services/ai-applications", blurb: "software that drafts, checks, follows up and reports, with your team approving the output" },
      { title: "AI readiness assessment", href: "/services/ai-readiness-assessment", blurb: "where your data is ready, and where a private model will pay off first" },
      { title: "AI training for teams", href: "/services/ai-training", blurb: "teaching your people to use and improve their own model in daily work" },
    ],
  },
  {
    id: "consulting",
    heading: "Consulting and process automation",
    lead: "We talk to every team, from the MD to the interns, find where work gets stuck, and automate the steps that should not need a person.",
    items: [
      { title: "Business process automation", href: "/services/business-automation", blurb: "manual entry, approvals and hand-offs between teams and systems" },
      { title: "Technology strategy and advice", href: "/services/technology-consulting", blurb: "roadmaps, build-or-buy decisions and choosing between systems" },
      { title: "Technology and systems audit", href: "/services/technology-audit", blurb: "code quality, data flows, access and cloud costs" },
      { title: "Business diagnostic", href: "/services/business-diagnostic", blurb: "an operational review that shows where decisions slow down" },
    ],
  },
  {
    id: "software",
    heading: "Custom software",
    lead: "Web platforms, mobile tools and integrations, built by our own team around how your business works, so your data stays with you.",
    items: [
      { title: "Custom software development", href: "/services/custom-software-development", blurb: "internal platforms, dispatch apps and integrations with Tally or your ERP" },
    ],
  },
  {
    id: "search",
    heading: "Search and AI visibility",
    lead: "Making sure your company is found and named in Google results and in the answers ChatGPT, Gemini and Perplexity give.",
    items: [
      { title: "AEO, SEO and GEO", href: "/services/aeo-seo-geo", blurb: "the combined service, covering search engines and AI assistants" },
      { title: "Search engine optimisation", href: "/services/seo", blurb: "crawl health, site structure and rankings" },
      { title: "Answer engine optimisation", href: "/services/answer-engine-optimisation", blurb: "pages written to be quoted in featured snippets and voice answers" },
      { title: "Generative engine optimisation", href: "/services/generative-engine-optimisation", blurb: "being cited when people ask AI assistants about your field" },
      { title: "Free AI visibility check", href: "/free-ai-visibility-check", blurb: "what the main AI assistants say about your company today" },
    ],
  },
  {
    id: "transformation",
    heading: "Digital transformation",
    lead: "A full programme, from the first diagnosis to systems in daily use and teams trained to run them.",
    items: [
      { title: "Digital transformation programme", href: "/digital-transformation", blurb: "diagnose, design, build, run and hand over, with support afterwards" },
    ],
  },
  {
    id: "products",
    heading: "Our own software products",
    lead: "Products we build and run ourselves, mostly for engineering, manufacturing and solar businesses.",
    items: [
      { title: "Distil", href: "/products/distil", blurb: "turns a client enquiry into a full proposal from your approved sections and rates" },
      { title: "Sunscout", href: "/products/sunscout", blurb: "finds and sizes commercial rooftop solar prospects" },
      { title: "Meridian", href: "/products/meridian", blurb: "orders, quality and service on one platform with a private company brain" },
      { title: "All products", href: "/products", blurb: "including Cadence, Assay, Steward, Compass, Relay and Rapport" },
    ],
  },
];

const faqs = [
  {
    q: "How does Turbo Bytes Consulting start with a new client?",
    a: "With a scoping call, then a short discovery across your organisation. We speak to every team, from the MD to the interns, find where the work gets stuck, and only then propose what to build and in what order.",
  },
  {
    q: "Can we hire you for one piece of software without a full transformation programme?",
    a: "Yes. Many clients start with one system, such as a quotation engine, a dispatch board or an integration. We scope each project in fixed phases.",
  },
  {
    q: "How is this different from a consulting firm or an agency?",
    a: "We fix the process first and then build the software ourselves. We don't hand over a slide deck and leave: we build it, deploy it and keep it running.",
  },
  {
    q: "Do you guarantee search rankings or mentions in AI answers?",
    a: "No. Search engines and AI models change all the time, and nobody can promise a ranking. We do the technical work and the content properly and report progress against measures we agree with you.",
  },
];

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      "@id": "https://turbobytesconsulting.com/services#webpage",
      url: "https://turbobytesconsulting.com/services",
      name: "Consulting Services and Technology Capabilities | Turbo Bytes Consulting",
      description: "A company brain trained on your data, plus process automation, applications, custom software and AEO/SEO/GEO.",
      publisher: { "@id": "https://turbobytesconsulting.com/#organization" },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://turbobytesconsulting.com" },
        { "@type": "ListItem", position: 2, name: "Services", item: "https://turbobytesconsulting.com/services" },
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ],
};

export default function ServicesPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />

      {/* ── PAGE HERO ── */}
      <section className="relative bg-forest overflow-hidden min-h-[400px] flex items-center">
        <div className="container-tbc py-s6 relative z-10">
          <h1 className="font-display font-bold text-[clamp(34px,5vw,58px)] text-white leading-[1.06] tracking-[-0.025em] max-w-3xl mb-6 text-balance">
            What we do for you
          </h1>
          <p className="text-[19px] text-white/80 leading-relaxed max-w-2xl text-pretty">
            Most of our work is the company brain: a private AI model trained on your company&apos;s data, running on your premises and used for decisions, forecasts, reports and automated processes. The same team also builds custom software, automates processes and handles search and AI visibility.
          </p>
        </div>
      </section>

      {/* ── PRACTICE AREAS ── */}
      <section className="bg-white py-s7">
        <div className="container-tbc max-w-6xl">
          <div className="space-y-20">
            {servicePillars.map((p, pi) => (
              <div key={p.id} id={p.id} className="grid grid-cols-1 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] gap-6 lg:gap-16 scroll-mt-28">
                <div>
                  <span aria-hidden="true" className="block h-2 w-16 mb-6" style={{ backgroundColor: SIGNAL[CYCLE[pi % 4]].fill }} />
                  <h2 className="font-display font-semibold text-[clamp(24px,2.4vw,30px)] text-ink leading-snug mb-3 text-balance">{p.heading}</h2>
                  <p className="text-[16px] text-mid-grey leading-relaxed text-pretty">{p.lead}</p>
                </div>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-px bg-ink/15 border border-ink/15">
                  {p.items.map((it, n) => (
                    <li key={it.href} className="bg-paper-light">
                      <Link prefetch={false} href={it.href} className="group flex flex-col gap-4 h-full p-5">
                        <span aria-hidden="true" className="h-3 w-3" style={{ backgroundColor: SIGNAL[CYCLE[(pi + n) % 4]].fill }} />
                        <span className="font-display font-semibold text-[18px] leading-snug text-ink group-hover:underline underline-offset-4">{it.title}</span>
                        <span className="text-[14.5px] text-mid-grey leading-relaxed text-pretty">{it.blurb.charAt(0).toUpperCase() + it.blurb.slice(1)}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── ONE TEAM ── */}
      <section className="bg-forest py-s7">
        <div className="container-tbc max-w-3xl">
          <h2 className="font-display font-bold text-[clamp(26px,3vw,38px)] text-white leading-[1.15] mb-4 text-balance">
            The people who advise you are the people who build it
          </h2>
          <p className="text-[17px] text-white/80 leading-relaxed text-pretty">
            We don&apos;t hand over a strategy deck and leave. We build in-house wherever we can, which means fewer third-party tools, no per-seat fees, and your data staying with you.
          </p>
        </div>
      </section>

      {/* ── FAQS ── */}
      <section className="bg-white py-s7" aria-labelledby="faq-heading">
        <div className="container-tbc max-w-3xl">
          <h2 id="faq-heading" className="font-display font-bold text-[clamp(26px,3vw,34px)] text-ink leading-[1.2] mb-8">
            Common questions
          </h2>
          <div>
            {faqs.map((f) => (
              <details key={f.q} className="group py-5 border-b border-light-grey last:border-b-0 [&_summary::-webkit-details-marker]:hidden">
                <summary className="flex items-center justify-between gap-4 cursor-pointer font-display font-semibold text-ink text-[17px] select-none">
                  <span>{f.q}</span>
                  <span className="text-mid-grey text-[20px] transition-transform group-open:rotate-45" aria-hidden="true">+</span>
                </summary>
                <p className="mt-3 font-sans text-[15px] text-mid-grey leading-relaxed">
                  {f.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <CallProcess />

      {/* ── CTA BAND ── */}
      <section className="bg-royal py-s7 text-center">
        <div className="container-tbc">
          <h2 className="font-display font-bold text-[clamp(28px,3.6vw,44px)] text-white leading-[1.12] mb-4 text-balance">
            Not sure where to start? Talk it through with us
          </h2>
          <p className="text-[17px] text-white/80 mb-10 text-pretty max-w-2xl mx-auto">
            A 30-minute call, under NDA if you need one. We reply within one business day.
          </p>
          <Link prefetch={false} href="/book-consultation" className="btn-gold min-h-[56px] px-10 text-[17px]">
            Book a consultation
          </Link>
        </div>
      </section>
    </>
  );
}
