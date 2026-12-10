"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { track } from "@/lib/track";

// Shown at most once a week, only on desktop, when the pointer leaves through the top of
// the window after the visitor has been on the site for a while.
const KEY = "tbc-exit-offer-seen";
const WEEK = 7 * 24 * 60 * 60 * 1000;
const EXCLUDED = ["/ai-readiness-score", "/free-ai-brain-demo", "/contact", "/book-consultation", "/admin", "/blog-admin", "/privacy-policy", "/terms"];

function seenRecently(): boolean {
  try {
    const v = Number(localStorage.getItem(KEY) || 0);
    return Date.now() - v < WEEK;
  } catch {
    return true; // storage blocked: never nag
  }
}

export default function ExitOffer() {
  const pathname = usePathname() || "/";
  const [show, setShow] = useState(false);
  const excluded = EXCLUDED.some((p) => pathname.startsWith(p));

  useEffect(() => {
    if (excluded || seenRecently() || !window.matchMedia("(pointer: fine)").matches) return;
    const armedAt = Date.now() + 12000;
    const onOut = (e: MouseEvent) => {
      if (e.relatedTarget || e.clientY > 5 || Date.now() < armedAt || seenRecently()) return;
      try {
        localStorage.setItem(KEY, String(Date.now()));
      } catch {}
      setShow(true);
      track("exit_offer_shown");
    };
    document.addEventListener("mouseout", onOut);
    return () => document.removeEventListener("mouseout", onOut);
  }, [excluded]);

  useEffect(() => {
    if (!show) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setShow(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [show]);

  if (!show) return null;

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/40 px-4" onClick={() => setShow(false)}>
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="exit-offer-title"
        className="relative w-full max-w-[460px] rounded-2xl bg-white p-7 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={() => setShow(false)}
          aria-label="Close"
          className="absolute right-4 top-4 text-mid-grey hover:text-ink text-xl leading-none"
        >
          ×
        </button>
        <p className="text-[13px] font-semibold text-forest">Before you go</p>
        <h2 id="exit-offer-title" className="mt-1 font-display text-[24px] leading-tight font-bold text-ink text-balance">
          Is your company ready for its own private AI?
        </h2>
        <p className="mt-3 text-[15px] text-ink/80">
          Eight quick questions about your data and processes. You get a score and what to fix first. Two minutes, no sign-up.
        </p>
        <div className="mt-5 flex flex-col gap-2.5">
          <Link
            href="/ai-readiness-score"
            onClick={() => track("exit_offer_click", { target: "readiness" })}
            className="rounded-lg bg-forest text-white text-center font-display font-semibold py-3"
          >
            Get my readiness score
          </Link>
          <Link
            href="/free-ai-brain-demo"
            onClick={() => track("exit_offer_click", { target: "demo" })}
            className="rounded-lg border border-light-grey text-center font-display font-semibold text-ink py-3 hover:bg-ivory"
          >
            Or see a free demo on sample data
          </Link>
        </div>
      </div>
    </div>
  );
}
