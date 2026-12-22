import type { Metadata } from "next";
import Link from "next/link";
import Tilt from "@/components/Tilt";
import { SIGNAL, productSignal } from "@/lib/colours";
import Reveal from "@/components/Reveal";
import YouTubeLite from "@/components/YouTubeLite";
import { liveVideos, videoSchema } from "@/lib/social";
import { getVideoById } from "@/lib/videos";

// Re-render every 15 minutes so a video appears on the site once it goes public on YouTube.
export const revalidate = 900;

const SITE = "https://turbobytesconsulting.com";
const DESC =
  "Software for founder-led businesses: Distil for proposals, Vantage for answers, Cadence for orders, Assay for QC, Steward for service, and Sunscout.";

export const metadata: Metadata = {
  title: { absolute: "Products: Distil, Vantage, Cadence & More | TBC" },
  description: DESC,
  alternates: { canonical: "/products" },
  openGraph: { title: "Products", description: DESC, url: `${SITE}/products`, images: [{ url: "/img/og-default.png", width: 1200, height: 630 }] },
};

const PRODUCTS = [
  {
    id: "slate",
    name: "Slate",
    line: "An executive assistant for the people who lead.",
    short: "Reads how work moves through a business to give leadership early visibility before delays become critical.",
    body: [
      "Slate reads how work moves through a business: the timing, the routing and the follow-ups, not the content of private messages.",
      "It gives founders and leadership teams an early view of what needs their attention, before it turns into a problem.",
    ],
    href: "/services/slate",
    cta: "More about Slate",
  },
  {
    id: "distil",
    name: "Distil",
    line: "Complex proposals, assembled from verified parts.",
    short: "Assembles validated techno-commercial bids for engineering firms, tracing every figure back to source truth.",
    body: [
      "Built for engineering and manufacturing firms that send detailed techno-commercial proposals.",
      "Distil builds each proposal from approved sections, traces every figure back to its source, and holds a proposal back when something does not add up. The LLM drafts the wording; it never sets a number.",
    ],
    href: "/products/distil",
    cta: "More about Distil",
  },
  {
    id: "vantage",
    name: "Vantage",
    line: "Years of documents, turned into answers with sources.",
    short: "A private knowledge engine over catalogues, drawings, and manuals with exact page citations.",
    body: [
      "A private knowledge portal over your catalogues, drawings, manuals and notes.",
      "Ask a question in plain language and get an answer with the page it came from, so your team can check it in seconds.",
    ],
    href: "/products/vantage",
    cta: "More about Vantage",
  },
  {
    id: "meridian",
    name: "Meridian",
    line: "One operating system that connects every team.",
    short: "Makes department handoffs and approvals visible from customer enquiry to factory dispatch.",
    body: [
      "Meridian connects the handoffs between departments, from enquiry to dispatch, so everyone can see where work is waiting and who it is waiting on.",
      "It is built around approvals and handoffs. It does not replace your accounting system; it makes the work around it visible.",
    ],
    href: "/products/meridian",
    cta: "More about Meridian",
  },
  {
    id: "sunscout",
    name: "Sunscout",
    line: "Find the rooftops worth a proposal.",
    short: "Prospects, groups, and sizes industrial rooftop solar sites with automated tariff savings calculations.",
    body: [
      "A prospecting tool for rooftop solar companies that sell to factories and warehouses.",
      "Draw an industrial area and Sunscout finds the buildings, groups them into customer sites, sizes them in kWp, works out savings from your own tariff and cost inputs, and ranks the list for your sales team.",
    ],
    href: "/products/sunscout",
    cta: "More about Sunscout",
  },
  {
    id: "cadence",
    name: "Cadence",
    line: "Know where every order is, before the customer asks.",
    short: "Every manufacturing order from PO to dispatch on a single unified board with stage date tracking.",
    body: [
      "Every customer order from PO to dispatch on one board, with an owner and a date for each stage.",
      "Delays show up when the first stage slips, not on the promised date, and a customer update goes out in one tap when you choose.",
    ],
    href: "/products/cadence",
    cta: "More about Cadence",
  },
  {
    id: "assay",
    name: "Assay",
    line: "Every batch, on record. Every COA, from the data.",
    short: "Digitised batch records, QC tolerances, and automatic Certificate of Analysis generation.",
    body: [
      "Batch records, QC results, deviations and documents for food, chemical and nutraceutical manufacturers.",
      "Pass or fail is worked out against your specification, and certificates of analysis are generated from the recorded results.",
    ],
    href: "/products/assay",
    cta: "More about Assay",
  },
  {
    id: "steward",
    name: "Steward",
    line: "Look after every machine you have sold.",
    short: "Tracks installed equipment, service warranties, AMC renewals, and technician response clocks.",
    body: [
      "One record for every machine in the field, with its contract, visits and parts.",
      "Complaints get response clocks, preventive visits are scheduled from the contract, and renewals and spares are flagged ahead of time.",
    ],
    href: "/products/steward",
    cta: "More about Steward",
  },
  {
    id: "compass",
    name: "Compass",
    line: "Know which projects are slipping, and which are losing money.",
    short: "Live project health, consultant timesheets, fee-against-budget tracking, and period progress reporting.",
    body: [
      "Deliverables, client comments, timesheets and fee against hours for consultancies and design firms.",
      "Progress reports are drafted from the period's data, and partners see every project's health on one screen.",
    ],
    href: "/products/compass",
    cta: "More about Compass",
  },
  {
    id: "relay",
    name: "Relay",
    line: "Let your dealers order without calling the office.",
    short: "Mobile dealer ordering applying volume schemes, tiered pricing, and credit terms by rule.",
    body: [
      "A phone app for dealers and distributors with their prices, schemes, stock and dues.",
      "Schemes and credit are applied by rule as they order, and every order is tracked to delivery.",
    ],
    href: "/products/relay",
    cta: "More about Relay",
  },
  {
    id: "rapport",
    name: "Rapport",
    line: "No enquiry left waiting. No client document chased twice.",
    short: "Unified commercial inbox with response clocks, secure document intake, and automated quotes.",
    body: [
      "One inbox for every enquiry, with an owner, a response clock and a next step.",
      "Proposals from your price list, client documents through a secure link, and renewals listed months ahead.",
    ],
    href: "/products/rapport",
    cta: "More about Rapport",
  },
];

