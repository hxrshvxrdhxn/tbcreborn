// Site assistant: answers only from this curated knowledge base, cites the page each
// answer comes from, and says so when it doesn't know. No external AI call, no data stored.

export type KbEntry = {
  id: string;
  q: string; // representative question
  keywords: string; // extra words people use for this topic
  a: string;
  href: string;
  label: string;
};

export const KB: KbEntry[] = [
  {
    id: "what-is-brain",
    q: "What is a private AI brain for a company?",
    keywords: "company brain private ai model llm what do you do explain trained own data",
    a: "We train a private AI model on your company's own data (ERP, documents, email, past quotations) and run it on your own server or private cloud. Your team asks questions in plain English and gets answers with the source document attached.",
    href: "/services/custom-llm",
    label: "Custom LLM and company brain",
  },
  {
    id: "how-it-works",
    q: "How does it work?",
    keywords: "how works steps process rag retrieval embed vectors index fine tune technical architecture",
    a: "Seven steps: connect your data, split documents into passages and index them by meaning, retrieve the closest passages for each question, let an open-source model fine-tuned on your vocabulary write the answer with its sources, refuse when the answer is not in your data, test on 100 real questions, and deploy on your own server.",
    href: "/services/custom-llm",
    label: "How the company brain works",
  },
  {
    id: "data-safety",
    q: "Is my data safe? Does it leave our building?",
    keywords: "data safe secure privacy leave cloud chatgpt openai train confidential security on premise",
    a: "The model runs on your own server or private cloud, so your data does not leave your control. It is trained only on your data and never used for anyone else. You own the model, the code and the data, and can export everything at any time.",
    href: "/blog/private-ai-vs-chatgpt-for-indian-businesses",
    label: "Private AI vs ChatGPT",
  },
  {
    id: "vs-chatgpt",
    q: "How is this different from ChatGPT?",
    keywords: "chatgpt difference gemini copilot public ai tools why not",
    a: "ChatGPT knows the internet, not your prices, customers or past orders, and pasting company data into it sends that data to someone else's servers. A private brain answers from your own records, shows the source, and runs on your hardware.",
    href: "/blog/private-ai-vs-chatgpt-for-indian-businesses",
    label: "Private AI vs ChatGPT",
  },
  {
    id: "demo",
    q: "Can I see a demo?",
    keywords: "demo free trial see example show sample try",
    a: "Yes. We set up a free demo on sample data shaped like your business and walk your team through it in about 30 minutes. There is no cost and no commitment.",
    href: "/free-ai-brain-demo",
    label: "Request a free demo",
  },
  {
    id: "price",
    q: "How much does it cost?",
    keywords: "price cost pricing fees charges budget expensive quote rates how much",
    a: "It depends on the process and the systems we connect, so we agree a fixed price for a pilot after a short scoping call, and send a written proposal within 48 hours of that call.",
    href: "/book-consultation",
    label: "Book a scoping call",
  },
  {
    id: "pilot",
    q: "What does a pilot include, and how long does it take?",
    keywords: "pilot timeline how long weeks duration start first project scope deliverables",
    a: "A pilot covers one function in six to eight weeks: up to three data sources connected, the private model live on your server with citations, evaluation on at least 100 real questions, one process automated, one live dashboard, full handover of code and model weights, and 30 days of support.",
    href: "/services/custom-llm",
    label: "The pilot",
  },
  {
    id: "readiness",
    q: "Is my company ready for AI?",
    keywords: "ready readiness assessment score check prepared where start",
    a: "Take our 2-minute AI readiness score. It asks eight questions about your data and processes and tells you where you stand and what to fix first.",
    href: "/ai-readiness-score",
    label: "AI readiness score",
  },
  {
    id: "prepare",
    q: "What should we prepare before building a private AI?",
    keywords: "prepare preparation data needed requirements before start documents clean",
    a: "Pick one process with a clear owner, gather the documents and data it depends on, decide who may see what, and collect 50 to 100 real questions your team asks today. That is enough to start.",
    href: "/blog/what-to-prepare-before-building-a-private-ai-for-your-company",
    label: "What to prepare",
  },
  {
    id: "hardware",
    q: "What hardware or server do we need?",
    keywords: "hardware server gpu infrastructure cloud machine specs run requirements",
    a: "Less than most people expect. Open-source models compressed to 4 bits run on a single server; a 7-billion-parameter model needs roughly 5 GB of memory. We size the server during scoping, and it can also be your own private cloud.",
    href: "/services/custom-llm",
    label: "Deployment",
  },
  {
    id: "tally-erp",
    q: "Can it work with Tally, SAP or our ERP?",
    keywords: "tally erp sap oracle odoo busy excel database integration connect systems sql",
    a: "Yes. It connects to your ERP or database read-only, turns a question into a query, and answers with the number, a small chart and the query it ran, so anyone can check it.",
    href: "/integrations",
    label: "Integrations",
  },
  {
    id: "wrong-answers",
    q: "What if the AI gives a wrong answer or makes things up?",
    keywords: "wrong hallucinate make things up accuracy errors trust reliable mistake",
    a: "Every answer carries its source. If the answer is not in your data, it says so instead of guessing, and numbers always come from your tables, never from the model's memory. We test it on at least 100 real questions before go-live.",
    href: "/services/custom-llm",
    label: "Accuracy",
  },
  {
    id: "industries",
    q: "Which industries do you work with?",
    keywords: "industries sectors manufacturing distribution chemicals pharma packaging engineering logistics construction real estate professional services",
    a: "Mostly founder-led manufacturers and distributors, plus chemicals and pharma, packaging and printing, engineering and fabrication, construction and real estate, logistics and professional services.",
    href: "/industries",
    label: "Industries",
  },
  {
    id: "products",
    q: "What products do you offer?",
    keywords: "products tools software distil sunscout meridian vantage cadence assay steward compass relay rapport",
    a: "Ready-made applications that run on the brain: Distil (complex proposals), Vantage (answers from your documents), Cadence (orders to dispatch), Assay (batch records and COAs), Steward (after-sales service), Compass (projects and timesheets), Relay (dealer ordering), Rapport (enquiries) and Meridian (one operating system for the business).",
    href: "/products",
    label: "Products",
  },
  {
    id: "services",
    q: "What services do you provide?",
    keywords: "services consulting software development automation seo audit training",
    a: "Private AI models and the company brain, business automation, custom software, technology consulting and audits, AI training for teams, and AEO/SEO/GEO so your business shows up in Google and AI assistants.",
    href: "/services",
    label: "Services",
  },
  {
    id: "ownership",
    q: "Who owns the model and the code?",
    keywords: "own ownership ip code weights lock in vendor exit export subscription",
    a: "You do. The model weights, the source code and the data are handed over, and you can export everything in standard formats at any time. There is no lock-in.",
    href: "/services/custom-llm",
    label: "Ownership",
  },
  {
    id: "contact",
    q: "How can I contact you?",
    keywords: "contact phone email call whatsapp talk reach number address location where",
    a: "Email harshvardhan@turbobytesconsulting.com, WhatsApp or call +91 93547 84377, or book a 30-minute call. We are based in Greater Noida and work with clients across India and abroad.",
    href: "/contact",
    label: "Contact",
  },
  {
    id: "questions",
    q: "What questions can the AI brain answer?",
    keywords: "questions examples use cases what can ask answer sales finance quality operations hr management",
    a: "Anything your records already hold: last quoted prices, overdue payments, orders at risk, complaint history, machine service history, policies. We keep a list of over 75 real examples sorted by role and industry.",
    href: "/company-brain-questions",
    label: "Questions to ask your AI brain",
  },
  {
    id: "training",
    q: "Do you train our team?",
    keywords: "training team workshop learn staff employees capability",
    a: "Yes. Every project includes training and documentation, and we run separate AI capability workshops for teams that want to use AI well in their daily work.",
    href: "/services/ai-training",
    label: "AI training",
  },
];

