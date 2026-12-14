import type { Metadata } from "next";
import ServiceFooter from "@/components/ServiceFooter";
import CallProcess from "@/components/CallProcess";
import { Breadcrumb, Hero, Block, Items, CtaBand, jsonLd } from "@/components/page/Sections";

export const metadata: Metadata = {
  title: "AI Training & Automation Workshops",
  description:
    "Hands-on AI training and automation workshops for business teams. Custom programmes, action plans, and measurable outcomes. Turbo Bytes Consulting.",
  alternates: {
    canonical: "/services/ai-training",
  },
  openGraph: {
    title: "AI Training & Automation Workshops",
    description:
      "Hands-on AI training and automation workshops for business teams. Custom programmes, action plans, and measurable outcomes. Turbo Bytes Consulting.",
    url: "https://turbobytesconsulting.com/services/ai-training",
    images: [{ url: "/img/og-default.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image" as const,
    title: "AI Training & Automation Workshops",
    description:
      "Hands-on AI training and automation workshops for business teams. Custom programmes, action plans, and measurable outcomes. Turbo Bytes Consulting.",
  },
};

const topics = [
  { title: "What AI can and can't do", text: "For leaders and teams who don't write code. Where it saves time, and where it doesn't." },
  { title: "Finding the work worth automating", text: "Mapping your own processes and picking what to automate first." },
  { title: "The tools, used well", text: "ChatGPT, Claude, Gemini and image tools, on your team's own tasks." },
  { title: "No-code workflows", text: "Automations built with Zapier, Make and n8n." },
  { title: "Writing prompts that work", text: "Getting consistent business output instead of lucky one-offs." },
  { title: "Rules and data privacy", text: "What can go into which tool, and a simple AI policy for your company." },
];

const formats = [
  { title: "In person", text: "Half-day and full-day sessions at your office or a venue nearby." },
  { title: "Live online", text: "Remote cohorts of five to twenty people, with exercises in breakout rooms." },
  { title: "Recorded", text: "Short video modules your team watches in its own time, useful for onboarding." },
  { title: "Monthly advice", text: "A retainer for teams that want help choosing tools and checking their work afterwards." },
];

const SITE = "https://turbobytesconsulting.com";
const trainingSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      name: "AI capability building",
      serviceType: "AI training",
      description: "Hands-on programmes that teach business teams to use LLMs and neural networks well in their own work.",
      url: `${SITE}/services/ai-training`,
      areaServed: "Worldwide",
      provider: { "@id": `${SITE}/#organization` },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE },
        { "@type": "ListItem", position: 2, name: "Services", item: `${SITE}/services` },
        { "@type": "ListItem", position: 3, name: "AI capability building", item: `${SITE}/services/ai-training` },
      ],
    },
  ],
};

export default function AITrainingPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(trainingSchema) }} />

      <Breadcrumb trail={[{ href: "/", label: "Home" }, { href: "/services", label: "Services" }, { label: "AI training" }]} />

      <Hero
        accent="sun"
        label="Training"
        bgWord="TRAIN"
        title="AI training for business teams, built around your own work"
        lead="Hands-on sessions that use your tools and your processes, and end with a plan your team can start on the next morning. Sessions can be booked with five working days' notice."
        cta={{ href: "/book-consultation", label: "Plan a session with us" }}
      />

      <Block title="What we teach" intro="We pick from these topics to fit your team. Nobody sits through a slide deck about the history of AI.">
        <Items items={topics} />
      </Block>

      <Block title="How it's delivered" tone="ivory">
        <Items items={formats} />
      </Block>

      <Block
        title="Every programme ends with a written plan"
        intro="Your team leaves with a short plan written for your company: the tasks worth automating first, the tools to use for each, and what to expect from them."
      >
        <p className="text-[16px] text-mid-grey leading-relaxed max-w-2xl">
          It is the same plan we would follow if you hired us to build it, so you can carry it out yourselves or with us.
        </p>
      </Block>

      <ServiceFooter />
      <CallProcess />

      <CtaBand
        title="Tell us about your team"
        text="We shape each programme around your tools and goals. The first call is free."
        cta={{ href: "/book-consultation", label: "Book a call" }}
      />
    </>
  );
}
