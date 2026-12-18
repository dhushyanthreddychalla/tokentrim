
import type { ModelPricing } from "../types";

export const MODELS: ModelPricing[] = [

  // =====================================
  // OPENAI - Long Standard pricing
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
    tiers: { chat: 1, code_generation: 1 },
    priceSourceUrl: "https://developers.openai.com/api/docs/pricing",
    priceCheckedOn: "2026-12-18",
    tierSourceUrl: "https://developers.openai.com/api/docs/models"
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
    tiers: { chat: 1, code_generation: 1 },
    priceSourceUrl: "https://developers.openai.com/api/docs/pricing",
    priceCheckedOn: "2026-12-18",
    tierSourceUrl: "https://developers.openai.com/api/docs/models"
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
    tiers: { chat: 1, code_generation: 1 },
    priceSourceUrl: "https://developers.openai.com/api/docs/pricing",
    priceCheckedOn: "2026-12-18",
    tierSourceUrl: "https://developers.openai.com/api/docs/models"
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
    tiers: { chat: 1, code_generation: 1 },
    priceSourceUrl: "https://platform.claude.com/docs/en/about-claude/pricing",
    priceCheckedOn: "2026-12-18",
    tierSourceUrl: "https://platform.claude.com/docs/en/about-claude/models"
  },

  {
    id: "anthropic/claude-opus-5-5",
    provider: "anthropic",
    name: "Claude Opus 5.5",
    sizeClass: "mid",
    inputPerM: 4,
    outputPerM: 20,
    cacheReadPerM: 0.20,
    cacheWriteShortPerM: 5,
    cacheWriteLongPerM: 8,
    cacheWriteDurations: { short: "5m", long: "1h" },
    batchDiscount: 0.5,
    tiers: { chat: 1, code_generation: 1 },
    priceSourceUrl: "https://platform.claude.com/docs/en/about-claude/pricing",
    priceCheckedOn: "2026-12-18",
    tierSourceUrl: "https://platform.claude.com/docs/en/about-claude/models"
  },

  {
    id: "anthropic/claude-sonnet-5-5",
    provider: "anthropic",
    name: "Claude Sonnet 5.5",
    sizeClass: "small",
    inputPerM: 2,
    outputPerM: 10,
    cacheReadPerM: 0.10,
    cacheWriteShortPerM: 2.5,
    cacheWriteLongPerM: 4,
    cacheWriteDurations: { short: "5m", long: "1h" },
    batchDiscount: 0.5,
    tiers: { chat: 1, code_generation: 1 },
    priceSourceUrl: "https://platform.claude.com/docs/en/about-claude/pricing",
    priceCheckedOn: "2026-12-18",
    tierSourceUrl: "https://platform.claude.com/docs/en/about-claude/models"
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
    tiers: { chat: 1, code_generation: 1 },
    priceSourceUrl: "https://api-docs.deepseek.com/quick_start/pricing/",
    priceCheckedOn: "2026-12-18",
    tierSourceUrl: "https://api-docs.deepseek.com/"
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
    tiers: { chat: 1, code_generation: 1 },
    priceSourceUrl: "https://api-docs.deepseek.com/quick_start/pricing/",
    priceCheckedOn: "2026-12-18",
    tierSourceUrl: "https://api-docs.deepseek.com/"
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
    tiers: { chat: 1, code_generation: 1 },
    priceSourceUrl: "https://docs.mistral.ai/inference/pricing/",
    priceCheckedOn: "2026-12-18",
    tierSourceUrl: "https://docs.mistral.ai/models/"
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
    tiers: { chat: 1, code_generation: 1 },
    priceSourceUrl: "https://docs.mistral.ai/inference/pricing/",
    priceCheckedOn: "2026-12-18",
    tierSourceUrl: "https://docs.mistral.ai/models/"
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
    tiers: { chat: 1, code_generation: 1 },
    priceSourceUrl: "https://docs.mistral.ai/inference/pricing/",
    priceCheckedOn: "2026-12-18",
    tierSourceUrl: "https://docs.mistral.ai/models/"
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
    tiers: { chat: 1, code_generation: 1 },
    priceSourceUrl: "https://console.groq.com/docs/models",
    priceCheckedOn: "2026-12-18",
    tierSourceUrl: "https://console.groq.com/docs/models"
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
    tiers: { chat: 1, code_generation: 1 },
    priceSourceUrl: "https://console.groq.com/docs/models",
    priceCheckedOn: "2026-12-18",
    tierSourceUrl: "https://console.groq.com/docs/models"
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
    tiers: { chat: 1, code_generation: 1 },
    priceSourceUrl: "https://console.groq.com/docs/models",
    priceCheckedOn: "2026-12-18",
    tierSourceUrl: "https://console.groq.com/docs/models"
  }

];
