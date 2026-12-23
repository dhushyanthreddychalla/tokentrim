import type { ModelPricing } from "@/lib/types";
import type {
  WorkloadLine,
  LineResult,
  LeverName,
} from "./types";
import { analyseLine } from "./waterfall";
import {
  rankModelOptions,
  type ModelOption,
} from "./downgrade";

export interface Report {
  currentMonthlySpend: number;
  optimisedMonthlySpend: number;
  monthlySavings: number;
  annualSavings: number;
  leverTotals: Record<LeverName, number>;
  lineResults: (LineResult & {
    modelOptions: ModelOption[];
  })[];
}

export function buildReport(
  models: ModelPricing[],
  lines: WorkloadLine[]
): Report {
  const lineResults = lines.map((line) => {
    const result = analyseLine(models, line);

    return {
      ...result,
      modelOptions: rankModelOptions(
        models,
        line,
        result.currentCost
      ),
    };
  });

  const currentMonthlySpend = lineResults.reduce(
    (sum, result) => sum + result.currentCost,
    0
  );

  const optimisedMonthlySpend = lineResults.reduce(
    (sum, result) => sum + result.finalCost,
    0
  );

  const monthlySavings =
    currentMonthlySpend - optimisedMonthlySpend;

  const leverTotals: Record<LeverName, number> = {
    downgrade: 0,
    caching: 0,
    batch: 0,
    routing: 0,
    committed: 0,
  };

  for (const result of lineResults) {
    for (const step of result.steps) {
      leverTotals[step.lever] += step.savings;
    }
  }

  return {
    currentMonthlySpend,
    optimisedMonthlySpend,
    monthlySavings,
    annualSavings: monthlySavings * 12,
    leverTotals,
    lineResults,
  };
}