const STOP = new Set(
  "a an the is are was were be to of and or for in on at by with my our your we you i it this that do does can how what which who when where why me us there their have has will would should could about from as into than then them they".split(
    " ",
  ),
);

export function tokens(s: string): string[] {
  return s
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter((w) => w.length > 1 && !STOP.has(w))
    .map((w) => (w.length > 4 && w.endsWith("s") ? w.slice(0, -1) : w));
}

const DOCS = KB.map((e) => tokens(`${e.q} ${e.q} ${e.keywords}`));
const DF = new Map<string, number>();
DOCS.forEach((d) => new Set(d).forEach((t) => DF.set(t, (DF.get(t) || 0) + 1)));
const AVG = DOCS.reduce((s, d) => s + d.length, 0) / DOCS.length;

/** BM25 score of each entry against the question. */
export function score(question: string): { entry: KbEntry; score: number }[] {
  const q = tokens(question);
  const N = DOCS.length;
  return KB.map((entry, i) => {
    const d = DOCS[i];
    let s = 0;
    for (const t of q) {
      const tf = d.filter((w) => w === t).length;
      if (!tf) continue;
      const idf = Math.log(1 + (N - (DF.get(t) || 0) + 0.5) / ((DF.get(t) || 0) + 0.5));
      s += idf * ((tf * 2.2) / (tf + 1.2 * (0.25 + 0.75 * (d.length / AVG))));
    }
    return { entry, score: s };
  }).sort((a, b) => b.score - a.score);
}

export const MIN_SCORE = 2.2;

/** Best answer, or null when nothing in the knowledge base is close enough. */
export function answer(question: string): KbEntry | null {
  const top = score(question)[0];
  return top && top.score >= MIN_SCORE ? top.entry : null;
}
