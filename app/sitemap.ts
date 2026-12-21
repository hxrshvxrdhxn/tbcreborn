import { MetadataRoute } from "next";
import { getAllPosts } from "@/lib/posts";
import { prisma } from "@/lib/prisma";
import { noindexPosts } from "@/lib/noindex-posts";
import { getHubEntries } from "@/lib/hubs";
import { industries } from "@/lib/industries";

export const revalidate = 3600;

const BASE = "https://turbobytesconsulting.com";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: BASE, priority: 1.0, changeFrequency: "weekly" as const },
    { url: `${BASE}/services`, priority: 0.9, changeFrequency: "monthly" as const },
    { url: `${BASE}/services/aeo-seo-geo`, priority: 0.9, changeFrequency: "monthly" as const },
    { url: `${BASE}/services/seo`, priority: 0.8, changeFrequency: "monthly" as const },
    { url: `${BASE}/services/answer-engine-optimisation`, priority: 0.8, changeFrequency: "monthly" as const },
    { url: `${BASE}/services/generative-engine-optimisation`, priority: 0.8, changeFrequency: "monthly" as const },
    { url: `${BASE}/free-ai-visibility-check`, priority: 0.8, changeFrequency: "monthly" as const },
    { url: `${BASE}/digital-transformation`, priority: 0.9, changeFrequency: "monthly" as const },
    { url: `${BASE}/services/custom-software-development`, priority: 0.8, changeFrequency: "monthly" as const },
    { url: `${BASE}/services/ai-applications`, priority: 0.8, changeFrequency: "monthly" as const },
    { url: `${BASE}/services/business-automation`, priority: 0.8, changeFrequency: "monthly" as const },
    { url: `${BASE}/heili`, priority: 0.9, changeFrequency: "monthly" as const },
    { url: `${BASE}/heili/medulla`, priority: 0.8, changeFrequency: "monthly" as const },
    { url: `${BASE}/services/ai-training`, priority: 0.8, changeFrequency: "monthly" as const },
    { url: `${BASE}/services/slate`, priority: 0.8, changeFrequency: "monthly" as const },
    { url: `${BASE}/services/technology-consulting`, priority: 0.8, changeFrequency: "monthly" as const },
    { url: `${BASE}/services/technology-audit`, priority: 0.8, changeFrequency: "monthly" as const },
    { url: `${BASE}/services/ai-readiness-assessment`, priority: 0.8, changeFrequency: "monthly" as const },
    { url: `${BASE}/services/business-diagnostic`, priority: 0.8, changeFrequency: "monthly" as const },
    { url: `${BASE}/products`, priority: 0.8, changeFrequency: "monthly" as const },
    { url: `${BASE}/products/meridian`, priority: 0.8, changeFrequency: "monthly" as const },
    { url: `${BASE}/agent-desk`, priority: 0.8, changeFrequency: "monthly" as const },
    { url: `${BASE}/products/sunscout`, priority: 0.8, changeFrequency: "monthly" as const },
    { url: `${BASE}/products/sunscout-uk-europe`, priority: 0.7, changeFrequency: "monthly" as const },
    { url: `${BASE}/products/distil`, priority: 0.8, changeFrequency: "monthly" as const },
    { url: `${BASE}/products/vantage`, priority: 0.8, changeFrequency: "monthly" as const },
    { url: `${BASE}/products/cadence`, priority: 0.8, changeFrequency: "monthly" as const },
    { url: `${BASE}/products/assay`, priority: 0.8, changeFrequency: "monthly" as const },
    { url: `${BASE}/products/steward`, priority: 0.8, changeFrequency: "monthly" as const },
    { url: `${BASE}/products/compass`, priority: 0.8, changeFrequency: "monthly" as const },
    { url: `${BASE}/products/relay`, priority: 0.8, changeFrequency: "monthly" as const },
    { url: `${BASE}/products/rapport`, priority: 0.8, changeFrequency: "monthly" as const },
    { url: `${BASE}/software-development-company-greater-noida`, priority: 0.8, changeFrequency: "monthly" as const },
    { url: `${BASE}/software-development-company-noida`, priority: 0.8, changeFrequency: "monthly" as const },
    { url: `${BASE}/industries`, priority: 0.8, changeFrequency: "monthly" as const },
    ...industries.map((i) => ({ url: `${BASE}/industries/${i.slug}`, priority: 0.9, changeFrequency: "monthly" as const })),
    { url: `${BASE}/free-ai-brain-demo`, priority: 0.9, changeFrequency: "monthly" as const },
    { url: `${BASE}/company-brain-questions`, priority: 0.8, changeFrequency: "monthly" as const },
    { url: `${BASE}/ai-readiness-score`, priority: 0.8, changeFrequency: "monthly" as const },
    { url: `${BASE}/process-cost-calculator`, priority: 0.8, changeFrequency: "monthly" as const },
    { url: `${BASE}/software-development-company-delhi-ncr`, priority: 0.8, changeFrequency: "monthly" as const },
    { url: `${BASE}/about`, priority: 0.7, changeFrequency: "monthly" as const },
    { url: `${BASE}/work`, priority: 0.7, changeFrequency: "monthly" as const },
    { url: `${BASE}/blog`, priority: 0.8, changeFrequency: "weekly" as const },
    { url: `${BASE}/engagement`, priority: 0.7, changeFrequency: "monthly" as const },
    { url: `${BASE}/book-consultation`, priority: 0.9, changeFrequency: "monthly" as const },
    { url: `${BASE}/software-cost-calculator`, priority: 0.8, changeFrequency: "weekly" as const },
    { url: `${BASE}/contact`, priority: 0.6, changeFrequency: "yearly" as const },
    { url: `${BASE}/privacy-policy`, priority: 0.3, changeFrequency: "yearly" as const },
    { url: `${BASE}/terms`, priority: 0.3, changeFrequency: "yearly" as const },
  ];

  const posts = await getAllPosts();
  const blogRoutes = posts
    .filter((post) => !noindexPosts.has(post.slug))
    .map((post) => {
      let lastModified = new Date(post.date);
      if ('updatedAt' in post && post.updatedAt) {
        lastModified = new Date(post.updatedAt as string | Date);
      } else if ('publishedAt' in post && post.publishedAt) {
        lastModified = new Date(post.publishedAt as string | Date);
      }
      return {
        url: `${BASE}/blog/${post.slug}`,
        lastModified,
        changeFrequency: "weekly" as const,
        priority: 0.8,
      };
    });

  const guides = await prisma.howToGuide.findMany({ select: { slug: true, updatedAt: true } });
  
  const guideRoutes = guides.map((g) => ({
    url: `${BASE}/how-to/${g.slug}`,
    lastModified: g.updatedAt ? new Date(g.updatedAt) : new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  // Hub entries (visible and indexable across all 6 content hubs)
  const hubs = ["glossary", "integrations", "cost", "compare", "solutions", "ai-use-cases"] as const;
  const hubRoutes: MetadataRoute.Sitemap = [];

  for (const hub of hubs) {
    const entries = await getHubEntries(hub);
    if (entries.length > 0) {
      const latestDate = entries.reduce(
        (acc, cur) => (cur.publishedAt > acc ? cur.publishedAt : acc),
        entries[0].publishedAt
      );
      hubRoutes.push({
        url: `${BASE}/${hub}`,
        lastModified: new Date(latestDate),
        changeFrequency: "weekly" as const,
        priority: 0.8,
      });

      if (hub === "solutions") {
        const industrySlugs = Array.from(
          new Set(entries.map((e) => e.industrySlug).filter((s): s is string => Boolean(s)))
        ).sort();
        for (const indSlug of industrySlugs) {
          const indEntries = entries.filter((e) => e.industrySlug === indSlug);
          const indLatest = indEntries.reduce(
            (acc, cur) => (cur.publishedAt > acc ? cur.publishedAt : acc),
            indEntries[0]?.publishedAt || latestDate
          );
          hubRoutes.push({
            url: `${BASE}/solutions/${indSlug}`,
            lastModified: new Date(indLatest),
            changeFrequency: "weekly" as const,
            priority: 0.8,
          });
        }
      }
    }

    for (const e of entries) {
      if (!e.indexable) continue;
      const detailUrl = hub === "solutions" && e.industrySlug
        ? `${BASE}/solutions/${e.industrySlug}/${e.slug}`
        : `${BASE}/${hub}/${e.slug}`;
      hubRoutes.push({
        url: detailUrl,
        lastModified: new Date(e.publishedAt),
        changeFrequency: "monthly" as const,
        priority: 0.7,
      });
    }
  }

  return [...staticRoutes, ...blogRoutes, ...guideRoutes, ...hubRoutes];
}
