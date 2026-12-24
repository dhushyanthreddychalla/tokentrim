# TokenTrim — Testing Documentation

## 1. Overview

TokenTrim uses Vitest for automated unit testing.

The test suite verifies deterministic cost calculations, quality-aware
model recommendations, benchmark tier conversion, optimisation
waterfall consistency, report aggregation, and validation of
AI-generated workload data.

Tests are designed to run without making paid external LLM requests.

## 2. Latest Test Results

Tested on: 2026-12-24

- Testing framework: Vitest v5.1.2
- Test files: 8 passed out of 8
- Total tests: 45 passed out of 45
- Failed tests: 0
- Execution duration: 1.46 seconds

### Test Suite Summary

| Test file | Tests | Status |
|---|---:|---|
| `tiers.test.ts` | 17 | Passed |
| `engine.cost.test.ts` | 6 | Passed |
| `engine.downgrade.test.ts` | 4 | Passed |
| `engine.ranking.test.ts` | 3 | Passed |
| `engine.waterfall.test.ts` | 7 | Passed |
| `engine.report.test.ts` | 1 | Passed |
| `intake.test.ts` | 6 | Passed |
| `sanity.test.ts` | 1 | Passed |
| **Total** | **45** | **Passed** |

## 3. Detailed Automated Test Coverage

### 3.1 Quality Tier Conversion

File: `tests/tiers.test.ts`

| Test | Purpose |
|---|---|
| Assigns Tier 1 to the best model | Verifies that the highest-scoring model receives Tier 1 |
| Assigns Tier 1 when the gap is within 3% | Validates the Tier 1 threshold |
| Includes the exact 3% boundary in Tier 1 | Tests boundary handling |
| Assigns Tier 2 when the gap exceeds 3% | Verifies the transition from Tier 1 to Tier 2 |
| Includes the exact 10% boundary in Tier 2 | Tests the upper Tier 2 boundary |
| Assigns Tier 3 when the gap exceeds 10% | Verifies the Tier 3 threshold |
| Calculates the gap relative to the best score | Ensures correct relative score comparison |
| Uses flagship fallback for missing scores | Verifies the flagship size baseline |
| Uses mid fallback for missing scores | Verifies the mid-tier size baseline |
| Uses small fallback for missing scores | Verifies the small-model size baseline |
| Handles the absence of positive scores | Tests unavailable or non-positive benchmark data |
| Rejects invalid benchmark scores | Prevents invalid scores from producing misleading tiers |
| Rejects scores above the best score | Validates consistency of benchmark inputs |
| Returns the correct size baseline | Verifies model-size fallback mapping |
| Finds the best chat score | Tests task-specific chat score selection |
| Finds the best coding score independently | Ensures coding scores are evaluated separately |
| Returns zero when task scores are unavailable | Tests missing benchmark data handling |

Total: 17 tests.

### 3.2 Monthly Cost Calculation

File: `tests/engine.cost.test.ts`

| Test | Purpose |
|---|---|
| Monthly cost matches a hand calculation of $7 | Verifies the baseline token pricing formula |
| Caching saves nothing when prefixShare is 0 | Prevents caching savings on non-repeated input |
| Caching is skipped when the model has no cache price | Handles unsupported caching |
| Caching with a 50% prefix matches $6.215 | Verifies the caching formula against a hand calculation |
| Batch discount applies only to the batchable share ($5.60) | Prevents discounts from applying to real-time traffic |
| Does not stack Groq cache and batch discounts | Tests provider-specific discount behaviour |

Total: 6 tests.

#### Example hand calculation

Given:

- Requests per month: 1,000
- Input tokens per request: 1,000
- Output tokens per request: 500
- Input price: $2 per million tokens
- Output price: $10 per million tokens

Input cost:

1,000 × 1,000 × 2 / 1,000,000 = $2

Output cost:

1,000 × 500 × 10 / 1,000,000 = $5

Expected monthly cost:

$2 + $5 = $7

The automated test verifies this expected result.

### 3.3 Quality-Aware Model Downgrade

File: `tests/engine.downgrade.test.ts`

| Test | Purpose |
|---|---|
| Never leaves Tier 1 when the user must stay frontier | Protects frontier-quality requirements |
| Picks the cheapest Tier 1–2 model for good enough | Verifies quality-constrained cost optimisation |
| Picks the cheapest model overall for cheapest that works | Tests cost-first model selection |
| Never recommends a more expensive model than the current one | Prevents model replacement from increasing baseline expenditure |

Total: 4 tests.

### 3.4 Model Ranking

File: `tests/engine.ranking.test.ts`

| Test | Purpose |
|---|---|
| Returns no more than three options in cost order | Verifies the maximum number and ordering of recommendations |
| Excludes models below the frontier requirement | Ensures ranked recommendations satisfy required quality |
| Returns fewer than three when fewer are available | Prevents artificial or unsuitable recommendations |

Total: 3 tests.

### 3.5 Optimisation Waterfall

File: `tests/engine.waterfall.test.ts`

