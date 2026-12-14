import type { Metadata } from "next";
import { Breadcrumb, Hero, Block, Steps, Faqs, CtaBand, FactBand, ColourTiles, MarkList, CYCLE, jsonLd } from "@/components/page/Sections";
import { SIGNAL } from "@/lib/colours";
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
  description: "Search engine optimisation (SEO), answer engine optimisation (AEO) and generative engine optimisation (GEO) for mid-market and enterprise firms in India and abroad.",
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

const workstreams: { title: string; lead: string; items: string[] }[] = [
  {
    title: "Technical health",
    lead: "A site search engines and assistants can read quickly and completely.",
    items: ["Crawl and indexing errors fixed", "Page speed and Core Web Vitals", "Sitemaps, canonicals and redirects", "Mobile layout and accessibility checks"],
  },
  {
    title: "Structured data",
    lead: "Machine-readable facts about who you are and what you offer.",
    items: ["Organisation, service and product schema", "FAQ and breadcrumb markup", "An llms.txt summary for AI assistants", "Consistent names, addresses and contacts"],
  },
  {
    title: "Answer-first pages",
    lead: "Pages built around the questions buyers actually ask.",
    items: ["The 20 questions your buyers ask most", "A short answer under each heading, detail after", "Comparison and pricing pages buyers search for", "Internal links that connect related answers"],
  },
  {
    title: "Mentions elsewhere",
    lead: "Assistants trust what several independent sources say about you.",
    items: ["Listings in the right industry directories", "Profiles kept consistent across sites", "Reviews and case pages people can verify", "Press and partner mentions where they fit"],
  },
  {
    title: "AI visibility tracking",
    lead: "A record of what ChatGPT, Gemini and Perplexity say about you.",
    items: ["Your top questions asked every month", "Whether you are named, and in what words", "Which competitors are named instead", "Wrong facts flagged and corrected at source"],
  },
  {
    title: "Monthly report",
    lead: "One plain report on what moved and what we do next.",
    items: ["Rankings and organic traffic", "AI mentions against the baseline", "Leads from search, where tracking allows", "Next month's priorities, agreed with you"],
  },
];

const universityWork: { title: string; text: string }[] = [
  { title: "Programme pages", text: "Every course page answers what students ask first: eligibility, fees, duration, intake dates and outcomes, in a short answer before the detail." },
  { title: "Course and campus schema", text: "Course, college and event markup so search engines and assistants read programmes, campuses and admission dates correctly." },
  { title: "Admissions questions", text: "Answer pages for the questions families search for during admissions season, kept in step with the prospectus." },
  { title: "Consistent facts everywhere", text: "Fees, rankings, accreditations and placement figures kept the same across your site and the education directories students use." },
  { title: "Faculty and research", text: "Faculty profiles and research pages structured so expertise is credited to your institution in AI answers." },
  { title: "International students", text: "Pages and language versions for students abroad, with the visa, fee and intake answers they look for." },
];

