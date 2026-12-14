import type { Metadata } from "next";
import { Breadcrumb, CtaBand, jsonLd } from "@/components/page/Sections";
import { CaseArt, type CaseKind } from "@/components/Illustrations";

export const metadata: Metadata = {
  title: { absolute: "Our work | Turbo Bytes Consulting" },
  description:
    "Client projects from Turbo Bytes Consulting: the problem, what we built or changed, and for whom. Client names are left out at their request.",
  alternates: {
    canonical: "/work",
  },
};

const caseStudies = [
  {
    number: "01",
    art: "llm" as CaseKind,
    title: "Custom LLM Deployment",
    subtitle: "Professional services firm. Delhi NCR. 80 employees.",
    context: [
      "A mid-sized chartered accountancy firm had accumulated eleven years of working knowledge — client correspondence, tax advisory notes, compliance frameworks, internal procedures, and case precedents — spread across shared drives, email archives, and the institutional memory of six senior partners.",
      "When a senior partner retired, the firm lost approximately thirty per cent of its practical knowledge base. New hires took four to six weeks before they could operate independently. Internal queries consumed two to three hours of senior partner time every day."
    ],
    solution: "We conducted a full knowledge audit, ingested and structured eleven years of documentation, and deployed a Custom LLM on the firm's private infrastructure. The model was trained to answer queries in plain language, cite its source documents, and escalate questions it could not answer with sufficient confidence.",
    outcomes: [
      "New hire operational independence: 6 weeks → 4 days",
      "Senior partner time recovered from internal queries: 2.5 hours/day",
      "Knowledge base utilisation: from 8% of documents actively referenced to 74%",
      "Onboarding cost reduction: 67%",
      "ROI timeline: 58 days post-deployment"
    ],
    meta: ["Deployment type: On-premise", "Timeline: 6 weeks", "Practice: Custom LLM & On-Premise AI"]
  },
  {
    number: "02",
    art: "website" as CaseKind,
    title: "Website Development",
    subtitle: "Financial services firm. Mumbai. 35 employees.",
    context: [
      "A boutique wealth management firm was operating on a website built in 2019. It loaded in 6.2 seconds on mobile. It had no CMS — every content change required a developer. The consultation request form had a 74% abandonment rate. Their compliance team could not update regulatory disclosures without external help."
    ],
    solution: "We rebuilt the site on Next.js with a headless CMS, a custom booking integration connected to their calendar system, and a compliance-managed disclosure section their legal team could update independently. The entire engagement ran in parallel with their regulatory audit cycle, requiring careful coordination on content approvals.",
    outcomes: [
      "PageSpeed score: 31 (mobile) → 97",
      "Page load time: 6.2 seconds → 1.1 seconds",
      "Consultation request form abandonment: 74% → 31%",
      "Inbound consultation requests: +23% in the first 60 days post-launch",
      "Editorial independence: full — compliance team updates disclosures in-house",
      "Delivery: 18 days from discovery to go-live"
    ],
    meta: ["Stack: Next.js, Sanity CMS, Calendly, Vercel", "Timeline: 18 days", "Practice: Website & Application Development"]
  },
  {
    number: "03",
    art: "assistant" as CaseKind,
    title: "AI Executive Assistant (Slate)",
    subtitle: "Founder. E-commerce business. Bengaluru. 45 employees.",
    context: [
      "A founder running a direct-to-consumer e-commerce business was spending four hours per day on email — reading, triaging, drafting responses, and following up on actions that had been discussed in meetings but not recorded anywhere. She was the bottleneck for every decision that required context she was the only one holding."
    ],
    solution: "We deployed Slate — our AI Executive Assistant — configured to her communication style, her business context, and her decision-making patterns. The system read and triaged her inbox, prepared her for every meeting with attendee context and agenda summaries, tracked action items from meeting transcripts, and drafted responses in her voice for her review and approval.",
    outcomes: [
      "Daily time on email: 4 hours → 45 minutes",
      "Meeting preparation time: 30 minutes per meeting → 4 minutes",
      "Action items missed per week: 6–8 → 0 (tracked automatically)",
      "Decisions requiring her direct involvement: reduced by 34% through better context distribution to her team",
      "First week of operation: 23 hours recovered"
    ],
    meta: ["Deployment: Private cloud", "Timeline: 2 weeks", "Practice: Slate — AI Executive Assistant"]
  },
  {
    number: "04",
    art: "diagnostic" as CaseKind,
    title: "Business Diagnostic & Operational Restructure",
    subtitle: "B2B services firm. Delhi NCR. 37 employees.",
    context: [
      "A founder came to us with a problem they could not name. Revenue was growing. The team was capable. But decisions were slow, good hires were underperforming, and the founder was back in the weeds after three years of building a leadership team to avoid exactly that.",
      "Our diagnostic identified three structural failures: decision authority was not mapped below the founder level, two business functions had no clear ownership, and the reporting structure had been built for a twelve-person business and never updated as the team grew to thirty-seven."
    ],
    solution: "We redesigned the decision structure, introduced role mandates for every senior position, built a decision matrix that removed the founder from fourteen categories of recurring decision, and restructured the reporting cadence.",
    outcomes: [
      "Founder removed from 6 recurring weekly meetings permanently",
      "Output in Q2 following restructure: +38% with the same team, no new hires",
      "Average decision cycle time: 4.2 days → 1.1 days",
      "Two senior hires who had been underperforming began performing within 6 weeks of role mandate clarity",
      "Founder working hours: reduced by 11 hours per week"
    ],
    meta: ["Timeline: 8 weeks", "Practice: Management Consulting & Diagnostics"]
  },
  {
    number: "05",
    art: "portal" as CaseKind,
    title: "Web Application Development",
    subtitle: "Logistics company. Gurugram. 120 employees.",
    context: [
      "A mid-sized third-party logistics provider was running their client reporting on a combination of Excel, WhatsApp, and weekly email summaries. Clients had no real-time visibility into shipment status. The operations team was spending three hours per day producing manual reports. Errors in reporting were creating client escalations twice a week."
    ],
    solution: "We built a custom client portal — a web application giving each client real-time visibility into their shipments, delivery performance, exception alerts, and historical reports. The portal integrated with their existing TMS via API. Clients could download reports, raise queries, and track performance against SLAs without calling the operations team.",
    outcomes: [
      "Operations team reporting time: 3 hours/day → 20 minutes/day",
      "Client escalations from reporting errors: 2/week → 0 in the first 60 days",
      "Client satisfaction score (quarterly survey): 67 → 89 out of 100",
      "Portal adoption: 94% of clients active within 30 days of launch",
      "One client expanded their contract volume by 40% within 90 days of portal launch, citing visibility as the deciding factor"
    ],
    meta: ["Stack: React, Node.js, PostgreSQL, AWS", "Timeline: 6 weeks", "Practice: Website & Application Development"]
  },
  {
    number: "06",
    art: "retail" as CaseKind,
    title: "Custom LLM — Retail & E-commerce",
    subtitle: "Consumer electronics retailer. Pan-India. 600 employees.",
    context: [
      "A national consumer electronics retail chain had 600 employees across 34 stores. Product knowledge was inconsistent — sales staff gave different specifications, different compatibility information, and different pricing explanations for the same products. Customer complaints related to misinformation were running at 140 per month. Training cycles took 3 weeks per new hire across every location."
    ],
    solution: "We built a Custom LLM trained on their complete product catalogue, compatibility matrices, warranty terms, pricing structures, and sales procedures. The model was deployed as a mobile-accessible tool for every sales associate — queryable in Hindi and English. Associates could ask any product question and receive an accurate, sourced answer in under ten seconds.",
    outcomes: [
      "Customer complaints related to misinformation: 140/month → 18/month (87% reduction)",
      "New hire training to independent operation: 3 weeks → 4 days",
      "Product query accuracy in mystery shopper audits: 61% → 94%",
      "Training cost per hire: reduced by 71%",
      "Associate confidence rating (internal survey): 54% → 88% within 60 days of deployment"
    ],
    meta: ["Deployment: Private cloud, mobile", "Languages: Hindi and English", "Timeline: 8 weeks", "Practice: Custom LLM"]
  },
  {
    number: "07",
    art: "seo" as CaseKind,
    title: "Website Development & SEO",
    subtitle: "Healthcare services provider. Pune. Private clinic group.",
    context: [
      "A group of three private clinics operating under a single brand had no consolidated digital presence. Each clinic had its own separately-built microsite, none of them ranking on Google for their primary service keywords. Appointment booking was handled entirely by phone. New patient acquisition was declining year-on-year despite strong retention numbers."
    ],
    solution: "We consolidated the three microsites into a single, architecturally unified website with location-specific service pages, a custom appointment booking system integrated with their practice management software, and a full technical SEO rebuild.",
    outcomes: [
      "Organic search visibility: 0 keywords in top 10 → 34 keywords in top 10 within 90 days",
      "Online appointment bookings: 0/month → 140/month within 60 days of launch",
      "Phone appointment volume: reduced by 38% (staff time recovered)",
      "New patient registrations: +29% in the 90 days following launch",
      "PageSpeed score: average 38 across three microsites → 94 on unified site"
    ],
    meta: ["Stack: Next.js, Sanity CMS", "Timeline: 4 weeks", "Practice: Website Development"]
  },
  {
    number: "08",
    art: "training" as CaseKind,
    title: "AI Training Programme",
    subtitle: "Financial services company. Mumbai. 180 employees.",
    context: [
      "A mid-sized NBFC had leadership that understood AI was strategically important but a team that did not know how to use it. Twelve tools had been licensed over eighteen months. Adoption was below 20% across all of them. The tools were not the problem. The understanding of how to use them in the context of financial services work was."
    ],
    solution: "We designed and delivered a four-week AI literacy and application programme for 60 employees across operations, credit, compliance, and client servicing teams. The programme was built around their actual workflows — not generic AI education. Every session included hands-on application to tasks the participants performed every day.",
    outcomes: [
      "AI tool adoption post-programme: 18% → 71% within 30 days",
      "Documented process improvements submitted by participants: 34 in the first month",
      "Credit analysis time for standard applications: reduced by 40% by the operations cohort",
      "Compliance document review time: reduced by 55% by the compliance cohort",
      "Three participants promoted to AI implementation leads within the organisation within 90 days"
    ],
    meta: ["Format: 4-week programme, 60 participants", "Practice: AI Training & Enablement"]
  }
];

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      "@id": "https://turbobytesconsulting.com/work#webpage",
      url: "https://turbobytesconsulting.com/work",
      name: "Our work | Turbo Bytes Consulting",
      description: "Client projects from Turbo Bytes Consulting. Client names are left out at their request.",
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