| Test | Purpose |
|---|---|
| Savings sum exactly to current cost minus final cost | Verifies that savings are not double-counted |
| Every step starts where the previous one ended | Ensures the optimisations operate sequentially |
| No lever increases cost and final cost is never negative | Maintains valid and non-negative cost estimates |
| Throws a clear error for an unknown model ID | Handles invalid model references |
| Routing saves zero when quality is frontier | Protects workloads requiring frontier quality |
| Committed discount equals exactly 20% of the cost before it | Verifies the committed-use discount calculation |
| Routing is skipped when no small model exists | Prevents invalid routing recommendations |

Total: 7 tests.

#### Double-counting prevention

The waterfall tests verify the following invariant:

Total savings = Current cost - Final optimised cost

They also verify that each optimisation step begins with the
cost remaining after the previous step.

This prevents multiple optimisation levers from independently
claiming savings against the same original expenditure.

### 3.6 Report Aggregation

File: `tests/engine.report.test.ts`

| Test | Purpose |
|---|---|
| Total savings equals current minus optimised spend | Verifies consistency of aggregated report totals |

Total: 1 test.

### 3.7 AI Intake Validation

File: `tests/intake.test.ts`

| Test | Purpose |
|---|---|
| Accepts valid JSON | Verifies successful parsing of valid LLM output |
| Accepts fenced JSON | Handles JSON wrapped in Markdown code fences |
| Drops unknown model IDs | Prevents unsupported models from entering the calculator |
| Rejects out-of-range values | Ensures generated inputs satisfy workload constraints |
| Returns failure for non-JSON responses | Prevents malformed AI responses from crashing the application |
| Fails when all model IDs are unknown | Ensures the manual fallback is available when no valid workload remains |

Total: 6 tests.

These tests treat LLM responses as untrusted data.

AI output must pass parsing and schema validation before it
can populate the workload calculator.

### 3.8 Sanity Test

File: `tests/sanity.test.ts`

| Test | Purpose |
|---|---|
| Runs the test suite | Confirms that the test environment is configured correctly |

Total: 1 test.

## 4. Test Fixtures

File: `tests/helpers.ts`

Shared helper functions provide controlled model and workload
fixtures for automated tests.

- `makeModel()` creates model pricing objects.
- `makeLine()` creates workload inputs.

Individual tests can override selected properties to evaluate
specific scenarios.

Using controlled fixtures makes cost-engine tests reproducible
and independent of changes in live provider pricing.

This file is a test utility and does not count as a separate
test suite.

## 5. Running the Tests

Install dependencies:

```bash
npm ci
```

Run all automated tests:

```bash
npm test
```

Run all tests with detailed output:

```bash
npm test -- --reporter=verbose
```

Run a particular test file:

```bash
npx vitest run tests/engine.cost.test.ts
```

Run waterfall tests:

```bash
npx vitest run tests/engine.waterfall.test.ts
```

Run AI validation tests:

```bash
npx vitest run tests/intake.test.ts
```

Perform all project validation checks:

```bash
npm run lint
npm run typecheck
npm test
npm run build
```

## 6. Continuous Integration

GitHub Actions provides automated validation on pushes to the
main branch.

The workflow configuration is located at:

`.github/workflows/ci.yml`

Automated checks include linting, TypeScript validation, testing,
and project building.

This helps identify regressions before the deployed application
is used by visitors.

## 7. Manual Testing

Manual checks complement automated tests for functionality
that depends on a browser or external services.

Areas tested during development include:

- Landing page and calculator navigation
- Manual workload input and results generation
- AI-assisted intake
- Rate-limit behaviour
- Model recommendation display
- Meterline CTA visibility
- Report-sharing functionality
- Mobile Lighthouse auditing

During local abuse-protection testing, the daily call limit
was reduced to two. The third request was blocked successfully.

Production transactional email delivery was not confirmed
during final testing and remains a known issue.

Automated tests do not prove successful operation of every
external service integration.

## 8. Assignment Requirement Verification

| Requirement | Implemented | Status |
|---|---|---|
| At least 8 automated tests | 45 tests | Met |
| At least 5 cost-engine tests | 21 engine tests | Met |
| Prevention of double-counting | Waterfall consistency tests | Met |
| At least 2 LLM validation tests | 6 intake validation tests | Met |
| Automated test execution | Vitest and GitHub Actions | Met |

## 9. Known Testing Limitations

- Unit tests do not guarantee live API availability.
- Provider pricing accuracy requires independent source verification.
- Benchmark quality does not guarantee equivalent real-world outputs.
- Full browser-based end-to-end tests are not included.
- Production email deliverability requires further verification.
- The system has not been load-tested at 10,000 reports per day.
- Vitest emits a configuration compatibility warning regarding
  Vite's future native configuration loader. This did not cause
  any test failures.

## Conclusion

The latest local test execution successfully passed all 45 automated
tests across eight test files.

The suite prioritises calculation correctness, quality constraints,
prevention of double-counting, and safe handling of AI-generated data.