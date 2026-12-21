import Icon, { type IconName } from "@/components/heili/Icon";
import { SIGNAL } from "@/lib/colours";

/*
 * Where Heili sits in a company: one brain in the middle, every team connected to it,
 * the owner above it holding the keys, and the systems the company already uses feeding in.
 * A drawn map on wide screens and a stacked version on phones.
 */

const TEAMS: { label: string; icon: IconName; x: number; y: number }[] = [
  { label: "Sales", icon: "cart", x: 30, y: 200 },
  { label: "Operations", icon: "gear", x: 30, y: 340 },
  { label: "Customer care", icon: "headset", x: 530, y: 200 },
  { label: "Purchase", icon: "truck", x: 530, y: 340 },
  { label: "HR and admin", icon: "users", x: 130, y: 470 },
  { label: "Projects", icon: "calendar", x: 430, y: 470 },
];

const SYSTEMS: { label: string; icon: IconName }[] = [
  { label: "Email", icon: "mail" },
  { label: "WhatsApp", icon: "chat" },
  { label: "Shared drives", icon: "folder" },
  { label: "ERP or Tally", icon: "database" },
  { label: "CRM", icon: "crm" },
  { label: "Website", icon: "globe" },
];

const W = 200;
const H = 64;
const CX = 380;
const CY = 300;

function Owner({ compact = false }: { compact?: boolean }) {
  return (
    <div className={`flex items-center gap-3 ${compact ? "p-4" : ""}`} style={{ backgroundColor: SIGNAL.vermilion.fill, color: SIGNAL.vermilion.ink }}>
      <Icon name="key" size={26} className="shrink-0" />
      <span>
        <span className="block font-display font-semibold text-[17px] leading-tight">The owner holds the keys</span>
        <span className="block text-[14px] leading-snug">Sees every question and every approval</span>
      </span>
    </div>
  );
}

export default function CompanyMap({ model = "Heili" }: { model?: string }) {
  return (
    <figure className="w-full">
      {/* Wide screens: the drawn map */}
      <svg viewBox="0 0 760 560" className="hidden md:block w-full h-auto" role="img" aria-labelledby="company-map-title">
        <title id="company-map-title">
          {model} sits at the centre of the company. Sales, operations, customer care, purchase, HR and projects all connect to it, and the owner
          above it controls who sees what.
        </title>
        {/* connectors */}
        {TEAMS.map((t) => (
          <line
            key={`l-${t.label}`}
            x1={t.x + W / 2}
            y1={t.y + H / 2}
            x2={CX}
            y2={CY}
            stroke={SIGNAL.blue.fill}
            strokeWidth="2"
            className="heili-dash"
          />
        ))}
        <line x1={CX} y1={118} x2={CX} y2={CY} stroke={SIGNAL.vermilion.fill} strokeWidth="2.5" className="heili-dash heili-dash-in" />

        {/* owner */}
        <rect x={CX - 170} y={40} width={340} height={78} fill={SIGNAL.vermilion.fill} />
        <Icon name="key" x={CX - 150} y={64} size={30} strokeWidth={2} color={SIGNAL.vermilion.ink} />
        <text x={CX - 108} y={74} className="font-display" fontSize="20" fontWeight="600" fill={SIGNAL.vermilion.ink}>The owner holds the keys</text>
        <text x={CX - 108} y={100} fontSize="15" fill={SIGNAL.vermilion.ink}>Sees every question and approval</text>

        {/* the core */}
        <circle cx={CX} cy={CY} r={84} fill="none" stroke={SIGNAL.blue.fill} strokeWidth="2" className="heili-pulse" />
        <circle cx={CX} cy={CY} r={84} fill="none" stroke={SIGNAL.blue.fill} strokeWidth="2" className="heili-pulse heili-pulse-2" />
        <circle cx={CX} cy={CY} r={84} fill={SIGNAL.blue.fill} />
        <Icon name="medulla" x={CX - 16} y={CY - 46} size={32} strokeWidth={2} color="#FFFFFF" />
        <text x={CX} y={CY + 12} textAnchor="middle" className="font-display" fontSize="26" fontWeight="600" fill="#FFFFFF">{model}</text>
        <text x={CX} y={CY + 38} textAnchor="middle" fontSize="14" fill="#FFFFFF" opacity="0.85">your company brain</text>

        {/* teams */}
        {TEAMS.map((t) => (
          <g key={t.label}>
            <rect x={t.x} y={t.y} width={W} height={H} fill="#FFFFFF" stroke="#0B0B0C" strokeOpacity="0.18" />
            <Icon name={t.icon} x={t.x + 16} y={t.y + 20} size={24} color={SIGNAL.blue.fill} />
            <text x={t.x + 52} y={t.y + 38} className="font-display" fontSize="18" fontWeight="600" fill="#0B0B0C">{t.label}</text>
          </g>
        ))}
      </svg>

      {/* Phones: the same picture, stacked */}
      <div className="md:hidden">
        <Owner compact />
        <div aria-hidden="true" className="mx-auto heili-stream-y w-3 h-10" />
        <div className="mx-auto flex h-40 w-40 flex-col items-center justify-center rounded-full text-center" style={{ backgroundColor: SIGNAL.blue.fill, color: "#FFFFFF" }}>
          <Icon name="medulla" size={28} />
          <span className="mt-1 font-display font-semibold text-[22px] leading-none">{model}</span>
          <span className="mt-1 text-[12px] text-white/85">your company brain</span>
        </div>
        <div aria-hidden="true" className="mx-auto heili-stream-y w-3 h-10" />
        <ul className="grid grid-cols-2 gap-2">
          {TEAMS.map((t) => (
            <li key={t.label} className="flex items-center gap-2 border border-ink/15 bg-white px-3 py-3 font-display font-semibold text-[15px] text-ink">
              <Icon name={t.icon} size={20} className="shrink-0 text-royal" />
              {t.label}
            </li>
          ))}
        </ul>
      </div>

      {/* What it plugs into */}
      <div className="mt-8 border-t border-ink/15 pt-6">
        <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.16em] text-mid-grey">Connected to what you already use</p>
        <ul className="flex flex-wrap gap-2">
          {SYSTEMS.map((s) => (
            <li key={s.label} className="flex items-center gap-2 border border-ink/15 bg-white px-3 py-2 text-[14px] font-semibold text-ink">
              <Icon name={s.icon} size={18} className="text-royal" />
              {s.label}
            </li>
          ))}
        </ul>
      </div>
    </figure>
  );
}