// Plain-language table for the top of the page: which tool covers which stage, and who uses it.
const STAGES = [
  {
    name: "Enquiry and proposals",
    rows: [
      { id: "rapport", name: "Rapport", does: "One inbox for every enquiry, with an owner, a response clock and a next step.", who: "Sales and front-office teams" },
      { id: "sunscout", name: "Sunscout", does: "Finds industrial rooftops, sizes them in kWp and ranks them by likely savings.", who: "Rooftop solar sales teams" },
      { id: "distil", name: "Distil", does: "Builds techno-commercial proposals from your approved sections and rates.", who: "Bid and proposal teams in engineering and manufacturing" },
    ],
  },
  {
    name: "Orders, production and quality",
    rows: [
      { id: "cadence", name: "Cadence", does: "Tracks every order from PO to dispatch, with an owner and a date for each stage.", who: "Order and production managers" },
      { id: "assay", name: "Assay", does: "Keeps batch records and QC results, and generates certificates of analysis from them.", who: "QC teams in food, chemical and nutraceutical plants" },
      { id: "vantage", name: "Vantage", does: "Answers questions from your catalogues and manuals, with the page each answer came from.", who: "Engineers, sales and service staff" },
    ],
  },
  {
    name: "Dealers, service and projects",
    rows: [
      { id: "relay", name: "Relay", does: "Lets dealers order on their phone, with schemes and credit applied by rule.", who: "Dealers, distributors and the sales office" },
      { id: "steward", name: "Steward", does: "Keeps one record per installed machine, with contracts, visits, renewals and spares.", who: "Service and AMC teams" },
      { id: "compass", name: "Compass", does: "Shows each project's progress, timesheets and fee against budget on one screen.", who: "Consultancies and design firms" },
    ],
  },
  {
    name: "Across the business",
    rows: [
      { id: "meridian", name: "Meridian", does: "Connects the handoffs between departments so everyone sees where work is waiting.", who: "Operations heads and department leads" },
      { id: "slate", name: "Slate", does: "Gives leadership an early view of what needs attention, from how work moves.", who: "Founders and leadership teams" },
    ],
  },
];

