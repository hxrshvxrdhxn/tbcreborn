import React from "react";

export interface CallProcessStep {
  number: number;
  title: string;
  description: string;
}

export const CALL_PROCESS_STEPS: CallProcessStep[] = [
  {
    number: 1,
    title: "Before",
    description: "You pick a time. A few questions help us prepare, nothing more.",
  },
  {
    number: 2,
    title: "On the call (30 minutes)",
    description:
      "We ask about your business, what is not working today and what a good result looks like.",
  },
  {
    number: 3,
    title: "Our view",
    description:
      "We tell you whether custom software, automation, AI or an off-the-shelf tool fits best, even if that means you do not need us.",
  },
  {
    number: 4,
    title: "Afterwards",
    description:
      "Within two business days you receive a short written summary with recommended next steps. There is no obligation.",
  },
];

interface CallProcessProps {
  className?: string;
  variant?: "section" | "compact";
}

export default function CallProcess({
  className = "",
  variant = "section",
}: CallProcessProps) {
  if (variant === "compact") {
    return (
      <div className={className}>
        <h2 className="font-display font-bold text-[26px] text-ink leading-[1.25] mb-8">
          What happens on the call
        </h2>

        <ol className="list-decimal pl-6 space-y-5 mb-10 marker:font-display marker:font-semibold marker:text-forest">
          {CALL_PROCESS_STEPS.map((step) => (
            <li key={step.number} className="pl-2">
              <h3 className="font-display font-bold text-[16px] text-ink leading-snug mb-1">
                {step.title}
              </h3>
              <p className="font-sans text-[15px] text-mid-grey leading-relaxed">
                {step.description}
              </p>
            </li>
          ))}
        </ol>
      </div>
    );
  }

  return (
    <section className={`bg-ivory py-s7 ${className}`}>
      <div className="container-tbc">
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] gap-8 lg:gap-16">
          <h2 className="font-display font-bold text-[clamp(24px,3vw,36px)] text-ink leading-[1.2]">
            What happens on the call
          </h2>
          <ol className="list-decimal pl-6 space-y-6 marker:font-display marker:font-semibold marker:text-forest">
            {CALL_PROCESS_STEPS.map((step) => (
              <li key={step.number} className="pl-2">
                <h3 className="font-display font-semibold text-[17px] text-ink leading-snug mb-1">
                  {step.title}
                </h3>
                <p className="font-sans text-[15px] text-mid-grey leading-relaxed">
                  {step.description}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
