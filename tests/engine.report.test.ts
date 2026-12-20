import { describe, it, expect } from "vitest";
import { buildReport } from "@/lib/engine/report";
import { makeModel, makeLine } from "./helpers";

describe("buildReport", () => {
  it("total savings equals current minus optimised spend", () => {
    const model = makeModel({
      id: "test/model",
      inputPerM: 10,
      outputPerM: 30,
      batchDiscount: 0.5,
    });

    const lines = [
      makeLine({
        id: "line-1",
        currentModelId: model.id,
        requestsPerMonth: 10000,
        batchableShare: 0.5,
      }),

      makeLine({
        id: "line-2",
        currentModelId: model.id,
        requestsPerMonth: 20000,
        batchableShare: 0.3,
      }),
    ];

    const report = buildReport([model], lines);

    expect(report.lineResults).toHaveLength(2);

    expect(report.monthlySavings).toBeCloseTo(
      report.currentMonthlySpend -
      report.optimisedMonthlySpend,
      9
    );

    expect(report.annualSavings).toBeCloseTo(
      report.monthlySavings * 12,
      9
    );

    const totalLevers = Object.values(
      report.leverTotals
    ).reduce((sum, savings) => sum + savings, 0);

    expect(totalLevers).toBeCloseTo(
      report.monthlySavings,
      9
    );
  });
});