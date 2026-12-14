
import type { Metadata } from "next";
import Link from "next/link";
import CallProcess from "@/components/CallProcess";
import { Breadcrumb, Hero, Block, Items, Steps, Faqs, CtaBand, jsonLd } from "@/components/page/Sections";

export const metadata: Metadata = {
  title: { absolute: "AI Apps & Chatbot Development | Turbo Bytes Consulting" },
  description: "AI chatbots, document processing and intelligent assistants trained on your company data. Private deployment options, tested for accuracy before launch.",
  alternates: { canonical: "/services/ai-applications" },
  openGraph: {
    title: { absolute: "AI Apps & Chatbot Development | Turbo Bytes Consulting" },
    description: "AI chatbots, document processing and intelligent assistants trained on your company data. Private deployment options, tested for accuracy before launch.",
    url: "https://turbobytesconsulting.com/services/ai-applications",
    images: [{ url: "/img/og-default.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image" as const,
    title: { absolute: "AI Apps & Chatbot Development | Turbo Bytes Consulting" },
    description: "AI chatbots, document processing and intelligent assistants trained on your company data. Private deployment options, tested for accuracy before launch.",
  },
};

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "AI applications that work on your own data",
  provider: {
    "@id": "https://turbobytesconsulting.com/#organization",
  },
  url: "https://turbobytesconsulting.com/services/ai-applications",
  description: "AI chatbots, document processing and assistants trained on your own data. Private deployment options, tested for accuracy before launch.",
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Will the AI make things up?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Our systems answer from your documents and are designed to say \"I do not know\" when the answer is not there. We measure this on a test set of real questions before launch."
      }
    },
    {
      "@type": "Question",
      name: "Where does our data go?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Your choice: a private cloud account you own, or servers on your premises. We do not use your data to train public models."
      }
    },
    {
      "@type": "Question",
      name: "How long does a pilot take?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "A focused proof of concept takes about four weeks. A production system typically follows in six to ten weeks."
      }
    },
    {
      "@type": "Question",
      name: "Does it work in Hindi?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. Assistants can understand and answer in Hindi, English and a mix of both."
      }
    },
    {
      "@type": "Question",
      name: "What does it cost to run?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Running costs depend on usage and hosting. We estimate them during the pilot so there are no surprises."
      }
    }
  ]
};

export default function ServicePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(faqSchema) }} />

      <Breadcrumb trail={[{ href: "/", label: "Home" }, { href: "/services", label: "Services" }, { label: "AI applications" }]} />

      <Hero
        accent="green"
        label="AI applications"
        bgWord="APPS"
        title="AI applications that answer from your own data"
        lead="Chatbots, document processing and internal assistants, connected to your systems and tested on your own questions before anyone relies on them."
        cta={{ href: "/book-consultation", label: "Book a 30-minute scoping call" }}
        secondary={{ href: "/ai-knowledge-portal.html", label: "Try the knowledge portal demo" }}
      />

      <Block title="Where it helps" intro="Most of the businesses we speak to have the same four problems.">
        <Items
          items={[
            { title: "Answers are stuck in documents and people", text: "Staff and customers ask questions that already have answers somewhere, and then wait." },
            { title: "Paperwork is still typed by hand", text: "Invoices, purchase orders and forms are read and re-keyed by staff." },
            { title: "Pilots stall before production", text: "A demo impresses, then accuracy, security and integration problems stop it." },
            { title: "Data can't leave the company", text: "Client and financial data can't simply be pasted into public tools." },
          ]}
        />
      </Block>

      <Block title="What we build" tone="ivory">
        <Items
          items={[
            { title: "Document chatbots", text: "Answers from your policies, manuals and past work, with the source shown." },
            { title: "Customer assistants", text: "Website and WhatsApp assistants in English and Hindi, with handover to a person." },
            { title: "Document processing", text: "Invoices, purchase orders, contracts and forms read straight into your systems." },
            { title: "Proposal and quotation assistants", text: "Technical proposals drafted from a checked library of your past work." },
            { title: "Assistants inside your software", text: "Help built into your CRM, ERP or custom software." },
            {
              title: "Private deployment",
              text: (
                <>
                  Models in your own cloud account or on your own servers. See{" "}
                  <Link href="/services/custom-llm" className="text-royal underline underline-offset-4">custom LLM</Link>.
                </>
              ),
            },
          ]}
        />
      </Block>

      <Block title="How a project runs">
        <Steps
          steps={[
            { title: "Pick the use case", text: "One question your team answers every day, or one document they re-type." },
            { title: "Review the data", text: "We check what you have and whether it is good enough to answer from." },
            { title: "Four-week proof of concept", text: "Measured against questions your team actually gets." },
            { title: "Production build", text: "Connected to your systems, with limits on what it may say and do." },
            { title: "Monthly accuracy reviews", text: "We keep checking the answers after launch." },
          ]}
        />
      </Block>

      <Faqs faqs={faqSchema.mainEntity.map((q) => ({ q: q.name, a: q.acceptedAnswer.text }))} tone="ivory" />

      <CallProcess />

      <CtaBand
        title="Pick one question your team answers every day"
        text="Or one document they re-type. We'll show you what AI can do with it."
        cta={{ href: "/book-consultation", label: "Book a 30-minute scoping call" }}
        whatsapp
      />
    </>
  );
}
