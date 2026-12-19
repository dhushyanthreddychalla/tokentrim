export type Provider =
  | "openai"
  | "anthropic"
  | "google"
  | "mistral"
  | "deepseek"
  | "groq";

export type SizeClass = "flagship" | "mid" | "small";

export type TaskType =
  | "chat"
  | "classification_extraction"
  | "summarisation"
  | "code_generation"
  | "rag_qa"
  | "agentic";

export type QualityNeed =
  | "frontier"
  | "good_enough"
  | "cheapest";

export type QualityTier = 1 | 2 | 3; // 1 = frontier, 3 = basic

export interface ModelPricing {
  id: string;
  provider: Provider;
  name: string;
  sizeClass: SizeClass;

  // Standard pricing per million tokens
  inputPerM: number;
  outputPerM: number;

  // Cache pricing
  cacheReadPerM: number | null;
  cacheWriteShortPerM: number | null;
  cacheWriteLongPerM: number | null;

  cacheWriteDurations?: {
    short: string;
    long: string;
  };

  cacheStoragePerMPerHour?: {
    standard: number;
    batch: number;
  } | null;

  // Batch discount
  batchDiscount: number;

  // Normalised benchmark scores
  scores: Partial<Record<TaskType, number | null>>;

  // Benchmark source URL for each task
  scoreSources: Partial<Record<TaskType, string>>;

  // Fallback when benchmark scores are unavailable
  scoreFallback: "size_baseline";

  // Pricing documentation
  priceSourceUrl: string;
  priceCheckedOn: string;
}