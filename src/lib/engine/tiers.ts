import type {
  SizeClass,
  QualityTier,
  TaskType,
  ModelPricing
} from "../types";

// Tier thresholds are defined in one place.
export const TIER_1_MAX_GAP = 0.03;
export const TIER_2_MAX_GAP = 0.10;

// Size-based fallback for missing benchmark scores.
export function sizeBaseline(sizeClass: SizeClass): QualityTier {
  switch (sizeClass) {
    case "flagship":
      return 1;

    case "mid":
      return 2;

    case "small":
      return 3;
  }
}

// Convert a normalised benchmark score into a tier.
export function toTier(
  score: number | null,
  best: number,
  sizeClass: SizeClass
): QualityTier {

  // Missing score: use size-based fallback.
  if (score === null) {
    return sizeBaseline(sizeClass);
  }

  // Protect against invalid benchmark values.
  if (
    !Number.isFinite(score) ||
    !Number.isFinite(best) ||
    score < 0 ||
    score > 1 ||
    best < 0 ||
    best > 1 ||
    score > best
  ) {
    throw new RangeError("Invalid benchmark score");
  }

  // No positive benchmark score exists.
  if (best === 0) {
    return sizeBaseline(sizeClass);
  }

  const gap = (best - score) / best;

  // Prevent floating-point rounding errors at boundaries.
  const epsilon = 1e-12;

  if (gap <= TIER_1_MAX_GAP + epsilon) {
    return 1;
  }

  if (gap <= TIER_2_MAX_GAP + epsilon) {
    return 2;
  }

  return 3;
}

// Find the highest available score for a specific task.
export function getBestScore(
  models: readonly Pick<ModelPricing, "scores">[],
  task: TaskType
): number {
  return models.reduce((best, model) => {
    const score = model.scores[task];

    if (score === null || score === undefined) {
      return best;
    }

    return Math.max(best, score);
  }, 0);
}

// Return the tier of a model for a particular task.
export function getModelTier(
  model: ModelPricing,
  models: readonly ModelPricing[],
  task: TaskType
): QualityTier {
  const best = getBestScore(models, task);
  const score = model.scores[task] ?? null;

  return toTier(score, best, model.sizeClass);
}
