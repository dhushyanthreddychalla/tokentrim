# LLM Pricing Sources

- Last checked: 2026-12-18
- Currency: USD
- Pricing unit: Per 1 million tokens
- Pricing mode: Standard API pricing unless otherwise specified.

## 1. OpenAI

Official pricing: https://platform.openai.com/pricing

### GPT-6.3 Astra

- Model ID: `gpt-6.3-astra`
- Input: $8.00 / Output: $40.00 per 1M tokens
- Prompt caching: 30m write $10.00 / 12h write $20.00 / Read $0.40
- Checked: 2026-12-18

### GPT-6.2 Sol

- Model ID: `gpt-6.2-sol`
- Input: $2.00 / Output: $10.00 per 1M tokens
- Prompt caching: 30m write $2.50 / 12h write $5.00 / Read $0.10
- Checked: 2026-12-18

### GPT-6.1 Terra

- Model ID: `gpt-6.1-terra`
- Input: $1.00 / Output: $5.00 per 1M tokens
- Prompt caching: 30m write $1.25 / 12h write $2.50 / Read $0.05
- Checked: 2026-12-18

### GPT-6 Luna

- Model ID: `gpt-6-luna`
- Input: $0.10 / Output: $0.50 per 1M tokens
- Prompt caching: 30m write $0.125 / 12h write $0.25 / Read $0.01
- Checked: 2026-12-18

Note: The above values use standard short-context pricing. Long-context pricing may differ.

## Anthropic (Claude)

- Official pricing: https://platform.claude.com/docs/en/about-claude/pricing
- Prompt caching: https://platform.claude.com/docs/en/build-with-claude/prompt-caching
- Currency: USD per 1M tokens
- Checked: 2026-12-19

### Claude Fable 5.2 (Flagship)

- Model ID: claude-fable-5-2
- Input: $8.00 / Output: $40.00
- Cache read: $0.20
- Cache write (5m): $10.00
- Cache write (1h): $16.00
- Batch discount: 50%
- Chat tier: 0.972
- Code generation tier: 0.973
- Tier source: https://arena.ai/leaderboard/chat/text/models/claude-fable-5.2-max-n8f7
- Checked: 2026-12-19

### Claude Sonnet 5.5 (Mid)

- Model ID: claude-sonnet-5-5
- Input: $2.00 / Output: $10.00
- Cache read: $0.10
- Cache write (5m): $2.50
- Cache write (1h): $4.00
- Batch discount: 50%
- Chat tier: 0.950
- Code generation tier: 0.963
- Tier source: https://arena.ai/leaderboard/chat/text/models/claude-sonnet-5.5-xhigh-2uqu
- Checked: 2026-12-19

### Claude Haiku 5.5 (Small)

- Model ID: claude-haiku-5-5
- Input: $0.10 / Output: $0.50
- Cache read: $0.01
- Cache write (5m): $0.125
- Cache write (1h): $0.20
- Batch discount: 50%
- Chat tier: 0.917
- Code generation tier: 0.945
- Tier source: https://arena.ai/leaderboard/chat/text/models/claude-haiku-5.5-high-ffz5
- Checked: 2026-12-19

#### Haiku long-context pricing

For prompts above 100,000 input tokens:

- Input: $0.50
- Output: $2.50
- Cache read: $0.05
- Cache write (5m): $0.625
- Cache write (1h): $1.00
- Batch input: $0.25
- Batch output: $1.25

The models.ts dataset uses pricing for prompts up to
100,000 tokens.

#### Model selection

Claude Opus 5.5 is available but excluded from the
initial dataset to maintain three representative
models: flagship, mid, and small.


## 3. Google Gemini

Official pricing: https://ai.google.dev/gemini-api/docs/pricing

### Gemini 4 Carbon

- Model ID: `gemini-4-carbon`
- Input: $4.00 / Output: $20.00 per 1M tokens
- Cached input: $0.20 per 1M tokens
- Implicit caching supported.
- Explicit caching not supported.
- Checked: 2026-12-18

Note: Starting January 12, 2027, Gemini 4 cache writes will be charged at 1.25 times the base input price.

