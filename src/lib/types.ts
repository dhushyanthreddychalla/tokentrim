export type Provider =
  | "openai" | "anthropic" | "google" | "mistral" | "deepseek" | "groq";

export type SizeClass = "flagship" | "mid" | "small";

export type TaskType =
  | "chat" | "classification_extraction" | "summarisation"
  | "code_generation" | "rag_qa" | "agentic";

export type QualityNeed = "frontier" | "good_enough" | "cheapest";

export type QualityTier = 1 | 2 | 3; // 1 = frontier, 3 = basic
export interface ModelPricing {
  id: string;
  provider: string;
  name: string;

  sizeClass: "flagship" | "mid" | "small";

  inputPerM: number;
  outputPerM: number;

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

  batchDiscount: number;

  tiers: {
    chat: number|null;
    code_generation: number|null;
  };

  priceSourceUrl: string;
  priceCheckedOn: string;
  tierSourceUrl: string;
}