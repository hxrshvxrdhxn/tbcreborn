import type { Metadata } from "next";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import SectionInk from "@/components/SectionInk";
import { CaseArt, type CaseKind } from "@/components/Illustrations";

export const metadata: Metadata = {
  title: { absolute: "Our Work: Private LLMs, Agents and Automation | Turbo Bytes Consulting" },
  description:
    "What we have built: a proposal engine trained on years of a manufacturer's proposals, a rooftop solar prospecting tool, a 40-to-4 automation pilot and more. Client names stay private.",
  alternates: {
    canonical: "/work",
  },
};

type Case = {
  number: string;
  art: CaseKind;
  title: string;
  subtitle: string;
  result: string;
  context: string[];
  solution: string;
  outcomes: string[];
  meta: string[];
  link?: { href: string; label: string };
};

const caseStudies: Case[] = [
  {
    number: "01",
    art: "llm",
    title: "A proposal engine built on years of proposals",
    subtitle: "Industrial process-engineering manufacturer. Plants and equipment sold worldwide.",
    result: "Priced first drafts from an enquiry",
    context: [
      "Every enquiry needed a full techno-commercial proposal: the right plant sections, equipment, specifications and a costed price, in the client's currency. Putting one together took senior engineers a long time, and the knowledge of which section fits which enquiry lived in a few people's heads and in years of old Word and PDF files.",
    ],
    solution:
      "We turned their past proposals and cost master into a structured knowledge bank, then built the engine on top. A sales rep pastes the enquiry, the model reads out the requirements, and the system picks the matching plant sections, costs them from the cost master and assembles the full proposal with all its annexures, ready as PDF or Word. The model only reads enquiries and re-words approved text. It never sets a number, specification, make or price; code does that.",
    outcomes: [
      "A rep produces a complete, priced first draft from an enquiry, and an engineer reviews it instead of writing it",
      "Proposal knowledge no longer depends on a few senior people",
      "Every price can be traced back to a line in the cost master",
      "Proposals in the client's own currency, with one cost master behind them",
    ],
    meta: ["Practice: Your own LLM, agents and tools", "Product: Distil", "Hosting: managed by us"],
    link: { href: "/products/distil", label: "See Distil" },
  },
  {
    number: "02",
    art: "portal",
    title: "Rooftop solar prospecting and proposals",
    subtitle: "Commercial and industrial rooftop solar installer.",
    result: "Prospecting by area, not roof by roof",
    context: [
      "The sales team found prospects by hand, scrolling maps one roof at a time, then built each proposal in spreadsheets. It was slow, hard to repeat, and the numbers depended on who made the sheet.",
    ],
    solution:
      "We built a prospecting tool that works area by area using open building data: it finds large commercial and industrial roofs, estimates usable roof area and lines up the businesses behind them. Proposal figures are calculated by code from the company's own settings for tariffs, cost per kilowatt and yield, and the company gets its own instance with logins for its team.",
    outcomes: [
      "The team works through whole areas instead of single roofs",
      "Proposal figures come from the company's settings, the same way every time",
      "If a setting is missing for a state, the proposal is blocked with a clear message instead of guessed",
      "Nothing goes to a customer automatically; a person sends it",
    ],
    meta: ["Practice: Custom software and automation", "Product: Sunscout"],
    link: { href: "/products/sunscout", label: "See Sunscout" },
  },
  {
    number: "03",
    art: "diagnostic",
    title: "From a 40-person team to 4 people plus machines",
    subtitle: "Technology operations pilot.",
    result: "A 40-person workload, run by 4 people",
    context: [
      "A technology function needed around 40 people to keep up with its work. Much of that time went on moving data between systems, chasing handoffs between departments and repeating the same manual routines.",
    ],
    solution:
      "We sat with every team, from the people in charge to the newest joiners, and mapped each handoff and routine. Then we removed the redundant data transfers, connected the departmental handoffs and automated the high-volume manual work, keeping people on the decisions.",
    outcomes: [
      "Work that needed a 40-person team ran with 4 people plus machines in the pilot",
      "Handoffs between departments happen automatically",
      "People spend their time on decisions and exceptions, not data entry",
    ],
    meta: ["Practice: Process automation and digital transformation", "Format: pilot engagement"],
  },
  {
    number: "04",
    art: "assistant",
    title: "Answer assistants for university websites",
    subtitle: "Higher education.",
    result: "Answers from the university's own pages",
    context: [
      "Prospective students and parents ask the same questions again and again about courses, fees, eligibility and deadlines, and admissions staff answer them by phone and email.",
    ],
    solution:
      "We build assistants for university websites that answer from the university's own published pages and documents, show where each answer came from and hand over to staff when they cannot answer.",
    outcomes: [
      "Visitors get an answer at any hour, with the source page",
      "Questions the assistant cannot answer go to a person",
      "Staff see which questions come up most",
    ],
    meta: ["Practice: Your own LLM, agents and tools"],
  },
  {
    number: "05",
    art: "website",
    title: "Our own website, rebuilt and self-hosted",
    subtitle: "Turbo Bytes Consulting. The site you are reading.",
    result: "Mobile performance score from 68 to 96+",
    context: [
      "We hold our own site to the standard we sell. It has over 600 pages of services, guides and articles, and it needed to be fast on phones, easy for search engines and AI assistants to read, and hard to scrape or attack.",
    ],
    solution:
      "We rebuilt it on Next.js and host it ourselves on a server we control, with automatic deploys, daily backups, strict security headers, rate limiting, blocking of scrapers and probe traffic, and structured data on every page for search engines and AI answers.",
    outcomes: [
      "Mobile Lighthouse performance: 68 to 96+",
      "Every page checked: one main heading, complete meta data, no broken links",
      "Scrapers and probe traffic refused at the server",
      "No outside hosting platform in the way; we run the whole stack",
    ],
    meta: ["Practice: AEO/SEO/GEO and custom software", "Stack: Next.js, PostgreSQL, Caddy, Docker"],
  },
];

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      "@id": "https://turbobytesconsulting.com/work#webpage",
      url: "https://turbobytesconsulting.com/work",
      name: "Our Work | Turbo Bytes Consulting",
      description: "Private LLMs, agents, automation and software we have built. Client names stay private.",
      publisher: { "@id": "https://turbobytesconsulting.com/#organization" },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://turbobytesconsulting.com" },
        { "@type": "ListItem", position: 2, name: "Work", item: "https://turbobytesconsulting.com/work" },
      ],
    },
  ],
};

