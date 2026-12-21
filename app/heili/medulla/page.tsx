import type { Metadata } from "next";
import { Breadcrumb, Hero, Block, Items, Steps, Faqs, CtaBand, jsonLd } from "@/components/page/Sections";
import { BrainRoadmap, RetainerPricing } from "@/components/page/BrainSections";
import { LAUNCH_MODEL } from "@/lib/brainPlan";

const TITLE = "Heili Medulla: The Core of Your Company Brain | Turbo Bytes Consulting";
const DESCRIPTION =
  "Heili Medulla is the first Heili model: a private AI trained on your company's own records and run on your servers. It answers your team with the source attached, routes approvals and gives the owner one view of everything. From ₹10 lakh a year.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: "/heili/medulla" },
  openGraph: {
    title: { absolute: TITLE },
    description: DESCRIPTION,
    url: "https://turbobytesconsulting.com/heili/medulla",
    images: [{ url: "/img/og-default.png", width: 1200, height: 630 }],
  },
  twitter: { card: "summary_large_image" as const, title: { absolute: TITLE }, description: DESCRIPTION },
};

const productSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Heili Medulla",
  serviceType: "Private company AI trained on the company's own records, deployed on its own servers",
  provider: { "@id": "https://turbobytesconsulting.com/#organization" },
  url: "https://turbobytesconsulting.com/heili/medulla",
  areaServed: "Worldwide",
  description: DESCRIPTION,
};

const does = [
  { title: "Learns from your records", text: "Documents, registers, email, spreadsheets and ERP or Tally exports become one private model that knows how your business works." },
  { title: "Answers with the source", text: "Your team asks in plain language and gets the answer in seconds, with the document or record it came from." },
  { title: "Routes approvals", text: "Quotes, discounts, purchases and leave go to the right person under rules you set, and nobody approves their own request." },
  { title: "Gives the owner one view", text: "See who asked what, who approved what and what the brain knows, in one place." },
  { title: "Shows each person only their part", text: "Access follows each role, so sales sees sales and finance sees finance. Every question is logged." },
  { title: "Runs on your own server", text: "Your data stays on your premises or in a private cloud in your name, and never trains anyone else's AI." },
];

const firstStage = [
  { title: "Understand every team", text: "We talk to every team, from the MD to the interns, to find where knowledge sits and where work stalls." },
  { title: "Prepare your data", text: "We connect and clean your main data sources and set who can see what." },
  { title: "Train and test", text: "Medulla is trained on your records and tested against at least 100 real questions from your team before go-live." },
  { title: "Go live and support", text: "Your team starts using it, with training and 30 days of hands-on support. The first stage takes six to eight weeks." },
];

const faqs = [
  {
    q: "What is Heili Medulla?",
    a: "Heili Medulla is the first and simplest Heili model. It learns from your company's own records, answers your team with the source attached, routes approvals and gives the owner one view of everything. Heili Cerebellum, Heili Thalamus and Heili Amygdala follow.",
  },
  {
    q: "Which businesses is it for?",
    a: "Any company whose know-how sits in documents, registers, email and a few people's heads, whatever the industry or size.",
  },
  {
    q: "What does it cost?",
    a: "One annual retainer: ₹10 lakh a year for up to 50 people, plus ₹5,000 a year for each person above 50. It covers setting up and training Medulla, the tools your team needs around it and maintenance. Server costs and finance tools are not included.",
  },
  {
    q: "Can we see it before we commit?",
    a: "Yes. We build a free working version on sample data shaped like your business, so your team can try the questions they ask every day.",
  },
];

export default function HeiliMedullaPage() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(productSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(faqSchema) }} />

      <Breadcrumb trail={[{ href: "/", label: "Home" }, { href: "/heili", label: "Heili" }, { label: "Medulla" }]} />

      <Hero
        accent="blue"
        label="Heili Medulla · Available now"
        bgWord="MEDULLA"
        title="The core of your company brain"
        lead={`${LAUNCH_MODEL} learns your business from its own records, answers your team with the source attached and routes approvals, all on your own server. The owner holds the keys.`}
        cta={{ href: "/book-consultation", label: "Book a consultation" }}
        secondary={{ href: "#pricing", label: "See pricing" }}
      />

      <Block title="What Medulla does" intro="Everything Medulla does today, for any business that runs on records.">
        <Items items={does} />
      </Block>

      <Block title="How the first stage runs" tone="ivory" intro="We start with one function and one result you can measure, then extend across the business.">
        <Steps steps={firstStage} />
      </Block>

      <RetainerPricing tone="white" />

      <BrainRoadmap tone="ivory" />

      <Faqs faqs={faqs} tone="white" />

      <CtaBand
        title="See what Heili Medulla could do for your business"
        text="In a 30-minute call we look at where your company's knowledge sits and what a first stage would cover. If it isn't the right fit, we'll say so."
        cta={{ href: "/book-consultation", label: "Book a consultation" }}
      />
    </>
  );
}
