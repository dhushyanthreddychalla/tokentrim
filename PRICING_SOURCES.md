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

## 2. Anthropic (Claude)

Official pricing: https://claude.com/pricing

Prompt caching: https://platform.claude.com/docs/en/build-with-claude/prompt-caching

### Claude Fable 5.2

- Input: $8.00 / Output: $40.00 per 1M tokens
- Prompt caching: 5m write $10.00 / 1h write $16.00 / Read $0.20
- Checked: 2026-12-18

### Claude Opus 5.5

- Input: $4.00 / Output: $20.00 per 1M tokens
- Prompt caching: 5m write $5.00 / 1h write $8.00 / Read $0.20
- Checked: 2026-12-18

### Claude Sonnet 5.5

- Input: $2.00 / Output: $10.00 per 1M tokens
- Prompt caching: 5m write $2.50 / 1h write $4.00 / Read $0.10
- Checked: 2026-12-18

### Claude Haiku 5.5

- Input: $0.10 / Output: $0.50 per 1M tokens
- Prompt caching: 5m write $0.125 / 1h write $0.20 / Read $0.01
- Applicable to prompts up to 100,000 tokens.
- For prompts above 100,000 tokens: Input $0.50 / Output $2.50 / Cache read $0.05 / 5m write $0.625.
- Checked: 2026-12-18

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
