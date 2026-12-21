import Icon, { type IconName } from "@/components/heili/Icon";
import { SIGNAL } from "@/lib/colours";
import { CYCLE } from "@/components/page/Sections";

/** Short points, each led by an icon: for pages that should show more and say less. */
export function IconGrid({
  items,
  cols = 3,
  dark = false,
}: {
  items: { icon: IconName; title: string; text?: string }[];
  cols?: 2 | 3 | 4;
  dark?: boolean;
}) {
  const grid = cols === 4 ? "sm:grid-cols-2 lg:grid-cols-4" : cols === 3 ? "sm:grid-cols-2 lg:grid-cols-3" : "sm:grid-cols-2";
  return (
    <ul className={`grid grid-cols-1 ${grid} gap-x-8 gap-y-8`}>
      {items.map((it, i) => {
        const c = SIGNAL[CYCLE[i % 4]];
        return (
          <li key={it.title} className="flex items-start gap-4">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center" style={{ backgroundColor: c.fill, color: c.ink }}>
              <Icon name={it.icon} size={24} />
            </span>
            <span className="pt-0.5">
              <span className={`block font-display font-semibold text-[18px] leading-snug tracking-[-0.01em] ${dark ? "text-white" : "text-ink"}`}>{it.title}</span>
              {it.text && <span className={`mt-1 block text-[15px] leading-snug text-pretty ${dark ? "text-white/70" : "text-mid-grey"}`}>{it.text}</span>}
            </span>
          </li>
        );
      })}
    </ul>
  );
}

/** Steps in a row joined by a moving line: icon, a few words, and how long it takes. */
export function StepRail({ steps, dark = false }: { steps: { icon: IconName; title: string; text?: string; when?: string }[]; dark?: boolean }) {
  return (
    <ol className={`relative grid grid-cols-1 sm:grid-cols-2 ${steps.length >= 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"} gap-8 lg:gap-6`}>
      <span aria-hidden="true" className="hidden lg:block absolute left-[28px] top-[22px] heili-stream-x h-3" style={{ right: steps.length >= 4 ? "24%" : "32%" }} />
      {steps.map((s, i) => {
        const c = SIGNAL[CYCLE[i % 4]];
        return (
          <li key={s.title} className="relative">
            <span className="relative z-10 flex h-14 w-14 items-center justify-center" style={{ backgroundColor: c.fill, color: c.ink }}>
              <Icon name={s.icon} size={26} />
            </span>
            <span className={`mt-4 block text-[11px] font-semibold uppercase tracking-[0.16em] ${dark ? "text-white/60" : "text-mid-grey"}`}>
              Step {i + 1}
              {s.when ? ` · ${s.when}` : ""}
            </span>
            <span className={`mt-1 block font-display font-semibold text-[19px] leading-snug ${dark ? "text-white" : "text-ink"}`}>{s.title}</span>
            {s.text && <span className={`mt-1 block text-[15px] leading-snug text-pretty ${dark ? "text-white/70" : "text-mid-grey"}`}>{s.text}</span>}
          </li>
        );
      })}
    </ol>
  );
}

/** A row of industries as icons, so every visitor can find their kind of business at a glance. */
export function IndustryRow({ dark = false }: { dark?: boolean }) {
  const list: { icon: IconName; label: string }[] = [
    { icon: "factory", label: "Manufacturing" },
    { icon: "clinic", label: "Healthcare" },
    { icon: "campus", label: "Education" },
    { icon: "store", label: "Retail" },
    { icon: "hotel", label: "Hospitality" },
    { icon: "truck", label: "Trade and logistics" },
    { icon: "building", label: "Construction and property" },
    { icon: "briefcase", label: "Professional firms" },
  ];
  return (
    <ul className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-px bg-ink/15 border border-ink/15">
      {list.map((l) => (
        <li key={l.label} className={`flex flex-col items-center gap-3 px-3 py-6 text-center ${dark ? "bg-forest text-white" : "bg-white text-ink"}`}>
          <Icon name={l.icon} size={30} className="text-royal" />
          <span className="font-display font-semibold text-[14px] leading-tight">{l.label}</span>
        </li>
      ))}
    </ul>
  );
}
