// AI readiness score: a short self-assessment for owners and MDs. Plain data and a pure
// scoring function, so the quiz page, its tests and any email summary share one source.

export type ReadinessOption = { label: string; points: number };
export type ReadinessQuestion = { id: string; area: string; text: string; options: ReadinessOption[] };

export const readinessQuestions: ReadinessQuestion[] = [
  {
    id: "records",
    area: "Data",
    text: "Where do your quotations, orders and invoices live today?",
    options: [
      { label: "Mostly on paper or in people's heads", points: 0 },
      { label: "Spread across Excel files and WhatsApp", points: 4 },
      { label: "In Tally or an ERP, plus some Excel", points: 8 },
      { label: "In one system the whole team uses", points: 12 },
    ],
  },
  {
    id: "history",
    area: "Data",
    text: "How many years of business records could you hand over in digital form?",
    options: [
      { label: "Less than one year", points: 0 },
      { label: "One to three years", points: 5 },
      { label: "Three to five years", points: 9 },
      { label: "More than five years", points: 12 },
    ],
  },
  {
    id: "repeat",
    area: "Processes",
    text: "How much of your team's day goes on repeat work: retyping, chasing updates, making the same report?",
    options: [
      { label: "Very little", points: 4 },
      { label: "About an hour a day each", points: 8 },
      { label: "Two to three hours a day each", points: 12 },
      { label: "Half the day or more", points: 14 },
    ],
  },
  {
    id: "knowledge",
    area: "Processes",
    text: "If your most experienced person left tomorrow, how much would the business lose?",
    options: [
      { label: "Almost nothing; it is all written down", points: 4 },
      { label: "Some know-how, but we would cope", points: 8 },
      { label: "A lot; key decisions depend on them", points: 12 },
    ],
  },
  {
    id: "answers",
    area: "Decisions",
    text: "When you ask \"what did we quote this customer last time?\", how long does the answer take?",
    options: [
      { label: "Seconds; it is in one place", points: 4 },
      { label: "A few minutes of searching", points: 8 },
      { label: "Hours, or someone has to call around", points: 12 },
    ],
  },
  {
    id: "privacy",
    area: "Readiness",
    text: "How do you feel about putting company data into public AI tools like ChatGPT?",
    options: [
      { label: "Fine; we already do it", points: 4 },
      { label: "Unsure what is safe", points: 8 },
      { label: "Not comfortable; our data must stay with us", points: 12 },
    ],
  },
  {
    id: "owner",
    area: "Readiness",
    text: "Who would own an AI project inside the company?",
    options: [
      { label: "Nobody yet", points: 2 },
      { label: "Someone in IT, part time", points: 6 },
      { label: "The owner or MD, personally", points: 12 },
    ],
  },
  {
    id: "timing",
    area: "Readiness",
    text: "When would you want a first result?",
    options: [
      { label: "No rush; just exploring", points: 2 },
      { label: "In the next six months", points: 6 },
      { label: "In the next month or two", points: 10 },
    ],
  },
];

export const maxReadinessScore = readinessQuestions.reduce(
  (sum, q) => sum + Math.max(...q.options.map((o) => o.points)),
  0,
);

export type ReadinessBand = {
  key: "early" | "building" | "ready";
  title: string;
  summary: string;
  nextSteps: string[];
};

const bands: Record<ReadinessBand["key"], ReadinessBand> = {
  early: {
    key: "early",
    title: "Early: get the records in one place first",
    summary:
      "A company brain learns from your records, and today too much of yours lives on paper or in people's heads. The first win is getting one process into a single digital system.",
    nextSteps: [
      "Pick the one process that wastes the most time and move it off paper and WhatsApp.",
      "Start keeping quotations, orders and invoices in one shared place, even a structured spreadsheet.",
      "Write down the rules your most experienced person uses for pricing and approvals.",
    ],
  },
  building: {
    key: "building",
    title: "Building: ready for a focused first pilot",
    summary:
      "You have enough records to start, and real time is lost to repeat work. A pilot on one function, such as quotations or order tracking, would show results within weeks.",
    nextSteps: [
      "Choose one function for a pilot: quotations, order status or management reports.",
      "Gather two to three years of records for that function.",
      "Put one senior person in charge of the pilot for six to eight weeks.",
    ],
  },
  ready: {
    key: "ready",
    title: "Ready: a company brain would pay back quickly",
    summary:
      "You have years of records, real repeat work and an owner who wants results. A private AI model trained on your data, running on your own server, fits your business now.",
    nextSteps: [
      "See a working demo built on sample data shaped like your business.",
      "List the ten questions your team asks most often; these become the first test.",
      "Plan where the model will run: your own server or a private cloud you control.",
    ],
  },
};

export function scoreReadiness(answers: Record<string, number>): {
  score: number;
  percent: number;
  band: ReadinessBand;
  answered: number;
} {
  let score = 0;
  let answered = 0;
  for (const q of readinessQuestions) {
    const idx = answers[q.id];
    if (idx === undefined || idx === null) continue;
    const opt = q.options[idx];
    if (!opt) continue;
    score += opt.points;
    answered += 1;
  }
  const percent = Math.round((score / maxReadinessScore) * 100);
  const key: ReadinessBand["key"] = percent >= 70 ? "ready" : percent >= 45 ? "building" : "early";
  return { score, percent, band: bands[key], answered };
}
