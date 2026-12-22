# TokenTrim AI Prompts

## Purpose

Convert plain-English descriptions of LLM usage into
structured workload data for the optimisation engine.

## AI provider

- Provider: Google Gemini
- Model: gemini-3.5-flash-lite
- Maximum input: 1000 characters
- Maximum output: 4096 tokens
- Response format: JSON

Groq was initially considered, but Gemini was selected
after difficulties accessing Groq.

## System prompt

The exact runtime prompt is defined as INTAKE_PROMPT
in src/lib/intake.ts.

The AI is instructed to:

- Extract model IDs from the supported model catalogue.
- Extract request volumes and token counts.
- Classify tasks and quality requirements.
- Convert percentages into fractions.
- Avoid inventing missing usage information.
- Mark inferred and defaulted fields.
- Return structured JSON.
- Never calculate costs directly.

## Validation and fallback

- Responses are validated using Zod.
- Unknown model IDs are dropped.
- Invalid values and malformed JSON are rejected.
- Failed extraction falls back to the manual form.
- Users review extracted values before calculating.

## Regression tests

Six automated tests cover valid JSON, fenced JSON,
unknown model IDs, invalid numerical ranges,
non-JSON responses and entirely unknown model lists.

Example invalid response: prefixShare = 1.5.
Expected behaviour: reject the workload.

## Development issue

The explicit Node.js runtime declaration in the API
route conflicted with Next.js Cache Components.
Removing the declaration fixed the build error.

## Known limitations

AI extraction can misunderstand user descriptions.
Extracted values must be reviewed by the user.

Production AI intake remains disabled until
rate limiting and spending safeguards are implemented.