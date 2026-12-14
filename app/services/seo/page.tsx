import type { Metadata } from "next";
import SearchService from "@/components/page/SearchService";

export const metadata: Metadata = {
  title: { absolute: "Technical & Entity-Driven SEO Services | Turbo Bytes" },
  description: "Technical and entity-driven search engine optimisation for B2B firms. Clean crawl paths, Core Web Vitals, canonical architecture, and structured data.",
  alternates: { canonical: "/services/seo" },
  openGraph: {
    title: { absolute: "Technical & Entity-Driven SEO Services | Turbo Bytes" },
    description: "Technical and entity-driven search engine optimisation for B2B firms. Clean crawl paths, Core Web Vitals, canonical architecture, and structured data.",
    url: "https://turbobytesconsulting.com/services/seo",
    images: [{ url: "/img/og-default.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image" as const,
    title: { absolute: "Technical & Entity-Driven SEO Services | Turbo Bytes" },
    description: "Technical and entity-driven search engine optimisation for B2B firms. Clean crawl paths, Core Web Vitals, canonical architecture, and structured data.",
  },
};

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Technical and Entity-Driven SEO Services",
  provider: {
    "@id": "https://turbobytesconsulting.com/#organization",
  },
  url: "https://turbobytesconsulting.com/services/seo",
  description: "Enterprise technical SEO, canonical architecture, schema markup, and Core Web Vitals optimisation for B2B companies worldwide, including clients in India, the Middle East, Asia-Pacific, the UK and the US.",
  areaServed: ["Worldwide", "IN", "GB", "US", "AE", "SA", "SG", "AU"],
  serviceType: "Search Engine Optimisation Consulting"
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://turbobytesconsulting.com" },
    { "@type": "ListItem", position: 2, name: "Services", item: "https://turbobytesconsulting.com/services" },
    { "@type": "ListItem", position: 3, name: "SEO", item: "https://turbobytesconsulting.com/services/seo" }
  ]
};

const faqs = [
  {
    question: "What makes technical SEO different from standard content marketing?",
    answer: "Technical SEO focuses on the underlying infrastructure that search engines use to discover, render, and index your website. This includes crawl budget optimization, server response times, canonical tag configurations, XML sitemaps, JSON-LD structured schemas, and Core Web Vitals performance rather than generic blog writing."
  },
  {
    question: "How long does it take for technical SEO changes to show results?",
    answer: "Technical fixes such as resolving 404 crawl errors, implementing canonical tags, and correcting schema errors are typically reflected in Google Search Console within two to three weeks. Ranking gains and traffic growth for competitive commercial keywords develop over three to six months."
  },
  {
    question: "Do you offer guaranteed keyword rankings on Google?",
    answer: "No. We do not guarantee specific ranking positions. Search engines update their ranking algorithms continuously and operate autonomously. We guarantee strict adherence to Google Search Essentials, clean semantic code, robust server performance, and verifiable monthly reporting."
  },
  {
    question: "Can you fix Core Web Vitals failures on our existing website?",
    answer: "Yes. We diagnose and resolve Largest Contentful Paint (LCP), Interaction to Next Paint (INP), and Cumulative Layout Shift (CLS) bottlenecks by refactoring JavaScript bundles, optimising responsive image delivery, deferring non-critical scripts, and tuning web fonts."
  },
  {
    question: "How does your SEO service support AI visibility (AEO and GEO)?",
    answer: "A solid technical SEO foundation is a prerequisite for both Answer Engine Optimisation (AEO) and Generative Engine Optimisation (GEO). If search engine bots cannot crawl your site cleanly or parse your entity relationships, large language models cannot reliably retrieve or cite your content."
  }
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map(f => ({
    "@type": "Question",
    name: f.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: f.answer
    }
  }))
};

export default function SeoServicePage() {
  return (
    <SearchService
      crumb={"SEO"}
      title={"Technical SEO that helps Google understand and rank your pages"}
      lead={"We fix what stops search engines from crawling and ranking your important pages, add structured data, and make the site fast on a phone."}
      cta={"Get a free search and AI check"}
      whatTitle={"What we work on"}
      
      what={[
        { title: "Crawling and indexing", text: "Crawl traps, redirect chains, filtered pages and sitemaps, so Google spends its time on the pages that matter." },
        { title: "Structured data", text: "Schema for your organisation, services, products, FAQs and breadcrumbs, so search engines know exactly what you offer." },
        { title: "Page speed", text: "Faster loading and steadier layouts on phones, through server fixes, modern image formats and less JavaScript." },
        { title: "Duplicates and other countries", text: "Canonical tags, hreflang for sites in several markets, and HTTPS done properly." },
        { title: "Content around your services", text: "Groups of pages that answer what buyers actually search for about your products and services." },
        { title: "Search Console reporting", text: "Indexing, impressions, positions and clicks, checked every month and explained in plain words." },
      ]}
      related={[
        { href: "/services/answer-engine-optimisation", title: "Answer engine optimisation", text: "getting your pages into featured snippets and 'People also ask' boxes." },
        { href: "/services/generative-engine-optimisation", title: "Generative engine optimisation", text: "getting ChatGPT, Gemini and Perplexity to recommend you." },
      ]}
      faqs={faqs}
      ctaTitle={"Start with an audit of your site's search health"}
      ctaText={"Run the free check or book a call, and we'll tell you what is holding your pages back."}
      schemas={[serviceSchema, breadcrumbSchema, faqSchema]}
    />
  );
}
