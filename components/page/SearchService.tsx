import Link from "next/link";
import { Breadcrumb, Hero, Block, Items, Faqs, CtaBand, jsonLd } from "@/components/page/Sections";

/* Shared layout for the SEO, AEO and GEO pages. */
export default function SearchService({
  crumb,
  title,
  lead,
  cta,
  whatTitle,
  whatIntro,
  what,
  related,
  faqs,
  ctaTitle,
  ctaText,
  schemas,
}: {
  crumb: string;
  title: string;
  lead: string;
  cta: string;
  whatTitle: string;
  whatIntro?: string;
  what: { title: string; text: string }[];
  related: { href: string; title: string; text: string }[];
  faqs: { question: string; answer: string }[];
  ctaTitle: string;
  ctaText: string;
  schemas: unknown[];
}) {
  return (
    <>
      {schemas.map((s, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(s) }} />
      ))}

      <Breadcrumb
        trail={[
          { href: "/", label: "Home" },
          { href: "/services/aeo-seo-geo", label: "Search and AI visibility" },
          { label: crumb },
        ]}
      />

      <Hero
        accent="vermilion"
        label="Search and AI visibility"
        bgWord="FOUND"
        title={title}
        lead={lead}
        cta={{ href: "/free-ai-visibility-check", label: cta }}
        secondary={{ href: "/book-consultation", label: "Book a consultation" }}
      />

      <Block title={whatTitle} intro={whatIntro}>
        <Items items={what} />
      </Block>

      <Block title="It works best alongside" tone="ivory">
        <ul className="space-y-4 text-[16px] text-mid-grey leading-relaxed">
          {related.map((r) => (
            <li key={r.href}>
              <Link href={r.href} className="font-display font-semibold text-royal underline-offset-4 hover:underline">
                {r.title}
              </Link>
              {": "}
              {r.text}
            </li>
          ))}
        </ul>
      </Block>

      <Faqs faqs={faqs.map((f) => ({ q: f.question, a: f.answer }))} />

      <CtaBand title={ctaTitle} text={ctaText} cta={{ href: "/free-ai-visibility-check", label: cta }} />
    </>
  );
}
