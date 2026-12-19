import type { ModelPricing, TaskType } from "@/lib/types";
import type { LeverStep, LineResult, WorkloadLine } from "./types";
import { monthlyCost } from "./cost";
import { pickDowngrade } from "./downgrade";

// Assumed committed-usage discount
export const COMMITTED_DISCOUNT = 0.2;

// Assumed share of requests suitable for smaller models
export const EASY_SHARE: Record<TaskType, number> = {
  chat: 0.4,
  classification_extraction: 0.7,
  summarisation: 0.5,
  code_generation: 0.2,
  rag_qa: 0.3,
  agentic: 0.1,
};

// A lever may never increase cost
function step(
  lever: LeverStep["lever"],
  before: number,
  after: number,
  note: string
): LeverStep {
  const costAfter = Math.min(before, after);

  return {
    lever,
    costBefore: before,
    costAfter,
    savings: before - costAfter,
    note,
  };
}

// Find the cheapest small model after caching and batching
function cheapestSmall(
  models: ModelPricing[],
  line: WorkloadLine
): { model: ModelPricing; cost: number } | undefined {
  let best: { model: ModelPricing; cost: number } | undefined;

  for (const model of models) {
    if (model.sizeClass !== "small") continue;

    const cost = Math.min(
      monthlyCost(model, line, { batch: true }),
      monthlyCost(model, line, { cache: true, batch: true })
    );

    if (!best || cost < best.cost) {
      best = { model, cost };
    }
  }

  return best;
}

export function analyseLine(
  models: ModelPricing[],
  line: WorkloadLine
): LineResult {
  const current = models.find(
    (m) => m.id === line.currentModelId
  );

  if (!current) {
    throw new Error(`Unknown model: ${line.currentModelId}`);
  }

  const currentCost = monthlyCost(current, line);

  // 1. Model downgrade
  const candidate = pickDowngrade(models, current, line);

  const rec =
    monthlyCost(candidate, line) <= currentCost
      ? candidate
      : current;

  const downgradeStep = step(
    "downgrade",
    currentCost,
    monthlyCost(rec, line),
    `Switch to ${rec.name}`
  );

  const afterDowngrade = downgradeStep.costAfter;

  // 2. Caching
  const cachedCost = monthlyCost(rec, line, {
    cache: true,
  });

  const useCache = cachedCost < afterDowngrade;

  const cachingStep = step(
    "caching",
    afterDowngrade,
    cachedCost,
    "Cache the repeated prefix"
  );

  const afterCache = cachingStep.costAfter;

  // 3. Batch processing
  const batchStep = step(
    "batch",
    afterCache,
    monthlyCost(rec, line, {
      cache: useCache,
      batch: true,
    }),
    "Batch the share that can wait"
  );

  const afterBatch = batchStep.costAfter;

  // 4. Routing
  let afterRouting = afterBatch;
  let routingNote = "No cheaper routing option available";

  if (line.quality === "frontier") {
    routingNote = "Routing disabled for frontier-quality workloads";
  } else {
    const small = cheapestSmall(models, line);
    const easyShare = EASY_SHARE[line.task];

    if (small && small.cost < afterBatch) {
      afterRouting =
        (1 - easyShare) * afterBatch +
        easyShare * small.cost;

      routingNote =
        `Route ${Math.round(easyShare * 100)}% of requests ` +
        `to ${small.model.name}`;
    }
  }

  const routingStep = step(
    "routing",
    afterBatch,
    afterRouting,
    routingNote
  );

  // 5. Committed-usage discount
  const committedStep = step(
    "committed",
    routingStep.costAfter,
    routingStep.costAfter * (1 - COMMITTED_DISCOUNT),
    "Apply assumed 20% committed-usage discount"
  );

  const steps: LeverStep[] = [
    downgradeStep,
    cachingStep,
    batchStep,
    routingStep,
    committedStep,
  ];

  return {
    lineId: line.id,
    currentModelId: current.id,
    recommendedModelId: rec.id,
    currentCost,
    finalCost: committedStep.costAfter,
    steps,
  };
}