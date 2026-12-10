import { answer, tokens, KB } from "@/lib/assistant";

describe("site assistant retrieval", () => {
  it.each([
    ["How much does this cost?", "price"],
    ["is our data safe, does it go to the cloud?", "data-safety"],
    ["can I see a demo", "demo"],
    ["Does it work with Tally?", "tally-erp"],
    ["what if it hallucinates", "wrong-answers"],
    ["how is this different from chatgpt", "vs-chatgpt"],
    ["what gpu or server do we need", "hardware"],
    ["what is your phone number", "contact"],
    ["how long does a pilot take", "pilot"],
    ["who owns the model weights", "ownership"],
  ])("%s -> %s", (q, id) => {
    expect(answer(q)?.id).toBe(id);
  });

  it("says it does not know for unrelated questions", () => {
    expect(answer("best pizza in noida")).toBeNull();
    expect(answer("")).toBeNull();
  });

  it("every entry links to an internal page", () => {
    KB.forEach((e) => expect(e.href.startsWith("/")).toBe(true));
  });

  it("tokens drop stop words and simple plurals", () => {
    expect(tokens("What are the prices?")).toEqual(["price"]);
  });
});
