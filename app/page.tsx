import type { Metadata } from "next";
import Link from "next/link";
import BrainSphere from "@/components/BrainSphere";
import { SIGNAL, type Signal } from "@/lib/colours";
import { PosterMeta } from "@/components/page/Sections";
import YouTubeLite from "@/components/YouTubeLite";
import ReelRow from "@/components/heili/ReelRow";
import { reelsFor, reelSchema, HEILI_REELS_UPLOADED } from "@/lib/heiliReels";
import { productReel as homeReel } from "@/lib/productReels";
import HeiliFlow from "@/components/heili/HeiliFlow";
import CompanyMap from "@/components/heili/CompanyMap";
import Icon from "@/components/heili/Icon";
import { IconGrid, StepRail } from "@/components/heili/IconGrid";
import { BrainRoadmap, RetainerPricing } from "@/components/page/BrainSections";
import { BRAIN_NAME, BRAIN_TAGLINE, LAUNCH_MODEL } from "@/lib/brainPlan";

const TITLE = "Heili by TBC: Every Company Deserves Its Own Brain | Turbo Bytes Consulting";
const DESCRIPTION =
  "Every company deserves its own brain. Heili, powered by TBC, is a private AI built for one company at a time, in any industry: it learns from your own records, runs on your servers, answers with the source and keeps the owner in control. Heili Medulla on one annual retainer from ₹10 lakh.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: "/" },
  openGraph: {
    title: { absolute: TITLE },
    description: DESCRIPTION,
    url: "https://turbobytesconsulting.com",
    images: [{ url: "/img/og-default.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image" as const,
    title: { absolute: TITLE },
    description: DESCRIPTION,
  },
};

const faqs = [
  {
    question: "What is a company brain?",
    answer:
      "A company brain is a private AI model trained on your organisation's own documents, records and operating history, and deployed on your servers or a private cloud account in your name. It answers questions with the source attached, supports decisions, produces forecasts, dashboards and reports, and runs automated processes. Unlike public AI tools, it understands how your business works and remains entirely under your control.",
  },
  {
    question: "Where does the model run, and is our data safe?",
    answer:
      "The model runs on your own premises or in a private cloud account registered to your company. Your data never leaves your control and is never used to train a public model or a model for another client. Access follows each user's role, every query is logged, and you can export or delete everything at any time.",
  },
  {
    question: "What data do we need to start?",
    answer:
      "The data your teams already work with: shared drives, manuals and SOPs, emails, spreadsheets, ERP or Tally exports, past quotes and customer history. We work with every team, from the MD to the interns, to identify where the valuable knowledge sits, then clean and structure it before any training begins.",
  },
  {
    question: "How does an engagement start?",
    answer:
      "With one function first: its data, a private model in production, one priority process automated end to end and a live management dashboard, usually within six to eight weeks. From there the brain extends to further teams and processes. Everything runs on one annual retainer.",
  },
  {
    question: "Can we see it working before we commit?",
    answer:
      "Yes. We set up a free demo of a company brain on sample data, so your team can ask it the questions they ask every day before any engagement starts. You can request it from the free AI brain demo page.",
  },
  {
    question: "What is Heili?",
    answer:
      "Heili, powered by TBC, is our company brain. The name is Icelandic for brain. It comes in four models, from the simplest to the most advanced: Heili Medulla, available now, then Heili Cerebellum, Heili Thalamus and Heili Amygdala, which follow.",
  },
  {
    question: "Which industries do you build for?",
    answer:
      "Any company whose know-how sits in documents, registers, email and a few people's heads. That includes manufacturers, distributors, engineering and EPC firms, construction and real estate, logistics, healthcare providers, schools and universities, retail and hospitality, and professional firms such as CA and legal practices.",
  },
  {
    question: "What does it cost?",
    answer:
      "One annual retainer, priced by team size: ₹10 lakh a year for up to 50 people, plus ₹5,000 a year for each person above 50. So a 100-person company pays ₹12.5 lakh a year. It covers setting up and training the brain, the tools your team needs around it, such as a CRM or your website, and maintenance. Server costs and finance tools are not included: you keep Tally or whatever you use for accounts.",
  },
  {
    question: "Does the brain watch my employees?",
    answer:
      "No. It watches the business: dues, deadlines, approvals and figures that look wrong. Any later link to device or security logs is set up with your IT team, a written policy and clear notice to your staff.",
  },
  {
    question: "Do we need to buy servers or GPUs?",
    answer:
      "Not necessarily. We size the infrastructure to your data volumes and usage. The model can run on hardware you already own, a server we help you specify, or a private cloud account in your company's name. You own it in every case.",
  },
  {
    question: "What happens after deployment?",
    answer:
      "We remain accountable for it. We monitor accuracy and outcomes, retrain the model as your business changes, automate further processes and support your teams, so the brain becomes more valuable every quarter.",
  },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: { "@type": "Answer", text: faq.answer },
  })),
};

