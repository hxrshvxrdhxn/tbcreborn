import type { Metadata } from "next";
import Link from "next/link";
import { industries } from "@/lib/industries";

const TITLE = "Industries We Build Private AI For | Turbo Bytes Consulting";
const DESC =
  "Manufacturing, packaging, engineering, chemicals, distribution, logistics, construction and professional firms: see the questions your own company AI could answer.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESC,
  alternates: { canonical: "/industries" },
  openGraph: { title: { absolute: TITLE }, description: DESC, url: "https://turbobytesconsulting.com/industries" },
};

export default function IndustriesIndex() {
  return (
    <>
      <section className="bg-forest pt-s7 pb-s6">
        <div className="container-tbc max-w-3xl">
          <hr className="gold-rule mb-6" />
          <h1 className="font-display font-bold text-[clamp(32px,4.5vw,52px)] text-white leading-[1.1] mb-6 text-balance">
            A private AI for your kind of business.
          </h1>
          <p className="text-[clamp(17px,1.2vw,20px)] text-white/80 leading-relaxed text-pretty">
            Pick your industry to see the processes we fix and the questions your team could ask an AI trained on your own records.
          </p>
        </div>
      </section>
      <section className="bg-ivory py-s6 md:py-s7">
        <div className="container-tbc grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {industries.map((i) => (
            <Link
              key={i.slug}
              href={`/industries/${i.slug}`}
              className="group bg-white border border-light-grey rounded-[8px] p-7 flex flex-col gap-3 hover:border-forest/50 transition-colors"
            >
              <h2 className="font-display font-bold text-[20px] text-ink">{i.name}</h2>
              <p className="text-[15px] text-mid-grey leading-relaxed">{i.headline}</p>
              {i.questions?.[0] && <p className="text-[14px] text-forest italic mt-auto">&ldquo;{i.questions[0]}&rdquo;</p>}
              <span className="text-royal font-semibold text-[14px] group-hover:underline">See the page →</span>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
