import type { Metadata } from "next";
import ServiceFooter from "@/components/ServiceFooter";
import CallProcess from "@/components/CallProcess";
import { Breadcrumb, Hero, Block, Items, CtaBand, jsonLd } from "@/components/page/Sections";

const DESCRIPTION =
  "Slate is an AI executive assistant for founders and business leaders: calendar, email, meeting preparation, research and follow-ups, handled every day.";

export const metadata: Metadata = {
  title: "Slate, an AI executive assistant",
  description: DESCRIPTION,
  alternates: { canonical: "/services/slate" },
  openGraph: {
    title: "Slate, an AI executive assistant",
    description: DESCRIPTION,
    url: "https://turbobytesconsulting.com/services/slate",
    images: [{ url: "/img/og-default.png", width: 1200, height: 630 }],
  },
  twitter: { card: "summary_large_image" as const, title: "Slate, an AI executive assistant", description: DESCRIPTION },
};

const work = [
  { title: "Calendar", text: "Finds times, sorts out clashes and handles time zones." },
  { title: "Email", text: "Sorts your inbox by what matters, drafts replies and keeps track of what still needs an answer." },
  { title: "Meeting preparation", text: "Agendas, background on the people you're meeting, and a short brief beforehand." },
  { title: "Follow-ups", text: "Captures the actions from each meeting and chases them until they're done." },
  { title: "Research", text: "Market news, competitor moves and a digest of what changed in your industry." },
  { title: "Documents", text: "First drafts and reviews of proposals, reports, presentations and board papers." },
  { title: "Thinking through decisions", text: "Options laid out with the figures behind each one." },
  { title: "Daily and weekly briefings", text: "What needs you today and this week, shaped to your role." },
  { title: "Your tools", text: "Works with Gmail, Outlook, Slack, Notion, HubSpot, Asana, Trello and others." },
  { title: "Your way of working", text: "Learns how you write and what you prefer, and gets better at both over time." },
];

const who = [
  { title: "Founders", text: "You switch between ten things an hour. Slate takes the admin so you can stay on the decisions." },
  { title: "CEOs and managing directors", text: "Slate filters and prepares what reaches you, so your hours go on what moves the company." },
  { title: "Senior partners", text: "Clients, firm duties and market news all need keeping up with. Slate keeps every thread in view." },
];

const schema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Slate, an AI executive assistant",
  description: DESCRIPTION,
  provider: { "@id": "https://turbobytesconsulting.com/#organization" },
  serviceType: "AI Executive Assistant",
  url: "https://turbobytesconsulting.com/services/slate",
  areaServed: "Worldwide",
  availableChannel: { "@type": "ServiceChannel", serviceUrl: "https://turbobytesconsulting.com/book-consultation" },
};

export default function SlatePage() {
  return (
    <>
      <script id="slate-jsonld" type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(schema) }} />

      <Breadcrumb trail={[{ href: "/", label: "Home" }, { href: "/services", label: "Services" }, { label: "Slate" }]} />

      <Hero
        accent="green"
        label="Slate"
        bgWord="SLATE"
        title="Slate, an AI executive assistant for the people running the company"
        lead="Slate looks after your calendar, inbox, meeting preparation and follow-ups. Setup takes 48 hours, and it takes two to four weeks to learn how you like things done."
        cta={{ href: "/book-consultation", label: "Talk to us about Slate" }}
      />

      <Block title="What Slate does for you" tone="ivory">
        <Items items={work} />
      </Block>

      <Block title="Who it's for">
        <Items items={who} />
      </Block>

      <ServiceFooter />
      <CallProcess />

      <CtaBand
        title="Try Slate on your own week"
        text="Setup takes 48 hours, and we don't charge for the first week while Slate learns how you work."
        cta={{ href: "/book-consultation", label: "Talk to us about Slate" }}
      />
    </>
  );
}
