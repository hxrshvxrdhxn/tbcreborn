/**
 * The company brain: its name, the annual retainer and the roadmap.
 * One place for all three, so the home page, the Brain page and the calculator never disagree.
 * The name is a proposal until it is approved; changing BRAIN_NAME changes it everywhere.
 */

export const BRAIN_NAME = "Sanjaya";

export const RETAINER = {
  /** Annual retainer in rupees for a team of up to BASE_TEAM people. */
  base: 1_000_000,
  baseTeam: 50,
  /** Added per person per year above BASE_TEAM. */
  perExtraPerson: 5_000,
} as const;

export function retainerFor(people: number): number {
  const n = Math.max(1, Math.floor(people || 0));
  const extra = Math.max(0, n - RETAINER.baseTeam);
  return RETAINER.base + extra * RETAINER.perExtraPerson;
}

/** 1250000 -> "₹12.5 lakh"; 10000000 and above -> crore. */
export function inLakh(rupees: number): string {
  if (rupees >= 10_000_000) {
    const cr = rupees / 10_000_000;
    return `₹${Number.isInteger(cr) ? cr : cr.toFixed(2).replace(/0$/, "")} crore`;
  }
  const lakh = rupees / 100_000;
  return `₹${Number.isInteger(lakh) ? lakh : lakh.toFixed(2).replace(/0$/, "")} lakh`;
}

/** 1250000 -> "₹12,50,000" (Indian digit grouping). */
export function inRupees(rupees: number): string {
  return `₹${rupees.toLocaleString("en-IN")}`;
}

export const RETAINER_EXAMPLES = [50, 100, 200];

export const RETAINER_INCLUDES = [
  "Setting up the brain and training it on your company's records",
  "The tools your team needs around it, built for you: CRM, website, internal apps and more",
  "Maintenance, updates and retraining as your business changes",
  "One named contact at TBC",
];

export const RETAINER_EXCLUDES = [
  "Server or private cloud costs, which you pay for and own",
  "Finance and accounting tools: you keep Tally or whatever you use today",
];

export const ROADMAP: { stage: string; status: string; title: string; text: string }[] = [
  {
    stage: "Today",
    status: "Available now",
    title: "It learns and answers",
    text: "Learns from your past records, answers your team with the source attached, routes approvals, and gives the owner one view of who asked what and who approved what.",
  },
  {
    stage: "Next",
    status: "In development",
    title: "It keeps watch",
    text: "Checks your records and systems and flags what is overdue, stuck or not as it should be, before it costs you. Custom agents take on routine work, with a person approving.",
  },
  {
    stage: "Later",
    status: "Planned",
    title: "It guards and stands alone",
    text: "Reads the alerts from your IT and security tools and tells you in plain words when something looks wrong, with clear notice to your staff. Runs on open models we adapt and keep, so no outside provider can switch it off.",
  },
];
