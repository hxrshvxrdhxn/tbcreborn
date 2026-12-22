import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumb, Hero, Block, Items, Faqs, CtaBand, FactBand, ColourTiles, CYCLE, jsonLd } from "@/components/page/Sections";
import { SIGNAL } from "@/lib/colours";
import { industries } from "@/lib/industries";
import { BothHalves, ProcessToday, ProcessWithSoftware } from "@/components/Illustrations";
import Pen from "@/components/Pen";

export const metadata: Metadata = {
  title: { absolute: "About Turbo Bytes Consulting | Technology Consultancy" },
  description:
    "TBC is a technology consultancy. We work with every team, from the MD to the interns, understand the challenges each faces, fix the processes, and run them.",
  alternates: {
    canonical: "/about",
  },
  robots: { index: true, follow: true },
  openGraph: {
    title: { absolute: "About Turbo Bytes Consulting | Technology Consultancy" },
    description:
      "TBC is a technology consultancy. We work with every team, from the MD to the interns, understand the challenges each faces, fix the processes, and run them.",
    url: "https://turbobytesconsulting.com/about",
    images: [{ url: "/img/og-default.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image" as const,
    title: { absolute: "About Turbo Bytes Consulting | Technology Consultancy" },
    description:
      "TBC is a technology consultancy. We work with every team, from the MD to the interns, understand the challenges each faces, fix the processes, and run them.",
  },
};

const values = [
  {
    icon: "process" as const,
    title: "Process first",
    description:
      "We learn how the work is actually done before we write a line of code. Software built on a misunderstood process only makes the mistake faster.",
  },
  {
    icon: "ai" as const,
    title: "Useful AI",
    description:
      "AI goes in where it earns its place. Where a fixed rule or a clean form does the job better, that is what you get.",
  },
  {
    icon: "end" as const,
    title: "End to end",
    description:
      "We design, build, deploy and support. We build in-house wherever we can to reduce outside dependencies: fewer third-party tools and your data stays with you.",
  },
  {
    icon: "value" as const,
    title: "Business value",
    description:
      "We judge the work by hours saved, errors removed and decisions made faster. Features shipped do not count.",
  },
  {
    icon: "plain" as const,
    title: "Plain dealing",
    description:
      "A written scope, a fixed timeline and a price before any work begins. If we are not the right fit, we say so on the first call.",
  },
];

const companyFacts = [
  {
    label: "Category",
    value: "Technology consultancy and process automation",
  },
  {
    label: "Established",
    value: "Business started on 4 March 2022",
  },
  {
    label: "Headquarters",
    value:
      "Kasana Tower, Alpha-I Commercial Belt, Greater Noida, Uttar Pradesh, India",
  },
  {
    label: "Geographic scope",
    value: "India and abroad",
  },
  {
    label: "Website",
    value: "turbobytesconsulting.com",
    href: "https://turbobytesconsulting.com",
  },
  {
    label: "Email",
    value: "info@turbobytesconsulting.com",
    href: "mailto:info@turbobytesconsulting.com",
  },
  {
    label: "Phone",
    value: "+91 93547 84377",
    href: "tel:+919354784377",
  },
];

/*
 * Plain statements, one fact per line, each naming who does what.
 * Search engines and AI assistants quote lines like these directly, so keep each one true and self-contained.
 */
const plainFacts = [
  "Turbo Bytes Consulting (TBC) is a technology consultancy based in Greater Noida, India.",
  "Turbo Bytes Consulting started business on 4 March 2022.",
  "Turbo Bytes Consulting builds Heili, a private AI company brain made for one company at a time.",
  "Heili learns from a company's own records and runs on that company's own servers or private cloud.",
  "Heili answers questions with the source document attached.",
  "The client owns the model, the code and the data, and client data never trains any outside model.",
  "Heili Medulla is available now on one annual retainer, from ₹10 lakh a year for a team of up to 50 people.",
  "Turbo Bytes Consulting works with companies in any industry, in India and abroad.",
  "Turbo Bytes Consulting also builds process automation, custom software and its own applications for proposals, orders, quality and service.",
];

const faqs = [
  {
    question: "What kind of organisation is Turbo Bytes Consulting?",
    answer: "TBC is a technology consultancy. We work with every team, from the MD to the interns, understand the challenges each faces, then fix the processes that cost the most: with process automation, custom software, and full digital transformation. We build in-house wherever we can to reduce outside dependencies, meaning fewer third-party tools and your data stays with you. We also make companies the answer buyers find in search and in AI tools."
  },
  {
    question: "How do you work with client teams?",
    answer: "We work with every team across the company, from the MD to the interns, understand the challenges each faces. Then we work out what the delays cost, build the software, automations and models around how your business works, and run and maintain them under a support agreement."
  },
  {
    question: "Do you replace our existing accounting or ERP systems?",
    answer: "No. If your accounts system works, we build around it. Invoices, tax and ledgers stay in Tally or your ERP, and the workflow, quality and tracking tools we build keep in sync with it both ways."
  },
  {
    question: "What have you built?",
    answer: "Eleven applications of our own on one company brain, covering enquiries, proposals, orders, quality, dealers, service and projects. A proposal system for a process plant engineering firm, matched line by line to proposals it had already issued, where AI never touches equipment, prices or guarantees. Website assistants for universities. And this website, which we rebuilt and run on our own server. Each one is on our Work page."
  },
  {
    question: "Who owns the software and intellectual property created during an engagement?",
    answer: "You do. All source code repositories, databases, automation scripts, and schemas are created in your accounts and belong entirely to your organisation from day one."
  }
];

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "AboutPage",
      "@id": "https://turbobytesconsulting.com/about#webpage",
      url: "https://turbobytesconsulting.com/about",
      name: "About Turbo Bytes Consulting",
      description: "Turbo Bytes Consulting is a technology consultancy. We work with every team, from the MD to the interns, understand the challenges each faces, find the process that costs you most, and turn it into software we build in-house, run and maintain.",
      publisher: { "@id": "https://turbobytesconsulting.com/#organization" },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://turbobytesconsulting.com" },
        { "@type": "ListItem", position: 2, name: "About", item: "https://turbobytesconsulting.com/about" },
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: faqs.map(f => ({
        "@type": "Question",
        name: f.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: f.answer
        }
      }))
    }
  ],
};

