import type { Metadata } from "next";
import CallProcess from "@/components/CallProcess";
import YouTubeLite from "@/components/YouTubeLite";
import { getShortForProduct } from "@/lib/videos";
import { Breadcrumb, Hero, Block, Items, Steps, BeforeAfter, Faqs, CtaBand, jsonLd } from "@/components/page/Sections";

export const metadata: Metadata = {
  title: { absolute: "Business Process Automation, CRM & ERP Development | TBC" },
  description: "Custom CRM, ERP modules, approval workflows, dashboards and reliable integrations with Tally and WhatsApp for growing founder-led Indian businesses.",
  alternates: { canonical: "/services/business-automation" },
  openGraph: {
    title: { absolute: "Business Process Automation, CRM & ERP Development | TBC" },
    description: "Custom CRM, ERP modules, approval workflows, dashboards and reliable integrations with Tally and WhatsApp for growing founder-led Indian businesses.",
    url: "https://turbobytesconsulting.com/services/business-automation",
    images: [{ url: "/img/og-default.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image" as const,
    title: { absolute: "Business Process Automation, CRM & ERP Development | TBC" },
    description: "Custom CRM, ERP modules, approval workflows, dashboards and reliable integrations with Tally and WhatsApp for growing founder-led Indian businesses.",
  },
};

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Automate the work that slows your business down",
  provider: {
    "@id": "https://turbobytesconsulting.com/#organization",
  },
  url: "https://turbobytesconsulting.com/services/business-automation",
  description: "Custom CRM, ERP modules, approval workflows, dashboards and integrations with Tally and WhatsApp for growing Indian businesses.",
};

const faqList = [
  {
    q: "Should we use Zoho or HubSpot instead?",
    a: "If your process is standard, yes, and we will say so. We build custom software when your process doesn't fit those tools, or when the licence costs would soon outgrow a one-time build.",
  },
  {
    q: "Can you integrate with Tally?",
    a: "Yes. We keep customers, invoices and payment status in step between Tally and the systems your team works in.",
  },
  {
    q: "Can you extend the software we already have instead of replacing it?",
    a: "Often that is the best route. We build the missing piece and connect it to what you have.",
  },
  {
    q: "How do you avoid disrupting day-to-day work?",
    a: "The new system runs alongside the old process until your team is satisfied it works and signs off.",
  },
  {
    q: "What does automation cost?",
    a: "A single workflow is a small project. Systems that span several departments are built in phases, and after discovery you get a fixed price for each phase.",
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

const automationAreas = [
  {
    title: "Sales and order pipeline",
    text: "Leads, quotations, follow-ups and dealer orders, built around how you sell. Enquiries from WhatsApp land in one place, discounts above a limit go for approval, and dispatch is told automatically.",
  },
  {
    title: "Purchase, stock and production",
    text: "Purchase orders, goods receipts, batch tracking and reorder levels, linked to your accounts so nobody types the same entry twice.",
  },
  {
    title: "Approvals",
    text: "Purchase, discount, expense and leave approvals with limits and a record of who approved what. Approvers get a link on their phone, so orders don't wait in someone's inbox.",
  },
  {
    title: "Management dashboards",
    text: "Receivables, pipeline, stock age and production output on one screen, pulled from your systems rather than compiled by hand.",
  },
  {
    title: "Integrations",
    text: "Tally, Zoho, HubSpot, Razorpay, GST invoicing and the WhatsApp Business API, connected so that dispatch, billing and accounts share one set of entries.",
  },
  {
    title: "Background workflows",
    text: "n8n, Make or small custom services, whichever is simplest for your team to maintain, for document generation, reminders and alerts.",
  },
];

const steps = [
  { title: "Map the process", text: "We find every hand-over, spreadsheet re-entry and approval that waits on WhatsApp." },
  { title: "Design the data", text: "One set of records for sales, accounts and operations, and the rules that move work between them." },
  { title: "Build and test", text: "We build the workflows and connectors and test them against the awkward cases your team knows about." },
  { title: "Run in parallel", text: "The new system runs beside the old one until it is proven, then we train your team and stay on for support." },
];

const beforeAfter = [
  {
    before: "Sales takes the order on WhatsApp, accounts types it into Tally and dispatch copies it into Excel.",
    after: "The order is entered once. Stock is allocated, the Tally voucher is created and dispatch is told.",
  },
  {
    before: "Purchase approvals wait in a senior manager's inbox for days and hold up production.",
    after: "Approvers tap approve on their phone. Anything over the limit goes up automatically, and every decision is logged.",
  },
  {
    before: "Month-end stock and finance reports take three days to reconcile by hand.",
    after: "The dashboard shows cash, orders and stock as they stand, with nothing to compile.",
  },
];

export default function BusinessAutomationPage() {
  const shortVid = getShortForProduct("cadence");

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(faqSchema) }} />

      <Breadcrumb trail={[{ href: "/", label: "Home" }, { href: "/services", label: "Services" }, { label: "Business automation" }]} />

      <Hero
        accent="mint"
        label="Automation"
        bgWord="FLOW"
        title="Automate the work that slows your business down"
        lead="We replace re-typing, chasing and waiting with connected systems: sales and order tools, approvals, dashboards and links to the software you already use."
        cta={{ href: "/book-consultation", label: "Find what to automate first" }}
      />

      <Block
        title="What changes for your team"
        intro="A typical example from a manufacturer or distributor, before and after."
      >
        <BeforeAfter rows={beforeAfter} />
      </Block>

      <Block title="What we build" intro="Each piece fits into the tools you use today, so you can start with one and add more later." tone="ivory">
        <Items items={automationAreas} />
      </Block>

      <Block title="How a project runs">
        <Steps steps={steps} />
        {shortVid && (
          <figure className="mt-12 max-w-[200px]">
            <YouTubeLite id={shortVid.id} title={shortVid.title} poster={shortVid.poster} isShort showTitle={false} />
            <figcaption className="mt-3 text-[13px] text-mid-grey">{shortVid.title}</figcaption>
          </figure>
        )}
      </Block>

      <Faqs faqs={faqList} tone="ivory" />

      <CallProcess className="!bg-white" />

      <CtaBand
        title="Tell us where your team re-types data or waits for approvals"
        text="We will tell you what can be automated first, and roughly what it would cost."
        cta={{ href: "/book-consultation", label: "Book a 30-minute call" }}
        whatsapp
      />
    </>
  );
}
