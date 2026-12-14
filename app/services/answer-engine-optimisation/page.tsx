import type { Metadata } from "next";
import SearchService from "@/components/page/SearchService";

export const metadata: Metadata = {
  title: { absolute: "Answer Engine Optimisation (AEO) | Turbo Bytes" },
  description: "Optimise your digital content for featured snippets, People Also Ask, and voice assistants. Clear 40-60 word answers backed by structured data.",
  alternates: { canonical: "/services/answer-engine-optimisation" },
  openGraph: {
    title: { absolute: "Answer Engine Optimisation (AEO) | Turbo Bytes" },
    description: "Optimise your digital content for featured snippets, People Also Ask, and voice assistants. Clear 40-60 word answers backed by structured data.",
    url: "https://turbobytesconsulting.com/services/answer-engine-optimisation",
    images: [{ url: "/img/og-default.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image" as const,
    title: { absolute: "Answer Engine Optimisation (AEO) | Turbo Bytes" },
    description: "Optimise your digital content for featured snippets, People Also Ask, and voice assistants. Clear 40-60 word answers backed by structured data.",
  },
};

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Answer Engine Optimisation Services",
  provider: {
    "@id": "https://turbobytesconsulting.com/#organization",
  },
  url: "https://turbobytesconsulting.com/services/answer-engine-optimisation",
  description: "Answer engine optimisation consulting to capture featured snippets, People Also Ask placements, and voice search answers for growing businesses worldwide.",
  areaServed: ["Worldwide", "IN", "GB", "US", "AE", "SA", "SG", "AU"],
  serviceType: "Answer Engine Optimisation Consulting"
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://turbobytesconsulting.com" },
    { "@type": "ListItem", position: 2, name: "Services", item: "https://turbobytesconsulting.com/services" },
    { "@type": "ListItem", position: 3, name: "Answer Engine Optimisation", item: "https://turbobytesconsulting.com/services/answer-engine-optimisation" }
  ]
};

const faqs = [
  {
    question: "What is the core principle of Answer Engine Optimisation (AEO)?",
    answer: "AEO structures web content so search engines and voice assistants can immediately extract direct answers to specific user questions. This is accomplished by phrasing headings as natural questions, placing a direct 40 to 60-word synthesized answer immediately below the heading, and corroborating it with structured FAQPage and HowTo schema."
  },
  {
    question: "How does AEO help B2B and industrial companies?",
    answer: "B2B buyers, procurement leads, and technical directors search with complex, highly specific questions regarding specifications, compliance, lead times, and process trade-offs. Winning the featured snippet or People Also Ask answer establishes your company as the category authority before the buyer ever clicks a competitors link."
  },
  {
    question: "Does AEO replace traditional search engine optimisation?",
    answer: "No. AEO builds directly upon technical SEO. A website must have clean crawlability, indexation, and domain authority for Google or Bing to elevate its content into answer boxes or featured snippets."
  },
  {
    question: "How do you identify which questions to target?",
    answer: "We analyze actual buyer queries from Google Search Console, sales team call logs, customer service inquiries, and conversational data from search engines to identify high-intent questions prospective clients ask during their evaluation phase."
  },
  {
    question: "How does AEO connect with Generative Engine Optimisation (GEO)?",
    answer: "The same structured, answer-first content that search engines use to populate featured snippets is heavily favoured by generative AI assistants like ChatGPT and Perplexity when synthesizing answers to user prompts."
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

export default function AeoServicePage() {
  return (
    <SearchService
      crumb={"Answer engine optimisation"}
      title={"Answer engine optimisation: be the answer Google shows first"}
      lead={"We rewrite your key pages so each buyer question has a short, clear answer under it, the kind Google and Bing lift into featured snippets, 'People also ask' boxes and voice answers."}
      cta={"Check your pages for free"}
      whatTitle={"What a winning answer looks like"}
      
      what={[
        { title: "A heading that asks the buyer's question", text: "Written the way people actually type or say it." },
        { title: "A 40 to 60-word answer right under it", text: "Short and factual enough for search engines to quote as it is." },
        { title: "Structured data around it", text: "FAQ and how-to schema that marks where each question and answer starts and ends." },
      ]}
      related={[
        { href: "/services/seo", title: "Technical SEO", text: "so search engines can crawl and index your pages quickly." },
        { href: "/services/generative-engine-optimisation", title: "Generative engine optimisation", text: "so AI assistants such as ChatGPT and Perplexity recommend you." },
      ]}
      faqs={faqs}
      ctaTitle={"Find out whether your pages can win answer boxes"}
      ctaText={"The free check shows how your site does in featured snippets and AI answers."}
      schemas={[serviceSchema, breadcrumbSchema, faqSchema]}
    />
  );
}
