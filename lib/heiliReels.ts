// Heili reels on YouTube (vertical, 12 to 18 seconds). An entry shows on the site only once
// its YouTube id is filled in, so nothing points at a video that is not public yet.

export type HeiliReel = {
  key: string;
  id: string; // YouTube id, empty until the Short is public
  title: string;
  poster: string; // local 540x960 still, so no YouTube request until the visitor presses play
  duration: string; // ISO 8601
};

export const HEILI_REELS: Record<string, HeiliReel> = {
  medulla: { key: "medulla", id: "", title: "Heili is Icelandic for brain. Here's our first one.", poster: "/videos/heili/r07-medulla.jpg", duration: "PT12S" },
  knowledge: { key: "knowledge", id: "", title: "Your best person resigned. Their knowledge didn't have to.", poster: "/videos/heili/r01-knowledge.jpg", duration: "PT18S" },
  sources: { key: "sources", id: "", title: "Every answer comes with its source", poster: "/videos/heili/r02-sources.jpg", duration: "PT17S" },
  approvals: { key: "approvals", id: "", title: "Approvals that don't sit in someone's inbox", poster: "/videos/heili/r03-approvals.jpg", duration: "PT16S" },
  servers: { key: "servers", id: "", title: "An AI brain that never leaves your building", poster: "/videos/heili/r05-servers.jpg", duration: "PT13S" },
  industry: { key: "industry", id: "", title: "One AI brain. Any industry.", poster: "/videos/heili/r06-industry.jpg", duration: "PT12S" },
  pricing: { key: "pricing", id: "", title: "What a company brain actually costs", poster: "/videos/heili/r08-pricing.jpg", duration: "PT12S" },
  control: { key: "control", id: "", title: "You decide what your AI can see", poster: "/videos/heili/r09-control.jpg", duration: "PT12S" },
};

// Reels for one page, in order, skipping any that are not on YouTube yet.
export const reelsFor = (keys: string[]) =>
  keys.map((k) => HEILI_REELS[k]).filter((r): r is HeiliReel => Boolean(r && r.id));

export const reelSchema = (r: HeiliReel, uploadDate: string) => ({
  "@context": "https://schema.org",
  "@type": "VideoObject",
  name: `${r.title} | Heili by TBC`,
  description: "Heili, powered by TBC: a private company brain trained on your own records, running on your own servers.",
  thumbnailUrl: `https://turbobytesconsulting.com${r.poster}`,
  uploadDate,
  duration: r.duration,
  contentUrl: `https://www.youtube.com/shorts/${r.id}`,
  embedUrl: `https://www.youtube-nocookie.com/embed/${r.id}`,
  publisher: { "@id": "https://turbobytesconsulting.com/#organization" },
});
export const HEILI_REELS_UPLOADED = "2026-12-22";
