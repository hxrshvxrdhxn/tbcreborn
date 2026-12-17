"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * Brings blocks into view as the visitor scrolls: headings rise out of a soft mask, cards and
 * list items arrive one after another, and pictures and videos settle in from a slight zoom.
 *
 * It is careful about what it hides, because an earlier fade-up hid text until scripts ran:
 * - nothing is hidden without JavaScript, and nothing is hidden for visitors who ask for reduced motion;
 * - only blocks that start below the fold are animated, so the first screen never waits;
 * - long-form article text ([data-prose]) is left alone, so reading is never interrupted;
 * - each block animates once, then its markers are removed so it costs nothing afterwards.
 * Only opacity, transform, clip-path and filter change, so there is no layout shift.
 */

const GROUP_ITEMS = "main :is(.grid, ul.grid, ol.grid) > *";
const HEADINGS = "main section :is(h2)";
const MEDIA = "main section :is(figure, picture, img, video, iframe, svg[role='img'])";
const BLOCKS =
  "main section :is(p, ul, ol, dl, details, blockquote, table, form, .poster-meta)";

const SKIP = "[data-prose], [data-no-anim], [data-anim], .scroll-zoom";

function eligible(el: Element, fold: number): boolean {
  if (el.closest(SKIP)) return false;
  // Inside something already chosen to animate: the parent carries the motion.
  if (el.parentElement?.closest("[data-anim]")) return false;
  const r = el.getBoundingClientRect();
  if (r.width === 0 && r.height === 0) return false; // hidden or not laid out
  return r.top > fold; // starts below the first screen
}

export default function ScrollMotion() {
  const pathname = usePathname();

  useEffect(() => {
    const root = document.documentElement;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduce.matches || !("IntersectionObserver" in window)) {
      root.classList.remove("motion-ok");
      return;
    }
    root.classList.add("motion-ok");

    const show = (el: HTMLElement, order: number) => {
      io.unobserve(el);
      if (el.classList.contains("is-in")) return;
      // Blocks that arrive together are staggered, gently, never more than a few steps.
      el.style.setProperty("--d", `${Math.min(order, 5) * 80}ms`);
      el.classList.add("is-in");
      // Once the longest transition is over, remove the markers so the block is plain again.
      window.setTimeout(() => {
        el.removeAttribute("data-anim");
        el.classList.remove("is-in");
        el.style.removeProperty("--d");
      }, 1400);
    };

    const io = new IntersectionObserver(
      (entries) => {
        let order = 0;
        for (const entry of entries) {
          if (entry.isIntersecting) show(entry.target as HTMLElement, order++);
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0 }
    );

    // Safety net: anything already scrolled past (a jump to an anchor, a fast fling) is shown at
    // once, so no block can stay hidden above the visitor.
    let ticking = false;
    const sweep = () => {
      ticking = false;
      document.querySelectorAll<HTMLElement>("[data-anim]:not(.is-in)").forEach((el) => {
        if (el.getBoundingClientRect().top < window.innerHeight) show(el, 0);
      });
    };
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      window.setTimeout(() => requestAnimationFrame(sweep), 250);
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    const mark = (selector: string, kind: string, fold: number) => {
      document.querySelectorAll(selector).forEach((el) => {
        if (!eligible(el, fold)) return;
        el.setAttribute("data-anim", kind);
        io.observe(el);
      });
    };

    const scan = () => {
      const fold = window.innerHeight * 0.92;
      // Order matters: wrappers first, so their contents are not animated twice.
      mark(GROUP_ITEMS, "card", fold);
      mark(HEADINGS, "text", fold);
      mark(MEDIA, "zoom", fold);
      mark(BLOCKS, "rise", fold);
    };

    // Wait a frame so the new page has laid out, then once more for content that loads late.
    const raf = requestAnimationFrame(scan);
    const late = window.setTimeout(scan, 700);

    const onReduce = () => {
      if (!reduce.matches) return;
      root.classList.remove("motion-ok");
      io.disconnect();
    };
    reduce.addEventListener?.("change", onReduce);

    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(late);
      reduce.removeEventListener?.("change", onReduce);
      window.removeEventListener("scroll", onScroll);
      io.disconnect();
      // Anything still waiting is shown at once, so a fast navigation never leaves blocks hidden.
      document.querySelectorAll("[data-anim]").forEach((el) => el.removeAttribute("data-anim"));
    };
  }, [pathname]);

  return null;
}
