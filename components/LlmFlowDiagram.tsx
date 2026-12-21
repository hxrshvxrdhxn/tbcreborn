import { SIGNAL, type Signal } from "@/lib/colours";

/**
 * The company brain in one picture, set like a frame from the Brain reel:
 * what goes in, the private model, and what comes out, on flat ink.
 * Three numbered columns that stack on phones. No client-side JavaScript.
 */

const SOURCES: { label: string; signal: Signal }[] = [
  { label: "Documents and SOPs", signal: "blue" },
  { label: "Emails and chats", signal: "vermilion" },
  { label: "Orders and ERP records", signal: "sun" },
  { label: "Spreadsheets and registers", signal: "mint" },
  { label: "Past quotes, files and reports", signal: "blue" },
];

const OUTPUTS: { title: string; text: string; signal: Signal }[] = [
  { title: "Decisions", text: "Answers with the source attached", signal: "blue" },
  { title: "Forecasts", text: "Demand, cash and delays ahead", signal: "vermilion" },
  { title: "Reports", text: "Dashboards built for you", signal: "sun" },
  { title: "Automation", text: "Routine processes run end to end", signal: "mint" },
];

function StepLabel({ n, children }: { n: string; children: string }) {
  return (
    <p className="mb-5 text-[11px] font-semibold uppercase tracking-[0.16em] text-white/55">
      <span className="text-white">{n}</span>
      <span className="ml-3">{children}</span>
    </p>
  );
}

export default function LlmFlowDiagram() {
  return (
    <figure className="w-full">
      <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)_minmax(0,1fr)] gap-10 lg:gap-12 items-stretch">
        <div>
          <StepLabel n="01">What goes in</StepLabel>
          <ul className="border-t border-white/15">
            {SOURCES.map((s) => (
              <li key={s.label} className="flex items-center gap-4 border-b border-white/15 py-4 text-[16px] text-white">
                <span aria-hidden="true" className="h-3 w-3 shrink-0" style={{ backgroundColor: SIGNAL[s.signal].fill }} />
                {s.label}
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col">
          <StepLabel n="02">Your company brain</StepLabel>
          <div className="flex flex-1 flex-col justify-between p-7 md:p-8 min-h-[280px]" style={{ backgroundColor: SIGNAL.blue.fill, color: SIGNAL.blue.ink }}>
            <p className="font-display font-semibold text-[clamp(30px,3vw,44px)] leading-[1.02] tracking-[-0.04em]">
              One private model that knows your business.
            </p>
            <p className="mt-6 text-[15px] leading-relaxed text-white/85">
              Trained on your records and deployed on your own servers or private cloud. No outside model learns from it, and you own it.
            </p>
          </div>
        </div>

        <div>
          <StepLabel n="03">What comes out</StepLabel>
          <ul className="grid grid-cols-2 gap-3">
            {OUTPUTS.map((o) => (
              <li
                key={o.title}
                className="flex aspect-square flex-col justify-end p-4 md:p-5"
                style={{ backgroundColor: SIGNAL[o.signal].fill, color: SIGNAL[o.signal].ink }}
              >
                <span className="block font-display font-semibold text-[clamp(18px,1.6vw,22px)] leading-[1.05] tracking-[-0.03em] mb-1">{o.title}</span>
                <span className="block text-[13px] leading-snug">{o.text}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <figcaption className="sr-only">
        Your company data trains a private AI model deployed on your premises. It becomes the company brain that supports
        decisions, forecasts, dashboards, reports and automated processes.
      </figcaption>
    </figure>
  );
}
