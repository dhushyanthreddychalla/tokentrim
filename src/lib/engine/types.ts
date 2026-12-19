import type { TaskType, QualityNeed } from "@/lib/types";

export interface WorkloadLine {
  id: string;
  currentModelId: string;
  requestsPerMonth: number;
  inputTokens: number;       // average per request
  outputTokens: number;      // average per request
  task: TaskType;
  quality: QualityNeed;
  prefixShare: number;       // 0..1, repeated share of input
  batchableShare: number;    // 0..1, share of requests that can wait 24h
}

export type LeverName = "downgrade" | "caching" | "batch" | "routing" | "committed";

export interface LeverStep {
  lever: LeverName;
  costBefore: number;
  costAfter: number;
  savings: number;
  note: string;
}

export interface LineResult {
  lineId: string;
  currentModelId: string;
  recommendedModelId: string;
  currentCost: number;
  finalCost: number;
  steps: LeverStep[];
}