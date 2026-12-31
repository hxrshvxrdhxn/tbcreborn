"use client";

import { useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { track } from "@/lib/track";

const interestSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name"),
  company: z.string().trim().min(1, "Please enter your company"),
  email: z.string().trim().email("Please enter a valid email address"),
  phone: z
    .string()
    .trim()
    .regex(/^\+?[0-9 ()-]{7,}$/, "Please enter a valid phone number"),
  message: z.string().max(2000, "Please keep it under 2000 characters").optional(),
  website: z.string().optional(), // honeypot
});

type InterestFormData = z.infer<typeof interestSchema>;

export default function InterestedClient() {
  const params = useSearchParams();
  const source = (params.get("src") || params.get("utm_campaign") || "").slice(0, 60) || null;

  const [state, setState] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [firstName, setFirstName] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<InterestFormData>({ resolver: zodResolver(interestSchema) });

  const onSubmit = async (data: InterestFormData) => {
    setState("loading");
    setErrorMessage("");
    try {
      const res = await fetch("/api/interested", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, source }),
      });
      if (res.ok) {
        setFirstName(data.name.trim().split(/\s+/)[0] ?? "");
        setState("success");
        track("generate_lead", { form_location: "/interested", campaign: source ?? "none" });
        reset();
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else {
        const body = (await res.json().catch(() => ({}))) as { error?: string };
        setErrorMessage(body.error ?? "Something went wrong. Please try again.");
        setState("error");
      }
    } catch {
      setErrorMessage("Something went wrong. Please check your connection and try again.");
      setState("error");
    }
  };

  const inputBase =
    "w-full font-sans text-[15px] text-ink bg-white border border-light-grey rounded-[2px] px-4 py-3 placeholder-mid-grey/60 outline-none transition-colors duration-150 focus:border-royal focus:ring-2 focus:ring-royal/10 shadow-sm";
  const inputError = "border-red-400 focus:border-red-400 focus:ring-red-100";
  const labelBase = "block font-display font-semibold text-[13px] text-ink mb-1.5";
  const errorBase = "mt-1 font-sans text-[12px] text-red-500";

  return (
    <section className="bg-ivory py-s6 md:py-s7 min-h-[70vh]">
      <div className="container-tbc">
        <div className="grid grid-cols-1 lg:grid-cols-[5fr_7fr] gap-10 lg:gap-16 items-start">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-mid-grey mb-4">
              Turbo Bytes Consulting
            </p>
            <h1 className="font-display font-semibold text-ink text-[clamp(32px,4.4vw,56px)] leading-[1.04] tracking-[-0.04em] mb-5 text-balance">
              Thanks for your interest
            </h1>
            <p className="text-[18px] text-ink/75 leading-relaxed max-w-md text-pretty">
              Leave your details and the team will get in touch to set up a short call.
            </p>
            <p className="mt-6 font-sans text-[14px] text-mid-grey">
              Prefer email? Write to{" "}
              <a
                href="mailto:info@turbobytesconsulting.com"
                className="underline underline-offset-2 decoration-ink/30 hover:decoration-ink text-ink"
              >
                info@turbobytesconsulting.com
              </a>
            </p>
          </div>

          <div aria-live="polite">
            {state === "success" ? (
              <div className="bg-white border border-light-grey rounded-[2px] shadow-card p-8">
                <div className="w-12 h-12 rounded-full bg-paper flex items-center justify-center mb-5">
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#0B0B0C"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                </div>
                <h2 className="font-display font-bold text-[24px] text-ink mb-2">
                  Thank you{firstName ? `, ${firstName}` : ""}
                </h2>
                <p className="font-sans text-[16px] text-mid-grey mb-6">
                  The team has your details and will be in touch soon.
                </p>
                <Link
                  href="/"
                  className="font-sans text-[15px] text-ink underline underline-offset-2 decoration-ink/30 hover:decoration-ink"
                >
                  Back to the home page
                </Link>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit(onSubmit)}
                noValidate
                className="bg-white border border-light-grey rounded-[2px] shadow-card p-7 space-y-5"
              >
                {/* Honeypot: hidden from people, filled in by bots */}
                <div style={{ display: "none" }} aria-hidden="true">
                  <label htmlFor="website">Website</label>
                  <input id="website" type="text" autoComplete="off" tabIndex={-1} {...register("website")} />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="name" className={labelBase}>Name</label>
                    <input
                      id="name"
                      type="text"
                      autoComplete="name"
                      aria-required="true"
                      aria-invalid={!!errors.name}
                      {...register("name")}
                      className={`${inputBase} ${errors.name ? inputError : ""}`}
                    />
                    {errors.name && <p className={errorBase} role="alert">{errors.name.message}</p>}
                  </div>
                  <div>
                    <label htmlFor="company" className={labelBase}>Company</label>
                    <input
                      id="company"
                      type="text"
                      autoComplete="organization"
                      aria-required="true"
                      aria-invalid={!!errors.company}
                      {...register("company")}
                      className={`${inputBase} ${errors.company ? inputError : ""}`}
                    />
                    {errors.company && <p className={errorBase} role="alert">{errors.company.message}</p>}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="email" className={labelBase}>Email</label>
                    <input
                      id="email"
                      type="email"
                      autoComplete="email"
                      placeholder="you@company.com"
                      aria-required="true"
                      aria-invalid={!!errors.email}
                      {...register("email")}
                      className={`${inputBase} ${errors.email ? inputError : ""}`}
                    />
                    {errors.email && <p className={errorBase} role="alert">{errors.email.message}</p>}
                  </div>
                  <div>
                    <label htmlFor="phone" className={labelBase}>Phone</label>
                    <input
                      id="phone"
                      type="tel"
                      autoComplete="tel"
                      placeholder="+91 98765 43210"
                      aria-required="true"
                      aria-invalid={!!errors.phone}
                      {...register("phone")}
                      className={`${inputBase} ${errors.phone ? inputError : ""}`}
                    />
                    {errors.phone && <p className={errorBase} role="alert">{errors.phone.message}</p>}
                  </div>
                </div>

                <div>
                  <label htmlFor="message" className={labelBase}>
                    Message <span className="text-mid-grey font-normal">(optional)</span>
                  </label>
                  <textarea
                    id="message"
                    rows={4}
                    placeholder="Anything you'd like the team to know before the call"
                    aria-invalid={!!errors.message}
                    {...register("message")}
                    className={`${inputBase} resize-none ${errors.message ? inputError : ""}`}
                  />
                  {errors.message && <p className={errorBase} role="alert">{errors.message.message}</p>}
                </div>

                {state === "error" && errorMessage && (
                  <div className="bg-red-50 border border-red-200 rounded-[2px] px-4 py-3" role="alert">
                    <p className="font-sans text-[14px] text-red-600">{errorMessage}</p>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={state === "loading"}
                  data-no-arrow={state === "loading" ? "" : undefined}
                  className="btn-gold btn-interest w-full justify-center py-3 text-[16px] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {state === "loading" ? "Sending…" : "Send my details"}
                </button>
                <p className="font-sans text-[12px] text-mid-grey">
                  We use these details only to reply to you. See our{" "}
                  <Link href="/privacy-policy" className="underline underline-offset-2">privacy policy</Link>.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
