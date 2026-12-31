import type { Metadata } from "next";
import { Suspense } from "react";
import InterestedClient from "./InterestedClient";

// Campaign landing page: reached from an email link, kept out of search results.
export const metadata: Metadata = {
  title: { absolute: "Thanks for your interest | Turbo Bytes Consulting" },
  description: "Leave your details and the Turbo Bytes Consulting team will get in touch.",
  alternates: { canonical: "/interested" },
  robots: { index: false, follow: false },
};

export default function InterestedPage() {
  return (
    <Suspense fallback={null}>
      <InterestedClient />
    </Suspense>
  );
}
