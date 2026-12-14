import type { Metadata } from "next";
import CallProcess from "@/components/CallProcess";
import { Breadcrumb, Hero, Block, Items, Steps, BeforeAfter, Faqs, CtaBand, jsonLd } from "@/components/page/Sections";

export const metadata: Metadata = {
  title: { absolute: "Custom Software Development, Noida | Turbo Bytes Consulting" },
  description: "Custom business software built around how your company works: workflows, approvals, portals and integrations. Fixed-phase delivery from Greater Noida.",
  alternates: { canonical: "/services/custom-software-development" },
  openGraph: {
    title: { absolute: "Custom Software Development, Noida | Turbo Bytes Consulting" },
    description: "Custom business software built around how your company works: workflows, approvals, portals and integrations. Fixed-phase delivery from Greater Noida.",
    url: "https://turbobytesconsulting.com/services/custom-software-development",
    images: [{ url: "/img/og-default.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image" as const,
    title: { absolute: "Custom Software Development, Noida | Turbo Bytes Consulting" },
    description: "Custom business software built around how your company works: workflows, approvals, portals and integrations. Fixed-phase delivery from Greater Noida.",
  },
};

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Custom software built around how your business works",
  provider: {
    "@id": "https://turbobytesconsulting.com/#organization",
  },
  url: "https://turbobytesconsulting.com/services/custom-software-development",
  description: "Custom business software built around how your company works: workflows, approvals, portals and integrations. Fixed-phase delivery from Greater Noida.",
};

const faqList = [
  {
    q: "How do you scope and price a software project?",
    a: "After a short discovery we agree the scope, the design and the timeline for the first release, and give you a fixed price for that phase. Later phases are priced the same way.",
  },
  {
    q: "Do you build web apps, mobile tools and first versions to test an idea?",
    a: "Yes: internal web portals, mobile apps for field teams, and small first versions that let you test a new way of working before you commit to more.",
  },
  {
    q: "How long does it take?",
    a: "A focused first phase usually goes live in six to twelve weeks. Larger systems are delivered in phases, so you start using the software early.",
  },
  {
    q: "Do we own the code?",
    a: "Yes. The source code and the rights to it are yours, and the repository sits in your account from the first day.",
  },
  {
    q: "Can it connect to Tally and the tools we already use?",
    a: "Yes. Most projects connect to accounting, CRM, payment and messaging systems.",
  },
  {
    q: "What happens after launch?",
    a: "We offer a support agreement for fixes, security updates and small improvements, or we hand over to your own team with documentation.",
  },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqList.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

const buildCategories = [
  { title: "Workflow systems", text: "Purchase, sales, service and approval workflows, with roles, limits and a record of every change." },
  { title: "Internal tools", text: "The admin screens, trackers and calculators your team uses every day, so nobody re-does a sum by hand." },
  { title: "Customer and supplier portals", text: "Dealers, suppliers and customers check orders, documents and invoices themselves instead of phoning." },
  { title: "Dashboards and reports", text: "Numbers from your database, ERP and accounts in one place, replacing the month-end spreadsheets." },
  { title: "Integrations", text: "Tally, Zoho, HubSpot, Razorpay, WhatsApp Business and your existing databases, kept in step with each other." },
  { title: "Replacing old software", text: "Moving ageing desktop software to the web and mobile in phases, without stopping the business." },
];

const steps = [
  { title: "Scope", text: "We map the data, the people involved and the awkward cases, and fix the scope of the first phase." },
  { title: "Design", text: "Data structure, permissions and screens, agreed with you before we build." },
  { title: "Build", text: "Short build cycles, with working software to try in your test environment every two weeks." },
  { title: "Launch and support", text: "We train your team, hand over the code and stay on for support if you want us to." },
];

const commitments = [
  { title: "You own the code", text: "The source code and database design sit in your own account, with full rights." },
  { title: "No per-user fees", text: "Add as many people as you like. Access is set by role, not by licence." },
  { title: "It connects to what you have", text: "Tally, WhatsApp, your databases and your existing ERP." },
  { title: "Support after launch", text: "Fixes, security updates and small improvements under a support agreement." },
];

const beforeAfter = [
  {
    before: "Orders, dispatch dates and quotes live in personal chats and spreadsheets with no version history.",
    after: "One system built around how your team works, with every change recorded.",
  },
  {
    before: "Staff re-enter customer details in billing, the warehouse and accounts.",
    after: "Details are entered once and stay in step with Tally and WhatsApp Business.",
  },
  {
    before: "The founder spends weekends chasing updates and adding up numbers.",
    after: "A dashboard shows where things stand, and nobody pays per user to see it.",
  },
];

export default function CustomSoftwarePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(faqSchema) }} />

      <Breadcrumb trail={[{ href: "/", label: "Home" }, { href: "/services", label: "Services" }, { label: "Custom software" }]} />

      <Hero
        accent="mint"
        label="Custom software"
        bgWord="BUILD"
        title="Custom software built around how your business works"
        lead="When spreadsheets, WhatsApp groups and off-the-shelf tools stop keeping up, we design and build the system your team needs, in fixed phases with a clear price for each."
        cta={{ href: "/book-consultation", label: "Talk through your project" }}
      />

      <Block title="What changes for your team" intro="What most of our clients have before we start, and what they have after.">
        <BeforeAfter rows={beforeAfter} />
      </Block>

      <Block title="What we build" tone="ivory">
        <Items items={buildCategories} />
      </Block>

      <Block title="How a project runs">
        <Steps steps={steps} />
      </Block>

      <Block title="What you can count on" tone="ivory">
        <Items items={commitments} />
      </Block>

      <Faqs faqs={faqList} />

      <CallProcess />

      <CtaBand
        title="Tell us what your team does in spreadsheets today"
        text="We will suggest the software that replaces it, and what the first phase would cost."
        whatsapp
      />
    </>
  );
}
