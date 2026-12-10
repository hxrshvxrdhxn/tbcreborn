import type { Metadata } from "next";
import Link from "next/link";
import { industries } from "@/lib/industries";

const TITLE = "75+ Questions Your Team Could Ask a Private AI Brain | TBC";
const DESC =
  "Real questions sales, finance, quality, operations and management teams ask a private AI model trained on their own company data, sorted by role and industry.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESC,
  alternates: { canonical: "/company-brain-questions" },
  openGraph: {
    title: { absolute: TITLE },
    description: DESC,
    url: "https://turbobytesconsulting.com/company-brain-questions",
    images: [{ url: "/img/og-default.png", width: 1200, height: 630 }],
  },
};

// Questions by role. Each one is answerable from records a typical Indian SME already keeps
// (ERP or Tally, quotations, purchase orders, email, service logs, QC sheets).
const roles: { role: string; why: string; questions: string[] }[] = [
  {
    role: "Sales",
    why: "Quotes and customer history usually sit in email and one person's memory.",
    questions: [
      "What did we last quote this customer for this item, and did they order?",
      "Which enquiries from last month have no quotation yet?",
      "What discount have we given this customer over the last two years?",
      "Which customers have not ordered in 90 days but used to order monthly?",
      "Show every quote above ₹10 lakh still waiting for a decision.",
      "What delivery time did we promise on the last three orders for this product?",
      "Which competitor did we lose to most often this year, and on what reason?",
      "Draft a quotation for this enquiry using our last accepted price and terms.",
    ],
  },
  {
    role: "Finance and accounts",
    why: "The numbers exist in Tally or the ERP, but every question becomes an Excel export.",
    questions: [
      "Which customers are past due by more than 60 days, and how much?",
      "How does this month's purchase spend compare with the same month last year?",
      "Which suppliers raised prices in the last six months, and by how much?",
      "What is our average collection period by customer?",
      "Which invoices are disputed, and what was the reason given?",
      "Show GST input credit we have not matched yet this quarter.",
      "Which projects or orders made a loss after all costs?",
      "What cash do we expect in and out over the next four weeks?",
    ],
  },
  {
    role: "Operations and production",
    why: "Plans change daily and the latest version lives on a whiteboard or in a WhatsApp group.",
    questions: [
      "Which orders are at risk of missing their promised dispatch date this week?",
      "Which raw materials will run out before the next delivery is due?",
      "What caused the most downtime on line 2 last month?",
      "Which jobs are waiting on a drawing or an approval, and from whom?",
      "What is the usual lead time from this supplier, versus what they promise?",
      "Which machine is due for maintenance in the next 15 days?",
      "How many hours did the last three batches of this product take?",
      "What changed in the process sheet for this part since the last revision?",
    ],
  },
  {
    role: "Quality",
    why: "Test results, complaints and certificates are spread across registers and files.",
    questions: [
      "Show every complaint on this product in the last year, with batch and cause.",
      "Which batches failed a test and what happened to them?",
      "Which supplier lots had the most rejections this quarter?",
      "What corrective action did we take the last time this defect appeared?",
      "Which certificates or calibrations expire in the next 30 days?",
      "Pull the test results that went on this customer's certificate.",
    ],
  },
  {
    role: "Service and after-sales",
    why: "Machine history depends on which engineer you ask.",
    questions: [
      "What has gone wrong on this customer's machine since installation?",
      "Which customers have an annual maintenance contract expiring this month?",
      "Which spare parts do we replace most often on this model?",
      "What fixed this error code the last time an engineer saw it?",
      "Which service calls are open for more than three days?",
    ],
  },
  {
    role: "HR and administration",
    why: "Policies exist, but people still call HR to ask the same things.",
    questions: [
      "What is our leave policy for someone who joined mid-year?",
      "Which documents does a new joiner in the plant need to submit?",
      "Who has not completed safety training this year?",
      "What is the approval process for travel above ₹25,000?",
    ],
  },
  {
    role: "Owner and management",
    why: "The MD wants one honest answer, with the source, without waiting for a report.",
    questions: [
      "What were our top ten customers by margin this year, against last year?",
      "Which three problems came up most in customer complaints this quarter?",
      "What is stuck, and who is it waiting on?",
      "Summarise what changed in the business this week, with links to the records.",
      "Which salesperson's quotes convert best, and on which products?",
      "If our biggest customer stopped ordering, what share of revenue would we lose?",
    ],
  },
];

const total = roles.reduce((n, r) => n + r.questions.length, 0) + industries.reduce((n, i) => n + (i.questions?.length ?? 0), 0);

