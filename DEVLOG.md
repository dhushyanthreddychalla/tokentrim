# TokenTrim — Development Log

This document records the daily development progress, engineering
decisions, challenges, lessons learned, and implementation milestones
of TokenTrim during the Credex Web Development Intern Assignment.

## Day 1 — 2026-12-18
**Hours worked:** 2.5
**Shipped today:** repo, Next.js scaffold, lint/typecheck/test setup, CI, typed pricing data, PRICING_SOURCES
**Learned:** TypeScript couldn't find vitest until it was installed in the project folder
**Stuck on:** did not finish MODEL_TIERS.md (ran out of time)
**Tomorrow:** finish tiers (about 1 hour), then build the cost engine and first tests


## Day 2 — 2026-12-19
**Hours worked:** 4
**Shipped today:** Vercel deploy with placeholder landing page; Gemini pricing and cache storage support; corrected Anthropic lineup (added Haiku) and documented that DeepSeek has no mid-tier model; separated benchmark scores from computed tiers (`toTier`, `getModelTier`) with 17 tier tests; MODEL_TIERS.md draft; cost engine (base cost, caching, batch, quality-aware downgrade, lever waterfall) with cost, downgrade and waterfall tests; CI green on main
**Learned:** Storing raw benchmark scores and computing tiers in one function keeps the threshold rule in a single place and easy to test. Applying levers as a waterfall (each lever measured against the cost left by the previous one) makes double-counting structurally impossible. I committed engine code that imported a function name (`tierFor`) that did not exist in my tiers module, which turned CI red twice. I also committed three engine test files that were empty, and only found out when `vitest` reported "No test suite found". I now run the full lint, typecheck and test check locally before every push.
**Stuck on:** Customer outreach is still not sent. Scores exist only for chat and code_generation, so the other four task types use the size baseline. Mistral Small 4 and Ministral 3B have no verified scores.
**Tomorrow:** routing and committed-discount levers with tests; scores for the remaining four task types; send outreach; start the workload form

### Assumptions (Day 2)
- Lever order: current cost → downgrade → caching → batch → routing → committed 20% discount. Each lever is measured against the cost left by the previous one, so savings can't overlap. Caching and batch are applied to the recommended model, not the replaced one. The 20% discount goes last because it applies to whatever spend remains.
- `CACHE_HIT_RATE = 0.9` for the cacheable prefix.
- Batch discount is assumed to stack with caching. To verify per provider.
- Tier thresholds: within 3% of the best score is Tier 1, within 10% is Tier 2, otherwise Tier 3. Missing scores fall back to flagship = 1, mid = 2, small = 3.
- Prices are USD per 1M tokens, taken from provider pricing pages on 2026-12-18 and 2026-12-19.


## Day 3 — 2026-12-20
**Hours worked:** 3 

**Shipped today:** Routing and committed-discount levers with unit tests; task-specific easy-share assumptions; Zod workload validation; localStorage persistence hook; landing page with calculator navigation; accessible multi-line workload form supporting up to 10 workloads; provider-grouped model dropdown; reusable `buildReport()` function with aggregated lever totals and unit test; optimisation results dashboard with monthly and annual savings, per-workload recommendations, CSS-based savings chart, size-baseline tier indicators and conditional Meterline messaging.

**Learned:** Separating the calculation engine from the UI makes the engine reusable and independently testable. Zod validation prevents invalid workload inputs from reaching the engine. Using a pure report builder allows the same calculation logic to be reused later for shareable reports. Encountered and resolved a runtime error caused by the missing return object in `useWorkload()`. Also learned that npm commands must be executed from the project directory containing `package.json`.

**Stuck on:** Benchmark scores for classification_extraction, summarisation, rag_qa and agentic are still pending implementation. DeepSeek peak pricing, Groq pricing corrections and provider-specific caching rules need updating. MODEL_TIERS.md and PRICING_SOURCES.md require further updates. The latest functional UI still needs deployment verification. Customer discovery conversations remain pending completion.

**Tomorrow:** Apply the researched pricing corrections and additional benchmark scores; fix Groq's non-stacking batch and cache discount calculation; update documentation; verify tests and CI; deploy the updated application; complete customer conversations.

### Assumptions and Decisions (Day 3)

| Task Type | Easy Request Share | Reason |
|---|---:|---|
| Chat | 40% | Routine questions may not require flagship models. |
| Classification and extraction | 70% | Many structured tasks follow predictable patterns. |
| Summarisation | 50% | Simple documents may be summarised by smaller models. |
| Code generation | 20% | Boilerplate code may not require advanced reasoning. |
| RAG Q&A | 30% | Direct answers from retrieved documents may be simpler. |
| Agentic | 10% | Multi-step workflows are sensitive to reasoning failures. |

- Routing is disabled for frontier-quality workloads.
- Routing is skipped when no cheaper small model is available.
- Routing may select a Tier 3 model from a different provider.
- Easy-request shares are modelling assumptions, not experimentally validated statistics.
- A hypothetical committed-usage discount of 20% is applied last to prevent double-counting.
- Browser localStorage is used for MVP persistence instead of a database.
- Workloads are limited to a maximum of 10 lines.
- Estimated monthly savings below $50 display a low-savings message.
- Estimated monthly savings above $1,000 display a Meterline call-to-action.

### Known Limitations (Day 3)

