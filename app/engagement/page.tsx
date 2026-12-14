import type { Metadata } from "next";
import { Breadcrumb, Hero, Block, Steps, CtaBand, jsonLd } from "@/components/page/Sections";

export const metadata: Metadata = {
  title: { absolute: "Engagement Model | Turbo Bytes Consulting" },
  description:
    "How we work and how to begin: a business diagnostic, a full process redesign, or ongoing advisory. Every engagement is scoped after a first conversation.",
  alternates: {
    canonical: "/engagement",
  },
  openGraph: {
    title: { absolute: "Engagement Model | Turbo Bytes Consulting" },
    description:
      "How we work and how to begin: a business diagnostic, a full process redesign, or ongoing advisory. Every engagement is scoped after a first conversation.",
    url: "https://turbobytesconsulting.com/engagement",
    images: [{ url: "/og-default.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image" as const,
    title: { absolute: "Engagement Model | Turbo Bytes Consulting" },
    description:
      "How we work and how to begin: a business diagnostic, a full process redesign, or ongoing advisory. Every engagement is scoped after a first conversation.",
  },
};

const ways = [
  {
    title: "Business diagnostic",
    time: "Two weeks",
    text: "We look at how your operations, structure and day-to-day work actually run, and give you a report with the findings ranked and a plan for the next 30, 60 and 90 days.",
  },
  {
    title: "Restructuring and redesign",
    time: "Four to eight weeks",
    text: "The diagnostic, then the redesign: who decides what, what each role is responsible for, getting the leadership team agreed, and a plan for putting it in place.",
  },
  {
    title: "Ongoing advice",
    time: "Month to month",
    text: "A weekly check-in, help with decisions as they come up, and a senior person keeping the main projects on track.",
  },
];

const steps = [
  { title: "A first call", text: "30 to 45 minutes on what you want to achieve, what's in the way and what the work might cover." },
  { title: "A written proposal", text: "Scope, method, what you get, timing and price, within 48 hours of the call." },
  { title: "Kick-off", text: "We meet the people involved and agree how we'll work. Work usually starts within five working days." },
  { title: "The work", text: "Agreed milestones, a short progress note every week and one senior person as your contact." },
  { title: "A close-out review", text: "What was achieved against what we agreed, what we learned and what to do next." },
];

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://turbobytesconsulting.com/engagement#webpage",
      url: "https://turbobytesconsulting.com/engagement",
      name: "Engagement Model | Turbo Bytes Consulting",
      description: "How we work and how to begin: a business diagnostic, a full process redesign, or ongoing advisory.",
      publisher: { "@id": "https://turbobytesconsulting.com/#organization" },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://turbobytesconsulting.com" },
        { "@type": "ListItem", position: 2, name: "Engagement", item: "https://turbobytesconsulting.com/engagement" },
      ],
    },
  ],
};

export default function EngagementPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(schema) }} />

      <Breadcrumb trail={[{ href: "/", label: "Home" }, { label: "How we work" }]} />

      <Hero
        accent="sun"
        label="How we work"
        bgWord="WORK"
        title="We agree what success looks like before we start, then work to it"
        lead="You pay for a result we've both written down, not for hours. Here are the three ways most clients start."
        cta={{ href: "/book-consultation", label: "Book a first call" }}
      />

      <Block
        title="Three ways to work with us"
        tone="ivory"
        intro="Every engagement is scoped after a first conversation. Within 48 hours of the call you get a written proposal with the scope, timing, what the work should do for the business, and the price."
      >
        <dl className="grid grid-cols-1 md:grid-cols-3 gap-x-12 gap-y-10">
          {ways.map((w) => (
            <div key={w.title}>
              <dt className="font-display font-semibold text-[20px] text-ink mb-1">{w.title}</dt>
              <dd className="text-[14px] text-mid-grey mb-3">{w.time}</dd>
              <dd className="text-[16px] text-mid-grey leading-relaxed">{w.text}</dd>
            </div>
          ))}
        </dl>
      </Block>

      <Block title="From the first call to the result">
        <Steps steps={steps} />
      </Block>

      <CtaBand
        title="Start with a 30-minute call"
        text="There's no obligation. We'll tell you honestly whether and how we can help."
        cta={{ href: "/book-consultation", label: "Book a first call" }}
      />
    </>
  );
}
