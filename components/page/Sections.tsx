import Link from "next/link";
import type { ReactNode } from "react";
import { SIGNAL, type Signal } from "@/lib/colours";

/*
 * Plain building blocks for service and landing pages: headings, prose, lists and one table.
 * No cards, numbered badges, eyebrows or pills. Space does the grouping.
 */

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
  const colour = SIGNAL[accent ?? "green"];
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
                  className="inline-flex items-center min-h-[48px] text-[16px] font-semibold text-white underline underline-offset-4 decoration-white/40 hover:decoration-white"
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

/** Term and description pairs, separated by space rather than boxes. */
export function Items({ items }: { items: { title: string; text: ReactNode }[] }) {
  return (
    <dl className="space-y-7">
      {items.map((it) => (
        <div key={it.title}>
          <dt className="font-display font-semibold text-[18px] text-ink mb-1">{it.title}</dt>
          <dd className="text-[16px] text-mid-grey leading-relaxed text-pretty">{it.text}</dd>
        </div>
      ))}
    </dl>
  );
}

/** Steps where the order matters: a real ordered list. */
export function Steps({ steps }: { steps: { title: string; text: ReactNode }[] }) {
  return (
    <ol className="list-decimal pl-6 space-y-6 marker:font-display marker:font-semibold marker:text-royal">
      {steps.map((s) => (
        <li key={s.title} className="pl-2">
          <h3 className="font-display font-semibold text-[18px] text-ink mb-1">{s.title}</h3>
          <p className="text-[16px] text-mid-grey leading-relaxed text-pretty">{s.text}</p>
        </li>
      ))}
    </ol>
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
              className="text-[16px] font-semibold text-white underline underline-offset-4 decoration-white/40 hover:decoration-white"
            >
              Or message us on WhatsApp
            </a>
          )}
        </div>
      </div>
      <div className="container-tbc mt-s7">
        <PosterMeta left="The Brain, private intelligence" className="text-white/70 border-white/30 !border-b-0 border-t pt-3 pb-0" />
      </div>
    </section>
  );
}

export function jsonLd(value: unknown): string {
  return JSON.stringify(value).replace(/</g, "\\u003c");
}
