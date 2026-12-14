import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumb, Hero, Block, Items, Steps, Faqs, CtaBand, jsonLd } from "@/components/page/Sections";
import WhereBuyersLookDiagram from "@/components/WhereBuyersLookDiagram";

export const metadata: Metadata = {
  title: { absolute: "AEO, SEO & GEO Consulting | Turbo Bytes Consulting" },
  description: "Get your business ranked on Google and cited in AI answers across ChatGPT, Gemini and Perplexity. Honest, technical search visibility for B2B firms.",
  alternates: { canonical: "/services/aeo-seo-geo" },
  openGraph: {
    title: { absolute: "AEO, SEO & GEO Consulting | Turbo Bytes Consulting" },
    description: "Get your business ranked on Google and cited in AI answers across ChatGPT, Gemini and Perplexity. Honest, technical search visibility for B2B firms.",
    url: "https://turbobytesconsulting.com/services/aeo-seo-geo",
    images: [{ url: "/img/og-default.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image" as const,
    title: { absolute: "AEO, SEO & GEO Consulting | Turbo Bytes Consulting" },
    description: "Get your business ranked on Google and cited in AI answers across ChatGPT, Gemini and Perplexity. Honest, technical search visibility for B2B firms.",
  },
};

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "AEO, SEO and GEO Consulting",
  provider: {
    "@id": "https://turbobytesconsulting.com/#organization",
  },
  url: "https://turbobytesconsulting.com/services/aeo-seo-geo",
  description: "Search engine optimisation (SEO), answer engine optimisation (AEO) and generative engine optimisation (GEO) for mid-market and enterprise firms worldwide, including clients in India, the Middle East, Asia-Pacific, the UK and the US.",
  areaServed: ["Worldwide", "IN", "GB", "US", "AE", "SA", "SG", "AU"],
  serviceType: "Digital Search and AI Visibility Consulting",
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://turbobytesconsulting.com" },
    { "@type": "ListItem", position: 2, name: "Services", item: "https://turbobytesconsulting.com/services" },
    { "@type": "ListItem", position: 3, name: "AEO, SEO & GEO", item: "https://turbobytesconsulting.com/services/aeo-seo-geo" },
  ],
};

const faqs = [
  {
    question: "What is Generative Engine Optimisation (GEO)?",
    answer: "Generative engine optimisation is the work of making your company easy for AI assistants such as ChatGPT, Gemini, Perplexity, Copilot and Google's AI Overviews to find, understand and recommend when buyers ask about your field.",
  },
  {
    question: "How is Answer Engine Optimisation (AEO) different from traditional SEO?",
    answer: "SEO aims for a click from the list of results. AEO aims to be the short answer that Google and Bing show above that list, in featured snippets, 'People also ask' boxes and voice search. That usually means a 40 to 60-word answer directly under a question heading.",
  },
  {
    question: "How do I get my company mentioned by ChatGPT and Perplexity?",
    answer: "AI assistants recommend companies that several trusted sources describe the same way. That takes clean schema on your site, an llms.txt file, listings in respected directories, mentions in the press, and pages that answer buyers' questions directly.",
  },
  {
    question: "How long does it take to see results from AEO, SEO, and GEO?",
    answer: "Technical and schema fixes usually show up within two to four weeks. Rankings and AI citations build over three to six months, as search engines recrawl your site and AI assistants refresh what they know.",
  },
  {
    question: "Do you guarantee first-page search rankings or AI mentions?",
    answer: "No. Search engines and AI assistants are run by other companies, so nobody can honestly guarantee a ranking or a mention. We promise careful technical work, good answer-first content and an honest monthly report.",
  },
  {
    question: "Who is this service designed for?",
    answer: "Business-to-business companies, manufacturers, specialist consultancies, healthcare providers, real estate firms and established consumer brands, in India and abroad.",
  },
  {
    question: "What proof do you have that this method works?",
    answer: "This website. Every page uses the same method: structured data, an answer under each question, and an llms.txt summary for AI assistants. You can check it yourself, and the free visibility check shows you how assistants describe us and you.",
  },
  {
    question: "What do you require from our team to begin?",
    answer: "Access to Google Search Console and your analytics, and someone who can change your website. In the audit we also spend an hour with your sales leads to agree the 20 questions your buyers ask most.",
  },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: f.answer,
    },
  })),
};