export default function ProductsPage() {
  const videos = liveVideos();
  const toolsShort = getVideoById("2Jdxao-PJuE");

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${SITE}/products#webpage`,
        url: `${SITE}/products`,
        name: "Software Products by Turbo Bytes Consulting",
        description: DESC,
        publisher: { "@id": `${SITE}/#organization` },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE },
          { "@type": "ListItem", position: 2, name: "Products", item: `${SITE}/products` },
        ],
      },
      {
        "@type": "ItemList",
        name: "Products by Turbo Bytes Consulting",
        itemListElement: PRODUCTS.map((p, i) => ({
          "@type": "ListItem",
          position: i + 1,
          item: { "@type": "SoftwareApplication", name: p.name, description: p.line, applicationCategory: "BusinessApplication", url: `${SITE}/products#${p.id}`, publisher: { "@id": `${SITE}/#organization` } },
        })),
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      {/* ── HERO ── */}
      <section className="bg-forest pt-s7 pb-s6">
        <div className="container-tbc">
          <h1 className="font-display font-semibold text-[clamp(34px,5vw,64px)] text-white leading-[1.02] tracking-[-0.04em] max-w-4xl mb-6 text-balance">
            Applications that run on your <span className="text-[#7B95FF]">company brain</span>
          </h1>
          <p className="text-[19px] text-white/80 leading-relaxed max-w-2xl text-pretty mb-12">
            Each tool handles one stage of your work, from enquiry to after-sales, and they share the same company data.
          </p>
          <ul className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 xl:grid-cols-11 gap-2" aria-label="The applications">
            {PRODUCTS.map((p) => {
              const c = SIGNAL[productSignal(p.id)];
              return (
                <li key={p.id}>
                  <a
                    href={`#${p.id}`}
                    className="flex items-end h-20 lg:h-28 p-3 font-display font-semibold text-[15px] tracking-[-0.02em] transition-transform duration-200 hover:-translate-y-1 motion-reduce:hover:translate-y-0"
                    style={{ backgroundColor: c.fill, color: c.ink }}
                  >
                    {p.name}
                  </a>
                </li>
              );
            })}
          </ul>
          <div aria-hidden="true" className="mt-2 h-14 bg-[#2F5BFF] flex items-center px-4 text-white font-display font-semibold text-[15px] tracking-[-0.01em]">
            One private company brain underneath all of them
          </div>
        </div>
      </section>

      {/* ── STAGES AT A GLANCE ── */}
      <section className="bg-white py-s6" aria-label="The four stages they cover">
        <div className="container-tbc">
          <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-ink/15 border border-ink/15">
            {STAGES.map((stage, i) => (
              <li key={stage.name} className="bg-paper-light p-5 md:p-6">
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-mid-grey mb-4">Stage {String(i + 1).padStart(2, "0")}</p>
                <h2 className="font-display font-semibold text-[21px] leading-[1.1] tracking-[-0.02em] text-ink mb-5">{stage.name}</h2>
                <ul className="space-y-2">
                  {stage.rows.map((r) => (
                    <li key={r.id} className="flex items-center gap-3 text-[15px]">
                      <span aria-hidden="true" className="h-3 w-3 shrink-0" style={{ backgroundColor: SIGNAL[productSignal(r.id)].fill }} />
                      <a href={`#${r.id}`} className="font-semibold text-ink underline-offset-4 hover:underline">{r.name}</a>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ── WHICH TOOL DOES WHAT ── */}
      <section className="bg-ivory py-s6" aria-labelledby="connect-heading">
        <div className="container-tbc max-w-5xl">
          <h2 id="connect-heading" className="font-display font-semibold text-[clamp(22px,2.6vw,30px)] text-ink mb-2">
            Which tool covers which stage
          </h2>
          <p className="text-[15px] text-mid-grey mb-8 max-w-2xl">
            Use one on its own, or several together on the same company data.
          </p>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[620px] text-left text-[15px] border-collapse">
              <thead>
                <tr className="border-b-2 border-ink/80">
                  <th scope="col" className="py-3 pr-4 font-display font-semibold text-ink w-[18%]">Product</th>
                  <th scope="col" className="py-3 pr-4 font-display font-semibold text-ink">What it does</th>
                  <th scope="col" className="py-3 font-display font-semibold text-ink w-[30%]">Who uses it</th>
                </tr>
              </thead>
              {STAGES.map((stage) => (
                <tbody key={stage.name}>
                  <tr>
                    <th scope="colgroup" colSpan={3} className="pt-6 pb-2 text-[13px] font-semibold uppercase tracking-wide text-mid-grey">
                      <span aria-hidden="true" className="inline-block w-3 h-3 mr-2 align-[-1px]" style={{ backgroundColor: SIGNAL[productSignal(stage.rows[0].id)].fill }} />
                      {stage.name}
                    </th>
                  </tr>
                  {stage.rows.map((r) => (
                    <tr key={r.id} className="border-b border-light-grey align-top">
                      <th scope="row" className="py-3 pr-4 font-display font-semibold">
                        <a href={`#${r.id}`} className="text-royal underline underline-offset-4">{r.name}</a>
                      </th>
                      <td className="py-3 pr-4 text-ink leading-relaxed">{r.does}</td>
                      <td className="py-3 text-mid-grey leading-relaxed">{r.who}</td>
                    </tr>
                  ))}
                </tbody>
              ))}
            </table>
          </div>
        </div>
      </section>

      {/* ── FEATURED SHORT ── */}
      {toolsShort && (
        <section className="bg-white py-s6">
          <div className="container-tbc max-w-3xl">
            <div className="grid grid-cols-1 md:grid-cols-[1fr_200px] gap-8 items-center">
              <div>
                                <h3 className="font-display font-semibold text-[22px] text-ink mb-2">A one-minute tour of seven of them</h3>
                <p className="text-[14px] text-mid-grey leading-relaxed mb-4">
                  The short film covers seven of the {PRODUCTS.length} applications, each built to remove one operational bottleneck.
                </p>
                <Link href="/book-consultation" className="btn-primary inline-flex text-[14px] py-2 px-4">
                  Request a live walkthrough
                </Link>
              </div>
              <div className="w-[180px] mx-auto">
                <YouTubeLite id={toolsShort.id} title={toolsShort.title} isShort />
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ── PRODUCT CARDS (Clean + Folded Detail) ── */}
      <section className="bg-ivory py-s7">
        <div className="container-tbc">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h2 className="font-display font-semibold text-[clamp(26px,3vw,36px)] text-ink mb-2">
              All {PRODUCTS.length} applications
            </h2>
            <p className="text-[16px] text-mid-grey">
              Production software, deployable on your own infrastructure or a private cloud.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {PRODUCTS.map((p) => (
              <Tilt key={p.id} max={3} lift={4} className="h-full">
              <div
                id={p.id}
                className="trace h-full scroll-mt-24 bg-white border border-light-grey rounded-[2px] flex flex-col justify-between overflow-hidden"
              >
                <div
                  className="px-6 pt-5 pb-4 flex items-end justify-between"
                  style={{ backgroundColor: SIGNAL[productSignal(p.id)].fill, color: SIGNAL[productSignal(p.id)].ink }}
                >
                  <h3 className="font-display font-semibold text-[34px] leading-none tracking-[-0.04em]">{p.name}</h3>
                  <span aria-hidden="true" className="text-[11px] font-semibold uppercase tracking-[0.16em] opacity-80">By TBC</span>
                </div>
                <div className="px-6 pt-5">
                  <p className="font-display font-medium text-[15px] text-ink leading-snug mb-2">{p.line}</p>
                  {p.body.map((b) => (
                    <p key={b} className="text-[14px] text-mid-grey leading-relaxed mb-3">{b}</p>
                  ))}
                </div>
                {p.href && (
                  <Link href={p.href} className="mx-6 mb-6 mt-2 text-[14px] font-semibold text-royal underline underline-offset-4 self-start">
                    {p.cta}
                  </Link>
                )}
              </div>
              </Tilt>
            ))}
          </div>
        </div>
      </section>

      {/* ── VIDEOS IN ACTION ── */}
      {videos.length > 0 && (
        <section className="bg-white py-s7" aria-labelledby="watch-heading">
          <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(videos.map(videoSchema)) }} />
          <div className="container-tbc">
            <Reveal>
              <h2 id="watch-heading" className="section-heading text-balance mb-4">See them in action</h2>
              <p className="text-[17px] text-mid-grey leading-relaxed measure-68 mb-10">Short films on how our products work, from first click to finished result.</p>
            </Reveal>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {videos.map((v) => (
                <div key={v.id} className="flex flex-col gap-4">
                  <YouTubeLite id={v.id} title={v.title} poster={v.poster} />
                  {v.product && (
                    <Link href={`/products/${v.product}`} className="font-display font-semibold text-royal hover:text-royal-mid">
                      More about {v.product === "sunscout" ? "Sunscout" : "Distil"}
                    </Link>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
