# TokenTrim — LLM Cost Optimizer

TokenTrim is a free web application that helps developers, startup founders,
and engineering teams identify opportunities to reduce their LLM API expenditure.
It compares models across six providers and estimates potential savings through
quality-aware model replacement, prompt caching, batch processing, intelligent
routing, and committed-use discounts.

The application was developed as part of the Credex Web Development Intern
Assignment for Meterline, a fictional LLM infrastructure company.

## Live Deployment

- Application: https://tokentrim-sigma.vercel.app/
- GitHub: https://github.com/dhushyanthreddychalla/tokentrim
- Demo video: https://drive.google.com/file/d/14blKUTh7SLjPxceNSjYn6h_jkdAK9FT3/view?usp=sharing

No login is required to use the calculator.

## Problem Statement

Many teams continue using expensive flagship LLMs for tasks that could be handled
by smaller, cheaper models. They may also overlook provider-specific pricing
features such as prompt caching and batch processing.

Manually comparing pricing, benchmark performance, and alternative models across
multiple providers is time-consuming.

TokenTrim provides a single interface for estimating current expenditure,
discovering suitable alternatives, and understanding potential monthly and
annual savings.

## Features

### 1. Multi-line workload calculator

Users can add up to 10 workload lines with:

- Current model and provider
- Monthly request volume
- Average input and output tokens
- Task type
- Quality requirement
- Repeated-prefix percentage
- Batchable request percentage

Workload information persists locally across page reloads.

### 2. AI-assisted workload intake

Users can describe their LLM usage in plain English instead of manually
entering every field.

Google Gemini converts the description into structured workload data.
The response is validated using Zod before being displayed in the editable
calculator form.

Users can review inferred values before calculating costs.

If AI extraction fails, the manual calculator remains available.

### 3. Six-provider model catalogue

TokenTrim includes models from:

- OpenAI
- Anthropic
- Google Gemini
- DeepSeek
- Mistral
- Groq

The catalogue contains model pricing, cache pricing, batch discounts,
benchmark scores, source URLs, and model size classifications.

Quality tiers are computed from benchmark scores. Where comparable scores
are unavailable, model size is used as an explicitly labelled fallback.

### 4. Deterministic cost optimisation engine

The application estimates savings through five optimisation strategies:

1. Quality-aware model downgrade
2. Prompt caching
3. Batch processing
4. Routing easy requests to cheaper models
5. Hypothetical committed-use discount

The cost engine applies these strategies sequentially to prevent
double-counting savings.

No LLM is used for cost calculations or model recommendations.

### 5. Optimisation results dashboard

The results dashboard displays:

- Current monthly expenditure
- Optimised monthly expenditure
- Estimated monthly savings
- Estimated annual savings
- Per-workload recommendations
- Top three suitable model options
- Savings contribution from each optimisation strategy
- Calculation assumptions and limitations

High-savings users are presented with a Meterline call-to-action.
Low-savings workloads receive an honest assessment instead of
artificially inflated recommendations.

### 6. Report sharing and lead capture

Users can generate a unique public report link.

Reports are stored in Supabase, allowing the application to recompute
the results when a shared report is opened.

The application also includes optional email-based lead capture and
Resend integration for transactional report delivery.

Personal lead information, such as email and company name, is not
included in the public report.

Dynamic Open Graph images and social metadata support report sharing.

### 7. Abuse protection

The AI intake endpoint includes:

- Maximum input length of 1,000 characters
- Bounded LLM output
- Persistent rate limiting
- Daily request-based spending protection
- Manual fallback when AI intake is unavailable

Persistent counters are stored using Upstash Redis instead of
server-instance memory.

## Screenshots

### Landing page

![TokenTrim landing page](docs/screenshots/landing.png)

### Workload calculator

![TokenTrim workload calculator](docs/screenshots/calculator.png)

### Optimisation results dashboard

![TokenTrim optimisation results](docs/screenshots/results.png)

