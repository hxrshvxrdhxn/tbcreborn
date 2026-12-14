import { prisma } from '@/lib/prisma';
import Link from 'next/link';
import HowToSearch from './HowToSearch';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: { absolute: 'How-To Guides | Turbo Bytes Consulting' },
  description: 'Step-by-step practical guides on automation, ERP workflows, software development, and AI implementation for Indian business owners and operations heads.',
  alternates: { canonical: '/how-to' },
};

export const revalidate = 3600; // Revalidate every hour

async function getAllGuides() {
  
  const guides = await prisma.howToGuide.findMany({
    select: {
      id: true,
      title: true,
      slug: true,
      category: true,
    },
    orderBy: {
      title: 'asc',
    },
  });
  
  return guides;
}

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      "@id": "https://turbobytesconsulting.com/how-to#webpage",
      url: "https://turbobytesconsulting.com/how-to",
      name: "How-To Guides | Turbo Bytes Consulting",
      description: "Step-by-step practical guides on automation, ERP workflows, software development, and AI implementation for Indian business owners and operations heads.",
      publisher: { "@id": "https://turbobytesconsulting.com/#organization" },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://turbobytesconsulting.com" },
        { "@type": "ListItem", position: 2, name: "How-To Guides", item: "https://turbobytesconsulting.com/how-to" },
      ],
    },
  ],
};

export default async function HowToLanding() {
  const guides = await getAllGuides();

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <div className="bg-ivory min-h-screen pt-24 pb-20">
      <div className="container-tbc max-w-4xl mx-auto">
        <header className="mb-16 text-center">
          <h1 className="font-display font-bold text-4xl sm:text-5xl text-ink mb-6">
            How-To Guides
          </h1>
          <p className="text-lg text-mid-grey max-w-2xl mx-auto mb-12">
            Practical, step-by-step guides for Indian founders navigating the complexities of scaling operations, technology, and people. Search our repository below.
          </p>
          
          <HowToSearch />
        </header>

        <div className="mt-20">
          <h2 className="font-display font-semibold text-[24px] text-ink mb-8">
            All step-by-step guides
          </h2>
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {guides.map((guide, n) => (
              <li key={guide.id}>
                <Link
                  href={`/how-to/${guide.slug}`}
                  className="block h-full group bg-paper-light border border-ink/15 p-6 hover:-translate-y-0.5 motion-reduce:hover:translate-y-0 transition-transform duration-200"
                  style={{ borderTop: `4px solid ${["#2F5BFF", "#FF4A1C", "#FFC22E", "#1FC28B"][n % 4]}` }}
                >
                  <div className="text-[11px] uppercase tracking-[0.16em] text-mid-grey font-semibold mb-3">
                    {guide.category}
                  </div>
                  <h3 className="font-display font-bold text-[18px] text-ink group-hover:text-royal leading-tight">
                    {guide.title}
                  </h3>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
    </>
  );
}
