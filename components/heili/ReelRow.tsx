import YouTubeLite from "@/components/YouTubeLite";
import type { HeiliReel } from "@/lib/heiliReels";

// A row of Heili Shorts. Two across on phones, up to four on wide screens.
export default function ReelRow({ reels, dark = false }: { reels: HeiliReel[]; dark?: boolean }) {
  if (reels.length === 0) return null;
  const cols = reels.length >= 4 ? "lg:grid-cols-4" : reels.length === 3 ? "lg:grid-cols-3" : "lg:grid-cols-2";
  return (
    <ul className={`grid grid-cols-2 ${cols} gap-5 md:gap-8`}>
      {reels.map((r) => (
        <li key={r.key} className="flex flex-col gap-3">
          <YouTubeLite id={r.id} title={r.title} poster={r.poster} isShort showTitle={false} />
          <p className={`text-[14px] leading-snug text-pretty ${dark ? "text-white/80" : "text-mid-grey"}`}>{r.title}</p>
        </li>
      ))}
    </ul>
  );
}