export default function CompanyBrainQuestionsPage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "Questions your team could ask a private AI brain",
    description: DESC,
    author: { "@type": "Organization", name: "Turbo Bytes Consulting" },
    publisher: { "@type": "Organization", name: "Turbo Bytes Consulting" },
    mainEntityOfPage: "https://turbobytesconsulting.com/company-brain-questions",
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <section className="bg-forest pt-s7 pb-s6">
        <div className="container-tbc max-w-3xl">
          <hr className="gold-rule mb-6" />
          <h1 className="font-display font-bold text-[clamp(32px,4.5vw,52px)] text-white leading-[1.1] mb-6 text-balance">
            {total} questions your team could ask its own AI brain.
          </h1>
          <p className="text-[clamp(17px,1.2vw,20px)] text-white/80 leading-relaxed text-pretty">
            A private AI brain is an AI model trained on your company&apos;s own records, running on your own server. Your team asks
            in plain English and gets the answer with the document it came from. These are the questions it is built for, sorted by
            role and by industry. Use them to decide where to start.
          </p>
          <nav aria-label="Jump to" className="mt-8 flex flex-wrap gap-2">
            {roles.map((r) => (
              <a key={r.role} href={`#${r.role.toLowerCase().split(" ")[0]}`} className="rounded-full border border-white/30 px-3 py-1.5 text-[13px] text-white hover:bg-white/10">
                {r.role}
              </a>
            ))}
            <a href="#industries" className="rounded-full border border-white/30 px-3 py-1.5 text-[13px] text-white hover:bg-white/10">
              By industry
            </a>
          </nav>
        </div>
      </section>

      <section className="bg-white py-s6 md:py-s7">
        <div className="container-tbc max-w-4xl space-y-14">
          <div className="rounded-[12px] border border-light-grey bg-ivory p-6">
            <h2 className="font-display font-bold text-ink text-[20px] mb-2">How to use this list</h2>
            <ol className="list-decimal pl-5 space-y-1.5 text-[15px] text-ink/80">
              <li>Tick the questions your team asks every week but waits hours or days to answer.</li>
              <li>Note where the answer lives today: the ERP, Tally, email, Excel, paper or one person&apos;s head.</li>
              <li>The role with the most ticks and the fewest systems is the best place for a first pilot.</li>
            </ol>
          </div>

          {roles.map((r) => (
            <div key={r.role} id={r.role.toLowerCase().split(" ")[0]} className="scroll-mt-28">
              <h2 className="section-heading mb-2">{r.role}</h2>
              <p className="text-[15px] text-mid-grey mb-5">{r.why}</p>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {r.questions.map((q) => (
                  <li key={q} className="rounded-[8px] border border-light-grey p-4 text-[15px] text-ink leading-snug">
                    &ldquo;{q}&rdquo;
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div id="industries" className="scroll-mt-28">
            <h2 className="section-heading mb-2">By industry</h2>
            <p className="text-[15px] text-mid-grey mb-6">The same idea, in the language of your trade.</p>
            <div className="space-y-8">
              {industries
                .filter((i) => i.questions?.length)
                .map((i) => (
                  <div key={i.slug}>
                    <h3 className="font-display font-bold text-ink text-[19px] mb-3">
                      <Link href={`/industries/${i.slug}`} className="hover:underline underline-offset-2">
                        {i.name}
                      </Link>
                    </h3>
                    <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {i.questions!.map((q) => (
                        <li key={q} className="rounded-[8px] border border-light-grey p-4 text-[15px] text-ink leading-snug">
                          &ldquo;{q}&rdquo;
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
            </div>
          </div>

          <div className="rounded-[12px] bg-forest p-8 text-white">
            <h2 className="font-display font-bold text-[24px] mb-3 text-balance">See it answer your questions, on sample data, free.</h2>
            <p className="text-white/80 text-[16px] mb-6">
              Send us three questions from this list. We build a working version on sample data shaped like your business and show
              it answering them, each with its source. No real data needed.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link href="/free-ai-brain-demo" className="rounded-lg bg-white text-forest font-display font-semibold px-5 py-3">
                Request a free demo
              </Link>
              <Link href="/ai-readiness-score" className="rounded-lg border border-white/40 text-white font-display font-semibold px-5 py-3">
                Take the 2-minute readiness score
              </Link>
            </div>
          </div>

          <p className="text-[14px] text-mid-grey">
            Related: <Link href="/blog/what-to-prepare-before-building-a-private-ai-for-your-company" className="text-royal underline underline-offset-2">what to prepare before building a private AI</Link>,{" "}
            <Link href="/blog/private-ai-vs-chatgpt-for-indian-businesses" className="text-royal underline underline-offset-2">private AI vs ChatGPT</Link>, and{" "}
            <Link href="/services/custom-llm" className="text-royal underline underline-offset-2">how the company brain works</Link>.
          </p>
        </div>
      </section>
    </>
  );
}
