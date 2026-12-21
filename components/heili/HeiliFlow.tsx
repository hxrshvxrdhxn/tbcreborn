import Icon, { type IconName } from "@/components/heili/Icon";
import { SIGNAL, type Signal } from "@/lib/colours";

/*
 * Records in, answers out: the company brain as a moving picture on flat ink.
 * Sources stream into the Heili core and four kinds of result stream out.
 * Pure CSS motion, switched off for people who ask for reduced motion.
 */

const SOURCES: { icon: IconName; label: string }[] = [
  { icon: "doc", label: "Documents and SOPs" },
  { icon: "mail", label: "Email and WhatsApp" },
  { icon: "database", label: "ERP or Tally records" },
  { icon: "table", label: "Spreadsheets and registers" },
  { icon: "folder", label: "Past files and reports" },
];

const OUTPUTS: { icon: IconName; label: string; signal: Signal }[] = [
  { icon: "search", label: "Answers with the source", signal: "blue" },
  { icon: "forecast", label: "Forecasts", signal: "vermilion" },
  { icon: "report", label: "Reports and dashboards", signal: "sun" },
  { icon: "bolt", label: "Routine work, automated", signal: "mint" },
];

function Stream() {
  return (
    <div aria-hidden="true" className="flex items-center justify-center">
      <span className="hidden lg:block heili-stream-x h-3 w-full min-w-[56px]" />
      <span className="lg:hidden heili-stream-y w-3 h-12" />
    </div>
  );
}

export default function HeiliFlow({ model = "Heili Medulla" }: { model?: string }) {
  return (
    <figure className="w-full">
      <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_72px_minmax(0,0.9fr)_72px_minmax(0,1fr)] items-center gap-2 lg:gap-0">
        <ul className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-1 gap-2">
          {SOURCES.map((s) => (
            <li key={s.label} className="flex items-center gap-3 border border-white/20 px-4 py-3 text-[15px] text-white">
              <Icon name={s.icon} className="shrink-0 text-[#7B95FF]" />
              <span className="leading-snug">{s.label}</span>
            </li>
          ))}
        </ul>

        <Stream />

        <div className="relative mx-auto flex aspect-square w-full max-w-[260px] items-center justify-center">
          <span aria-hidden="true" className="heili-pulse absolute inset-0 rounded-full border-2" style={{ borderColor: SIGNAL.blue.fill }} />
          <span aria-hidden="true" className="heili-pulse heili-pulse-2 absolute inset-0 rounded-full border-2" style={{ borderColor: SIGNAL.blue.fill }} />
          <div className="relative flex h-full w-full flex-col items-center justify-center rounded-full text-center" style={{ backgroundColor: SIGNAL.blue.fill, color: SIGNAL.blue.ink }}>
            <Icon name="medulla" size={40} />
            <span className="mt-2 font-display font-semibold text-[clamp(22px,2.2vw,30px)] leading-none tracking-[-0.03em]">{model}</span>
            <span className="mt-2 flex items-center gap-1.5 text-[13px] text-white/85">
              <Icon name="server" size={16} />
              On your own server
            </span>
          </div>
        </div>

        <Stream />

        <ul className="grid grid-cols-2 gap-2">
          {OUTPUTS.map((o) => (
            <li
              key={o.label}
              className="flex aspect-[4/3] flex-col justify-between p-4"
              style={{ backgroundColor: SIGNAL[o.signal].fill, color: SIGNAL[o.signal].ink }}
            >
              <Icon name={o.icon} size={28} />
              <span className="font-display font-semibold text-[16px] leading-tight tracking-[-0.01em]">{o.label}</span>
            </li>
          ))}
        </ul>
      </div>
      <figcaption className="sr-only">
        Your documents, email, ERP or Tally records, spreadsheets and past files go into {model}, which runs on your own server. Out come answers
        with the source attached, forecasts, reports and dashboards, and routine work done automatically.
      </figcaption>
    </figure>
  );
}
