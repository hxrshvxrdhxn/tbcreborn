import Link from "next/link";
import type { ReactNode } from "react";
import { SIGNAL, type Signal } from "@/lib/colours";

/*
 * Building blocks for service and landing pages, set like frames from the Brain reel:
 * flat colour fields, hairline grids and large type. No shadows, rounded cards, eyebrows or pills.
 */

/** The four reel colours in the order a page cycles through them. */
export const CYCLE: Signal[] = ["blue", "vermilion", "sun", "mint"];
const pad = (n: number) => String(n).padStart(2, "0");

export function Breadcrumb({ trail }: { trail: { href?: string; label: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="bg-white">
      <div className="container-tbc py-3">
        <ol className="flex flex-wrap items-center gap-2 text-[13px] text-mid-grey">
          {trail.map((t, i) => (
            <li key={t.label} className="flex items-center gap-2">
              {i > 0 && <span aria-hidden="true" className="text-mid-grey/50 select-none">/</span>}
              {t.href ? (
                <Link href={t.href} className="hover:text-ink transition-colors">{t.label}</Link>
              ) : (
                <span className="text-ink font-semibold" aria-current="page">{t.label}</span>
              )}
            </li>
          ))}
        </ol>
      </div>
    </nav>
  );
}

/** The small uppercase line with a hairline that frames every frame of the TBC Brain reel. */
export function PosterMeta({ left = "Turbo Bytes Consulting", right = "Greater Noida, IN", className = "" }: { left?: string; right?: string; className?: string }) {
  return (
    <div className={`poster-meta ${className}`} aria-hidden="true">
      <span>{left}</span>
      <span>{right}</span>
    </div>
  );
}

export function Hero({
  title,
  muted,
  lead,
  cta,
  secondary,
  aside,
  label,
  bgWord,
  accent,
}: {
  title: ReactNode;
  /** Optional second part of the headline, set in grey on its own line, as in the reel. */
  muted?: ReactNode;
  lead: ReactNode;
  cta?: { href: string; label: string };
  secondary?: { href: string; label: string };
  aside?: ReactNode;
  /** Short label for the right side of the poster line, such as the section of the site. */
  label?: string;
  /** A large word set faintly behind the hero, as in the reel's dark frames. */
  bgWord?: string;
  /** The page's colour: tints the background word and fills the bar under the hero. */
  accent?: Signal;
}) {
  const colour = SIGNAL[accent ?? "blue"];
  return (
    <section className="bg-forest overflow-hidden">
      {bgWord && (
        <span aria-hidden="true" className="poster-bgword bottom-[-0.08em] right-[-0.04em] text-[clamp(120px,22vw,340px)]" style={{ color: colour.fill, opacity: 0.16 }}>
          {bgWord}
        </span>
      )}
      <div className="container-tbc pt-8 md:pt-10">
        <PosterMeta right={label ?? "Greater Noida, IN"} className="text-white/60 border-white/25" />
      </div>
      <div className={`container-tbc pt-s6 pb-s6 md:pt-[104px] md:pb-s7 ${aside ? "grid grid-cols-1 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] gap-12 items-center" : ""}`}>
        <div>
          <h1 className="font-display font-semibold text-[clamp(38px,5.6vw,72px)] text-white leading-[1.02] tracking-[-0.04em] max-w-5xl mb-7 text-balance">
            {title}
            {muted && (
              <>
                {" "}
                <span className="headline-muted">{muted}</span>
              </>
            )}
          </h1>
          <p className="text-[19px] text-white/75 leading-relaxed max-w-2xl mb-10 text-pretty">{lead}</p>
          {(cta || secondary) && (
            <div className="flex flex-col sm:flex-row sm:items-center gap-4">
              {cta && (
                <Link href={cta.href} prefetch={false} className="btn-gold min-h-[56px] px-9 text-[17px]">
                  {cta.label}
                </Link>
              )}
              {secondary && (
                <Link
                  href={secondary.href}
                  prefetch={false}
                  className="link-brackets inline-flex items-center min-h-[48px] text-[16px] font-semibold text-white underline underline-offset-4 decoration-white/40 hover:decoration-white"
                >
                  {secondary.label}
                </Link>
              )}
            </div>
          )}
        </div>
        {aside}
      </div>
      <div aria-hidden="true" className="h-2" style={{ backgroundColor: colour.fill }} />
    </section>
  );
}

/** A section with a heading on the left (or on top) and content beside it. */
export function Block({
  id,
  title,
  intro,
  tone = "white",
  aside,
  children,
}: {
  id?: string;
  title: ReactNode;
  intro?: ReactNode;
  tone?: "white" | "ivory";
  aside?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section id={id} className={`${tone === "ivory" ? "bg-ivory" : "bg-white"} py-s7 scroll-mt-24`}>
      <div className="container-tbc">
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] gap-8 lg:gap-16">
          <div>
            <h2 className="font-display font-semibold text-[clamp(28px,3vw,42px)] text-ink leading-[1.06] tracking-[-0.035em] mb-4 text-balance">{title}</h2>
            {intro && <p className="text-[16px] text-mid-grey leading-relaxed text-pretty">{intro}</p>}
            {aside && <div className="mt-8">{aside}</div>}
          </div>
          <div>{children}</div>
        </div>
      </div>
    </section>
  );
}

