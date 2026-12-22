// TBC's social profiles and published YouTube videos. One source for the footer, the product pages
// and the Organization schema, so a new profile or video is added in one place.

export type SocialProfile = { name: string; href: string; handle: string };

export const socialProfiles: SocialProfile[] = [
  { name: "LinkedIn", href: "https://www.linkedin.com/in/tbcofficial/", handle: "in/tbcofficial" },
  { name: "YouTube", href: "https://www.youtube.com/channel/UCXQy14KS46mSFyu1VzEUqXw", handle: "TBC" },
  { name: "Instagram", href: "https://www.instagram.com/turbobytesconsulting/", handle: "@turbobytesconsulting" },
  { name: "X", href: "https://x.com/social_TBC", handle: "@social_TBC" },
  { name: "Facebook", href: "https://www.facebook.com/profile.php?id=61587117418569", handle: "Turbo Bytes Consulting" },
];

export type SiteVideo = {
  id: string; // YouTube video id
  title: string;
  description: string;
  poster: string; // local 1280x720 poster, so no third-party request until the visitor presses play
  uploadDate: string; // ISO date
  publishAt: string; // ISO time the video goes public on YouTube; hidden on the site until then
  duration: string; // ISO 8601 duration
  product?: string; // product page slug this video belongs on
};

// Distil and Sunscout films were made private on YouTube on 14 Dec 2026, so none are listed now.
export const siteVideos: SiteVideo[] = [];

// Only videos that are already public on YouTube, so the site never embeds a scheduled or private one.
export const liveVideos = (now: number = Date.now()) => siteVideos.filter((v) => Date.parse(v.publishAt) <= now);

export const videoForProduct = (slug: string) => liveVideos().find((v) => v.product === slug);

export const videoSchema = (v: SiteVideo) => ({
  "@context": "https://schema.org",
  "@type": "VideoObject",
  name: v.title,
  description: v.description,
  thumbnailUrl: `https://turbobytesconsulting.com${v.poster}`,
  uploadDate: v.uploadDate,
  duration: v.duration,
  contentUrl: `https://www.youtube.com/watch?v=${v.id}`,
  embedUrl: `https://www.youtube-nocookie.com/embed/${v.id}`,
  publisher: { "@id": "https://turbobytesconsulting.com/#organization" },
});
