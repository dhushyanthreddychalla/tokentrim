
# TokenTrim Model Tier Methodology

## Purpose

TokenTrim classifies LLMs into task-specific performance
tiers to recommend cost-effective models without
unnecessarily sacrificing quality.

## Supported Task Types

- chat
- classification_extraction
- summarisation
- code_generation
- rag_qa
- agentic

## Benchmark Sources

Chat:
https://arena.ai/leaderboard/chat/text

Code generation:
https://arena.ai/leaderboard/chat/text/coding

The coding category of Text Arena is used as a proxy
for code-generation suitability.

Individual model sources are stored in scoreSources
inside models.ts.

## Score Normalisation

Chat score = Overall Arena rating / 1550

Coding score = Arena coding rating / 1575

Higher scores indicate stronger relative performance.

Scores are normalised benchmark ratings, not
probabilities of successful task completion.

## Tier Conversion

The best available score is calculated independently
for each task across the model dataset.

Gap = (Best score - Model score) / Best score

- Tier 1: Gap is 3% or less.
- Tier 2: Gap is above 3% and at most 10%.
- Tier 3: Gap is above 10%.

The 3% and 10% thresholds are project-defined
heuristics and are not official Arena thresholds.

The conversion logic and thresholds are implemented
in src/lib/engine/tiers.ts.

## Missing Score Fallback

When a score is null or absent, the model's size
classification determines its fallback tier.

- Flagship: Tier 1
- Mid: Tier 2
- Small: Tier 3

The fallback is also used when no positive benchmark
score is available for a task.

Fallback tiers are assumptions, not measured capability.

## Judgment Calls

### Mistral Small 4

- Chat score: null
- Coding score: null
- Size class: mid
- Fallback tier: 2
- Reason: Comparable Arena scores not verified.
- Model card:
  https://huggingface.co/mistralai/Mistral-Small-4-119B-2603

### Ministral 3 3B

- Chat score: null
- Coding score: null
- Size class: small
- Fallback tier: 3
- Reason: Comparable Arena scores not verified.
- Model card:
  https://huggingface.co/mistralai/Ministral-3-3B-Instruct-2512

### Other task types

All 17 models currently use size-based fallback for:

- classification_extraction
- summarisation
- rag_qa
- agentic

Independent benchmark scores for these tasks have
not yet been collected.

### DeepSeek V4.1 Flash

- Uses archived benchmark data from 2026-10-15.
- Overall style-controlled rating: 1474.63.
- Coding style-controlled rating: 1523.37.
- Separate sections of the archived report support
  each score.
- The benchmark does not establish the capability
  of the current December API model version.
- Source:
  https://allthebenches.com/models/deepseek_v4_1_flash/

### Gemini 3.1 Flash-Lite

- Benchmark scores are taken from the preview variant.
- These are provisional proxies for the stable API model.

### Groq-hosted models

- Scores represent the underlying evaluated models.
- They do not specifically measure Groq's deployment.
- GPT-OSS coding scores are supported by archived
  November 2026 coding leaderboard pages.

## Limitations

- Arena ratings reflect comparative user preferences.
- Text Arena coding evaluates responses to coding prompts;
  it does not guarantee executable code correctness.
- Benchmark reasoning-effort settings differ between models.
- Model revisions may affect benchmark comparability.
- Small score differences may not be statistically significant.
- The thresholds need validation against real TokenTrim workloads.
- Estimated tiers should be distinguished from measured tiers.

## Last Review

2026-12-19
