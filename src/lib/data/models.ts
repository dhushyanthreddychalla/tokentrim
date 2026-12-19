
import type { ModelPricing } from "../types";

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
    tiers: { chat: 1.000, code_generation: 1.000 },
    priceSourceUrl: "https://developers.openai.com/api/docs/pricing",
    priceCheckedOn: "2026-12-18",
    tierSourceUrl: "https://arena.ai/leaderboard/chat/text/models/gpt-6.3-astra-max-uaqj"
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
    tiers: { chat: 0.952, code_generation: 0.976 },
    priceSourceUrl: "https://developers.openai.com/api/docs/pricing",
    priceCheckedOn: "2026-12-18",
    tierSourceUrl: "https://arena.ai/leaderboard/chat/text/models/gpt-6.1-terra-max-9oju"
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
    tiers: { chat: 0.930, code_generation: 0.952 },
    priceSourceUrl: "https://developers.openai.com/api/docs/pricing",
    priceCheckedOn: "2026-12-18",
    tierSourceUrl: "https://arena.ai/leaderboard/chat/text/models/gpt-6-luna-max-u6w1"
  },


  // =====================================
  // ANTHROPIC - CLAUDE
  // =====================================

  {
    id: "anthropic/claude-fable-5-2",
    provider: "anthropic",
    name: "Claude Fable 5.2",
    sizeClass: "flagship",
    inputPerM: 8,
    outputPerM: 40,
    cacheReadPerM: 0.20,
    cacheWriteShortPerM: 10,
    cacheWriteLongPerM: 16,
    cacheWriteDurations: { short: "5m", long: "1h" },
    batchDiscount: 0.5,
    tiers: {
      chat: 0.972,
      code_generation: 0.973
    },
    priceSourceUrl: "https://platform.claude.com/docs/en/about-claude/pricing",
    priceCheckedOn: "2026-12-19",
    tierSourceUrl: "https://arena.ai/leaderboard/chat/text/models/claude-fable-5.2-max-n8f7"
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
    tiers: {
      chat: 0.950,
      code_generation: 0.963
    },
    priceSourceUrl: "https://platform.claude.com/docs/en/about-claude/pricing",
    priceCheckedOn: "2026-12-19",
    tierSourceUrl: "https://arena.ai/leaderboard/chat/text/models/claude-sonnet-5.5-xhigh-2uqu"
  },

  {
    id: "anthropic/claude-haiku-5-5",
    provider: "anthropic",
    name: "Claude Haiku 5.5",
    sizeClass: "small",

    // Prices for prompts up to 100,000 tokens.
    inputPerM: 0.10,
    outputPerM: 0.50,
    cacheReadPerM: 0.01,
    cacheWriteShortPerM: 0.125,
    cacheWriteLongPerM: 0.20,
    cacheWriteDurations: { short: "5m", long: "1h" },
    batchDiscount: 0.5,
    tiers: {
      chat: 0.917,
      code_generation: 0.945
    },
    priceSourceUrl: "https://platform.claude.com/docs/en/about-claude/pricing",
    priceCheckedOn: "2026-12-19",
    tierSourceUrl: "https://arena.ai/leaderboard/chat/text/models/claude-haiku-5.5-high-ffz5"
  },
   
  // =====================================
  // GOOGLE GEMINI - STANDARD PAID PRICING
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
    tiers: {
      chat: 0.985,
      code_generation: 0.987
    },
    priceSourceUrl: "https://aistudio.google.com/docs/pricing#gemini-4-carbon",
    priceCheckedOn: "2026-12-19",
    tierSourceUrl: "https://arena.ai/leaderboard/chat/text/models/gemini-4-carbon-high-pzpi"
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
    tiers: {
      chat: 0.965,
      code_generation: 0.983
    },
    priceSourceUrl: "https://aistudio.google.com/docs/pricing#gemini-helium",
    priceCheckedOn: "2026-12-19",
    tierSourceUrl: "https://arena.ai/leaderboard/chat/text/models/gemini-helium-xhigh-u26j"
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

    // Provisional scores based on the preview variant.
    tiers: {
      chat: 0.925,
      code_generation: 0.925
    },

    priceSourceUrl: "https://aistudio.google.com/docs/pricing#gemini-3.1-flash-lite",
    priceCheckedOn: "2026-12-19",
    tierSourceUrl: "https://arena.ai/leaderboard/chat/text/models/gemini-3.1-flash-lite-preview-0enk"
  },

  // =====================================
  // DEEPSEEK - OFF-PEAK PRICING
  // =====================================

  {
    id: "deepseek/deepseek-v4-pro",
    provider: "deepseek",
    name: "DeepSeek V4 Pro",
    sizeClass: "flagship",
    inputPerM: 0.66,
    outputPerM: 1.98,
    cacheReadPerM: 0.022,
    cacheWriteShortPerM: null,
    cacheWriteLongPerM: null,
    batchDiscount: 0,
    tiers: { chat: 0.941, code_generation: 0.953 },
    priceSourceUrl: "https://api-docs.deepseek.com/quick_start/pricing/",
    priceCheckedOn: "2026-12-18",
    tierSourceUrl: "https://arena.ai/leaderboard/chat/text/models/deepseek-v4-pro-37lx"
  },

  {
    id: "deepseek/deepseek-flash",
    provider: "deepseek",
    name: "DeepSeek V4.1 Flash",
    sizeClass: "small",
    inputPerM: 0.15,
    outputPerM: 0.60,
    cacheReadPerM: 0.003,
    cacheWriteShortPerM: null,
    cacheWriteLongPerM: null,
    batchDiscount: 0,

    // Archived Arena benchmark: 2026-10-15
    tiers: { chat: 0.951, code_generation: 0.967 },

    priceSourceUrl: "https://api-docs.deepseek.com/quick_start/pricing/",
    priceCheckedOn: "2026-12-18",
    tierSourceUrl: "https://allthebenches.com/models/deepseek_v4_1_flash/"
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
    tiers: { chat: 0.918, code_generation: 0.945 },
    priceSourceUrl: "https://docs.mistral.ai/inference/pricing/",
    priceCheckedOn: "2026-12-18",
    tierSourceUrl: "https://arena.ai/leaderboard/chat/text/models/mistral-large-4-rfrl"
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

    // Comparable Arena ratings not verified.
    tiers: { chat: null, code_generation: null },

    priceSourceUrl: "https://docs.mistral.ai/inference/pricing/",
    priceCheckedOn: "2026-12-18",
    tierSourceUrl: "https://huggingface.co/mistralai/Mistral-Small-4-119B-2603"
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

    // Comparable Arena ratings not verified.
    tiers: { chat: null, code_generation: null },

    priceSourceUrl: "https://docs.mistral.ai/inference/pricing/",
    priceCheckedOn: "2026-12-18",
    tierSourceUrl: "https://huggingface.co/mistralai/Ministral-3-3B-Instruct-2512"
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
    cacheReadPerM: null,
    cacheWriteShortPerM: null,
    cacheWriteLongPerM: null,
    batchDiscount: 0.5,
    tiers: { chat: 0.872, code_generation: 0.882 },
    priceSourceUrl: "https://console.groq.com/docs/models",
    priceCheckedOn: "2026-12-18",
    tierSourceUrl: "https://arena.ai/leaderboard/chat/text/models/gpt-oss-120b-qudo"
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
    tiers: { chat: 0.926, code_generation: 0.952 },
    priceSourceUrl: "https://console.groq.com/docs/models",
    priceCheckedOn: "2026-12-18",
    tierSourceUrl: "https://arena.ai/leaderboard/chat/text/models/qwen3.8-27b-at81"
  },

  {
    id: "groq/openai/gpt-oss-20b",
    provider: "groq",
    name: "GPT-OSS 20B",
    sizeClass: "small",
    inputPerM: 0.17,
    outputPerM: 0.36,
    cacheReadPerM: null,
    cacheWriteShortPerM: null,
    cacheWriteLongPerM: null,
    batchDiscount: 0.5,
    tiers: { chat: 0.850, code_generation: 0.869 },
    priceSourceUrl: "https://console.groq.com/docs/models",
    priceCheckedOn: "2026-12-18",
    tierSourceUrl: "https://arena.ai/leaderboard/chat/text/models/gpt-oss-20b-pyvz"
  }

];