const universityCycle = [
  { title: "Before applications open", text: "Audit programme pages, fix schema and record how assistants answer the questions students ask about your courses." },
  { title: "While applications are open", text: "Publish and update admissions answers, track enquiries from search and correct wrong facts as they appear." },
  { title: "After results and intake", text: "Update outcomes, placements and rankings so next year's students find current, accurate figures." },
];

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
    answer: "Universities and colleges, business-to-business companies, manufacturers, specialist consultancies, healthcare providers, real estate firms and established consumer brands, in India and abroad.",
  },
  {
    question: "Do you work with universities and colleges?",
    answer: "Yes. Students now ask AI assistants which college to choose for a course, so we make programme pages, admissions answers and course schema clear enough to be cited, and we track how assistants describe your institution through the admissions season.",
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

      <Block title="Three places buyers look" tone="ivory" intro="Each one needs different work. We cover all three in one plan, so your site, your answers and your reputation say the same thing.">
        <ColourTiles
          cols={3}
          tiles={[
            { label: "SEO", title: "Search results", text: "Ranking on Google through a healthy, fast site and pages that match what people search for.", href: "/services/seo" },
            { label: "AEO", title: "Direct answers", text: "Being the short answer Google and Bing show above the results, in 40 to 60 words under each question.", href: "/services/answer-engine-optimisation" },
            { label: "GEO", title: "AI assistants", text: "Being recommended when someone asks ChatGPT, Gemini or Perplexity for a supplier like you.", href: "/services/generative-engine-optimisation" },
          ]}
        />
      </Block>

      <section className="bg-white py-s7" aria-labelledby="workstreams-heading">
        <div className="container-tbc">
          <div className="max-w-3xl mb-12">
            <h2 id="workstreams-heading" className="font-display font-semibold text-[clamp(28px,3vw,42px)] text-ink leading-[1.06] tracking-[-0.035em] mb-4 text-balance">
              What we actually do, in six workstreams
            </h2>
            <p className="text-[16px] text-mid-grey leading-relaxed text-pretty">
              Every engagement covers the same six areas. The audit tells us which ones need the most work on your site.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-ink/15 border border-ink/15">
            {workstreams.map((w, i) => {
              const c = SIGNAL[CYCLE[i % 4]];
              return (
                <article key={w.title} className="bg-paper-light flex flex-col">
                  <div className="flex items-end justify-between p-5 md:p-6 min-h-[110px]" style={{ backgroundColor: c.fill, color: c.ink }}>
                    <h3 className="font-display font-semibold text-[clamp(20px,1.8vw,26px)] leading-[1.05] tracking-[-0.03em]">{w.title}</h3>
                    <span aria-hidden="true" className="text-[11px] font-semibold uppercase tracking-[0.16em]">{String(i + 1).padStart(2, "0")}</span>
                  </div>
                  <div className="p-5 md:p-6">
                    <p className="text-[15px] text-ink leading-relaxed mb-4 text-pretty">{w.lead}</p>
                    <ul className="space-y-2">
                      {w.items.map((it) => (
                        <li key={it} className="flex gap-3 text-[14.5px] text-mid-grey leading-snug">
                          <span aria-hidden="true" className="mt-[6px] h-2 w-2 shrink-0" style={{ backgroundColor: c.fill }} />
                          {it}
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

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

      <FactBand
        title="What to expect, and when. Nobody can guarantee a ranking or a mention, so we don't."
        facts={[
          { big: "3 weeks", text: "for the audit and a baseline of what AI assistants say about you today" },
          { big: "2 to 4 weeks", text: "before technical and schema fixes usually show in search" },
          { big: "3 to 6 months", text: "for rankings and AI citations to build as engines recrawl your site" },
          { big: "Monthly", text: "an honest report on rankings, traffic and where you are named" },
        ]}
      />

      <section id="universities" className="bg-ivory py-s7 scroll-mt-24" aria-labelledby="universities-heading">
        <div className="container-tbc">
          <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] gap-8 lg:gap-16 mb-12">
            <div>
              <span aria-hidden="true" className="block h-2 w-20 bg-[#2F5BFF] mb-6" />
              <h2 id="universities-heading" className="font-display font-semibold text-[clamp(30px,3.4vw,48px)] text-ink leading-[1.04] tracking-[-0.04em] text-balance">
                <span className="block text-[#2A4FE0]">For universities and colleges.</span>
                Students ask AI which college to choose. Make sure it names yours.
              </h2>
            </div>
            <div className="text-[16px] text-mid-grey leading-relaxed space-y-4 text-pretty lg:pt-12">
              <p>
                Applicants and parents now ask ChatGPT, Gemini and Google&apos;s AI answers which institution is best for a course, what it costs and whether graduates get placed. The answer they read is built from your website and the directories that list you.
              </p>
              <p>
                We make your programme and admissions pages clear enough to be quoted, keep your facts the same everywhere they appear, and track how assistants describe you through each admissions season.
              </p>
            </div>
          </div>

          <ColourTiles cols={3} tiles={universityWork.map((u) => ({ title: u.title, text: u.text }))} />

          <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] gap-8 lg:gap-16 mt-16">
            <div>
              <h3 className="font-display font-semibold text-[clamp(24px,2.4vw,32px)] text-ink leading-[1.1] tracking-[-0.03em] mb-3 text-balance">Planned around the admissions year</h3>
              <p className="text-[16px] text-mid-grey leading-relaxed text-pretty">The work follows your intake calendar, so the right answers are live when students are searching.</p>
            </div>
            <Steps steps={universityCycle} />
          </div>
        </div>
      </section>

      <Block title="How we work together" intro="Start with the audit. If the findings are worth acting on, the retainer carries the work forward month by month.">
        <ColourTiles
          cols={2}
          tiles={[
            { label: "Start here", title: "A three-week audit", text: "Technical health, page speed, schema, and a baseline of how AI assistants answer your buyers' top 20 questions." },
            { label: "Then", title: "A monthly retainer", text: "Schema updates, new answer-first content, directory listings and a monthly report on where you're named." },
          ]}
        />
        <div className="mt-8">
          <MarkList cols={1} items={["We use the same method on this website: structured data on every page, an answer under each question and a plain-text summary for AI assistants."]} />
        </div>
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
