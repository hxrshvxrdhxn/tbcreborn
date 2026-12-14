import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumb, Hero, Block, Items, Steps, BeforeAfter, Faqs, CtaBand, jsonLd } from "@/components/page/Sections";

export const metadata: Metadata = {
  title: { absolute: "Digital Transformation Consulting | Turbo Bytes" },
  description: "End-to-end digital transformation for mid-market firms. From diagnostic and custom build to running systems and hand over.",
  alternates: { canonical: "/digital-transformation" },
  openGraph: {
    title: { absolute: "Digital Transformation Consulting | Turbo Bytes" },
    description: "End-to-end digital transformation for mid-market firms. From diagnostic and custom build to running systems and hand over.",
    url: "https://turbobytesconsulting.com/digital-transformation",
    images: [{ url: "/img/og-default.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image" as const,
    title: { absolute: "Digital Transformation Consulting | Turbo Bytes" },
    description: "End-to-end digital transformation for mid-market firms. From diagnostic and custom build to running systems and hand over.",
  },
};

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Digital Transformation Consulting",
  provider: {
    "@id": "https://turbobytesconsulting.com/#organization",
  },
  url: "https://turbobytesconsulting.com/digital-transformation",
  description: "End-to-end digital transformation consulting for mid-market enterprises. From operational diagnostic to bespoke build, operational management, and complete handover.",
  areaServed: ["Worldwide", "IN", "GB", "US", "AE", "SA", "SG", "AU"],
  serviceType: "Digital Transformation and Technology Modernisation Consulting",
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://turbobytesconsulting.com" },
    { "@type": "ListItem", position: 2, name: "Digital Transformation", item: "https://turbobytesconsulting.com/digital-transformation" },
  ],
};

const faqs = [
  {
    q: "How is this different from what the big IT consultancies do?",
    a: "Many large consultancies deliver a long strategy document and leave the building to subcontractors. We talk to every team, from the MD to the interns, find the costliest bottlenecks, build the software, automation and models ourselves, run them in production, and hand you the source code. Building in-house also means fewer outside tools and your data staying with you.",
  },
  {
    q: "Do we have to replace our ERP or Tally?",
    a: "No. Replacing a stable accounting system is disruptive and usually unnecessary. We build the workflow, approval and mobile data-entry layers on top of your existing ERP or Tally and keep the two in step.",
  },
  {
    q: "How long does it take?",
    a: "Diagnosis takes two to three weeks. The first automation is usually live within six to eight weeks. Changes across several departments are delivered in phases, roughly a quarter at a time, so you see results early.",
  },
  {
    q: "Who owns the software we build together?",
    a: "You do. Repositories, database designs and automation scripts sit in your accounts from the first day. At hand-over your team gets the documentation and the training to run it.",
  },
  {
    q: "How much can it change the size of team a process needs?",
    a: "In pilot engagements we have taken work that needed a 40-person technology team and run it with four people plus software. That comes from removing double entry, connecting hand-overs and automating the repetitive steps.",
  },
  {
    q: "Where do you work?",
    a: "We are based in Greater Noida and work with companies across India, and with clients in the Middle East, Asia-Pacific, the UK and the US.",
  },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

const phases = [
  { title: "Diagnose", text: "Two to three weeks talking to every team and mapping where work stalls, gets re-typed or waits for approval. You get a short written diagnosis and a priority list." },
  { title: "Design", text: "The target process and the systems behind it, including what to keep, what to build and what to buy, with a fixed price for the first phase." },
  { title: "Build", text: "We build the software, automation and connections in-house, with something working to try every two weeks." },
  { title: "Run", text: "The new system runs alongside the old process until your team signs off, and we keep it running in production." },
  { title: "Hand over", text: "Your team gets the code, documentation and training, or keeps us on a support agreement." },
];

const commitments = [
  { title: "No big-bang switch-over", text: "New software runs alongside the old process until the people using it sign off." },
  { title: "The code is yours", text: "Source code, database designs and credentials sit in your company's own cloud account." },
  { title: "Your accounts stay intact", text: "We connect to Tally and your accounting system and log every change, rather than replacing them." },
  { title: "Training for every role", text: "Sessions for each role, plus short recorded videos your team can refer back to." },
];

const beforeAfter = [
  {
    before: "A long strategy document, with the software and integrations left to someone else.",
    after: "We diagnose, build, deploy and keep the systems running ourselves.",
  },
  {
    before: "A full ERP replacement that disrupts billing and delays deliveries.",
    after: "New layers on top of the systems that already work, built in phases.",
  },
  {
    before: "Billing by the hour, changing teams, and the vendor holding the code.",
    after: "A fixed price per phase, and the code is yours from the first day.",
  },
];

const practices = [
  { href: "/services/technology-consulting", title: "Technology strategy and diagnosis", text: "process mapping and build-or-buy decisions before you spend" },
  { href: "/services/custom-software-development", title: "Custom software", text: "built in-house around how your business works" },
  { href: "/services/business-automation", title: "Process automation", text: "removing re-typing, paper approvals and waiting between departments" },
];

export default function DigitalTransformationPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(faqSchema) }} />

      <Breadcrumb trail={[{ href: "/", label: "Home" }, { label: "Digital transformation" }]} />

      <Hero
        accent="sun"
        label="Transformation"
        bgWord="CHANGE"
        title="Digital transformation, from diagnosis to systems your team runs every day"
        lead="We don't write a strategy document and walk away. We talk to every team, build the software and models in-house around how your business works, and run them in production until your team is ready to take over."
        cta={{ href: "/book-consultation", label: "Book a consultation" }}
        secondary={{ href: "/services/technology-consulting", label: "Or start with technology consulting" }}
      />

      <Block
        title="Five phases, each with something you can use"
        intro="In pilot engagements we have taken work that needed a 40-person technology team and run it with four people plus software."
      >
        <Steps steps={phases} />
      </Block>

      <Block title="How it differs from a traditional IT project" tone="ivory">
        <BeforeAfter beforeLabel="A traditional IT project" afterLabel="Working with us" rows={beforeAfter} />
      </Block>

      <Block title="How we protect your day-to-day business">
        <Items items={commitments} />
      </Block>

      <Block title="What a programme draws on" tone="ivory">
        <ul className="space-y-4">
          {practices.map((p) => (
            <li key={p.href} className="text-[16px] text-mid-grey leading-relaxed">
              <Link href={p.href} className="font-display font-semibold text-royal underline-offset-4 hover:underline">{p.title}</Link>
              {": "}
              {p.text}
            </li>
          ))}
        </ul>
      </Block>

      <Faqs faqs={faqs} />

      <CtaBand
        title="Talk to us about modernising your operations"
        text="In a 30-minute call we look at your current systems, where manual work costs you most, and what a sensible first phase would be."
        cta={{ href: "/book-consultation", label: "Book a consultation" }}
      />
    </>
  );
}
