import { Breadcrumb, Hero, Block, Items, Faqs, CtaBand, ColourTiles, jsonLd } from "@/components/page/Sections";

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
        <ColourTiles cols={2} tiles={related.map((r) => ({ label: "Related", title: r.title, text: r.text.charAt(0).toUpperCase() + r.text.slice(1), href: r.href }))} />
      </Block>

      <Faqs faqs={faqs.map((f) => ({ q: f.question, a: f.answer }))} />

      <CtaBand title={ctaTitle} text={ctaText} cta={{ href: "/free-ai-visibility-check", label: cta }} />
    </>
  );
}