/** Term and description pairs, laid out on a hairline grid with a colour mark and number for each. */
export function Items({ items }: { items: { title: string; text: ReactNode }[] }) {
  return (
    <dl className={`grid grid-cols-1 ${items.length > 2 ? "sm:grid-cols-2" : ""} gap-px bg-ink/15 border border-ink/15`}>
      {items.map((it, i) => (
        <div key={it.title} className="bg-paper-light p-6 md:p-7 flex flex-col">
          <div className="flex items-center gap-3 mb-5" aria-hidden="true">
            <span className="h-3 w-3" style={{ backgroundColor: SIGNAL[CYCLE[i % 4]].fill }} />
            <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-mid-grey">{pad(i + 1)}</span>
          </div>
          <dt className="font-display font-semibold text-[19px] leading-snug tracking-[-0.01em] text-ink mb-2">{it.title}</dt>
          <dd className="text-[15px] text-mid-grey leading-relaxed text-pretty">{it.text}</dd>
        </div>
      ))}
    </dl>
  );
}

/** Steps where the order matters: an ordered list with a large numeral and a colour field for each step. */
export function Steps({ steps }: { steps: { title: string; text: ReactNode }[] }) {
  return (
    <ol className="border-t border-ink/15">
      {steps.map((s, i) => {
        const c = SIGNAL[CYCLE[i % 4]];
        return (
          <li key={s.title} className="grid grid-cols-[56px_1fr] md:grid-cols-[72px_1fr] gap-5 md:gap-6 py-6 border-b border-ink/15">
            <span
              aria-hidden="true"
              className="flex items-end justify-start h-14 w-14 md:h-[72px] md:w-[72px] p-2 font-display font-semibold text-[22px] md:text-[28px] leading-none tracking-[-0.04em]"
              style={{ backgroundColor: c.fill, color: c.ink }}
            >
              {pad(i + 1)}
            </span>
            <div className="pt-1">
              <h3 className="font-display font-semibold text-[19px] text-ink mb-1">
                <span className="sr-only">Step {i + 1}: </span>
                {s.title}
              </h3>
              <p className="text-[15px] text-mid-grey leading-relaxed text-pretty">{s.text}</p>
            </div>
          </li>
        );
      })}
    </ol>
  );
}

