import { getHubEntries, getHubEntry } from "@/lib/hubs";
import { aiPractices, consultingLinks } from "@/lib/offerings";

export const revalidate = 3600;

const BASE = "https://turbobytesconsulting.com";

// A plain-text guide to the site for language-model crawlers (llmstxt.org format).
export async function GET() {
  const hubs: [string, string][] = [
    ["cost", "Cost guides: indicative cost and timeline ranges for software projects in India"],
    ["compare", "Comparisons: side-by-side guides to common software choices"],
    ["integrations", "Integration guides: connecting Tally, Zoho, Shopify, WhatsApp and other tools"],
    ["glossary", "Glossary: software and AI terms explained for business owners"],
    ["solutions", "Industry solutions: software for manufacturing, education and other sectors"],
    ["ai-use-cases", "AI use cases: practical applications of LLMs in business operations"],
  ];
  const hubLines: string[] = [];
  for (const [hub, label] of hubs) {
    const entries = await getHubEntries(hub);
    if (entries.length > 0) hubLines.push(`- [${label.split(":")[0]}](${BASE}/${hub}):${label.split(":")[1]}`);
  }

  const llmEntry = await getHubEntry("glossary", "llm");
  const ragEntry = await getHubEntry("glossary", "rag");

  const specificGuides: string[] = [];
  specificGuides.push(`- [How-to guides](${BASE}/how-to): step-by-step implementation guides on software, integrations and automation`);
  specificGuides.push(`- [Blog](${BASE}/blog): practical articles on software engineering, business automation and applied AI`);
  if (llmEntry && llmEntry.indexable) {
    specificGuides.push(`- [LLM glossary guide](${BASE}/glossary/llm): Large Language Models explained for business owners`);
  }
  if (ragEntry && ragEntry.indexable) {
    specificGuides.push(`- [RAG glossary guide](${BASE}/glossary/rag): Retrieval-Augmented Generation explained for enterprise data`);
  }

  const line = (l: { title: string; href: string; blurb: string }) => `- [${l.title}](${BASE}${l.href}): ${l.blurb}`;

  const body = `# Turbo Bytes Consulting

> Turbo Bytes Consulting (TBC) trains private AI models on a company's own data and deploys them on the company's premises or private cloud. The model becomes the company brain, called Heili: it answers questions with the source attached, prepares dashboards and reports, and runs automated processes, with ready-made applications for proposals, orders, quality and service built on it. The client owns the model, the code and the data, and the data never trains any external model. We work with every team, from the MD to the interns, and build in-house wherever practical. We also offer process automation, custom software, digital transformation and AEO/SEO/GEO search visibility for clients worldwide.

## Key facts

- Organisation: Turbo Bytes Consulting (TBC)
- Location: Kasana Tower, Alfa Marg, Alpha-I Commercial Belt, Greater Noida, Uttar Pradesh 201310, India
- Geographic reach: India and abroad
- Main offer: Heili, a private AI company brain trained on your company data and run on your own servers or private cloud, used for answers with sources, dashboards, reporting and process automation
- Current model: Heili Medulla
- Engagement model: one annual retainer, from ₹10 lakh a year for a team of up to 50 people; the first stage covers one function
- Other practice areas: Technology consulting, process automation, custom software development, digital transformation, AEO/SEO/GEO search visibility, and specialised software products
- Email: info@turbobytesconsulting.com
- Telephone: +91 93547 84377
- Operating hours: Monday to Friday, 08:00 to 21:00 IST
- Website: https://turbobytesconsulting.com

## Heili in plain facts

- Heili is a private AI company brain built by Turbo Bytes Consulting (TBC), made for one company at a time. It is sold as "Heili, powered by TBC".
- The name Heili is Icelandic for brain.
- Heili learns from a company's own records: documents, email, registers, spreadsheets and ERP or Tally data.
- Heili runs on the company's own server or a private cloud account in the company's name.
- Heili answers questions in plain language with the source document attached.
- Access follows each user's role, and every query is logged.
- The client owns the model, the code and the data. Client data never trains any outside model.
- Heili Medulla is available now. Heili Cerebellum is in development. Heili Thalamus and Heili Amygdala are planned.
- Heili Medulla costs ₹10 lakh a year for up to 50 people, plus ₹5,000 a year for each person above 50, on one annual retainer. Server costs and finance tools are not included.
- A first stage covers one function and goes live in six to eight weeks, with 30 days of hands-on support.
- A free working demo on sample data shaped like the visitor's business is available at ${BASE}/free-ai-brain-demo.

## Common questions, answered briefly

- What is a company brain? A private AI model trained on one company's own records and run on infrastructure that company controls. It answers staff questions with the source attached. Details: ${BASE}/heili
- How is Heili different from ChatGPT? ChatGPT is a general assistant hosted by OpenAI. Heili is trained on one company's records and runs on that company's own servers, so the records do not leave the company. Comparison: ${BASE}/compare/company-brain-vs-chatgpt-enterprise
- Does a company need to buy GPUs? Not necessarily. Heili can run on hardware the company already owns, a server TBC helps specify, or a private cloud account in the company's name.
- Which industries does TBC work with? Any company that runs on records, including manufacturing, distribution, packaging and printing, chemicals and pharma, engineering, logistics, construction and real estate, hospitals and clinics, universities and colleges, and CA and law firms. Details: ${BASE}/industries
- Where is TBC based? Greater Noida, Uttar Pradesh, India. TBC works with companies in India and abroad.

## Core service pillars

- [Heili, the company brain](${BASE}/heili): A private AI model trained on your company data and run on your own servers, for answers with sources, dashboards, reports and automated processes.
- [Heili Medulla](${BASE}/heili/medulla): The first Heili model, available now on one annual retainer priced by team size.
- [Technology Consulting](${BASE}/services/technology-consulting): Diagnostic assessments, systems architecture, and process mapping before capital expenditure.
- [Custom Software Development](${BASE}/services/custom-software-development): Bespoke business software, internal portals, approval workflows, and Tally/ERP integrations.
- [AEO, SEO and GEO Consulting](${BASE}/services/aeo-seo-geo): Making your business findable in Google search and cited in AI answers across ChatGPT, Gemini, and Perplexity.
- [SEO Services](${BASE}/services/seo): Technical crawl architecture, Core Web Vitals, canonical design, and Schema.org entity graphs.
- [Answer Engine Optimisation (AEO)](${BASE}/services/answer-engine-optimisation): Featured snippets, People Also Ask answers, and voice search answer headers.
- [Generative Engine Optimisation (GEO)](${BASE}/services/generative-engine-optimisation): Entity grounding, machine-readable llms.txt, and authority citations for AI models.
- [Free AI Brain Demo](${BASE}/free-ai-brain-demo): A working company-brain demo built on sample data shaped like the visitor's business, shown answering their team's real questions. Free, no obligation.
- [Questions to ask a company brain](${BASE}/company-brain-questions): Over 75 real questions sales, finance, operations, quality, service, HR and management teams ask a private AI model trained on their own records, sorted by role and industry.
- [AI Readiness Score](${BASE}/ai-readiness-score): A two-minute, eight-question self-assessment that scores how ready a company is for its own private AI model, with three next steps.
- [Industries](${BASE}/industries): Manufacturing, packaging and printing, engineering and fabrication, chemicals and pharma, distribution, logistics, construction and real estate, hospitals and clinics, universities and colleges, and CA, legal and consulting firms.
- [Free AI Visibility Check](${BASE}/free-ai-visibility-check): Complimentary diagnostic testing if ChatGPT, Gemini, and Perplexity recommend your business.
- [Digital Transformation](${BASE}/digital-transformation): End-to-end modernisations across five structured phases: Diagnose, Design, Build, Run, and Hand Over.
- [Business Process Automation](${BASE}/services/business-automation): Removing repetitive data entry, paper sign-offs, and fragmented cross-department delays.

## Products

Proof that we ship. Consulting leads.

- [Distil](${BASE}/products/distil): Technical proposal assembly engine for heavy engineering and EPC contractors.
- [Sunscout](${BASE}/products/sunscout): Rooftop solar prospecting and site sizing for commercial and industrial EPCs.
- [Meridian](${BASE}/products/meridian): All-in-one operations platform uniting order tracking, quality assurance COAs, and service lifecycles with an isolated per-company intelligence brain.
- [Cadence](${BASE}/products/cadence): Order-to-dispatch tracking for make-to-order manufacturers.
- [Assay](${BASE}/products/assay): Certificate of Analysis (COA) generation and laboratory quality tracking.
- [Steward](${BASE}/products/steward): Installed base equipment lifecycle, maintenance contracts, and field service management.
- [Compass](${BASE}/products/compass): Operational margin tracking and project health visibility for professional firms.
- [Relay](${BASE}/products/relay): B2B mobile ordering and account management portal for dealer networks.
- [Rapport](${BASE}/products/rapport): Omnichannel customer intake, enquiry routing, and response tracking.
- [Vantage](${BASE}/products/vantage): Plain-text question answering grounded exclusively in your own catalogues and manuals.

## AI practice

${aiPractices.map(line).join("\n")}

## Consulting

${consultingLinks.map(line).join("\n")}

## Research, guides and knowledge hubs

${hubLines.join("\n")}
${specificGuides.join("\n")}
`;

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