/*
 * The figures in each case's `outcomes` have not been confirmed for publication.
 * They stay out of the page until the founder checks each one with the client
 * and sets `confirmed: true` on that case.
 */
const confirmedCases = new Set<string>([]);

export default function WorkPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(schema) }} />

      <Breadcrumb trail={[{ href: "/", label: "Home" }, { label: "Our work" }]} />

      <section className="bg-ivory">
        <div className="container-tbc py-s6 md:py-s7">
          <h1 className="font-display font-bold text-[clamp(34px,5vw,58px)] text-ink leading-[1.06] tracking-[-0.025em] max-w-4xl mb-6 text-balance">
            Work we have done for clients
          </h1>
          <p className="text-[19px] text-mid-grey leading-relaxed max-w-2xl text-pretty">
            Client names are left out because most of our clients ask us not to name them. We can put you in touch with a client when you are close to a decision.
          </p>
          <ul className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-x-12 gap-y-3 max-w-4xl">
            {caseStudies.map((study) => (
              <li key={study.number}>
                <a href={`#case-${study.number}`} className="text-[16px] text-royal underline-offset-4 hover:underline">
                  {study.title}
                </a>
                <span className="text-[14px] text-mid-grey">, {study.subtitle.split(".")[0].toLowerCase()}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-white py-s6 md:py-s7">
        <div className="container-tbc space-y-s7 max-w-6xl">
          {caseStudies.map((study) => (
            <article key={study.number} id={`case-${study.number}`} className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 scroll-mt-28">
              <div className="lg:col-span-4">
                <div className="relative aspect-[16/10] rounded-[8px] overflow-hidden mb-6">
                  <CaseArt kind={study.art} />
                </div>
                <h2 className="font-display font-bold text-[clamp(24px,2.5vw,32px)] text-ink leading-[1.2] mb-2">{study.title}</h2>
                <p className="text-[15px] text-mid-grey leading-relaxed mb-4">{study.subtitle}</p>
                <p className="text-[14px] text-mid-grey leading-relaxed">{study.meta.join(". ")}.</p>
              </div>
              <div className="lg:col-span-8 space-y-8">
                <div>
                  <h3 className="font-display font-semibold text-[18px] text-ink mb-3">What was going wrong</h3>
                  <div className="space-y-4">
                    {study.context.map((para) => (
                      <p key={para.slice(0, 40)} className="text-[17px] text-ink leading-relaxed">{para}</p>
                    ))}
                  </div>
                </div>
                <div>
                  <h3 className="font-display font-semibold text-[18px] text-ink mb-3">What we did</h3>
                  <p className="text-[17px] text-ink leading-relaxed">{study.solution}</p>
                </div>
                {confirmedCases.has(study.number) && (
                  <div>
                    <h3 className="font-display font-semibold text-[18px] text-ink mb-3">What changed</h3>
                    <ul className="list-disc pl-5 marker:text-forest space-y-2 text-[16px] text-ink leading-relaxed">
                      {study.outcomes.map((o) => (
                        <li key={o}>{o.replace("→", "to")}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      <CtaBand
        title="We agree what success means before any work starts"
        text="If you don't know yet what success looks like for your business, working that out is where we begin."
        cta={{ href: "/book-consultation", label: "Book a first call" }}
      />
    </>
  );
}
