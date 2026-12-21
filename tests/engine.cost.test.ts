import { describe, it, expect } from "vitest";
import { monthlyCost } from "@/lib/engine/cost";
import { makeModel, makeLine } from "./helpers";

describe("monthlyCost", () => {
  it("matches a hand calculation: 1000 req x (1000 in, 500 out) at $2/$10 = $7", () => {
    expect(monthlyCost(makeModel(), makeLine())).toBeCloseTo(7, 6);
  });

  it("caching saves nothing when prefixShare is 0", () => {
    const m = makeModel({ cacheReadPerM: 0.2, cacheWriteShortPerM: 2.5 });
    const line = makeLine({ prefixShare: 0 });
    expect(monthlyCost(m, line, { cache: true })).toBeCloseTo(monthlyCost(m, line), 9);
  });

  it("caching is skipped when the model has no cache price", () => {
    const m = makeModel({ cacheReadPerM: null });
    const line = makeLine({ prefixShare: 0.5 });
    expect(monthlyCost(m, line, { cache: true })).toBeCloseTo(monthlyCost(m, line), 9);
  });

  it("caching with a 50% prefix matches a hand calculation ($6.215)", () => {
    // prefix 500 tok: 500 * (0.9*0.2 + 0.1*2.5) = 215; rest 500*2 = 1000; out 5000
    const m = makeModel({ cacheReadPerM: 0.2, cacheWriteShortPerM: 2.5 });
    const line = makeLine({ prefixShare: 0.5 });
    expect(monthlyCost(m, line, { cache: true })).toBeCloseTo(6.215, 6);
  });

  it("batch discount applies only to the batchable share ($5.60)", () => {
    // 7000 * (1 - 0.4*0.5) = 5600 per request x 1000 / 1e6
    const m = makeModel({ batchDiscount: 0.5 });
    const line = makeLine({ batchableShare: 0.4 });
    expect(monthlyCost(m, line, { batch: true })).toBeCloseTo(5.6, 6);
  });

  it("does not stack Groq cache and batch discounts", () => {
  const model = makeModel({
    provider: "groq",
    inputPerM: 2,
    outputPerM: 0,
    cacheReadPerM: 1,
    cacheWriteShortPerM: null,
    batchDiscount: 0.5,
  });

  const line = makeLine({
    requestsPerMonth: 1000,
    inputTokens: 1000,
    outputTokens: 0,
    prefixShare: 1,
    batchableShare: 0.5,
  });

  expect(
    monthlyCost(model, line, {
      cache: true,
      batch: true,
    })
  ).toBeCloseTo(1.05, 9);
});
});