Additional Gemini models must be verified against the official pricing page before inclusion.

## 4. DeepSeek

Official pricing: https://api-docs.deepseek.com/quick_start/pricing/

### DeepSeek V4 Pro

- Model ID: `deepseek-v4-pro`
- Peak input: $1.32 / Output: $3.96 per 1M tokens
- Off-peak input: $0.66 / Output: $1.98 per 1M tokens
- Cache read (peak): $0.044
- Cache read (off-peak): $0.022
- Separate cache-write price: Not listed.
- Checked: 2026-12-18

### DeepSeek V4.1 Flash

- Model ID: `deepseek-flash`
- Peak input: $0.30 / Output: $1.20 per 1M tokens
- Off-peak input: $0.15 / Output: $0.60 per 1M tokens
- Cache read (peak): $0.006
- Cache read (off-peak): $0.003
- Separate cache-write price: Not listed.
- Checked: 2026-12-18

Peak hours (UTC):

- 01:00–04:00 and 06:00–10:00
- Monday to Friday, excluding Chinese public holidays.
- All remaining hours use off-peak pricing.

### DeepSeek Model Availability

- DeepSeek lists only two models on its official API
  pricing page as of 2026-12-19.
- Flagship: deepseek-v4-pro
- Small: deepseek-flash
- Mid-tier: Not available.
- Legacy Flash model identifiers route to the same
  DeepSeek V4.1 Flash model.
- No third entry has been added to avoid duplicate
  or unsupported model data.
- The models.ts entries use off-peak pricing.
- Peak rates are double the off-peak rates.
- Source: https://api-docs.deepseek.com/quick_start/pricing/
- Checked: 2026-12-19

## 5. Mistral AI

Official pricing: https://docs.mistral.ai/inference/pricing

### Mistral Large 4

- Input: $0.70 / Output: $2.10 per 1M tokens
- Cache read: $0.07
- Cache write: Not listed.
- Checked: 2026-12-18

### Mistral 5 Flash

- Input: $0.21 / Output: $0.60 per 1M tokens
- Cache read: $0.025
- Cache write: Not listed.
- Checked: 2026-12-18

### Mistral 5 Nano

- Input: $0.105 / Output: $0.30 per 1M tokens
- Cache read: $0.0125
- Cache write: Not listed.
- Checked: 2026-12-18

### Mistral Small 4

- Input: $0.15 / Output: $0.60 per 1M tokens
- Cache read: Not listed.
- Cache write: Not listed.
- Checked: 2026-12-18

### Ministral 3 14B

- Input: $0.20 / Output: $0.20 per 1M tokens
- Cache read: Not listed.
- Cache write: Not listed.
- Checked: 2026-12-18

### Ministral 3 8B

- Input: $0.15 / Output: $0.15 per 1M tokens
- Cache read: Not listed.
- Cache write: Not listed.
- Checked: 2026-12-18

### Ministral 3 3B

- Input: $0.10 / Output: $0.10 per 1M tokens
- Cache read: Not listed.
- Cache write: Not listed.
- Checked: 2026-12-18

## 6. Groq

Official pricing: https://console.groq.com/docs/models

Prompt caching: https://console.groq.com/docs/prompt-caching

### GPT-OSS 120B

- Model ID: `openai/gpt-oss-120b`
- Input: $0.33 / Output: $0.71 per 1M tokens
- Cache read: 50% of normal input price ($0.165 before rounding).
- Cache write: No additional charge.
- Checked: 2026-12-18

### GPT-OSS 20B

- Model ID: `openai/gpt-oss-20b`
- Input: $0.17 / Output: $0.36 per 1M tokens
- Cache read: 50% of normal input price ($0.085).
- Cache write: No additional charge.
- Checked: 2026-12-18

### Llama 3.3 70B

- Model ID: `llama-3.3-70b-versatile`
- Pricing: Contact Sales.
- Public token pricing: Not listed.
- Checked: 2026-12-18

### Llama 3.1 8B