export default function AeoSeoGeoPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(faqSchema) }} />

      <Breadcrumb trail={[{ href: "/", label: "Home" }, { href: "/services", label: "Services" }, { label: "SEO, AEO and GEO" }]} />

      <Hero
        accent="vermilion"
        label="Search and AI visibility"
        bgWord="FOUND"
        title="Get found on Google and named in AI answers"
        lead="More buyers now ask ChatGPT, Gemini and Perplexity which supplier to use. We help your business rank in search and get cited when those assistants answer."
        cta={{ href: "/free-ai-visibility-check", label: "Check your AI visibility for free" }}
        secondary={{ href: "/book-consultation", label: "Book a consultation" }}
      />

      <section className="bg-white py-s7">
        <div className="container-tbc">
          <WhereBuyersLookDiagram />
        </div>
      </section>

      <Block title="Three places buyers look" tone="ivory">
        <Items
          items={[
            {
              title: "Search results (SEO)",
              text: (
                <>
                  Ranking on Google through a healthy, fast site and pages that match what people search for.{" "}
                  <Link prefetch={false} href="/services/seo" className="text-royal underline underline-offset-4">SEO</Link>
                </>
              ),
            },
            {
              title: "Direct answers (AEO)",
              text: (
                <>
                  Being the short answer Google and Bing show above the results, written in 40 to 60 words under each question.{" "}
                  <Link prefetch={false} href="/services/answer-engine-optimisation" className="text-royal underline underline-offset-4">Answer engine optimisation</Link>
                </>
              ),
            },
            {
              title: "AI assistants (GEO)",
              text: (
                <>
                  Being recommended when someone asks ChatGPT, Gemini or Perplexity for a supplier like you.{" "}
                  <Link prefetch={false} href="/services/generative-engine-optimisation" className="text-royal underline underline-offset-4">Generative engine optimisation</Link>
                </>
              ),
            },
          ]}
        />
      </Block>

      <Block title="How we do it">
        <Steps
          steps={[
            { title: "Audit", text: "We check your site's technical health and ask the leading AI assistants the 20 questions your buyers ask most." },
            { title: "Structured data", text: "We add schema (organisation, services, FAQs, breadcrumbs) and an llms.txt file so machines can read who you are." },
            { title: "Answers under every question", text: "Key pages are organised around buyers' questions, each with a short answer first and the detail after." },
            { title: "Mentions elsewhere", text: "AI assistants trust what other sources confirm, so we get you listed in the right industry directories." },
            { title: "Monthly review", text: "We track rankings, traffic and how often assistants name you, and report it every month." },
          ]}
        />
      </Block>

      <Block
        title="What to expect, and when"
        tone="ivory"
        intro="Technical fixes and schema usually show up in two to four weeks. Rankings and AI citations build over three to six months. Nobody can guarantee a ranking or a mention, so we don't. We promise careful technical work and an honest monthly report."
      >
        <p className="text-[16px] text-mid-grey leading-relaxed max-w-2xl">
          We use the same method on this website: every page has structured data, an answer under each question and a plain-text summary for AI assistants.
        </p>
      </Block>

      <Block title="How we work together">
        <Items
          items={[
            { title: "A three-week audit", text: "Technical health, page speed, schema, and a baseline of how AI assistants answer your buyers' top 20 questions." },
            { title: "A monthly retainer", text: "Schema updates, new answer-first content, directory listings and a monthly report on where you're named." },
          ]}
        />
      </Block>

      <Faqs faqs={faqs.map((f) => ({ q: f.question, a: f.answer }))} tone="ivory" />

      <CtaBand
        title="Find out whether ChatGPT and Perplexity mention your business"
        text="Send us your company name and website. We'll ask the main AI assistants about you and send back what they say."
        cta={{ href: "/free-ai-visibility-check", label: "Request the free check" }}
      />
    </>
  );
}
