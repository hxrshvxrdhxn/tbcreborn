import React from "react";
import Link from "next/link";
import { HubEntry } from "@/lib/hubs";

interface VisibleRelated {
  slug: string;
  title: string;
  industrySlug?: string;
}

interface HubEntryTemplateProps {
  hub: "glossary" | "integrations" | "cost" | "compare" | "solutions" | "ai-use-cases";
  hubTitle: string;
  entry: HubEntry;
  bodyHtml: string;
  visibleRelated: VisibleRelated[];
}

function jsonLd(value: unknown): string {
  return JSON.stringify(value).replace(/</g, "\\u003c");
}

export default function HubEntryTemplate({
  hub,
  hubTitle,
  entry,
  bodyHtml,
  visibleRelated,
}: HubEntryTemplateProps) {
  const isSolutions = hub === "solutions" && !!entry.industrySlug;
  const url = isSolutions
    ? `https://turbobytesconsulting.com/solutions/${entry.industrySlug}/${entry.slug}`
    : `https://turbobytesconsulting.com/${hub}/${entry.slug}`;
  const hubUrl = `https://turbobytesconsulting.com/${hub}`;

  // JSON-LD Schemas
  const breadcrumbSchema = isSolutions
    ? {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: "https://turbobytesconsulting.com",
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Solutions",
            item: "https://turbobytesconsulting.com/solutions",
          },
          {
            "@type": "ListItem",
            position: 3,
            name: entry.industry || "Industry",
            item: `https://turbobytesconsulting.com/solutions/${entry.industrySlug}`,
          },
          {
            "@type": "ListItem",
            position: 4,
            name: entry.title,
            item: url,
          },
        ],
      }
    : {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: "https://turbobytesconsulting.com",
          },
          {
            "@type": "ListItem",
            position: 2,
            name: hubTitle,
            item: hubUrl,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: entry.title,
            item: url,
          },
        ],
      };

  const faqSchema =
    entry.faqs && entry.faqs.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: entry.faqs.map((faq) => ({
            "@type": "Question",
            name: faq.q,
            acceptedAnswer: {
              "@type": "Answer",
              text: faq.a,
            },
          })),
        }
      : null;

  const definedTermSchema =
    hub === "glossary"
      ? {
          "@context": "https://schema.org",
          "@type": "DefinedTerm",
          name: entry.title,
          description: entry.summary,
          inDefinedTermSet: "https://turbobytesconsulting.com/glossary",
        }
      : null;

  const modifiedDate =
    entry.updatedAt || entry.dateModified || entry.publishedAt;
  const reviewedDate = new Date(modifiedDate).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

  const techArticleSchema =
    hub === "integrations"
      ? {
          "@context": "https://schema.org",
          "@type": "TechArticle",
          headline: entry.title,
          description: entry.seoDescription || entry.summary,
          author: {
            "@id": "https://turbobytesconsulting.com/#organization",
          },
          publisher: {
            "@id": "https://turbobytesconsulting.com/#organization",
          },
          datePublished: entry.publishedAt,
          dateModified: modifiedDate,
          mainEntityOfPage: {
            "@type": "WebPage",
            "@id": url,
          },
        }
      : null;

  const articleSchema =
    ["cost", "compare", "solutions", "ai-use-cases"].includes(hub)
      ? {
          "@context": "https://schema.org",
          "@type": "Article",
          headline: entry.title,
          description: entry.seoDescription || entry.summary,
          author: {
            "@id": "https://turbobytesconsulting.com/#organization",
          },
          publisher: {
            "@id": "https://turbobytesconsulting.com/#organization",
          },
          datePublished: entry.publishedAt,
          dateModified: modifiedDate,
          mainEntityOfPage: {
            "@type": "WebPage",
            "@id": url,
          },
        }
      : null;

  return (
    <>
      {/* ── JSON-LD SCRIPTS ── */}
      <script
        id="breadcrumb-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(breadcrumbSchema) }}
      />
      {faqSchema && (
        <script
          id="faq-schema"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLd(faqSchema) }}
        />
      )}
      {definedTermSchema && (
        <script
          id="defined-term-schema"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLd(definedTermSchema) }}
        />
      )}
      {techArticleSchema && (
        <script
          id="tech-article-schema"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLd(techArticleSchema) }}
        />
      )}
      {articleSchema && (
        <script
          id="article-schema"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLd(articleSchema) }}
        />
      )}

      {/* ── BREADCRUMB ── */}
      <nav aria-label="Breadcrumb" className="bg-white">
        <div className="container-tbc py-3">
          <ol className="flex items-center gap-2 font-sans text-[13px] text-mid-grey">
            <li>
              <Link href="/" className="hover:text-royal transition-colors duration-150">
                Home
              </Link>
            </li>
            <li aria-hidden="true" className="text-light-grey select-none">/</li>
            <li>
              <Link href={`/${hub}`} className="hover:text-royal transition-colors duration-150">
                {hubTitle}
              </Link>
            </li>
            {isSolutions && (
              <>
                <li aria-hidden="true" className="text-light-grey select-none">/</li>
                <li>
                  <Link
                    href={`/solutions/${entry.industrySlug}`}
                    className="hover:text-royal transition-colors duration-150"
                  >
                    {entry.industry}
                  </Link>
                </li>
              </>
            )}
            <li aria-hidden="true" className="text-light-grey select-none">/</li>
            <li className="text-ink font-semibold truncate max-w-[280px]">
              {entry.title}
            </li>
          </ol>
        </div>
      </nav>

      {/* ── HERO ── */}
      <section className="bg-forest py-20 md:py-24">
        <div className="container-tbc">
          <h1 className="font-display font-bold text-white text-[clamp(32px,4.6vw,52px)] leading-[1.1] tracking-[-0.02em] max-w-3xl mb-4">
            {entry.title}
          </h1>
          <p className="font-sans text-sm text-white/55 mb-6">
            Last reviewed {reviewedDate}
          </p>
          <p className="font-sans text-[18px] text-white/90 leading-relaxed max-w-3xl">
            {entry.summary}
          </p>
          {entry.verdict && (
            <div className="mt-8 max-w-3xl bg-[#2F5BFF] text-white p-6 md:p-7">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-white/80 mb-2">Our verdict:</p>
              <p className="font-display font-medium text-[clamp(18px,1.8vw,22px)] leading-[1.35] tracking-[-0.01em]">{entry.verdict}</p>
            </div>
          )}
        </div>
      </section>
      <div aria-hidden="true" className="grid grid-cols-4 h-2">
        <span className="bg-[#2F5BFF]" />
        <span className="bg-[#FF4A1C]" />
        <span className="bg-[#FFC22E]" />
        <span className="bg-[#1FC28B]" />
      </div>

      {/* ── MAIN CONTENT ── */}
      <section className="bg-white py-20">
        <div className="container-tbc">
          <div className="mx-auto max-w-[760px]">
            {/* ── KEY FACTS TABLE ── */}
            {entry.dataPoints && entry.dataPoints.length > 0 && (
              <div className="mb-14">
                <h2 className="font-display font-bold text-[20px] text-ink mb-4">Key facts</h2>
                <dl className="grid grid-cols-1 sm:grid-cols-2 gap-px bg-ink/15 border border-ink/15">
                  {entry.dataPoints.map((dp, idx) => (
                    <div key={idx} className="bg-paper-light p-5">
                      <dt className="flex items-center gap-3 mb-2">
                        <span aria-hidden="true" className="h-2.5 w-2.5 shrink-0" style={{ backgroundColor: ["#2F5BFF", "#FF4A1C", "#FFC22E", "#1FC28B"][idx % 4] }} />
                        <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-mid-grey">{dp.label}</span>
                      </dt>
                      <dd className="font-display font-semibold text-[17px] text-ink leading-snug">{dp.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            )}

            {/* ── COST BANDS TABLE (DIRECTLY UNDER KEY FACTS) ── */}
            {entry.costBands && entry.costBands.length > 0 && (
              <div className="mb-14 overflow-x-auto">
                <h2 className="font-display font-bold text-[20px] text-ink mb-3">Cost bands</h2>
                <table className="w-full text-left font-sans text-[15px]">
                  <thead className="border-b border-ink/15 text-ink font-semibold">
                    <tr>
                      <th className="py-3 px-6">Tier</th>
                      <th className="py-3 px-6">Indicative range (INR)</th>
                      <th className="py-3 px-6">Timeline</th>
                      <th className="py-3 px-6">What is included</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-light-grey">
                    {entry.costBands.map((band, idx) => (
                      <tr key={idx} className="hover:bg-ivory/50 transition-colors">
                        <td className="py-3.5 px-6 font-semibold text-ink/90 align-top">
                          {band.tier}
                        </td>
                        <td className="py-3.5 px-6 text-royal font-semibold align-top whitespace-nowrap">
                          {band.range}
                        </td>
                        <td className="py-3.5 px-6 text-ink/80 align-top whitespace-nowrap">
                          {band.timeline}
                        </td>
                        <td className="py-3.5 px-6 text-ink/80 align-top">
                          {band.includes}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {/* ── MARKDOWN BODY ── */}
            <div
              className="
                font-sans text-[17px] text-ink leading-[1.7]
                [&_h2]:font-display [&_h2]:font-semibold [&_h2]:text-[28px] [&_h2]:tracking-[-0.03em] [&_h2]:text-ink [&_h2]:leading-[1.15] [&_h2]:mt-14 [&_h2]:mb-4 [&_h2]:pt-6 [&_h2]:border-t [&_h2]:border-ink/15
                [&_h3]:font-display [&_h3]:font-bold [&_h3]:text-[20px] [&_h3]:text-ink [&_h3]:leading-[1.3] [&_h3]:mt-10 [&_h3]:mb-3
                [&_p]:mb-6
                [&_strong]:font-semibold [&_strong]:text-ink
                [&_a]:text-royal [&_a]:underline [&_a]:underline-offset-2 hover:[&_a]:text-royal-mid
                [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:mb-6 [&_ul_li]:mb-2 [&_ul_li]:marker:text-[#2F5BFF]
                [&_ol]:list-decimal [&_ol]:pl-6 [&_ol]:mb-6 [&_ol_li]:mb-2
                [&_blockquote]:bg-paper-light [&_blockquote]:border [&_blockquote]:border-ink/15 [&_blockquote]:border-t-4 [&_blockquote]:border-t-[#2F5BFF] [&_blockquote]:p-6 [&_blockquote]:text-[18px] [&_blockquote]:text-ink [&_blockquote]:my-10 [&_blockquote_p:last-child]:mb-0
                [&_hr]:border-light-grey [&_hr]:my-10
                [&_.table-container]:my-8 [&_.table-container]:overflow-x-auto [&_.table-container]:rounded-none [&_.table-container]:border-0 [&_.table-container]:shadow-none [&_.table-container]:bg-transparent
                [&_table]:w-full [&_table]:border-collapse [&_table]:text-[15px]
                [&_thead]:border-b [&_thead]:border-ink/15
                [&_th]:px-4 [&_th]:py-3 [&_th]:text-left [&_th]:font-semibold [&_th]:text-ink [&_th]:text-[14px] [&_th]:border-b [&_th]:border-light-grey
                [&_td]:px-4 [&_td]:py-3 [&_td]:text-ink/90 [&_td]:border-b [&_td]:border-light-grey/60 [&_td]:align-top
                [&_tbody_tr:last-child_td]:border-b-0
              "
              dangerouslySetInnerHTML={{ __html: bodyHtml }}
            />

            {/* ── FAQ SECTION ── */}
            {entry.faqs && entry.faqs.length > 0 && (
              <div className="mt-20">
                <h2 className="font-display font-bold text-[26px] text-ink mb-8">
                  Common questions
                </h2>
                <div className="space-y-10">
                  {entry.faqs.map((faq, idx) => (
                    <div key={idx}>
                      <h3 className="font-display font-semibold text-[18px] text-ink mb-3">
                        {faq.q}
                      </h3>
                      <p className="font-sans text-[15px] text-ink/80 leading-relaxed">
                        {faq.a}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* ── RELATED LIST (VISIBLE ONES ONLY) ── */}
            {visibleRelated.length > 0 && (
              <div className="mt-20">
                <h2 className="font-display font-bold text-[22px] text-ink mb-5">
                  Related {hubTitle.toLowerCase()}
                </h2>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-px bg-ink/15 border border-ink/15">
                  {visibleRelated.map((item, idx) => {
                    const itemHref =
                      hub === "solutions" && (item.industrySlug || entry.industrySlug)
                        ? `/solutions/${item.industrySlug || entry.industrySlug}/${item.slug}`
                        : `/${hub}/${item.slug}`;
                    return (
                      <li key={item.slug} className="bg-paper-light">
                        <Link href={itemHref} className="group flex flex-col gap-4 h-full p-5">
                          <span aria-hidden="true" className="h-3 w-3" style={{ backgroundColor: ["#2F5BFF", "#FF4A1C", "#FFC22E", "#1FC28B"][idx % 4] }} />
                          <span className="font-display font-semibold text-[17px] leading-snug text-ink group-hover:underline underline-offset-4">{item.title}</span>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            )}

            {/* ── SERVICE CTA BOX ── */}
            <div className="mt-20 bg-forest p-8 md:p-10 text-white">
              <h2 className="font-display font-bold text-[26px] text-white mb-3">
                Want this set up in your business?
              </h2>
              <p className="font-sans text-[16px] text-white/80 leading-relaxed mb-7 max-w-[56ch]">
                We build the software and automation behind guides like this one. A 30-minute call is enough to tell you whether it fits your business and roughly what it would cost.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
                <Link href="/book-consultation" className="btn-gold">
                  Book a 30-minute scoping call
                </Link>
                {entry.service && (
                  <Link
                    href={entry.service}
                    className="font-sans text-[14px] text-white/90 hover:text-gold underline underline-offset-4 transition-colors"
                  >
                    Explore our relevant services
                  </Link>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
