import { describe, it, expect } from "vitest";
import { analyseLine } from "@/lib/engine/waterfall";
import { makeModel, makeLine } from "./helpers";

const big = makeModel({
  id: "t/big",
  sizeClass: "flagship",
  inputPerM: 10,
  outputPerM: 30,
  cacheReadPerM: 1,
  cacheWriteShortPerM: 12.5,
  batchDiscount: 0.5,
  scores: { chat: 1.0 },
});

const small = makeModel({
  id: "t/small",
  sizeClass: "small",
  inputPerM: 0.1,
  outputPerM: 0.4,
  cacheReadPerM: 0.01,
  cacheWriteShortPerM: 0.125,
  batchDiscount: 0.5,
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

  // Existing test 1
  it("savings sum exactly to current cost minus final cost (no double-counting)", () => {
    const r = analyseLine(models, line);

    const total = r.steps.reduce(
      (sum, s) => sum + s.savings,
      0
    );

    expect(total).toBeCloseTo(
      r.currentCost - r.finalCost,
      6
    );
  });

  // Existing test 2
  it("every step starts where the previous one ended", () => {
    const r = analyseLine(models, line);

    for (let i = 1; i < r.steps.length; i++) {
      expect(r.steps[i].costBefore).toBeCloseTo(
        r.steps[i - 1].costAfter,
        9
      );
    }
  });

  // Existing test 3
  it("no lever increases cost and the final cost is never negative", () => {
    const r = analyseLine(models, line);

    r.steps.forEach((s) =>
      expect(s.savings).toBeGreaterThanOrEqual(0)
    );

    expect(r.finalCost).toBeGreaterThanOrEqual(0);
    expect(r.finalCost).toBeLessThanOrEqual(r.currentCost);
  });

  // Existing test 4
  it("throws a clear error for an unknown model id", () => {
    expect(() =>
      analyseLine(
        models,
        makeLine({ currentModelId: "nope" })
      )
    ).toThrow(/Unknown model/);
  });

  // New test 5
  it("routing saves zero when quality is frontier", () => {
    const frontierLine = makeLine({
      ...line,
      quality: "frontier",
    });

    const r = analyseLine(models, frontierLine);

    const routing = r.steps.find(
      (s) => s.lever === "routing"
    );

    expect(routing).toBeDefined();
    expect(routing?.savings).toBe(0);
    expect(routing?.costAfter).toBe(routing?.costBefore);
  });

  // New test 6
  it("committed discount equals exactly 20% of the cost before it", () => {
    const r = analyseLine(models, line);

    const committed = r.steps.find(
      (s) => s.lever === "committed"
    );

    if (!committed) {
      throw new Error("Committed step missing");
    }

    expect(committed.savings).toBeCloseTo(
      committed.costBefore * 0.2,
      9
    );

    expect(committed.costAfter).toBeCloseTo(
      committed.costBefore * 0.8,
      9
    );

    expect(r.finalCost).toBeCloseTo(
      committed.costAfter,
      9
    );

    expect(r.steps[r.steps.length - 1].lever).toBe(
      "committed"
    );
  });

  
  it("routing is skipped when no small model exists", () => {
  const r = analyseLine(
    [big],
    makeLine({
      currentModelId: "t/big",
      quality: "good_enough",
    })
  );

  const routing = r.steps.find(
    (s) => s.lever === "routing"
  );

  expect(routing).toBeDefined();
  expect(routing?.savings).toBe(0);
  expect(routing?.costAfter).toBe(routing?.costBefore);
});
});