/** A row of large statements on flat ink, each over a colour bar. Use only facts the business can stand behind. */
export function FactBand({ title, facts }: { title?: ReactNode; facts: { big: string; text: string }[] }) {
  return (
    <section className="bg-forest py-s6 md:py-s7">
      <div className="container-tbc">
        {title && (
          <h2 className="font-display font-semibold text-[clamp(28px,3vw,42px)] text-white leading-[1.06] tracking-[-0.035em] mb-10 max-w-3xl text-balance">{title}</h2>
        )}
        <ul className={`grid grid-cols-2 ${facts.length >= 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"} gap-x-6 gap-y-10`}>
          {facts.map((f, i) => (
            <li key={f.big + f.text}>
              <span aria-hidden="true" className="block h-2 mb-5" style={{ backgroundColor: SIGNAL[CYCLE[i % 4]].fill }} />
              <span className="block font-display font-semibold text-white text-[clamp(30px,3.4vw,52px)] leading-[1] tracking-[-0.045em] mb-3">{f.big}</span>
              <span className="block text-[15px] text-white/70 leading-relaxed text-pretty">{f.text}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** A row of solid colour tiles, as in the reel: a short label, a title and one line. */
export function ColourTiles({ tiles, cols = 4 }: { tiles: { label?: string; title: string; text?: string; href?: string }[]; cols?: 2 | 3 | 4 }) {
  const grid = cols === 4 ? "lg:grid-cols-4" : cols === 3 ? "lg:grid-cols-3" : "";
  return (
    <ul className={`grid grid-cols-1 sm:grid-cols-2 ${grid} gap-3 md:gap-4`}>
      {tiles.map((t, i) => {
        const c = SIGNAL[CYCLE[i % 4]];
        const inner = (
          <>
            <span className="text-[11px] font-semibold uppercase tracking-[0.16em]">{t.label ?? pad(i + 1)}</span>
            <span>
              <span className="block font-display font-semibold text-[clamp(20px,2vw,28px)] leading-[1.04] tracking-[-0.035em] mb-2">{t.title}</span>
              {t.text && <span className={`block text-[14px] leading-snug ${t.href ? "group-hover:underline underline-offset-4" : ""}`}>{t.text}</span>}
            </span>
          </>
        );
        const cls = "group flex flex-col justify-between gap-8 h-full min-h-[200px] p-5 md:p-6";
        return (
          <li key={t.title}>
            {t.href ? (
              <Link href={t.href} prefetch={false} className={`${cls} fill-corner transition-transform duration-200 hover:-translate-y-1 motion-reduce:hover:translate-y-0`} style={{ backgroundColor: c.fill, color: c.ink }}>
                {inner}
              </Link>
            ) : (
              <div className={cls} style={{ backgroundColor: c.fill, color: c.ink }}>
                {inner}
              </div>
            )}
          </li>
        );
      })}
    </ul>
  );
}

/** A two-column before and after table, read row by row. */
export function BeforeAfter({
  beforeLabel = "Today",
  afterLabel = "After",
  rows,
}: {
  beforeLabel?: string;
  afterLabel?: string;
  rows: { before: string; after: string }[];
}) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[520px] text-left text-[15px] border-collapse">
        <thead>
          <tr className="border-b border-ink/20">
            <th scope="col" className="py-3 pr-6 font-display font-semibold text-mid-grey w-1/2">{beforeLabel}</th>
            <th scope="col" className="py-3 font-display font-semibold text-royal w-1/2">{afterLabel}</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.before} className="border-b border-light-grey last:border-b-0 align-top">
              <td className="py-4 pr-6 text-mid-grey leading-relaxed">{r.before}</td>
              <td className="py-4 text-ink leading-relaxed">{r.after}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function Faqs({ faqs, tone = "white" }: { faqs: { q: string; a: string }[]; tone?: "white" | "ivory" }) {
  return (
    <section className={`${tone === "ivory" ? "bg-ivory" : "bg-white"} py-s7`} aria-labelledby="faq-heading">
      <div className="container-tbc max-w-3xl">
        <h2 id="faq-heading" className="font-display font-bold text-[clamp(26px,3vw,34px)] text-ink leading-[1.2] mb-8">
          Common questions
        </h2>
        <div>
          {faqs.map((f) => (
            <details key={f.q} className="group py-5 border-b border-light-grey last:border-b-0 [&_summary::-webkit-details-marker]:hidden">
              <summary className="flex items-center justify-between gap-4 cursor-pointer font-display font-semibold text-ink text-[17px] select-none">
                <span>{f.q}</span>
                <span className="text-mid-grey text-[20px] transition-transform group-open:rotate-45" aria-hidden="true">+</span>
              </summary>
              <p className="mt-3 text-[15px] text-mid-grey leading-relaxed">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function CtaBand({
  title,
  text,
  cta = { href: "/book-consultation", label: "Book a 30-minute call" },
  whatsapp = false,
}: {
  title: ReactNode;
  text?: ReactNode;
  cta?: { href: string; label: string };
  whatsapp?: boolean;
}) {
  return (
    <section className="cta-field pt-s7 pb-10 text-center overflow-hidden">
      <div className="container-tbc max-w-3xl">
        <h2 className="font-display font-semibold text-[clamp(32px,4.4vw,56px)] text-white leading-[1.04] tracking-[-0.04em] mb-5 text-balance">{title}</h2>
        {text && <p className="text-[17px] text-white leading-relaxed mb-10 text-pretty">{text}</p>}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-5">
          <Link href={cta.href} prefetch={false} className="btn-ink min-h-[56px] px-10 text-[17px]">{cta.label}</Link>
          {whatsapp && (
            <a
              href="https://wa.me/919354784377"
              target="_blank"
              rel="noopener noreferrer"
              className="link-brackets text-[16px] font-semibold text-white underline underline-offset-4 decoration-white/40 hover:decoration-white"
            >
              Or message us on WhatsApp
            </a>
          )}
        </div>
      </div>
      <div className="container-tbc mt-s7">
        <PosterMeta left="Heili, powered by TBC" className="text-white/70 border-white/30 !border-b-0 border-t pt-3 pb-0" />
      </div>
    </section>
  );
}

export function jsonLd(value: unknown): string {
  return JSON.stringify(value).replace(/</g, "\\u003c");
}

/** A plain list set as a hairline grid, each line marked with a small colour square. */
export function MarkList({ items, cols = 2 }: { items: ReactNode[]; cols?: 1 | 2 }) {
  return (
    <ul className={`grid grid-cols-1 ${cols === 2 ? "sm:grid-cols-2" : ""} gap-x-8 border-t border-ink/15`}>
      {items.map((it, i) => (
        <li key={i} className="flex gap-4 py-4 border-b border-ink/15 text-[16px] text-ink leading-relaxed">
          <span aria-hidden="true" className="mt-[7px] h-2.5 w-2.5 shrink-0" style={{ backgroundColor: SIGNAL[CYCLE[i % 4]].fill }} />
          <span className="text-pretty">{it}</span>
        </li>
      ))}
    </ul>
  );
}
