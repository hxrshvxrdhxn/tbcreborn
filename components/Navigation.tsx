"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";

interface NavLink {
  href: string;
  label: string;
  target?: string;
}

const navLinks: NavLink[] = [
  { href: "/services/custom-llm", label: "Company brain" },
  { href: "/services", label: "Services" },
  { href: "/products", label: "Products" },
  { href: "/services/aeo-seo-geo", label: "AEO & SEO" },
  { href: "/work", label: "Work" },
  { href: "/blog", label: "Insights" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

// The most specific matching link wins, so /services/custom-llm lights up "Company brain", not "Services".
function isActive(pathname: string, href: string) {
  if (!(pathname === href || pathname.startsWith(href + "/"))) return false;
  return !navLinks.some((l) => l.href !== href && l.href.startsWith(href + "/") && (pathname === l.href || pathname.startsWith(l.href + "/")));
}

export default function Navigation() {
  const [open, setOpen] = useState(false);
  const [floating, setFloating] = useState(false);
  const pathname = usePathname();

  // Once the reader scrolls, the bar lifts into a rounded, floating panel (desktop only).
  // It moves with transform, so the header's height never changes and nothing below it jumps.
  useEffect(() => {
    if (typeof window !== "undefined" && window.innerWidth < 1024) return;
    let ticking = false;
    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setFloating(window.scrollY > 24);
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="sticky top-0 z-50">
      <div
        className={`bg-forest border-b-2 border-gold transition-[margin,border-radius,box-shadow,transform,max-width] duration-300 ease-out ${
          floating
            ? "lg:mx-auto lg:max-w-[1232px] lg:rounded-[8px] lg:border-b-0 lg:translate-y-3 lg:shadow-[0_12px_32px_rgba(8,38,24,0.28)]"
            : "lg:max-w-full"
        }`}
      >
      <div className="container-tbc">
        <nav className="flex items-center justify-between h-16" aria-label="Main navigation">
          {/* Logo */}
          <Link href="/" prefetch={false} className="flex items-center gap-2.5 group" aria-label="Turbo Bytes Consulting — home">
            <Image
              src="/brand/tbc-logo-white.svg"
              alt=""
              width={139}
              height={36}
              className="h-9 w-auto"
              unoptimized
            />
          </Link>

          {/* Desktop nav */}
          <ul className="hidden lg:flex items-center gap-6 xl:gap-8 h-full">
            {navLinks.map((link) => (
              <li key={link.href} className="relative group h-full flex items-center">
                <Link
                  href={link.href}
                  prefetch={false}
                  target={link.target || "_self"}
                  rel={link.target === "_blank" ? "noopener noreferrer" : undefined}
                  className={`font-display font-medium text-sm tracking-wide transition-colors duration-150 py-5 ${
                    isActive(pathname, link.href)
                      ? "text-gold"
                      : "text-white hover:text-gold"
                  }`}
                >
                  {link.label}
                </Link>
                
                {/* Services Dropdown */}
                {link.label === "Services" && (
                  <div className="absolute top-full left-0 hidden group-hover:block z-50 min-w-[240px] pt-1">
                    <div className="bg-white border border-light-grey rounded-[8px] shadow-lg p-6 grid grid-cols-3 gap-8 w-[720px]">
                      {[
                        {
                          heading: "Consulting & Automation",
                          items: [
                            { title: "Technology strategy", href: "/services/technology-consulting" },
                            { title: "Technology audit", href: "/services/technology-audit" },
                            { title: "AI readiness assessment", href: "/services/ai-readiness-assessment" },
                            { title: "Business diagnostic", href: "/services/business-diagnostic" },
                            { title: "Business automation", href: "/services/business-automation" },
                          ],
                        },
                        {
                          heading: "Custom Software & Systems",
                          items: [
                            { title: "Custom software development", href: "/services/custom-software-development" },
                            { title: "Digital transformation", href: "/digital-transformation" },
                            { title: "Custom LLM & on-premise AI", href: "/services/custom-llm" },
                            { title: "AI capability building", href: "/services/ai-training" },
                          ],
                        },
                        {
                          heading: "AEO, SEO & Products",
                          items: [
                            { title: "AEO, SEO & GEO readiness", href: "/services/aeo-seo-geo" },
                            { title: "Free AI brain demo", href: "/free-ai-brain-demo" },
                            { title: "AI readiness score (2 min)", href: "/ai-readiness-score" },
                            { title: "Free AI visibility check", href: "/free-ai-visibility-check" },
                            { title: "Meridian platform", href: "/products/meridian" },
                            { title: "Distil proposal engine", href: "/products/distil" },
                            { title: "Sunscout solar prospecting", href: "/products/sunscout" },
                            { title: "All software products →", href: "/products" },
                          ],
                        },
                      ].map((col) => (
                        <div key={col.heading}>
                          <p className="text-[12px] font-semibold text-mid-grey mb-3">{col.heading}</p>
                          <ul className="flex flex-col gap-1">
                            {col.items.map((it) => (
                              <li key={it.href}>
                                <Link href={it.href} prefetch={false} className="block py-1.5 text-[14px] leading-snug text-ink hover:text-royal transition-colors">{it.title}</Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Insights Dropdown */}
                {link.label === "Insights" && (
                  <div className="absolute top-full left-0 hidden group-hover:block z-50 min-w-[200px] pt-1">
                    <div className="bg-white border border-light-grey rounded-[8px] shadow-lg p-4 w-[240px]">
                      <p className="text-[12px] font-semibold text-mid-grey mb-2">Knowledge Base</p>
                      <ul className="flex flex-col gap-1">
                        <li>
                          <Link href="/blog" prefetch={false} className="block py-1.5 text-[14px] text-ink hover:text-royal transition-colors font-medium">Articles & Insights</Link>
                        </li>
                        <li>
                          <Link href="/how-to" prefetch={false} className="block py-1.5 text-[14px] text-ink hover:text-royal transition-colors font-medium">How-To Guides</Link>
                        </li>
                      </ul>
                    </div>
                  </div>
                )}
              </li>
            ))}
          </ul>

          {/* Desktop CTA + mobile menu */}
          <div className="flex items-center gap-4">
            <Link
              href="/book-consultation"
              prefetch={false}
              className="btn-primary hidden sm:inline-flex text-sm py-2.5 px-5"
            >
              Book a consultation
            </Link>
            <button
              className="lg:hidden text-white p-3 -mr-3"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              onClick={() => setOpen(!open)}
            >
              {open ? (
                <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M6 6l12 12M6 18L18 6" />
                </svg>
              ) : (
                <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M3 6h18M3 12h18M3 18h18" />
                </svg>
              )}
            </button>
          </div>
        </nav>
      </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="lg:hidden bg-forest border-t border-white/10 menu-enter">
          <div className="container-tbc py-4 flex flex-col gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                prefetch={false}
                target={link.target || "_self"}
                rel={link.target === "_blank" ? "noopener noreferrer" : undefined}
                onClick={() => setOpen(false)}
                className={`font-display font-medium text-sm py-3 border-b border-white/10 transition-colors ${
                  isActive(pathname, link.href) ? "text-gold" : "text-white hover:text-gold"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <button
              type="button"
              onClick={() => {
                setOpen(false);
                window.dispatchEvent(new Event("tbc:open-assistant"));
              }}
              className="font-display font-medium text-sm py-3 border-b border-white/10 text-left text-white hover:text-gold transition-colors"
            >
              Ask us a question
            </button>
            <Link
              href="/book-consultation"
              prefetch={false}
              onClick={() => setOpen(false)}
              className="btn-primary mt-4 text-center"
            >
              Book a consultation
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
