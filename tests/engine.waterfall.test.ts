import { describe, it, expect } from "vitest";
import { analyseLine } from "@/lib/engine/waterfall";
import { makeModel, makeLine } from "./helpers";

const big = makeModel({
  id: "t/big", sizeClass: "flagship", inputPerM: 10, outputPerM: 30,
  cacheReadPerM: 1, cacheWriteShortPerM: 12.5, batchDiscount: 0.5,
  scores: { chat: 1.0 },
});
const small = makeModel({
  id: "t/small", sizeClass: "small", inputPerM: 0.1, outputPerM: 0.4,
  cacheReadPerM: 0.01, cacheWriteShortPerM: 0.125, batchDiscount: 0.5,
  scores: { chat: 0.8 },
});
const models = [big, small];

describe("analyseLine waterfall", () => {
  const line = makeLine({
    currentModelId: "t/big",
    quality: "cheapest",
    prefixShare: 0.5,
    batchableShare: 0.4,
  });

  it("savings sum exactly to current cost minus final cost (no double-counting)", () => {
    const r = analyseLine(models, line);
    const total = r.steps.reduce((sum, s) => sum + s.savings, 0);
    expect(total).toBeCloseTo(r.currentCost - r.finalCost, 6);
  });

  it("every step starts where the previous one ended", () => {
    const r = analyseLine(models, line);
    for (let i = 1; i < r.steps.length; i++) {
      expect(r.steps[i].costBefore).toBeCloseTo(r.steps[i - 1].costAfter, 9);
    }
  });

  it("no lever increases cost and the final cost is never negative", () => {
    const r = analyseLine(models, line);
    r.steps.forEach((s) => expect(s.savings).toBeGreaterThanOrEqual(0));
    expect(r.finalCost).toBeGreaterThanOrEqual(0);
    expect(r.finalCost).toBeLessThanOrEqual(r.currentCost);
  });

  it("throws a clear error for an unknown model id", () => {
    expect(() => analyseLine(models, makeLine({ currentModelId: "nope" }))).toThrow(/Unknown model/);
  });
});