## Technology Stack

| Technology | Purpose |
|---|---|
| Next.js | Full-stack application and server-side API routes |
| React | Interactive user interface |
| TypeScript | Type safety and maintainability |
| Tailwind CSS | Responsive styling |
| Zod | Workload and AI response validation |
| Google Gemini API | Plain-English workload extraction |
| Supabase | Report and lead storage |
| Upstash Redis | Persistent rate limiting and daily counters |
| Resend | Transactional email integration |
| Vitest | Automated unit testing |
| ESLint | Static code analysis |
| GitHub Actions | Continuous integration |
| Vercel | Application deployment |
| Next.js OG | Dynamic social preview images |

## Quick Start

### Prerequisites

- Node.js compatible with the project's Next.js and Vitest versions
- npm
- Git

Node.js 22 LTS is recommended.

### 1. Clone the repository

```bash
git clone https://github.com/dhushyanthreddychalla/tokentrim.git
cd tokentrim
```

### 2. Install dependencies

```bash
npm ci
```

### 3. Configure environment variables

Create a `.env.local` file in the root directory.

The application uses environment variables for the following services:

| Environment variable | Purpose |
|---|---|
| `GEMINI_API_KEY` | Google Gemini API authentication |
| `UPSTASH_REDIS_REST_URL` | Upstash Redis connection URL |
| `UPSTASH_REDIS_REST_TOKEN` | Upstash Redis authentication |
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase project URL |
| `SUPABASE_SERVICE_ROLE_KEY` | Server-side database access |
| `RESEND_API_KEY` | Resend authentication |
| `RESEND_FROM_EMAIL` | Transactional email sender |

Configure any additional model, application URL, and rate-limit variables
referenced in the source code.

The Supabase project requires `reports` and `leads` tables.

API keys and server credentials must not be committed to GitHub or
exposed in the browser bundle.

The manual calculator remains usable when AI intake is unavailable.

### 4. Start the development server

```bash
npm run dev
```

Open http://localhost:3000 in your browser.

### 5. Run the production build

```bash
npm run build
npm start
```

## Deployment

TokenTrim is deployed on Vercel.

To deploy another instance:

1. Fork or clone the GitHub repository.
2. Import the repository into Vercel.
3. Configure the required environment variables.
4. Configure the Supabase database tables.
5. Configure Upstash Redis, Gemini, and Resend.
6. Deploy the application.
7. Verify calculator, report sharing, AI intake, and email functionality.

Redeploy after changing production environment variables.

## Cost Calculation Methodology

The baseline monthly cost is calculated as:

Current monthly cost =
Monthly requests ×
((Input tokens × Input price) + (Output tokens × Output price))
÷ 1,000,000

All token prices are expressed in USD per million tokens.

The optimisation waterfall follows this order:

```text
Current monthly cost
        |
        v
Quality-aware model downgrade
        |
        v
Prompt caching
        |
        v
Batch processing
        |
        v
Estimated routing
        |
        v
Hypothetical committed discount
        |
        v
Optimised monthly cost
```

Each optimisation lever calculates its savings against the cost remaining
after the previous lever.

Monthly savings equal current monthly cost minus optimised monthly cost.

Annual savings equal estimated monthly savings multiplied by 12.

## Decisions

### 1. Use AI for intake rather than cost calculation

I used an LLM to convert unstructured workload descriptions into structured
data, while keeping cost calculations and recommendations deterministic.

This introduces additional validation work but makes financial estimates
reproducible, explainable, and straightforward to test. It also reduces
unnecessary AI expenditure.

### 2. Use a sequential waterfall rather than independent savings estimates

Calculating every optimisation strategy against the original monthly
expenditure could double-count savings.

I chose a sequential waterfall so that each strategy operates on the
remaining cost. This makes the total savings easier to audit, although
the chosen application order influences each lever's contribution.

### 3. Separate benchmark scores from computed quality tiers

