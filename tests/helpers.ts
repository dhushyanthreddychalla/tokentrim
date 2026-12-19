import type { ModelPricing } from "@/lib/types";
import type { WorkloadLine } from "@/lib/engine/types";

export function makeModel(overrides: Partial<ModelPricing> = {}): ModelPricing {
  return {
    id: "test/model",
    provider: "openai",
    name: "Test Model",
    sizeClass: "mid",
    inputPerM: 2,
    outputPerM: 10,
    cacheReadPerM: null,
    cacheWriteShortPerM: null,
    cacheWriteLongPerM: null,
    batchDiscount: 0,
    scores: {},
    scoreSources: {},
    scoreFallback: "size_baseline",
    priceSourceUrl: "https://example.com",
    priceCheckedOn: "2026-12-19",
    ...overrides,
  } as ModelPricing;
}

export function makeLine(overrides: Partial<WorkloadLine> = {}): WorkloadLine {
  return {
    id: "line-1",
    currentModelId: "test/model",
    requestsPerMonth: 1000,
    inputTokens: 1000,
    outputTokens: 500,
    task: "chat",
    quality: "good_enough",
    prefixShare: 0,
    batchableShare: 0,
    ...overrides,
  };
}