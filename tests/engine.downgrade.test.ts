import { describe, it, expect } from "vitest";
import { pickDowngrade } from "@/lib/engine/downgrade";
import { makeModel, makeLine } from "./helpers";

const big = makeModel({
  id: "t/big", sizeClass: "flagship", inputPerM: 10, outputPerM: 30,
  scores: { chat: 1.0 },
});
const mid = makeModel({
  id: "t/mid", sizeClass: "mid", inputPerM: 2, outputPerM: 10,
  scores: { chat: 0.95 },
});
const small = makeModel({
  id: "t/small", sizeClass: "small", inputPerM: 0.1, outputPerM: 0.4,
  scores: { chat: 0.8 },
});
const models = [big, mid, small];

describe("pickDowngrade", () => {
  it("never leaves Tier 1 when the user must stay frontier", () => {
    const rec = pickDowngrade(models, big, makeLine({ quality: "frontier" }));
    expect(rec.id).toBe("t/big");
  });

  it("picks the cheapest Tier 1-2 model for 'good enough'", () => {
    const rec = pickDowngrade(models, big, makeLine({ quality: "good_enough" }));
    expect(rec.id).toBe("t/mid");
  });

  it("picks the cheapest model overall for 'cheapest that works'", () => {
    const rec = pickDowngrade(models, big, makeLine({ quality: "cheapest" }));
    expect(rec.id).toBe("t/small");
  });

  it("never recommends a more expensive model than the current one", () => {
    const rec = pickDowngrade(models, small, makeLine({ quality: "good_enough" }));
    expect(rec.id).toBe("t/small");
  });
});