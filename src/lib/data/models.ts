
import type { ModelPricing } from "../types";

type ScoreMetadata = Pick<
  ModelPricing,
  "scores" | "scoreSources" | "scoreFallback"
>;

// Creates benchmark metadata for models evaluated on Arena.
function arenaScores(
  chat: number,
  coding: number,
  slug: string,
  codingSourceUrl?: string
): ScoreMetadata {
  return {
    scores: {
      chat,
      code_generation: coding
    },
    scoreSources: {
      chat: `https://arena.ai/leaderboard/chat/text/models/${slug}`,
      code_generation:
        codingSourceUrl ??
        `https://arena.ai/leaderboard/chat/text/coding/models/${slug}`
    },
    scoreFallback: "size_baseline"
  };
}

// Used when comparable benchmark scores are unavailable.
function missingScores(): ScoreMetadata {
  return {
    scores: {
      chat: null,
      code_generation: null
    },
    scoreSources: {},
    scoreFallback: "size_baseline"
  };
}

export const MODELS: ModelPricing[] = [

  // =====================================
  // OPENAI
  // =====================================

  {
    id: "openai/gpt-6.3-astra",
    provider: "openai",
    name: "GPT-6.3 Astra",
    sizeClass: "flagship",
    inputPerM: 16,
    outputPerM: 60,
    cacheReadPerM: 0.80,
    cacheWriteShortPerM: 20,
    cacheWriteLongPerM: 40,
    cacheWriteDurations: { short: "30m", long: "12h" },
    batchDiscount: 0.5,
    ...arenaScores(1.000, 1.000, "gpt-6.3-astra-max-uaqj"),
    priceSourceUrl: "https://developers.openai.com/api/docs/pricing",
    priceCheckedOn: "2026-12-18"
  },

  {
    id: "openai/gpt-6.1-terra",
    provider: "openai",
    name: "GPT-6.1 Terra",
    sizeClass: "mid",
    inputPerM: 2,
    outputPerM: 7.5,
    cacheReadPerM: 0.10,
    cacheWriteShortPerM: 2.5,
    cacheWriteLongPerM: 5,
    cacheWriteDurations: { short: "30m", long: "12h" },
    batchDiscount: 0.5,
    ...arenaScores(0.952, 0.976, "gpt-6.1-terra-max-9oju"),
    priceSourceUrl: "https://developers.openai.com/api/docs/pricing",
    priceCheckedOn: "2026-12-18"
  },

  {
    id: "openai/gpt-6-luna",
    provider: "openai",
    name: "GPT-6 Luna",
    sizeClass: "small",
    inputPerM: 0.20,
    outputPerM: 0.75,
    cacheReadPerM: 0.02,
    cacheWriteShortPerM: 0.25,
    cacheWriteLongPerM: 0.50,
    cacheWriteDurations: { short: "30m", long: "12h" },
    batchDiscount: 0.5,
    ...arenaScores(0.930, 0.952, "gpt-6-luna-max-u6w1"),
    priceSourceUrl: "https://developers.openai.com/api/docs/pricing",
    priceCheckedOn: "2026-12-18"
  },


  // =====================================
  // ANTHROPIC
  // =====================================

  {
    id: "anthropic/claude-fable-5-2",
    provider: "anthropic",
    name: "Claude Fable 5.2",
    sizeClass: "flagship",
    inputPerM: 8,
    outputPerM: 40,
    cacheWriteShortPerM: 10,
    cacheWriteLongPerM: 16,
    cacheWriteDurations: { short: "5m", long: "1h" },
    batchDiscount: 0.5,
    ...arenaScores(0.972, 0.973, "claude-fable-5.2-max-n8f7"),
    cacheReadPerM: 0.20,
    priceSourceUrl: "https://platform.claude.com/docs/en/models/fable-5-2/whats-new-fable-5-2",
    priceCheckedOn: "2026-12-20",
  },

  {
    id: "anthropic/claude-sonnet-5-5",
    provider: "anthropic",
    name: "Claude Sonnet 5.5",
    sizeClass: "mid",
    inputPerM: 2,
    outputPerM: 10,
    cacheReadPerM: 0.10,
    cacheWriteShortPerM: 2.5,
    cacheWriteLongPerM: 4,
    cacheWriteDurations: { short: "5m", long: "1h" },
    batchDiscount: 0.5,
    ...arenaScores(0.950, 0.963, "claude-sonnet-5.5-xhigh-2uqu"),
    priceSourceUrl: "https://platform.claude.com/docs/en/about-claude/pricing",
    priceCheckedOn: "2026-12-19"
  },

  {
    id: "anthropic/claude-haiku-5-5",
    provider: "anthropic",
    name: "Claude Haiku 5.5",
    sizeClass: "small",

    // Pricing for prompts up to 100,000 tokens.
    inputPerM: 0.10,
    outputPerM: 0.50,
    cacheReadPerM: 0.01,
    cacheWriteShortPerM: 0.125,
    cacheWriteLongPerM: 0.20,
    cacheWriteDurations: { short: "5m", long: "1h" },
    batchDiscount: 0.5,
    ...arenaScores(0.917, 0.945, "claude-haiku-5.5-high-ffz5"),
    priceSourceUrl: "https://platform.claude.com/docs/en/about-claude/pricing",
    priceCheckedOn: "2026-12-19"
  },


  // =====================================
  // GOOGLE GEMINI
  // =====================================

  {
    id: "google/gemini-4-carbon",
    provider: "google",
    name: "Gemini 4 Carbon",
    sizeClass: "flagship",
    inputPerM: 4.00,
    outputPerM: 20.00,
    cacheReadPerM: 0.20,
    cacheWriteShortPerM: null,
    cacheWriteLongPerM: null,
    cacheStoragePerMPerHour: null,
    batchDiscount: 0.5,
    ...arenaScores(0.985, 0.987, "gemini-4-carbon-high-pzpi"),
    priceSourceUrl: "https://aistudio.google.com/docs/pricing#gemini-4-carbon",
    priceCheckedOn: "2026-12-19"
  },

  {
    id: "google/gemini-helium",
    provider: "google",
    name: "Gemini Helium",
    sizeClass: "mid",
    inputPerM: 1.50,
    outputPerM: 7.50,
    cacheReadPerM: 0.075,
    cacheWriteShortPerM: null,
    cacheWriteLongPerM: null,
    cacheStoragePerMPerHour: null,
    batchDiscount: 0.5,
    ...arenaScores(0.965, 0.983, "gemini-helium-xhigh-u26j"),
    priceSourceUrl: "https://aistudio.google.com/docs/pricing#gemini-helium",
    priceCheckedOn: "2026-12-19"
  },

  {
    id: "google/gemini-3.1-flash-lite",
    provider: "google",
    name: "Gemini 3.1 Flash-Lite",
    sizeClass: "small",
    inputPerM: 0.25,
    outputPerM: 1.50,
    cacheReadPerM: 0.025,
    cacheWriteShortPerM: null,
    cacheWriteLongPerM: null,
    cacheStoragePerMPerHour: {
      standard: 1.00,
      batch: 0.50
    },
    batchDiscount: 0.5,

    // Provisional scores from the preview variant.
    ...arenaScores(
      0.925,
      0.925,
      "gemini-3.1-flash-lite-preview-0enk"
    ),

    priceSourceUrl: "https://aistudio.google.com/docs/pricing#gemini-3.1-flash-lite",
    priceCheckedOn: "2026-12-19"
  },


  // =====================================
  // DEEPSEEK - OFF-PEAK PRICING
  // =====================================

  {
    id: "deepseek/deepseek-v4-pro",
    provider: "deepseek",
    name: "DeepSeek V4 Pro",
    sizeClass: "flagship",
    inputPerM: 1.32,
    outputPerM: 3.96,
    cacheReadPerM: 0.044,
    priceCheckedOn: "2026-12-20",
    cacheWriteShortPerM: null,
    cacheWriteLongPerM: null,
    batchDiscount: 0,
    ...arenaScores(0.941, 0.953, "deepseek-v4-pro-37lx"),
    priceSourceUrl: "https://api-docs.deepseek.com/quick_start/pricing/",
  },

  {
    id: "deepseek/deepseek-flash",
    provider: "deepseek",
    name: "DeepSeek V4.1 Flash",
    sizeClass: "small",
    inputPerM: 0.30,
    outputPerM: 1.20,
    cacheReadPerM: 0.006,
    priceCheckedOn: "2026-12-20",
    cacheWriteShortPerM: null,
    cacheWriteLongPerM: null,
    batchDiscount: 0,

    // Archived style-controlled ratings from 2026-10-15.
    scores: {
      chat: 0.951,
      code_generation: 0.967
    },
    scoreSources: {
      chat: "https://allthebenches.com/models/deepseek_v4_1_flash/#:~:text=Text%20Arena%20Style%20Control%20%C2%B7%20Overall",
      code_generation: "https://allthebenches.com/models/deepseek_v4_1_flash/#:~:text=Text%20Arena%20Style%20Control%20%C2%B7%20Coding"
    },
    scoreFallback: "size_baseline",
    priceSourceUrl: "https://api-docs.deepseek.com/quick_start/pricing/",
   
  },


  // =====================================
  // MISTRAL
  // =====================================

  {
    id: "mistral/mistral-large-4-0",
    provider: "mistral",
    name: "Mistral Large 4",
    sizeClass: "flagship",
    inputPerM: 0.70,
    outputPerM: 2.10,
    cacheReadPerM: 0.07,
    cacheWriteShortPerM: null,
    cacheWriteLongPerM: null,
    batchDiscount: 0,
    ...arenaScores(0.918, 0.945, "mistral-large-4-rfrl"),
    priceSourceUrl: "https://docs.mistral.ai/inference/pricing/",
    priceCheckedOn: "2026-12-18"
  },

  {
    id: "mistral/mistral-small-4-0",
    provider: "mistral",
    name: "Mistral Small 4",
    sizeClass: "mid",
    inputPerM: 0.15,
    outputPerM: 0.60,
    cacheReadPerM: null,
    cacheWriteShortPerM: null,
    cacheWriteLongPerM: null,
    batchDiscount: 0,

    // No comparable Arena benchmark verified.
    ...missingScores(),

    priceSourceUrl: "https://docs.mistral.ai/inference/pricing/",
    priceCheckedOn: "2026-12-18"
  },

  {
    id: "mistral/ministral-3b-2512",
    provider: "mistral",
    name: "Ministral 3 3B",
    sizeClass: "small",
    inputPerM: 0.10,
    outputPerM: 0.10,
    cacheReadPerM: 0.01,
    cacheWriteShortPerM: null,
    cacheWriteLongPerM: null,
    batchDiscount: 0,

    // No comparable Arena benchmark verified.
    ...missingScores(),

    priceSourceUrl: "https://docs.mistral.ai/inference/pricing/",
    priceCheckedOn: "2026-12-18"
  },


  // =====================================
  // GROQ
  // =====================================

  {
    id: "groq/openai/gpt-oss-120b",
    provider: "groq",
    name: "GPT-OSS 120B",
    sizeClass: "flagship",
    inputPerM: 0.33,
    outputPerM: 0.71,
    cacheWriteShortPerM: null,
    cacheWriteLongPerM: null,
    batchDiscount: 0.5,
    ...arenaScores(
      0.872,
      0.882,
      "gpt-oss-120b-qudo",
      "https://www.aitntnews.com/arena/en/text/coding/models/gpt-oss-120b-qudo/"
    ),
    cacheReadPerM: 0.17,
    priceSourceUrl: "https://console.groq.com/docs/model/openai/gpt-oss-120b",
    priceCheckedOn: "2026-12-20",
  },

  {
    id: "groq/qwen/qwen3.8-27b",
    provider: "groq",
    name: "Qwen 3.8 27B",
    sizeClass: "mid",
    inputPerM: 0.80,
    outputPerM: 4.00,
    cacheReadPerM: null,
    cacheWriteShortPerM: null,
    cacheWriteLongPerM: null,
    batchDiscount: 0,
    ...arenaScores(0.926, 0.952, "qwen3.8-27b-at81"),
    priceSourceUrl: "https://console.groq.com/docs/model/qwen/qwen3.8-27b",
    priceCheckedOn: "2026-12-20",
  },

  {
    id: "groq/openai/gpt-oss-20b",
    provider: "groq",
    name: "GPT-OSS 20B",
    sizeClass: "small",
    inputPerM: 0.17,
    outputPerM: 0.36,
    cacheWriteShortPerM: null,
    cacheWriteLongPerM: null,
    batchDiscount: 0.5,
    ...arenaScores(
      0.850,
      0.869,
      "gpt-oss-20b-pyvz",
      "https://www.aitntnews.com/arena/en/text/coding/models/gpt-oss-20b-pyvz/"
    ),
    cacheReadPerM: 0.09,
    priceSourceUrl: "https://console.groq.com/docs/model/openai/gpt-oss-20b",
    priceCheckedOn: "2026-12-20",
  }

];
