import { readinessQuestions, maxReadinessScore, scoreReadiness } from "@/lib/readiness";

const pick = (fn: (count: number) => number) =>
  Object.fromEntries(readinessQuestions.map((q) => [q.id, fn(q.options.length)]));

describe("AI readiness score", () => {
  it("adds up the highest option of every question as the maximum", () => {
    // 12 + 12 + 14 + 12 + 12 + 12 + 12 + 10, worked by hand
    expect(maxReadinessScore).toBe(96);
  });

  it("scores the top answer everywhere as 100% and ready", () => {
    const r = scoreReadiness(pick((n) => n - 1));
    expect(r.score).toBe(96);
    expect(r.percent).toBe(100);
    expect(r.band.key).toBe("ready");
    expect(r.answered).toBe(readinessQuestions.length);
  });

  it("scores the first answer everywhere as early", () => {
    // 0 + 0 + 4 + 4 + 4 + 4 + 2 + 2 = 20 of 96 = 21%
    const r = scoreReadiness(pick(() => 0));
    expect(r.score).toBe(20);
    expect(r.percent).toBe(21);
    expect(r.band.key).toBe("early");
  });

  it("places a middle profile in the building band", () => {
    // records 8, history 5, repeat 8, knowledge 8, answers 8, privacy 8, owner 6, timing 6 = 57 of 96 = 59%
    const r = scoreReadiness({ records: 2, history: 1, repeat: 1, knowledge: 1, answers: 1, privacy: 1, owner: 1, timing: 1 });
    expect(r.score).toBe(57);
    expect(r.percent).toBe(59);
    expect(r.band.key).toBe("building");
  });

  it("ignores unanswered questions and out-of-range choices", () => {
    const r = scoreReadiness({ records: 3, history: 99 });
    expect(r.score).toBe(12);
    expect(r.answered).toBe(1);
  });
});
