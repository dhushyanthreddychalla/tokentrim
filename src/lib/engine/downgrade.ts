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