Instead of hardcoding quality tiers directly into the model catalogue,
I stored benchmark scores separately and implemented tier conversion
in a dedicated function.

This allows the threshold rules to be changed and tested independently.

Where reliable benchmark scores are unavailable, I use an explicitly
labelled model-size baseline rather than inventing precise scores.
The trade-off is that these fallback recommendations are less reliable.

### 4. Use persistent rate limiting rather than in-memory counters

Vercel serverless instances do not reliably share application memory.

I chose Upstash Redis for persistent rate-limit and daily usage counters.
This adds an external service dependency but makes abuse protection
more suitable for a serverless deployment.

If AI intake is unavailable, the manual calculator provides a fallback.

### 5. Store workload inputs rather than calculated report outputs

I chose to store structured workload inputs in Supabase and recompute
reports using the deterministic engine.

This avoids storing duplicate calculated information and allows shared
reports to reflect updated pricing data.

The trade-off is that an older shared report may produce different
estimates after the model catalogue or calculation rules change.

## Assumptions and Known Limitations

- The assumed cache hit rate is 90% for cacheable prefix tokens.
- Batch and caching discounts are assumed to stack where applicable.
- Groq batch requests are not assigned additional caching discounts.
- Routing percentages are estimates based on task complexity.
- Routing may recommend a smaller model from another provider.
- Committed usage assumes a hypothetical 20% discount.
- Meterline is fictional; committed-use savings are illustrative.
- Gemini hourly cache-storage charges are not included in the cost engine.
- Missing benchmark scores fall back to model size.
- Benchmark performance may not reflect every real-world workload.
- Model pricing is maintained manually and can become outdated.
- Recommendations do not guarantee equivalent output quality.
- Annual savings assume that monthly workload patterns remain constant.
- Production transactional email delivery remains an unresolved issue.
  Resend integration is implemented, but successful delivery was not
  confirmed during final production testing.

TokenTrim provides estimates for evaluating optimisation opportunities.
Users should validate recommendations on representative workloads before
switching models in production.

## Testing and Continuous Integration

Automated tests cover areas including:

- Baseline token cost calculations
- Prompt caching and batch pricing
- Quality-aware model downgrade selection
- Quality tier conversion
- Waterfall calculation and prevention of double-counting
- Routing and committed-use discount
- Report aggregation
- Validation of AI-generated workload data

Run the quality checks:

```bash
npm run lint
npm run typecheck
npm test
npm run build
```

GitHub Actions runs automated checks on pushes to the main branch.

CI configuration:

`.github/workflows/ci.yml`

See [TESTS.md](TESTS.md) for detailed test coverage.

## Lighthouse Audit

Mobile Lighthouse audit screenshots are available in:

[docs/lighthouse](docs/lighthouse/)

## Project Documentation

### Engineering

- [ARCHITECTURE.md](ARCHITECTURE.md) — System design and data flow
- [BUILD_LOG.md](BUILD_LOG.md) — Daily development progress
- [RETRO.md](RETRO.md) — Development retrospective
- [TESTS.md](TESTS.md) — Automated test coverage
- [PRICING_SOURCES.md](PRICING_SOURCES.md) — Official pricing references
- [MODEL_TIERS.md](MODEL_TIERS.md) — Benchmark sources and quality methodology
- [PROMPTS.md](PROMPTS.md) — AI intake prompts and validation

### Product and Business

- [GTM.md](GTM.md) — Go-to-market strategy
- [UNIT_ECONOMICS.md](UNIT_ECONOMICS.md) — Business viability and financial assumptions
- [CUSTOMER_CONVERSATIONS.md](CUSTOMER_CONVERSATIONS.md) — Customer discovery
- [LANDING_COPY.md](LANDING_COPY.md) — Landing page messaging
- [METRICS.md](METRICS.md) — Product success metrics

## Author

Dhushyanth Reddy Challa

GitHub: https://github.com/dhushyanthreddychalla

Developed for the Credex Web Development Intern Assignment — December 2026.