export const revalidate = 300;


const COMPARE = [
  { topic: "What it knows", general: "The public internet", own: "Your records and history" },
  { topic: "Where your data goes", general: "Someone else's cloud", own: "Stays on your server" },
  { topic: "Can you check it", general: "No source", own: "Source on every answer" },
  { topic: "Who else has it", general: "Every competitor", own: "Only you" },
];

const TRUST: { icon: "server" | "lock" | "key" | "folder"; title: string; text: string }[] = [
  { icon: "server", title: "Runs on your server", text: "Or a private cloud in your company's name." },
  { icon: "lock", title: "Learns only from you", text: "Never trains a public or another client's model." },
  { icon: "key", title: "The owner holds the keys", text: "Who sees what, every question, every approval." },
  { icon: "folder", title: "You own all of it", text: "Model, code and data. Export or delete any time." },
];

const STEPS: { icon: "users" | "database" | "spark" | "rocket"; title: string; text: string; when: string }[] = [
  { icon: "users", title: "Talk to every team", text: "From the MD to the interns", when: "Week 1" },
  { icon: "database", title: "Connect your data", text: "Cleaned, with access set by role", when: "Weeks 2 to 3" },
  { icon: "spark", title: "Train and test", text: "Checked on 100+ real questions", when: "Weeks 4 to 6" },
  { icon: "rocket", title: "Go live and grow", text: "30 days of support, then more teams", when: "Weeks 6 to 8" },
];

const ALSO = [
  { href: "/services/business-automation", title: "Process automation", text: "removes manual entry and hand-offs between teams and systems" },
  { href: "/services/custom-software-development", title: "Custom software", text: "built in-house around how you operate" },
  { href: "/services/aeo-seo-geo", title: "AEO, SEO and GEO", text: "visibility in Google and in ChatGPT, Gemini and Perplexity answers" },
  { href: "/digital-transformation", title: "Digital transformation", text: "from diagnosis to systems in production and trained teams" },
];

const FLOORS: { n: string; title: string; text: string; href: string; signal: Signal }[] = [
  { n: "01 Manufacturing", title: "Factory", text: "Orders to dispatch, stock, batch and quality records", href: "/industries/manufacturing", signal: "blue" },
  { n: "02 Healthcare", title: "Clinic and hospital", text: "SOPs, appointments, billing queries and follow-ups", href: "/heili", signal: "vermilion" },
  { n: "03 Education", title: "School and campus", text: "Admissions, fee queries, timetables and circulars", href: "/heili", signal: "sun" },
  { n: "04 Retail", title: "Stores and online shop", text: "Stock, store sales, returns and supplier orders", href: "/heili", signal: "mint" },
  { n: "05 Hospitality", title: "Hotel and restaurant", text: "Bookings, menus, vendor bills and guest feedback", href: "/heili", signal: "sun" },
  { n: "06 Trade and logistics", title: "Distribution and fleet", text: "WhatsApp orders, rate quotes, dispatch and receivables", href: "/industries/distribution", signal: "mint" },
  { n: "07 Construction and property", title: "Projects and sites", text: "Estimates, site progress, bookings and buyer dues", href: "/industries/construction-real-estate", signal: "blue" },
  { n: "08 Professional services", title: "Firm and office", text: "Client files, precedents, first drafts and due dates", href: "/industries/professional-services", signal: "vermilion" },
];

