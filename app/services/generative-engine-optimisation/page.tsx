import type { Metadata } from "next";
import SearchService from "@/components/page/SearchService";

export const metadata: Metadata = {
  title: { absolute: "Generative Engine Optimisation (GEO) | Turbo Bytes" },
  description: "Position your company to be cited by ChatGPT, Perplexity, Gemini and Copilot. Entity authority, brand mentions, and machine-readable llms.txt.",
  alternates: { canonical: "/services/generative-engine-optimisation" },
  openGraph: {
    title: { absolute: "Generative Engine Optimisation (GEO) | Turbo Bytes" },
    description: "Position your company to be cited by ChatGPT, Perplexity, Gemini and Copilot. Entity authority, brand mentions, and machine-readable llms.txt.",
    url: "https://turbobytesconsulting.com/services/generative-engine-optimisation",
    images: [{ url: "/img/og-default.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image" as const,
    title: { absolute: "Generative Engine Optimisation (GEO) | Turbo Bytes" },
    description: "Position your company to be cited by ChatGPT, Perplexity, Gemini and Copilot. Entity authority, brand mentions, and machine-readable llms.txt.",
  },
};

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Generative Engine Optimisation Services",
  provider: {
    "@id": "https://turbobytesconsulting.com/#organization",
  },
  url: "https://turbobytesconsulting.com/services/generative-engine-optimisation",
  description: "Generative engine optimisation (GEO) consulting to earn citations and recommendations across ChatGPT, Gemini, Perplexity, Copilot, and Google AI Overviews for businesses worldwide.",
  areaServed: ["Worldwide", "IN", "GB", "US", "AE", "SA", "SG", "AU"],
  serviceType: "Generative Engine Optimisation Consulting"
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://turbobytesconsulting.com" },
    { "@type": "ListItem", position: 2, name: "Services", item: "https://turbobytesconsulting.com/services" },
    { "@type": "ListItem", position: 3, name: "Generative Engine Optimisation", item: "https://turbobytesconsulting.com/services/generative-engine-optimisation" }
  ]
};

const faqs = [
  {
    question: "What is Generative Engine Optimisation (GEO)?",
    answer: "Generative Engine Optimisation (GEO) is the systematic process of structuring your company's digital footprint so that artificial intelligence assistants—such as ChatGPT, Google Gemini, Perplexity AI, Microsoft Copilot, and Google AI Overviews—cite your firm as a verified authority when prospective buyers ask for recommendations."
  },
  {
    question: "How do AI models decide which companies to mention?",
    answer: "Large language models evaluate entity authority, independent third-party consensus, and information clarity. They synthesize responses by drawing from authoritative web registries, verified partner directories, Schema.org entity graphs, machine-readable documentation feeds (such as llms.txt), and clear answer-first technical guides."
  },
  {
    question: "Can any consultancy guarantee that ChatGPT will mention our brand?",
    answer: "No. Anyone claiming guaranteed citations in ChatGPT or Gemini is misrepresenting how generative AI works. AI models generate responses dynamically based on probabilistic token selection and evolving retrieval-augmented generation (RAG) indexes. We guarantee the rigorous technical, semantic, and citation groundwork required to maximize inclusion."
  },
  {
    question: "What is an llms.txt file and why does it matter?",
    answer: "An llms.txt file is an emerging web standard that provides large language models with a curated, machine-readable markdown overview of your company, core offerings, technical capabilities, and primary documentation, allowing AI crawlers to parse your entity information cleanly without noise."
  },
  {
    question: "How long does it take for AI models to start citing our business?",
    answer: "While real-time search-augmented models like Perplexity and Google AI Overviews can reflect technical and schema updates within four to eight weeks, foundational model updates typically take three to six months as AI providers refresh their web crawl corpora and fine-tuning datasets."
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

export default function GeoServicePage() {
  return (
    <SearchService
      crumb={"Generative engine optimisation"}
      title={"Generative engine optimisation: get recommended by AI assistants"}
      lead={"When buyers ask ChatGPT, Perplexity or Gemini which supplier to use, we want your company in the answer. We work with businesses in India and abroad."}
      cta={"Check your AI visibility for free"}
      whatTitle={"What AI assistants look for"}
      whatIntro={"They don't match keywords. They look for a company that is clearly described, and described the same way by other sources."}
      what={[
        { title: "Clear structured data", text: "Schema that says who you are and what you do, linked to official company records." },
        { title: "Other sources that agree", text: "Listings in trade directories, partner sites and industry publications that confirm what you do." },
        { title: "An llms.txt file", text: "A plain-text summary of your services that AI tools can read without wading through web pages." },
        { title: "Pages that answer real questions", text: "Detailed pages that solve the problems your buyers ask about, with facts that can be checked." },
      ]}
      related={[
        { href: "/services/seo", title: "Technical SEO", text: "a fast, clean site that search engines and AI tools can read." },
        { href: "/services/answer-engine-optimisation", title: "Answer engine optimisation", text: "short answers under each question for snippets and voice search." },
      ]}
      faqs={faqs}
      ctaTitle={"Are AI assistants recommending your business?"}
      ctaText={"We'll ask ChatGPT, Gemini and Perplexity about your company and send you what they say."}
      schemas={[serviceSchema, breadcrumbSchema, faqSchema]}
    />
  );
}
