import type { ModelPricing } from "@/lib/types";
import type { WorkloadLine } from "./types";
import { monthlyCost } from "./cost";
import { getModelTier } from "./tiers";

// Quality requirement -> worst tier we are allowed to recommend.
const MAX_TIER = { frontier: 1, good_enough: 2, cheapest: 3 } as const;

export function pickDowngrade(
  models: ModelPricing[],
  current: ModelPricing,
  line: WorkloadLine
): ModelPricing {
  const maxTier = MAX_TIER[line.quality];
  const currentCost = monthlyCost(current, line);

  const eligible = models.filter(
    (m) => getModelTier(m, models, line.task) <= maxTier
  );

  const cheapest = eligible.reduce<ModelPricing>(
    (best, m) => (monthlyCost(m, line) < monthlyCost(best, line) ? m : best),
    current
  );

  // Never recommend something more expensive than what they have.
  return monthlyCost(cheapest, line) < currentCost ? cheapest : current;
}
export interface ModelOption {
  modelId: string;
  name: string;
  tier: ReturnType<typeof getModelTier>;
  monthlySpend: number;
  monthlySavings: number;
  usesSizeBaseline: boolean;
}

export function rankModelOptions(
  models: ModelPricing[],
  line: WorkloadLine,
  currentCost: number
): ModelOption[] {
  const maxTier = MAX_TIER[line.quality];

  const hasBenchmark = models.some(
    (model) => (model.scores[line.task] ?? 0) > 0
  );

  return models
    .map((model) => {
      const cost = monthlyCost(model, line);

      return {
        modelId: model.id,
        name: model.name,
        tier: getModelTier(model, models, line.task),
        monthlySpend: cost,
        monthlySavings: currentCost - cost,
        usesSizeBaseline:
          !hasBenchmark || model.scores[line.task] == null,
      };
    })
    .filter((option) => option.tier <= maxTier)
    .sort(
      (a, b) =>
        a.monthlySpend - b.monthlySpend ||
        a.modelId.localeCompare(b.modelId)
    )
    .slice(0, 3);
}