- Gemini hourly cache storage charges are not included in the cost engine.
- Routing does not classify individual requests or guarantee equivalent output quality.
- Batch and caching discounts are currently assumed to stack, although research confirmed that Groq does not support this combination. A correction is pending.
- The committed-usage discount is hypothetical rather than a universal provider discount.
- Missing benchmark scores continue to use the model size baseline.

## Day 4 — 2026-12-21
**Hours worked:** 2
**Shipped today:** Verified workload form and results
dashboard on GitHub; corrected model pricing and
caching assumptions; verified local tests.
**Learned:** Provider-specific pricing and benchmark
accuracy are important for reliable savings estimates.
**Stuck on:** AI intake integration and spending
safeguards postponed due to time constraints.
**Tomorrow:** Complete AI intake route, schema
validation, fallback, rate limiting, input limits,
daily spending cap and customer outreach.


## Day 5 — 2026-12-22 to 2026-12-23

**Working time:** 11 PM – 1 AM
**Hours worked:** 2

**Shipped today:** Implemented Gemini-powered AI intake,
server-side API route, JSON parsing with Zod validation,
unknown model filtering, manual form fallback, workload
preview, editable extracted values and inferred-field
indicators. Added six AI intake validation tests.
All 7 test files and 42 individual tests passed.
Successfully verified AI extraction locally.

**Learned:** Switched from Groq to Gemini after facing
access difficulties. Learned how to securely configure
API keys using environment variables, validate LLM
responses before using them, and separate AI extraction
from deterministic cost calculations. Encountered a
Next.js Cache Components compatibility error with the
explicit runtime declaration and resolved it by removing
that declaration.

**Stuck on:** Rate limiting, daily spending protection,
Supabase storage, lead capture and shareable reports
remain pending. Production AI intake is intentionally
disabled until abuse protection is implemented.

**Tomorrow:** Implement Upstash Redis rate limiting,
daily spending cap, Supabase storage, lead capture,
Resend integration, shareable report URLs and OG images.

### Assumptions and Decisions (Day 5)

- Gemini 3.5 Flash-Lite is used for AI workload extraction.
- User descriptions are limited to 1000 characters.
- AI output is limited to 4096 tokens.
- AI responses are validated using the existing Zod
  workload schema.
- Unknown model IDs are excluded.
- Missing cacheable and batchable shares default to zero.
- Missing quality requirements default to frontier.
- Users review extracted values before calculating.
- Failed AI extraction falls back to the manual form.
- API keys are stored in .env.local and excluded from Git.
- AI intake is restricted to local development until
  spending safeguards are implemented.

  ## Day 6 — 2026-12-23

**Hours worked:** 6

**Shipped today:** Added the top three quality-aware
model recommendations per workload. Implemented persistent
rate limiting and daily AI spending protection using
Upstash Redis. Successfully tested the daily limit of two
requests and confirmed the third request was blocked.
Created Supabase reports and leads tables, implemented
report storage, shareable report URLs, reusable results
dashboard, optional lead capture, Resend email integration
and dynamic Open Graph images with Twitter card metadata.
GitHub CI passed through the lead capture implementation.

**Learned:** Serverless applications require persistent,
shared counters for reliable rate limiting. Supabase
allows workload reports and private lead information to
be stored separately. Reusing the same report component
for local and shared results reduces code duplication.
Learned how to generate dynamic social preview images
using Next.js and next/og.

**Stuck on:** Final production verification, remaining
business and architecture documentation, customer
conversation documentation, Lighthouse checks and demo
video are pending.

**Tomorrow:** Finalise the landing page and CTA, complete
all required documentation, verify production features,
record the demo video and submit before the deadline.

### Assumptions and Decisions (Day 6)

- AI intake is limited to 5 attempts per IP per UTC hour.
- The global daily AI intake allowance is 50 attempts.
- Estimated daily Gemini generation cost is approximately
  $0.64 at the configured token allowances.
- Failed AI requests count towards the daily allowance.
- Redis failure triggers manual fallback.
- Reports store validated workload lines rather than
  calculated results.
- Shared reports are recomputed using the pricing catalogue.
- Lead data is stored separately and is not exposed publicly.
- No login or email is required to calculate savings.
- Email collection is optional and appears after results.
- Report links remain available if email delivery fails.
- OG images display estimated monthly and annual savings.
- API keys and database credentials remain server-side.



## Final Submission Day — 2026-12-24

**Hours worked:** 5

**Shipped today:** Completed landing page metadata and Meterline CTA;
conducted mobile Lighthouse audits and saved screenshot evidence;
completed README.md, ARCHITECTURE.md, TESTS.md, GTM.md,
UNIT_ECONOMICS.md, CUSTOMER_CONVERSATIONS.md, LANDING_COPY.md,
METRICS.md, and RETRO.md. Verified that all 45 automated tests
across eight test files passed successfully.
Recorded and uploaded the TokenTrim application demonstration
video and added its publicly accessible link to README.md.

**Learned:** Building a complete product requires more than working
application code. Transparent assumptions, customer discovery,
distribution planning, financial modelling, documentation, and
production verification are equally important. Customer conversations
highlighted that developers prioritise accuracy, response latency,
and workload-specific testing alongside cost reduction.

**Stuck on:** Production transactional email delivery could not be
confirmed. Customer discovery was conducted through LinkedIn
messages rather than verified timed interviews. Two participants
primarily used subscriptions or local inference, which limited
their relevance to the target pay-per-token customer segment.

**Tomorrow:** No additional assignment development planned after
submission. Future improvements would include verified transactional
email delivery, measured model comparison, versioned pricing data,
stronger abuse protection, and additional interviews with
high-spending API customers.