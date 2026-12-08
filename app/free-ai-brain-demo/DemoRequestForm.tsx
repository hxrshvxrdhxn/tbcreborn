"use client";

import { useState } from "react";
import { track } from "@/lib/track";

export default function DemoRequestForm() {
  const [status, setStatus] = useState<"idle" | "submitting" | "sent" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("submitting");
    setErrorMessage("");
    const fd = new FormData(e.currentTarget);
    const message = [
      "Free AI brain demo request",
      `Industry: ${fd.get("industry")}`,
      `Team size: ${fd.get("size")}`,
      `Questions the team asks most:\n${fd.get("questions")}`,
    ].join("\n\n");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: fd.get("name"),
          company: fd.get("company") || undefined,
          email: fd.get("email"),
          phone: fd.get("phone") || undefined,
          service: "Free AI brain demo",
          message,
          foundVia: "Free AI Brain Demo Page",
          website: fd.get("website") || undefined,
          landingPage: sessionStorage.getItem("landingPage") || null,
          referrerPath: sessionStorage.getItem("referrerPath") || null,
        }),
      });
      const body = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(body.error || "Could not send. Please try again.");
      setStatus("sent");
      track("generate_lead", { form_location: "/free-ai-brain-demo", service: "Free AI brain demo", page_path: "/free-ai-brain-demo" });
    } catch (err) {
      setStatus("error");
      setErrorMessage(err instanceof Error ? err.message : "Could not send. Please try again.");
    }
  };

  const input =
    "w-full text-[15px] text-ink bg-white border border-light-grey rounded-[8px] px-4 py-3 outline-none focus:border-royal focus:ring-2 focus:ring-royal/10";
  const label = "block text-[14px] font-semibold text-ink mb-1.5";

  if (status === "sent") {
    return (
      <div className="bg-white border border-light-grey rounded-[8px] p-8 text-center">
        <h3 className="font-display font-bold text-[24px] text-ink mb-2">Request received.</h3>
        <p className="text-mid-grey leading-relaxed max-w-md mx-auto">
          We will call you within one working day to agree the questions and the sample data, then book a time to show you the
          working demo.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="bg-white border border-light-grey rounded-[8px] p-6 sm:p-8">
      {status === "error" && (
        <p className="mb-5 p-3 bg-red-50 border border-red-200 text-red-700 text-[14px] rounded-[6px]">{errorMessage}</p>
      )}
      <input type="text" name="website" className="hidden" tabIndex={-1} autoComplete="off" />
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
        <div>
          <label className={label} htmlFor="d-name">Your name *</label>
          <input id="d-name" name="name" required minLength={2} className={input} />
        </div>
        <div>
          <label className={label} htmlFor="d-company">Company *</label>
          <input id="d-company" name="company" required className={input} />
        </div>
        <div>
          <label className={label} htmlFor="d-email">Work email *</label>
          <input id="d-email" name="email" type="email" required className={input} />
        </div>
        <div>
          <label className={label} htmlFor="d-phone">Phone *</label>
          <input id="d-phone" name="phone" type="tel" required className={input} placeholder="+91" />
        </div>
        <div>
          <label className={label} htmlFor="d-industry">What does your company do? *</label>
          <input id="d-industry" name="industry" required className={input} placeholder="e.g. corrugated packaging, pumps, CA firm" />
        </div>
        <div>
          <label className={label} htmlFor="d-size">Team size</label>
          <select id="d-size" name="size" className={input} defaultValue="11–50">
            <option>1–10</option>
            <option>11–50</option>
            <option>51–200</option>
            <option>200+</option>
          </select>
        </div>
      </div>
      <div className="mb-6">
        <label className={label} htmlFor="d-questions">Two or three questions your team asks every week *</label>
        <textarea
          id="d-questions"
          name="questions"
          required
          minLength={10}
          rows={3}
          className={input}
          placeholder="e.g. What did we last quote this customer? Which orders are running late? What is our margin on this product?"
        />
      </div>
      <button type="submit" disabled={status === "submitting"} className="btn-gold px-8 py-3.5 disabled:opacity-60">
        {status === "submitting" ? "Sending…" : "Request my free demo"}
      </button>
      <p className="text-[13px] text-mid-grey mt-4">We use sample data only. You do not share any real company data for the demo.</p>
    </form>
  );
}
