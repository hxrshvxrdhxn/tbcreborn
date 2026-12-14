import Link from "next/link";
import type { ConsultingService } from "@/lib/offerings";
import { consultingLinks } from "@/lib/offerings";
import { Breadcrumb, Hero, Block, Steps, Faqs, CtaBand, jsonLd } from "@/components/page/Sections";

const SITE = "https://turbobytesconsulting.com";

function getRelevantProductsForService(serviceSlug: string) {
  switch (serviceSlug) {
    case "custom-software-development":
      return [
        { title: "Distil", href: "/products/distil", blurb: "turns enquiries into full engineering proposals from your approved sections and rates" },
        { title: "Cadence", href: "/products/cadence", blurb: "every order from PO to dispatch on one board" },
        { title: "Sunscout", href: "/products/sunscout", blurb: "finds and sizes commercial rooftop solar prospects" },
      ];
    case "business-automation":
      return [
        { title: "Steward", href: "/products/steward", blurb: "installed base, warranties and AMC service for equipment makers" },
        { title: "Relay", href: "/products/relay", blurb: "dealer orders on WhatsApp, with tier prices, credit terms and schemes applied" },
        { title: "Assay", href: "/products/assay", blurb: "batch records, lab QC and certificates of analysis without re-typing" },
      ];
    case "custom-llm":
    case "ai-training":
    case "ai-applications":
      return [
        { title: "Vantage", href: "/products/vantage", blurb: "answers from your catalogues and manuals, with the page each answer came from" },
        { title: "Distil", href: "/products/distil", blurb: "proposals built from your product specifications and pricing rules" },
        { title: "Rapport", href: "/products/rapport", blurb: "enquiries, client follow-ups and documents for service firms" },
      ];
    case "technology-consulting":
    case "technology-audit":
    case "ai-readiness-assessment":
    case "business-diagnostic":
      return [
        { title: "Compass", href: "/products/compass", blurb: "project status, team workload and milestones for professional firms" },
        { title: "Vantage", href: "/products/vantage", blurb: "search across your technical documents, with sources" },
        { title: "Distil", href: "/products/distil", blurb: "proposals built from approved sections, checked against your rules" },
      ];
    default:
      return [
        { title: "Distil", href: "/products/distil", blurb: "proposals built from approved technical sections" },
        { title: "Vantage", href: "/products/vantage", blurb: "answers from your manuals, with the exact page cited" },
      ];
  }
}

export default function ConsultingServicePage({ s }: { s: ConsultingService }) {
  const url = `${SITE}/services/${s.slug}`;
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: s.title,
        description: s.metaDescription,
        url,
        serviceType: "Consulting",
        areaServed: "Worldwide",
        provider: { "@id": `${SITE}/#organization` },
      },
      {
        "@type": "FAQPage",
        mainEntity: s.faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE },
          { "@type": "ListItem", position: 2, name: "Services", item: `${SITE}/services` },
          { "@type": "ListItem", position: 3, name: s.title, item: url },
        ],
      },
    ],
  };

  const others = consultingLinks.filter((l) => l.href !== `/services/${s.slug}`);
  const relevantProducts = getRelevantProductsForService(s.slug);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(schema) }} />

      <Breadcrumb trail={[{ href: "/", label: "Home" }, { href: "/services", label: "Services" }, { label: s.short }]} />

      <Hero
        accent="sun"
        label="Consulting"
        bgWord="ADVISE" title={s.title} lead={s.lead} cta={{ href: "/book-consultation", label: "Talk through your situation" }} />

      <Block title="What it covers">
        <ul className="list-disc pl-5 marker:text-royal space-y-3 text-[16px] text-ink leading-relaxed">
          {s.covers.map((c) => (
            <li key={c}>{c}</li>
          ))}
        </ul>
      </Block>

      <Block title="How it runs" tone="ivory">
        <Steps steps={s.process.map((p) => ({ title: p.title, text: p.body }))} />
      </Block>

      <Block title="What you get at the end">
        <ul className="list-disc pl-5 marker:text-royal space-y-3 text-[16px] text-ink leading-relaxed">
          {s.deliverables.map((d) => (
            <li key={d}>{d}</li>
          ))}
        </ul>
      </Block>

      <Faqs faqs={s.faqs} tone="ivory" />

      <Block title="Related products and services">
        <ul className="space-y-4 text-[16px] text-mid-grey leading-relaxed">
          {relevantProducts.map((p) => (
            <li key={p.href}>
              <Link href={p.href} className="font-display font-semibold text-royal underline-offset-4 hover:underline">{p.title}</Link>
              {": "}
              {p.blurb}
            </li>
          ))}
          {others.slice(0, 3).map((o) => (
            <li key={o.href}>
              <Link href={o.href} className="font-display font-semibold text-royal underline-offset-4 hover:underline">{o.title}</Link>
            </li>
          ))}
        </ul>
      </Block>

      <CtaBand title="Start with a conversation" text="Tell us what you are dealing with. We reply within one business day." cta={{ href: "/book-consultation", label: "Book a consultation" }} />
    </>
  );
}