/*
 * Founder section: left empty until Harshvardhan writes it in his own words
 * (who he is, why he started TBC, why Greater Noida). It only shows once filled.
 */
const founderNote: string[] = [];

export default function AboutPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(schema) }} />

      <Breadcrumb trail={[{ href: "/", label: "Home" }, { label: "About" }]} />

      <Hero
        accent="vermilion"
        label="About"
        bgWord="TBC"
        title={<>We learn how your company runs. Then we build the <Pen>software and AI</Pen> that run it.</>}
        lead="Turbo Bytes Consulting is a technology consultancy in Greater Noida. We sit with every team, from the managing director to the interns, find the process that costs you most, and replace it with software we build, run and answer for."
        cta={{ href: "/book-consultation", label: "Book a first call" }}
      />

      <FactBand
        title="TBC, in facts we can stand behind"
        facts={[
          { big: "2022", text: "Business started on 4 March 2022" },
          { big: "11", text: "applications built in-house, all running on one company brain" },
          { big: `${industries.length}`, text: "industries we build for, from factories to professional firms" },
          { big: "Greater Noida", text: "where we are based, working with clients in India and abroad" },
        ]}
      />

      <Block title="What we do" intro="One team covers the whole path, from the first conversation to software running in your business.">
        <div className="space-y-5 text-[17px] text-mid-grey leading-relaxed max-w-3xl mb-10">
          <p>
            We train private AI models on a company&apos;s own documents, records and history, and run them on the client&apos;s own servers or private cloud. That model becomes the company brain: it answers questions, prepares reports and forecasts, and runs routine processes. It never trains anyone else&apos;s model, and the client owns it.
          </p>
        </div>
        <ColourTiles
          cols={2}
          tiles={[
            { label: "Practice 01", title: "Company brain", text: "A private model trained on your own data, on your servers", href: "/heili" },
            { label: "Practice 02", title: "Ready-made applications", text: "Proposals, orders, quality, service and more, on the same brain", href: "/products" },
            { label: "Practice 03", title: "Process automation", text: "Routine work taken off people's desks, end to end", href: "/services/business-automation" },
            { label: "Practice 04", title: "Custom software", text: "Software built around how your business already works", href: "/services/custom-software-development" },
            { label: "Practice 05", title: "Digital transformation", text: "A planned move off paper, spreadsheets and inboxes", href: "/digital-transformation" },
            { label: "Practice 06", title: "Search and AI visibility", text: "Found on Google and named in AI answers", href: "/services/aeo-seo-geo" },
          ]}
        />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
          <figure>
            <ProcessToday />
          </figure>
          <figure>
            <ProcessWithSoftware />
          </figure>
        </div>
      </Block>

      <section className="bg-ivory py-s7" aria-labelledby="industries-heading">
        <div className="container-tbc">
          <h2 id="industries-heading" className="font-display font-semibold text-[clamp(28px,3vw,42px)] text-ink leading-[1.06] tracking-[-0.035em] mb-4 max-w-3xl text-balance">
            The industries we build for
          </h2>
          <p className="text-[16px] text-mid-grey leading-relaxed max-w-2xl mb-10 text-pretty">
            Each one has its own page on the processes that usually cost the most, and what we do about them.
          </p>
          <ul className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-ink/15 border border-ink/15">
            {industries.map((ind, n) => (
              <li key={ind.slug} className="bg-paper-light">
                <Link href={`/industries/${ind.slug}`} prefetch={false} className="group fill-corner flex flex-col justify-between gap-6 h-full min-h-[130px] p-5">
                  <span aria-hidden="true" className="h-3 w-3" style={{ backgroundColor: SIGNAL[CYCLE[n % 4]].fill }} />
                  <span className="font-display font-semibold text-[18px] leading-snug text-ink group-hover:underline underline-offset-4">{ind.name}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {founderNote.length > 0 && (
        <Block title="Who runs TBC" tone="ivory">
          <div className="space-y-5 text-[17px] text-mid-grey leading-relaxed max-w-3xl">
            {founderNote.map((p) => (
              <p key={p.slice(0, 40)}>{p}</p>
            ))}
          </div>
        </Block>
      )}

      <Block
        title="Consulting that ends in working software"
        intro="A consultancy tells you what to fix. A software house builds what you specify. We do both, and then we stay to run and maintain it."
        aside={<BothHalves />}
      >
        <Items items={values.map((v) => ({ title: v.title, text: v.description }))} />
      </Block>

      <Block title="Company details" tone="ivory">
        <dl className="grid grid-cols-1 sm:grid-cols-2 gap-px bg-ink/15 border border-ink/15">
          {companyFacts.map((fact) => (
            <div key={fact.label} className="bg-paper-light p-5">
              <dt className="text-[11px] font-semibold uppercase tracking-[0.16em] text-mid-grey mb-2">{fact.label}</dt>
              <dd className="text-[16px] text-ink leading-snug">
                {fact.href ? (
                  <a
                    href={fact.href}
                    className="text-royal underline underline-offset-2"
                    {...(fact.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  >
                    {fact.value}
                  </a>
                ) : (
                  fact.value
                )}
              </dd>
            </div>
          ))}
        </dl>
      </Block>

      <Block title="TBC in plain facts">
        <ul className="max-w-3xl divide-y divide-ink/15 border-y border-ink/15">
          {plainFacts.map((fact) => (
            <li key={fact} className="py-4 text-[17px] text-ink leading-relaxed text-pretty">
              {fact}
            </li>
          ))}
        </ul>
      </Block>

      <Faqs faqs={faqs.map((f) => ({ q: f.question, a: f.answer }))} />

      <CtaBand
        title="Tell us which process costs you the most"
        text="The first conversation is free, and you're under no obligation."
        cta={{ href: "/book-consultation", label: "Book a first call" }}
      />
    </>
  );
}
