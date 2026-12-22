import { liveProductReels } from "./productReels";

// Centralized video library for Turbo Bytes Consulting YouTube channel (@TurboBytesConsulting).

export type VideoItem = {
  id: string;
  title: string;
  description?: string;
  poster?: string;
  kind: "video" | "short";
  pages?: string[];
  product?: string;
};

// 22 Dec 2026: every product video and Short below was made private on YouTube in the
// 14 Dec channel cleanup, so the site showed "This video is private" in their place.
// The lists are empty until new product videos are public. Heili reels live in lib/heiliReels.ts.
export const longFormVideos: Record<string, VideoItem> = {};

export const shortVideos: Record<string, VideoItem> = Object.fromEntries(
  liveProductReels().map((r) => [r.id, { id: r.id, title: r.title, poster: r.poster, kind: "short" as const, product: r.product }]),
);

export const allVideos: Record<string, VideoItem> = {
  ...longFormVideos,
  ...shortVideos,
};

export function getVideoById(id: string): VideoItem | undefined {
  return allVideos[id];
}

export function getShortForProduct(productSlug: string): VideoItem | undefined {
  return Object.values(shortVideos).find((v) => v.product === productSlug);
}
