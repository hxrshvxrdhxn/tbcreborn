"use client";

import { useState } from "react";
import Link from "next/link";
import { readinessQuestions, scoreReadiness } from "@/lib/readiness";
import { track } from "@/lib/track";

export default function ReadinessQuiz() {
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [showResult, setShowResult] = useState(false);
  const [status, setStatus] = useState<"idle" | "submitting" | "sent" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const answered = Object.keys(answers).length;
  const total = readinessQuestions.length;
  const result = scoreReadiness(answers);

  const onSee = () => {
    setShowResult(true);
    track("readiness_score_complete", { score: result.percent, band: result.band.key });
    if (typeof window !== "undefined") {
      setTimeout(() => document.getElementById("readiness-result")?.scrollIntoView({ behavior: "smooth", block: "start" }), 50);
    }
  };

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("submitting");
    setErrorMessage("");
    const fd = new FormData(e.currentTarget);
    const lines = readinessQuestions.map((q) => {
      const idx = answers[q.id];
      return `${q.text}\n→ ${idx === undefined ? "Not answered" : q.options[idx].label}`;
    });
    const message = [`AI readiness score: ${result.percent}/100 (${result.band.title})`, ...lines].join("\n\n");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: fd.get("name"),
          company: fd.get("company") || undefined,
          email: fd.get("email"),
          phone: fd.get("phone") || undefined,
          service: "AI readiness score",
          message,
          foundVia: "AI Readiness Score",
          website: fd.get("website") || undefined,
          landingPage: sessionStorage.getItem("landingPage") || null,
          referrerPath: sessionStorage.getItem("referrerPath") || null,
        }),
      });
      const body = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(body.error || "Could not send. Please try again.");
      setStatus("sent");
      track("generate_lead", { form_location: "/ai-readiness-score", service: "AI readiness score", page_path: "/ai-readiness-score" });
    } catch (err) {
      setStatus("error");
      setErrorMessage(err instanceof Error ? err.message : "Could not send. Please try again.");
    }
  };

  const inputClass =
    "w-full text-[15px] text-ink bg-white border border-light-grey rounded-[8px] px-4 py-3 outline-none focus:border-royal focus:ring-2 focus:ring-royal/10";

  return (
    <div className="space-y-8">
      <ol className="space-y-6">
        {readinessQuestions.map((q, qi) => (
          <li key={q.id} className="bg-white border border-light-grey rounded-[8px] p-6 sm:p-7">
            <fieldset>
              <legend className="font-display font-bold text-[18px] text-ink leading-snug mb-4">
                <span className="text-royal mr-2">{qi + 1}.</span>
                {q.text}
              </legend>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {q.options.map((o, oi) => {
                  const checked = answers[q.id] === oi;
                  return (
                    <label
                      key={o.label}
                      className={`flex items-start gap-3 cursor-pointer rounded-[8px] border px-4 py-3 text-[15px] leading-snug transition-colors ${
                        checked ? "border-forest bg-forest/5 text-ink" : "border-light-grey text-ink/80 hover:border-forest/40"
                      }`}
                    >
                      <input
                        type="radio"
                        name={q.id}
                        className="mt-1 accent-[#13563A]"
                        checked={checked}
                        onChange={() => setAnswers((a) => ({ ...a, [q.id]: oi }))}
                      />
                      <span>{o.label}</span>
                    </label>
                  );
                })}
              </div>
            </fieldset>
          </li>
        ))}
      </ol>

      <div className="flex flex-wrap items-center gap-4">
        <button type="button" onClick={onSee} disabled={answered < total} className="btn-primary px-8 py-3.5 disabled:opacity-50 disabled:cursor-not-allowed">
          See my score
        </button>
        <p className="text-[14px] text-mid-grey">
          {answered} of {total} answered
        </p>
      </div>

      {showResult && answered === total && (
        <section id="readiness-result" className="bg-forest text-white rounded-[8px] p-7 sm:p-10 scroll-mt-28" aria-live="polite">
          <p className="text-white/70 text-[14px] font-semibold mb-2">Your AI readiness score</p>
          <p className="font-display font-bold text-[56px] leading-none mb-4">
            {result.percent}
            <span className="text-[24px] text-white/60">/100</span>
          </p>
          <h2 className="font-display font-bold text-[clamp(22px,2.6vw,30px)] leading-snug mb-3 text-balance">{result.band.title}</h2>
          <p className="text-white/80 leading-relaxed max-w-2xl mb-6">{result.band.summary}</p>
          <h3 className="font-display font-semibold text-[17px] mb-3">Your next three steps</h3>
          <ol className="list-decimal pl-5 space-y-2 text-white/85 max-w-2xl mb-8">
            {result.band.nextSteps.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ol>

          <div className="bg-white text-ink rounded-[8px] p-6 sm:p-8">
            {status === "sent" ? (
              <div>
                <h3 className="font-display font-bold text-[20px] mb-2">Sent. We will be in touch within one working day.</h3>
                <p className="text-mid-grey">
                  Want to see it working first?{" "}
                  <Link href="/free-ai-brain-demo" className="text-royal underline underline-offset-2">
                    Ask for a free demo on your sample data
                  </Link>
                  .
                </p>
              </div>
            ) : (
              <form onSubmit={onSubmit}>
                <h3 className="font-display font-bold text-[20px] mb-1">Get a short written plan for your score</h3>
                <p className="text-mid-grey text-[15px] mb-5">
                  We will read your answers and send a one-page plan for your business. No cost, no obligation.
                </p>
                {status === "error" && (
                  <p className="mb-4 p-3 bg-red-50 border border-red-200 text-red-700 text-[14px] rounded-[6px]">{errorMessage}</p>
                )}
                <input type="text" name="website" className="hidden" tabIndex={-1} autoComplete="off" />
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                  <input name="name" required minLength={2} placeholder="Your name" aria-label="Your name" className={inputClass} />
                  <input name="company" placeholder="Company" aria-label="Company" className={inputClass} />
                  <input name="email" type="email" required placeholder="Work email" aria-label="Work email" className={inputClass} />
                  <input name="phone" type="tel" placeholder="Phone (optional)" aria-label="Phone" className={inputClass} />
                </div>
                <button type="submit" disabled={status === "submitting"} className="btn-gold px-8 py-3.5 disabled:opacity-60">
                  {status === "submitting" ? "Sending…" : "Send me my plan"}
                </button>
              </form>
            )}
          </div>
        </section>
      )}
    </div>
  );
}