- Model ID: `llama-3.1-8b-instant`
- Pricing: Contact Sales.
- Public token pricing: Not listed.
- Checked: 2026-12-18

Note: Groq automatically applies prompt caching to supported models. Successful cache hits receive a 50% input-token discount.

## Pricing Data Guidelines

- All token prices are expressed in USD per 1 million tokens.
- Pricing is collected from official provider documentation.
- Use `null` for unavailable or unverified pricing.
- Use `0` only when the provider confirms no additional charge.
- Cache-read and cache-write prices must be stored separately.
- Cache-write durations differ across providers.
- Model size classifications are project-defined.
- Task suitability scores are project-defined and are not official provider pricing data.
- Prices must be periodically verified against official documentation.
- Promotional, batch, long-context and peak/off-peak pricing must be identified separately.

## Google Gemini

- Official pricing: https://aistudio.google.com/docs/pricing
- Model documentation: https://aistudio.google.com/docs/models
- Context caching: https://aistudio.google.com/docs/caching
- Currency: USD per 1M tokens
- Checked: 2026-12-19

### Gemini 4 Carbon (Flagship)

- Model ID: gemini-4-carbon
- Input: $4.00 / Output: $20.00 per 1M tokens
- Cache read: $0.20 per 1M tokens
- Cache write: No separate surcharge currently
- Cache storage: Not applicable; implicit caching only
- Batch input: $2.00 / Batch output: $10.00
- Batch cache read: $0.10
- Batch discount: 50%
- Prompt-length pricing threshold: None listed
- Arena chat rating: 1527
- Arena coding rating: 1555
- Chat tier: 0.985
- Code generation tier: 0.987
- Pricing source: https://aistudio.google.com/docs/pricing#gemini-4-carbon
- Tier source: https://arena.ai/leaderboard/chat/text/models/gemini-4-carbon-high-pzpi
- Checked: 2026-12-19

### Gemini Helium (Mid)

- Model ID: gemini-helium
- Input: $1.50 / Output: $7.50 per 1M tokens
- Cache read: $0.075 per 1M tokens
- Cache write: No separate surcharge currently
- Cache storage: Not applicable; implicit caching only
- Batch input: $0.75 / Batch output: $3.75
- Batch cache read: $0.0375
- Batch discount: 50%
- Prompt-length pricing threshold: None listed
- Arena chat rating: 1496
- Arena coding rating: 1549
- Chat tier: 0.965
- Code generation tier: 0.983
- Pricing source: https://aistudio.google.com/docs/pricing#gemini-helium
- Tier source: https://arena.ai/leaderboard/chat/text/models/gemini-helium-xhigh-u26j
- Checked: 2026-12-19

### Gemini 3.1 Flash-Lite (Small)

- Model ID: gemini-3.1-flash-lite
- Text input: $0.25 / Output: $1.50 per 1M tokens
- Cache read: $0.025 per 1M text tokens
- Cache storage: $1.00 per 1M tokens per hour
- Batch input: $0.125 / Batch output: $0.75
- Batch cache read: $0.0125
- Batch cache storage: $0.50 per 1M tokens per hour
- Batch discount: 50%
- Prompt-length pricing threshold: None listed
- Arena chat rating: 1433
- Arena coding rating: 1457
- Chat tier: 0.925
- Code generation tier: 0.925
- Tier scores are provisional and based on the preview variant.
- Pricing source: https://aistudio.google.com/docs/pricing#gemini-3.1-flash-lite
- Tier source: https://arena.ai/leaderboard/chat/text/models/gemini-3.1-flash-lite-preview-0enk
- Checked: 2026-12-19

### Gemini Pricing Considerations

- All selected prices refer to standard text API usage.
- Audio inputs may have different rates.
- Output billing includes thinking tokens.
- Implicit caching does not incur hourly storage fees.
- Explicit caching may incur hourly storage fees.
- Gemini 4 cache-write pricing changes on January 12, 2027.
- Gemini 3.1 Pro Preview has a 200,000-token pricing
  threshold, but is not included in this dataset.
- Benchmark-derived tiers are normalized suitability scores,
  not guaranteed task success probabilities.
