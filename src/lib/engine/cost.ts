import type { ModelPricing } from "@/lib/types";
import type { WorkloadLine } from "./types";

// Assumed share of cacheable prefix tokens that hit the cache.
export const CACHE_HIT_RATE = 0.9;

interface CostOptions {
  cache?: boolean;
  batch?: boolean;
}

export function monthlyCost(
  model: ModelPricing,
  line: WorkloadLine,
  opts: CostOptions = {}
): number {
  const {
    inputTokens: I,
    outputTokens: O,
    prefixShare: p,
  } = line;

  let inputCostPerReq = I * model.inputPerM;

  // Prompt caching
  if (opts.cache && model.cacheReadPerM !== null && p > 0) {
    const prefix = I * p;
    const rest = I - prefix;

    const writePrice =
      model.cacheWriteShortPerM ?? model.inputPerM;

    const prefixCost =
      prefix *
      (
        CACHE_HIT_RATE * model.cacheReadPerM +
        (1 - CACHE_HIT_RATE) * writePrice
      );

    inputCostPerReq =
      prefixCost + rest * model.inputPerM;
  }

  let perReq =
    inputCostPerReq + O * model.outputPerM;

  // Batch processing
  if (opts.batch && model.batchDiscount) {
    const batchShare = line.batchableShare;

    if (model.provider === "groq") {
      // Groq does not stack batch and cache discounts.
      const standardPerReq =
        I * model.inputPerM +
        O * model.outputPerM;

      perReq =
        (1 - batchShare) * perReq +
        batchShare *
          standardPerReq *
          (1 - model.batchDiscount);
    } else {
      // Stacking remains an assumption for other providers.
      perReq *=
        1 - batchShare * model.batchDiscount;
    }
  }

  return (
    (line.requestsPerMonth * perReq) /
    1_000_000
  );
}