export default function WorkPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      {/* ── BREADCRUMB ── */}
      <nav aria-label="Breadcrumb" className="bg-ivory border-b border-light-grey">
        <div className="container-tbc py-3">
          <ol className="flex items-center gap-2 font-sans text-[13px] text-mid-grey">
            <li>
              <Link href="/" className="hover:text-ink transition-colors duration-150">
                Home
              </Link>
            </li>
            <li aria-hidden="true" className="text-light-grey select-none">
              /
            </li>
            <li className="text-ink font-semibold">
              Work
            </li>
          </ol>
        </div>
      </nav>

      {/* ── HERO ── */}
      <section className="bg-ivory pt-s6 md:pt-s8 pb-s6">
        <div className="container-tbc">
          <Reveal>
            <hr className="gold-rule mb-6" />
            <h1 className="font-display font-bold text-[clamp(32px,4.5vw,52px)] text-ink leading-[1.1] tracking-[-0.5px] max-w-4xl mb-6">
              Work we have built.
            </h1>
            <p className="font-sans text-[18px] text-mid-grey leading-relaxed max-w-3xl">
              Client names stay private. We describe what we built and what changed, and we only publish figures a client has agreed to share. On a call, we can show you the tools working.
            </p>
          </Reveal>
        </div>
      </section>

      {/* ── CASE INDEX ── */}
      <section className="bg-ivory pb-s6 md:pb-s8" aria-label="All cases">
        <div className="container-tbc">
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {caseStudies.map((study) => {
              return (
                <li key={study.number}>
                  <a href={`#case-${study.number}`} className="group flex flex-col h-full rounded-[8px] overflow-hidden bg-white border border-light-grey hover:shadow-card transition-shadow">
                    <div className="relative aspect-[16/10]">
                      <CaseArt kind={study.art} />
                    </div>
                    <div className="p-5 flex flex-col gap-2 flex-1">
                      <span className="text-[12px] font-semibold text-royal">Case {study.number}</span>
                      <span className="font-display font-semibold text-[17px] text-ink leading-snug group-hover:text-royal transition-colors">{study.title}</span>
                      <span className="mt-auto pt-2 text-[14px] font-semibold text-ink">{study.result}</span>
                    </div>
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* ── CASE STUDIES FEED ── */}
      <section className="bg-white py-s6 md:py-s8">
        <div className="container-tbc">
          <div className="space-y-s8 max-w-6xl mx-auto">
            {caseStudies.map((study) => (
              <Reveal key={study.number}>
                <article id={`case-${study.number}`} className="group relative border-t border-light-grey pt-12 lg:pt-16 scroll-mt-28">
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
                    
                    {/* Left Column: Number, Title, Metadata */}
                    <div className="lg:col-span-4 flex flex-col">
                      <div className="relative aspect-[16/10] rounded-[8px] overflow-hidden mb-8">
                        <CaseArt kind={study.art} />
                      </div>
                      <div className="mb-6">
                        <span className="font-display font-semibold text-[14px] text-gold mb-3 block">
                          Case {study.number}
                        </span>
                        <h2 className="font-display font-bold text-[clamp(24px,2.5vw,32px)] text-ink leading-[1.2] mb-3">
                          {study.title}
                        </h2>
                        <p className="font-sans text-[15px] font-medium text-ink/80 leading-relaxed border-l-2 border-gold pl-4 mt-4">
                          {study.subtitle}
                        </p>
                      </div>

                      <div className="mt-auto hidden lg:block">
                        <hr className="gold-rule mb-4" />
                        <ul className="space-y-2">
                          {study.meta.map((m, idx) => (
                            <li key={idx} className="font-sans text-[13px] text-mid-grey">
                              {m}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* Right Column: Context, Solution, Outcomes */}
                    <div className="lg:col-span-8">
                      {/* The Context */}
                      <div className="mb-10">
                        <h3 className="font-display font-semibold text-[14px] text-mid-grey mb-3">The context</h3>
                        <div className="space-y-4">
                          {study.context.map((para, idx) => (
                            <p key={idx} className="font-sans text-[17px] text-ink leading-relaxed">
                              {para}
                            </p>
                          ))}
                        </div>
                      </div>

                      {/* The Work */}
                      <div className="mb-10">
                        <h3 className="font-display font-semibold text-[14px] text-mid-grey mb-3">The work</h3>
                        <p className="font-sans text-[17px] text-ink leading-relaxed">
                          {study.solution}
                        </p>
                      </div>

                      {/* Headline result */}
                      <p className="mb-8 font-display font-bold text-[clamp(24px,3vw,34px)] leading-tight text-royal">{study.result}</p>

                      {/* The Outcomes */}
                      <div className="bg-ivory border border-light-grey rounded-[8px] p-6 sm:p-8 shadow-card">
                        <h3 className="font-display font-semibold text-[17px] text-ink mb-6">
                          What changed
                        </h3>
                        <ul className="space-y-4">
                          {study.outcomes.map((outcome, idx) => {
                            const [metric, ...rest] = outcome.split(':');
                            const value = rest.join(':');
                            
                            if (value) {
                              return (
                                <li key={idx} className="flex items-start gap-3">
                                  <span className="mt-[6px] w-1.5 h-1.5 rounded-full bg-gold flex-shrink-0" aria-hidden="true" />
                                  <span className="font-sans text-[16px] leading-relaxed text-ink">
                                    <strong>{metric}:</strong> <span className="text-royal font-medium">{value}</span>
                                  </span>
                                </li>
                              );
                            }
                            return (
                              <li key={idx} className="flex items-start gap-3">
                                <span className="mt-[6px] w-1.5 h-1.5 rounded-full bg-gold flex-shrink-0" aria-hidden="true" />
                                <span className="font-sans text-[16px] leading-relaxed text-ink font-medium">
                                  {outcome}
                                </span>
                              </li>
                            );
                          })}
                        </ul>
                      </div>

                      {study.link && (
                        <Link href={study.link.href} className="inline-block mt-6 font-semibold text-royal hover:underline">
                          {study.link.label} →
                        </Link>
                      )}

                      {/* Mobile Meta Block */}
                      <div className="mt-10 block lg:hidden">
                        <hr className="gold-rule mb-4" />
                        <ul className="space-y-2">
                          {study.meta.map((m, idx) => (
                            <li key={idx} className="font-sans text-[13px] text-mid-grey">
                              {m}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── ENGAGEMENT MODEL & CTA ── */}
      <SectionInk className="text-center">
        <div className="container-tbc">
          <Reveal>
            <hr className="gold-rule gold-rule--center mb-8" />
            <h2 className="font-display font-bold text-[clamp(26px,3.5vw,40px)] text-white leading-[1.2] max-w-3xl mx-auto mb-6">
              Every engagement begins with a defined outcome.
            </h2>
            <div className="max-w-2xl mx-auto text-white/70 font-sans text-[16px] leading-relaxed space-y-4 mb-10">
              <p>
                We do not start work until we agree on what success looks like, in specific, measurable terms. That agreement drives every decision from the first day to the last.
              </p>
              <p>
                If you do not know yet exactly what success looks like for your organisation, that is where we start. Defining it is part of the work.
              </p>
            </div>
            <Link href="/book-consultation" className="btn-gold px-10 py-4.5 text-[16px]">
              Book a readiness call →
            </Link>
          </Reveal>
        </div>
      </SectionInk>
    </>
  );
}
