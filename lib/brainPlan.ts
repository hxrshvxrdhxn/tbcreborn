/**
 * The company brain: its name, its models, the annual retainer and the roadmap.
 * One place for all of it, so the home page, the Brain page and the calculator never disagree.
 * Heili is Icelandic for "brain". The models run from the simplest (Medulla) to the most advanced (Amygdala).
 */

export const BRAIN_NAME = "Heili";
export const BRAIN_TAGLINE = "Heili, powered by TBC";
export const LAUNCH_MODEL = "Heili Medulla";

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
  "Heili Medulla, set up and trained on your company's records",
  "The tools your team needs around it, built for you: CRM, website, internal apps and more",
  "Maintenance, updates and retraining as your business changes",
  "One named contact at TBC",
];

export const RETAINER_EXCLUDES = [
  "Server or private cloud costs, which you pay for and own",
  "Finance and accounting tools: you keep Tally or whatever you use today",
];

/** The Heili models, simplest first. Only Medulla is available today. */
export const ROADMAP: { stage: string; status: string; title: string; text: string; short: string; icon: "medulla" | "cerebellum" | "thalamus" | "amygdala"; colour: string; href?: string }[] = [
  {
    stage: "Heili Medulla",
    short: "Learns your records, answers with the source, routes approvals.",
    icon: "medulla",
    status: "Available now",
    title: "The core: it learns and answers",
    text: "Learns from your past records, answers your team with the source attached, routes approvals, and gives the owner one view of who asked what and who approved what.",
    colour: "#2F5BFF",
    href: "/heili/medulla",
  },
  {
    stage: "Heili Cerebellum",
    short: "Agents run follow-ups, reminders and reports. A person approves.",
    icon: "cerebellum",
    status: "In development",
    title: "Coordination: it runs routine work",
    text: "Custom agents take on follow-ups, reminders and reports, with a person approving before anything goes out.",
    colour: "#FFC22E",
  },
  {
    stage: "Heili Thalamus",
    short: "Watches your systems and flags what is stuck or overdue.",
    icon: "thalamus",
    status: "Planned",
    title: "Every signal: it keeps watch",
    text: "Watches your records and systems and flags what is overdue, stuck or not as it should be, before it costs you.",
    colour: "#FF4A1C",
  },
  {
    stage: "Heili Amygdala",
    short: "Reads security alerts and warns you in plain words.",
    icon: "amygdala",
    status: "Planned",
    title: "Threat sense: it guards",
    text: "Reads the alerts from your IT and security tools and tells you in plain words when something looks wrong, with clear notice to your staff.",
    colour: "#0B0B0C",
  },
];
