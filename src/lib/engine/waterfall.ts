import type { ModelPricing } from "@/lib/types";
import type { LeverStep, LineResult, WorkloadLine } from "./types";
import { monthlyCost } from "./cost";
import { pickDowngrade } from "./downgrade";

function step(lever: LeverStep["lever"], before: number, after: number, note: string): LeverStep {
  // A lever may never increase cost.
  const costAfter = Math.min(before, after);
  return { lever, costBefore: before, costAfter, savings: before - costAfter, note };
}

export function analyseLine(
  models: ModelPricing[],
  line: WorkloadLine
): LineResult {
  const current = models.find((m) => m.id === line.currentModelId);
  if (!current) throw new Error(`Unknown model: ${line.currentModelId}`);

  const currentCost = monthlyCost(current, line);
  const rec = pickDowngrade(models, current, line);

  const afterDowngrade = monthlyCost(rec, line);
  const afterCache = monthlyCost(rec, line, { cache: true });
  const afterBatch = monthlyCost(rec, line, { cache: true, batch: true });

  const steps = [
    step("downgrade", currentCost, afterDowngrade, `Switch to ${rec.name}`),
    step("caching", afterDowngrade, afterCache, "Cache the repeated prefix"),
    step("batch", afterCache, afterBatch, "Batch the share that can wait"),
  ];

  return {
    lineId: line.id,
    currentModelId: current.id,
    recommendedModelId: rec.id,
    currentCost,
    finalCost: steps[steps.length - 1].costAfter,
    steps,
  };
}