const heroVideoSchema = {
  "@context": "https://schema.org",
  "@type": "VideoObject",
  name: "Your company brain, in 30 seconds | Turbo Bytes Consulting",
  description:
    "Your company brain is a private AI model trained on your own documents and records, running on your own servers. It answers questions with the source attached, builds your reports and runs routine work end to end.",
  thumbnailUrl: "https://turbobytesconsulting.com/videos/tbc-brain-reel-poster.jpg",
  uploadDate: "2026-12-14",
  duration: "PT34S",
  contentUrl: "https://www.youtube.com/shorts/PZHthOXvXy8",
  embedUrl: "https://www.youtube-nocookie.com/embed/PZHthOXvXy8",
  publisher: { "@id": "https://turbobytesconsulting.com/#organization" },
};

export default function HomePage() {
  const homeReels = reelsFor(["medulla", "knowledge", "sources"]);
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema).replace(/</g, "\\u003c") }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeReels.length > 0 ? homeReels.map((r) => reelSchema(r, HEILI_REELS_UPLOADED)) : heroVideoSchema) }}
      />

      {/* ── 1. HERO: a frame from The Brain reel ── */}
      <section className="relative bg-forest overflow-hidden">
        <span aria-hidden="true" className="poster-bgword bottom-[-0.1em] left-[-0.03em] text-[clamp(140px,26vw,420px)]">BRAIN</span>
        <div className="container-tbc pt-8 md:pt-10">
          <PosterMeta right={BRAIN_TAGLINE} className="text-white/60" />
        </div>
        <div className="container-tbc pt-s6 pb-s6 md:pt-14 md:pb-16 grid grid-cols-1 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] gap-10 lg:gap-16 items-center">
          <div>
            <h1 className="hero-1 font-display font-semibold text-white text-[clamp(36px,4.1vw,60px)] leading-[1.04] tracking-[-0.04em] mb-6 text-balance">
              Every company deserves its own brain,{" "}
              <span className="headline-muted">trained on your own records and running on <span className="text-[#7B95FF]">your servers</span></span>
            </h1>
            <p className="hero-2 font-sans text-[18px] text-white/75 leading-relaxed mb-8 max-w-[560px] text-pretty">
              {BRAIN_NAME} learns your business from your own records, in any industry. Answers come with the source, and you hold the keys.
            </p>
            <div className="hero-3 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <Link href="/book-consultation" prefetch={false} className="btn-primary min-h-[56px] px-9 text-center flex items-center justify-center text-[17px]">
                Book a consultation
              </Link>
              <Link href="/free-ai-brain-demo" prefetch={false} className="inline-flex items-center justify-center min-h-[48px] px-6 text-[15px] font-display font-semibold text-white underline underline-offset-4 decoration-white/40 hover:decoration-white transition-colors">
                See it on sample data
              </Link>
            </div>
          </div>
          <div className="hero-4 w-full max-w-[min(420px,50svh)] mx-auto">
            <BrainSphere label="The Brain: your company's documents and decisions as one private model" />
            <p className="mt-2 text-center text-[11px] font-semibold uppercase tracking-[0.16em] text-white/55">Intelligence. Precision. Growth.</p>
          </div>
        </div>
        <div className="signal-strip" aria-hidden="true"><span /><span /><span /><span /></div>
      </section>

      {/* ── 1a. HEILI IN SHORT FILMS (falls back to the Brain reel until the Heili Shorts are public) ── */}
      <section className="bg-white pt-s6 md:pt-s7" aria-labelledby="video-heading">
        {homeReels.length > 0 ? (
          <div className="container-tbc">
            <div className="max-w-2xl mb-10">
              <h2 id="video-heading" className="font-display font-semibold text-[clamp(28px,3vw,42px)] text-ink leading-[1.06] tracking-[-0.035em] mb-4 text-balance">
                See {BRAIN_NAME} work, <span className="headline-muted">in 15 seconds</span>
              </h2>
              <p className="text-body text-mid-grey text-pretty">
                What {BRAIN_NAME} is, what it remembers for you, and why every answer shows where it came from.
              </p>
            </div>
            <ReelRow reels={homeReels} />
          </div>
        ) : (
          <div className="container-tbc grid grid-cols-1 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] gap-10 lg:gap-16 items-center">
            <div>
              <h2 id="video-heading" className="font-display font-semibold text-[clamp(28px,3vw,42px)] text-ink leading-[1.06] tracking-[-0.035em] mb-4 text-balance">
                What we do, <span className="headline-muted">in 30 seconds</span>
              </h2>
              <p className="text-body text-mid-grey text-pretty max-w-md">
                One private model trained on your company&apos;s data, with the automation and tools your team uses built around it.
              </p>
            </div>
            <figure className="w-full scroll-zoom">
              <YouTubeLite
                id="PZHthOXvXy8"
                title="Your company brain, in 30 seconds"
                poster="/videos/tbc-brain-reel-poster.jpg"
                isShort={true}
              />
            </figure>
          </div>
        )}
      </section>

      {/* ── 1b. GENERAL AI VS YOUR OWN ── */}
      <section className="bg-white pt-s6 md:pt-s7 pb-2" aria-labelledby="why-own-heading">
        <div className="container-tbc">
          <div className="max-w-2xl mb-8">
                        <h2 id="why-own-heading" className="font-display font-bold text-[clamp(26px,2.5vw,34px)] text-ink leading-[1.2] mb-3 text-balance">
              Public AI knows the internet, but your business runs on what only you know
            </h2>
            <p className="text-body text-mid-grey text-pretty">
              General AI gives every company the same answers.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4">
            <div className="border border-ink/15 bg-paper-light p-6 md:p-8">
              <p className="mb-6 flex items-center gap-3 font-display font-semibold text-[20px] text-mid-grey">
                <Icon name="globe" size={26} />
                General AI tools
              </p>
              <ul className="space-y-4">
                {COMPARE.map((row) => (
                  <li key={row.topic} className="flex items-start gap-3">
                    <Icon name="cross" size={22} className="mt-0.5 shrink-0 text-mid-grey" />
                    <span>
                      <span className="block text-[12px] font-semibold uppercase tracking-[0.12em] text-mid-grey">{row.topic}</span>
                      <span className="block text-[17px] text-mid-grey">{row.general}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="p-6 md:p-8" style={{ backgroundColor: SIGNAL.blue.fill, color: SIGNAL.blue.ink }}>
              <p className="mb-6 flex items-center gap-3 font-display font-semibold text-[20px]">
                <Icon name="medulla" size={26} />
                {BRAIN_NAME}, your company brain
              </p>
              <ul className="space-y-4">
                {COMPARE.map((row) => (
                  <li key={row.topic} className="flex items-start gap-3">
                    <Icon name="check" size={22} className="mt-0.5 shrink-0" />
                    <span>
                      <span className="block text-[12px] font-semibold uppercase tracking-[0.12em] text-white/75">{row.topic}</span>
                      <span className="block text-[17px] font-semibold">{row.own}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ── 1c. ONE BRAIN, ANY FLOOR: the reel's colour tiles ── */}
      <section className="bg-white py-s6 md:py-s7" aria-labelledby="floors-heading">
        <div className="container-tbc">
          <h2 id="floors-heading" className="font-display font-semibold text-[clamp(28px,2.9vw,42px)] text-ink leading-[1.08] tracking-[-0.035em] mb-10 text-balance lg:text-wrap">
            <span className="lg:whitespace-nowrap">Factory. Clinic. Campus. Head office.</span>
            <span className="block text-royal">Every company, its own brain.</span>
          </h2>
          <ul className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
            {FLOORS.map((f) => (
              <li key={f.n}>
                <Link
                  href={f.href}
                  prefetch={false}
                  className="group flex flex-col justify-between gap-6 h-full min-h-[190px] md:min-h-0 md:aspect-[5/4] p-5 md:p-6 transition-transform duration-200 ease-tbc hover:-translate-y-1 motion-reduce:hover:translate-y-0"
                  style={{ backgroundColor: SIGNAL[f.signal].fill, color: SIGNAL[f.signal].ink }}
                >
                  <span className="text-[11px] font-semibold uppercase tracking-[0.16em] ">{f.n}</span>
                  <span>
                    <span className="block font-display font-semibold text-[clamp(20px,2vw,28px)] leading-[1.04] tracking-[-0.035em] mb-2">{f.title}</span>
                    <span className="block text-[14px] leading-snug group-hover:underline underline-offset-4">{f.text}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-[15px] text-mid-grey text-pretty max-w-2xl">Not listed? Heili learns from whatever records your business keeps, so it works for any company with documents, registers and email. <Link prefetch={false} href="/industries" className="font-semibold text-royal underline underline-offset-4">See the industries we work with</Link>.</p>
        </div>
      </section>

      {/* ── 2. DATA TO BRAIN ── */}
      <section id="how-it-works" className="bg-forest py-s6 md:py-s7 scroll-mt-24" aria-labelledby="llm-heading">
        <div className="container-tbc">
          <div className="max-w-3xl mb-12">
            <h2 id="llm-heading" className="font-display font-semibold text-[clamp(30px,3.6vw,52px)] text-white leading-[1.04] tracking-[-0.04em] mb-4 text-balance">
              Your records go in. <span className="text-[#7B95FF]">Answers come out.</span>
            </h2>

          </div>

          <HeiliFlow model={LAUNCH_MODEL} />
        </div>
      </section>

      {/* ── 3. WHERE HEILI SITS ── */}
      <section className="bg-ivory py-s6 md:py-s7" aria-labelledby="map-heading">
        <div className="container-tbc grid grid-cols-1 lg:grid-cols-[minmax(0,4fr)_minmax(0,7fr)] gap-10 lg:gap-16 items-center">
          <div>
            <h2 id="map-heading" className="font-display font-semibold text-[clamp(28px,3vw,42px)] text-ink leading-[1.06] tracking-[-0.035em] mb-4 text-balance">
              Where {BRAIN_NAME} sits <span className="headline-muted">in your company</span>
            </h2>
            <p className="text-body text-mid-grey text-pretty">Every team asks the same brain. Each person sees only their part.</p>
          </div>
          <CompanyMap model={BRAIN_NAME} />
        </div>
      </section>

      {/* ── 4. YOUR DATA STAYS YOURS ── */}
      <section className="bg-forest py-s6 md:py-s7" aria-labelledby="trust-heading">
        <div className="container-tbc">
          <div className="max-w-2xl mb-8">
                        <h2 id="trust-heading" className="font-display font-bold text-[clamp(26px,2.5vw,34px)] text-white leading-[1.2] mb-3 text-balance">
              Your data never leaves your control
            </h2>
          </div>
          <IconGrid dark cols={4} items={TRUST} />
        </div>
      </section>

      {/* ── 4a. ROADMAP: today, next, later ── */}
      <BrainRoadmap tone="ivory" />

      {/* ── 5. READY-MADE APPLICATIONS ── */}
      <section className="bg-white py-s6 md:py-s7" aria-labelledby="tools-heading">
        <div className="container-tbc">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div className="max-w-2xl">
                            <h2 id="tools-heading" className="font-display font-bold text-[clamp(26px,2.5vw,34px)] text-ink leading-[1.2] mb-3 text-balance">
                The tools your teams need, built on the same brain
              </h2>
              <p className="text-body text-mid-grey text-pretty">
                The retainer includes the tools each team needs, such as a CRM, your website and internal apps, all running on Heili. These three are already in production.
              </p>
            </div>
            <Link prefetch={false} href="/products" className="text-[15px] font-semibold text-royal underline underline-offset-4 shrink-0">
              See all products
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-x-10 gap-y-14">
            <div className="flex flex-col justify-between">
              <div>
                {homeReel("distil") ? (
                  <div className="mb-5 w-full max-w-[300px]">
                    <YouTubeLite id={homeReel("distil")!.id} title={homeReel("distil")!.title} poster={homeReel("distil")!.poster} isShort showTitle={false} />
                  </div>
                ) : (
                  <div className="mb-5 aspect-video rounded overflow-hidden bg-forest flex items-center justify-center p-4">
                  <svg viewBox="0 0 280 150" className="w-full h-full" aria-hidden="true">
                    <rect x="14" y="52" width="70" height="46" rx="4" fill="#111113" stroke="rgba(255,255,255,0.25)" strokeWidth="1.5" />
                    <text x="49" y="72" textAnchor="middle" fill="#FFFFFF" fontSize="9" fontWeight="600">Enquiry</text>
                    <text x="49" y="85" textAnchor="middle" fill="#7B95FF" fontSize="7">from the client</text>
                    <line x1="84" y1="75" x2="104" y2="75" stroke="#7B95FF" strokeWidth="1" strokeDasharray="3 3" />
                    <circle cx="140" cy="75" r="34" fill="#0B0B0C" stroke="#7B95FF" strokeWidth="2" />
                    <text x="140" y="72" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="bold">Distil</text>
                    <text x="140" y="85" textAnchor="middle" fill="#7B95FF" fontSize="7">sections + rates</text>
                    <line x1="176" y1="75" x2="196" y2="75" stroke="#7B95FF" strokeWidth="1" strokeDasharray="3 3" />
                    <rect x="196" y="44" width="70" height="62" rx="4" fill="#111113" stroke="rgba(255,255,255,0.25)" strokeWidth="1.5" />
                    <text x="231" y="66" textAnchor="middle" fill="#FFFFFF" fontSize="9" fontWeight="600">Proposal</text>
                    <rect x="210" y="76" width="42" height="3" fill="rgba(255,255,255,0.3)" />
                    <rect x="210" y="84" width="34" height="3" fill="rgba(255,255,255,0.3)" />
                    <text x="231" y="99" textAnchor="middle" fill="#7B95FF" fontSize="7">checked by a person</text>
                  </svg>
                </div>
                )}
                <h3 className="font-display font-bold text-[18px] text-ink mb-1">Distil</h3>
                <p className="text-[14px] text-mid-grey leading-relaxed mb-4">
                  Turns a client enquiry into a complete proposal or quotation from your approved sections and rates, with a person reviewing every output.
                </p>
              </div>
              <Link prefetch={false} href="/products/distil" className="text-[14px] font-semibold text-royal underline underline-offset-4">
                More about Distil
              </Link>
            </div>

            <div className="flex flex-col justify-between">
              <div>
                {homeReel("vantage") ? (
                  <div className="mb-5 w-full max-w-[300px]">
                    <YouTubeLite id={homeReel("vantage")!.id} title={homeReel("vantage")!.title} poster={homeReel("vantage")!.poster} isShort showTitle={false} />
                  </div>
                ) : (
                  <div className="mb-5 aspect-video rounded overflow-hidden bg-forest flex items-center justify-center p-4">
                  <svg viewBox="0 0 280 150" className="w-full h-full" aria-hidden="true">
                    <rect x="20" y="22" width="180" height="26" rx="13" fill="#111113" stroke="rgba(255,255,255,0.25)" strokeWidth="1.5" />
                    <text x="34" y="39" fill="#FFFFFF" fontSize="9">What is the torque for valve V-12?</text>
                    <rect x="60" y="60" width="200" height="50" rx="6" fill="#2F5BFF" />
                    <text x="74" y="80" fill="#FFFFFF" fontSize="9" fontWeight="600">45 Nm, tightened in two passes.</text>
                    <text x="74" y="97" fill="rgba(255,255,255,0.8)" fontSize="7">MAINTENANCE MANUAL · PAGE 14</text>
                    <text x="140" y="134" textAnchor="middle" fill="#7B95FF" fontSize="8">Every answer, with the page it came from</text>
                  </svg>
                </div>
                )}
                <h3 className="font-display font-bold text-[18px] text-ink mb-1">Vantage</h3>
                <p className="text-[14px] text-mid-grey leading-relaxed mb-4">
                  Answers questions from your manuals, policies and documents, citing the exact page behind each answer.
                </p>
              </div>
              <Link prefetch={false} href="/products/vantage" className="text-[14px] font-semibold text-royal underline underline-offset-4">
                More about Vantage
              </Link>
            </div>

            <div className="flex flex-col justify-between">
              <div>
                {/* Swap this diagram for a real Meridian screenshot when one is ready. */}
                {homeReel("meridian") ? (
                  <div className="mb-5 w-full max-w-[300px]">
                    <YouTubeLite id={homeReel("meridian")!.id} title={homeReel("meridian")!.title} poster={homeReel("meridian")!.poster} isShort showTitle={false} />
                  </div>
                ) : (
                  <div className="mb-5 aspect-video rounded overflow-hidden bg-forest flex items-center justify-center p-4">
                  <svg viewBox="0 0 280 150" className="w-full h-full text-white" aria-hidden="true">
                    {/* Central Meridian Hub */}
                    <circle cx="140" cy="75" r="32" fill="#0B0B0C" stroke="#7B95FF" strokeWidth="2" />
                    <text x="140" y="72" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="bold">Meridian</text>
                    <text x="140" y="85" textAnchor="middle" fill="#7B95FF" fontSize="8">Core Brain</text>
                    
                    {/* Orbiting nodes */}
                    {/* Orders (Cadence) */}
                    <circle cx="45" cy="45" r="22" fill="#111113" stroke="rgba(255,255,255,0.25)" strokeWidth="1.5" />
                    <text x="45" y="44" textAnchor="middle" fill="#FFFFFF" fontSize="8" fontWeight="600">Orders</text>
                    <text x="45" y="53" textAnchor="middle" fill="#7B95FF" fontSize="7">Cadence</text>
                    <line x1="67" y1="52" x2="110" y2="67" stroke="#7B95FF" strokeWidth="1" strokeDasharray="3 3" />
                    
                    {/* QA Certs (Assay) */}
                    <circle cx="235" cy="45" r="22" fill="#111113" stroke="rgba(255,255,255,0.25)" strokeWidth="1.5" />
                    <text x="235" y="44" textAnchor="middle" fill="#FFFFFF" fontSize="8" fontWeight="600">Lab QA</text>
                    <text x="235" y="53" textAnchor="middle" fill="#7B95FF" fontSize="7">Assay</text>
                    <line x1="213" y1="52" x2="170" y2="67" stroke="#7B95FF" strokeWidth="1" strokeDasharray="3 3" />
                    
                    {/* Service (Steward) */}
                    <circle cx="140" cy="132" r="16" fill="#111113" stroke="rgba(255,255,255,0.25)" strokeWidth="1.5" />
                    <text x="140" y="135" textAnchor="middle" fill="#7B95FF" fontSize="7">Steward</text>
                    <line x1="140" y1="107" x2="140" y2="116" stroke="#7B95FF" strokeWidth="1" strokeDasharray="3 3" />
                  </svg>
                </div>
                )}
                <h3 className="font-display font-bold text-[18px] text-ink mb-1">Meridian</h3>
                <p className="text-[14px] text-mid-grey leading-relaxed mb-4">
                  One platform where orders, customer service and daily operations share one private company brain.
                </p>
              </div>
              <Link prefetch={false} href="/products/meridian" className="text-[14px] font-semibold text-royal underline underline-offset-4">
                More about Meridian
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── 6. HOW WE WORK ── */}
      <section className="bg-forest py-s6 md:py-s7" aria-labelledby="how-we-work-heading">
        <div className="container-tbc">
          <h2 id="how-we-work-heading" className="font-display font-semibold text-[clamp(28px,3vw,42px)] text-white leading-[1.06] tracking-[-0.035em] mb-12 text-balance">
            Live in six to eight weeks
          </h2>
          <StepRail dark steps={STEPS} />
        </div>
      </section>

      {/* ── 6a. PRICING ── */}
      <RetainerPricing tone="white" />

      {/* ── 7. ALSO FROM TBC ── */}
      <section className="bg-ivory py-s6 md:py-s7" aria-labelledby="also-heading">
        <div className="container-tbc max-w-4xl">
                    <h2 id="also-heading" className="font-display font-bold text-[clamp(26px,2.5vw,34px)] text-ink leading-[1.2] mb-3 text-balance">
            Other work we do
          </h2>
          <ul className="mt-6 space-y-3 text-[16px] text-mid-grey leading-relaxed">
            {ALSO.map((a) => (
              <li key={a.href}>
                <Link href={a.href} prefetch={false} className="font-display font-semibold text-royal underline underline-offset-4">
                  {a.title}
                </Link>
                {", "}
                {a.text}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── 8. FAQS ── */}
      <section className="bg-white py-s6 md:py-s7" aria-labelledby="home-faq-heading">
        <div className="container-tbc max-w-4xl">
          <div className="mb-8">
                        <h2 id="home-faq-heading" className="font-display font-bold text-[clamp(24px,2.5vw,32px)] text-ink leading-[1.2] mb-2">
              Frequently asked questions
            </h2>
          </div>
          <div>
            {faqs.map((f, i) => (
              <details key={i} className="group py-5 border-b border-light-grey last:border-b-0">
                <summary className="font-display font-bold text-[16px] text-ink cursor-pointer list-none flex items-center justify-between gap-4">
                  <span>{f.question}</span>
                  <span className="text-mid-grey text-[18px] transition-transform group-open:rotate-45" aria-hidden="true">+</span>
                </summary>
                <p className="text-mid-grey leading-relaxed mt-3 text-pretty text-[15px]">
                  {f.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ── 9. CTA BAND ── */}
      <section className="cta-field py-s7 text-center">
        <div className="container-tbc">
          <h2 className="font-display font-semibold text-[clamp(32px,4.4vw,60px)] text-white leading-[1.04] tracking-[-0.04em] mb-5 text-balance max-w-4xl mx-auto">
            See what Heili could do for your business
          </h2>
          <p className="text-body text-white mb-8 text-pretty max-w-2xl mx-auto">
            A 30-minute call. If it isn&apos;t the right fit, we&apos;ll say so.
          </p>
          <div className="flex flex-col items-center justify-center gap-3">
            <Link prefetch={false} href="/book-consultation" className="btn-ink min-h-[56px] px-10 text-[17px]">
              Book a consultation
            </Link>
            <Link prefetch={false} href="/free-ai-visibility-check" className="text-white text-[14px] underline underline-offset-4 decoration-white/50 hover:decoration-white transition-colors">
              Or request a free AI visibility check
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
