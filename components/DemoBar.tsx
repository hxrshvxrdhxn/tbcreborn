"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { track } from "@/lib/track";

// A slim strip above the navigation that points every visitor at the free demo.
// Hidden on the pages it links to, on forms and admin, and for 30 days once dismissed.
const KEY = "demoBarDismissedUntil";
const THIRTY_DAYS = 30 * 24 * 60 * 60 * 1000;
const HIDDEN = ["/free-ai-brain-demo", "/ai-readiness-score", "/book-consultation", "/contact", "/admin", "/blog-admin", "/privacy-policy", "/terms"];

export default function DemoBar() {
  const pathname = usePathname() || "/";
  const [dismissed, setDismissed] = useState(true);

  useEffect(() => {
    try {
      setDismissed(Number(localStorage.getItem(KEY) || 0) > Date.now());
    } catch {
      setDismissed(false);
    }
  }, []);

  if (dismissed || HIDDEN.some((p) => pathname === p || pathname.startsWith(p + "/"))) return null;

  const close = () => {
    setDismissed(true);
    try {
      localStorage.setItem(KEY, String(Date.now() + THIRTY_DAYS));
    } catch {
      /* storage blocked: the bar simply returns on the next page */
    }
  };

  return (
    <div className="bg-[#0d3b28] text-white text-[14px]">
      <div className="container-tbc flex items-center justify-center gap-3 py-2 relative pr-10">
        <p className="text-center leading-snug mr-8 sm:mr-0">
          <span className="sm:hidden">Free AI brain demo for your company. </span>
          <span className="hidden sm:inline">
            <span className="text-white/80">Free: </span>
            see your company&apos;s own AI brain working on sample data.{" "}
          </span>
          <Link
            href="/free-ai-brain-demo"
            prefetch={false}
            onClick={() => track("demo_bar_click", { page_path: pathname })}
            className="font-semibold underline underline-offset-2 decoration-white/50 hover:decoration-white whitespace-nowrap"
          >
            Request a demo
          </Link>
        </p>
        <button
          type="button"
          onClick={close}
          aria-label="Dismiss"
          className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 flex items-center justify-center text-white/70 hover:text-white"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>
      </div>
    </div>
  );
}
