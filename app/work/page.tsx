import type { Metadata } from "next";
import { Breadcrumb, CtaBand, jsonLd } from "@/components/page/Sections";
import { CaseArt, type CaseKind } from "@/components/Illustrations";

export const metadata: Metadata = {
  title: { absolute: "Our work | Turbo Bytes Consulting" },
  description:
    "Work from Turbo Bytes Consulting: the problem, what we built, and where it stands. Client names stay off until the client agrees to be named.",
  alternates: {
    canonical: "/work",
  },
};

const caseStudies = [
  {
    number: "01",
    art: "portal" as CaseKind,
    title: "Proposal system for a process plant engineering firm",
    subtitle: "Engineering company. Delhi NCR. Turnkey process plants.",
    context: [
      "Every techno-commercial proposal was assembled by engineers from earlier proposals and current material rates, in a fixed multi-annexure format the firm's customers expect to see.",
    ],
    solution:
      "We built a working proposal system around the firm's own approved content. A section library holds the approved text. A cost master works from current steel, stainless and copper rates and scales cost with plant capacity. The assembly engine produces the firm's own format, matched line by line to a proposal it had already issued. AI only rewrites approved process descriptions. Equipment, materials, makes, guarantees and exclusions are copied word for word, and that rule is enforced in code and covered by tests. Every proposal moves from draft to reviewed to issued, and a Word round trip shows each change an engineer made.",
    meta: ["Status: working system, run on the firm's own issued proposals", "Practice: Applications on the company brain"],
  },
  {
    number: "02",
    art: "assistant" as CaseKind,
    title: "Website assistants for universities",
    subtitle: "Higher education.",
    context: [
      "Prospective students and parents ask the same admission and course questions over and over, and the answers are spread across dozens of pages.",
    ],
    solution:
      "We build chat assistants for university websites that answer visitors from the university's own published information, so the admissions office spends its time on the questions that need a person.",
    meta: ["Practice: Custom AI applications"],
  },
  {
    number: "03",
    art: "llm" as CaseKind,
    title: "Eleven applications on one company brain",
    subtitle: "Our own product suite. Built in-house.",
    context: [
      "Industrial companies run enquiries, proposals, orders, quality, dealers and service on separate spreadsheets and inboxes, and none of them share what they know.",
    ],
    solution:
      "We built our own suite: Rapport, Sunscout and Distil for enquiries and proposals; Cadence, Assay and Vantage for orders, quality and technical questions; Relay, Steward and Compass for dealers, service and projects; Meridian and Slate across the business. Each one covers one stage of the work, and all of them read from the same company data.",
    meta: ["Status: built, and shown to clients on sample data", "Practice: Applications on the company brain"],
  },
  {
    number: "04",
    art: "website" as CaseKind,
    title: "This website",
    subtitle: "Our own website. Rebuilt and self-hosted.",
    context: [
      "The first version was built fast and hosted on outside platforms we did not control.",
    ],
    solution:
      "We rewrote it page by page in plain language, kept only claims we can stand behind, hardened its security and moved it onto our own server. It now builds and deploys itself from version control, with no outside hosting platform in the path.",
    meta: ["Stack: Next.js, PostgreSQL, Docker, Caddy", "Hosting: our own server"],
  },
];

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      "@id": "https://turbobytesconsulting.com/work#webpage",
      url: "https://turbobytesconsulting.com/work",
      name: "Our work | Turbo Bytes Consulting",
      description: "Work from Turbo Bytes Consulting. Client names stay off until the client agrees to be named.",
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
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(schema) }} />

      <Breadcrumb trail={[{ href: "/", label: "Home" }, { label: "Our work" }]} />

      <section className="bg-ivory">
        <div className="container-tbc py-s6 md:py-s7">
          <h1 className="font-display font-bold text-[clamp(34px,5vw,58px)] text-ink leading-[1.06] tracking-[-0.025em] max-w-4xl mb-6 text-balance">
            What we have built
          </h1>
          <p className="text-[19px] text-mid-grey leading-relaxed max-w-2xl text-pretty">
            Each piece of work is described as it stands today. Client names stay off this page until a client agrees to be named, and results go up only once the client has confirmed them.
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
                <div className="relative aspect-[16/10] rounded-[2px] overflow-hidden mb-6">
                  <CaseArt kind={study.art} />
                </div>
                <h2 className="font-display font-bold text-[clamp(24px,2.5vw,32px)] text-ink leading-[1.2] mb-2">{study.title}</h2>
                <p className="text-[15px] text-mid-grey leading-relaxed mb-4">{study.subtitle}</p>
                <p className="text-[14px] text-mid-grey leading-relaxed">{study.meta.join(". ")}.</p>
              </div>
              <div className="lg:col-span-8 space-y-8">
                <div>
                  <h3 className="font-display font-semibold text-[18px] text-ink mb-3">The problem</h3>
                  <div className="space-y-4">
                    {study.context.map((para) => (
                      <p key={para.slice(0, 40)} className="text-[17px] text-ink leading-relaxed">{para}</p>
                    ))}
                  </div>
                </div>
                <div>
                  <h3 className="font-display font-semibold text-[18px] text-ink mb-3">What we built</h3>
                  <p className="text-[17px] text-ink leading-relaxed">{study.solution}</p>
                </div>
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
