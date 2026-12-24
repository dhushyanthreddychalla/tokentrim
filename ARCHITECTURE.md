# TokenTrim — System Architecture

## 1. Architecture Overview

TokenTrim is a full-stack, serverless LLM cost optimisation application
built using Next.js and TypeScript.

The architecture separates user interaction, AI-based workload extraction,
deterministic cost calculation, model pricing data, persistent storage,
and external service integrations.

Artificial intelligence is used only where it provides clear value:
converting natural-language workload descriptions into structured data.
All cost estimates and model recommendations are calculated using
deterministic logic.

## 2. System Architecture Diagram

```mermaid
flowchart TD
    U[Visitor] --> LP[Landing Page]
    LP --> WF[Workload Calculator]

    WF --> MAN[Manual Workload Input]
    WF --> AI[Plain-English Input]

    AI --> API[Next.js Intake API]
    API --> LIMIT[Input Validation and Usage Protection]
    LIMIT --> REDIS[Upstash Redis]
    LIMIT --> GEMINI[Google Gemini API]
    GEMINI --> PARSER[JSON Parsing and Zod Validation]

    PARSER --> REVIEW[Editable Workload Form]
    PARSER -->|Failure| MAN
    LIMIT -->|Limit exceeded| MAN
    MAN --> REVIEW

    REVIEW <--> LOCAL[Browser Local Storage]
    REVIEW --> CONFIRM[User Confirms Workload]

    CONFIRM --> ENGINE[Deterministic Cost Engine]
    CATALOGUE[Model Pricing and Benchmark Catalogue] --> ENGINE

    ENGINE --> REPORT[Report Builder]
    REPORT --> RESULTS[Optimisation Dashboard]

    RESULTS --> CTA[Meterline CTA]
    RESULTS --> SHARE[Report Sharing]
    RESULTS --> LEAD[Optional Lead Capture]

    SHARE --> SERVER[Server-side Report Storage]
    LEAD --> SERVER
    SERVER --> DB[(Supabase Database)]
    LEAD --> EMAIL[Resend Email Integration]

    DB --> PUBLIC[Public Report Page]
    CATALOGUE --> PUBLIC
    PUBLIC --> OG[Dynamic Open Graph Image]
```

## 3. Technology Choices

| Technology | Reason for choosing it |
|---|---|
| Next.js | Supports React pages, server-side API routes, dynamic report URLs, metadata, and Open Graph image generation in one application |
| TypeScript | Provides type safety for model pricing, workload inputs, quality tiers, and calculation results |
| React | Supports interactive multi-line forms and reusable results components |
| Tailwind CSS | Enables responsive layouts without introducing a large UI framework |
| Zod | Validates untrusted user input and LLM-generated structured data at runtime |
| Gemini API | Provides natural-language understanding and structured workload extraction |
| Supabase | Provides managed PostgreSQL storage without maintaining a separate database server |
| Upstash Redis | Supports persistent rate-limit counters across serverless instances |
| Resend | Provides transactional email integration without managing an SMTP server |
| Vitest | Supports fast unit testing of the deterministic calculation engine |
| GitHub Actions | Automates linting, type checking, and testing |
| Vercel | Provides managed deployment and integration with Next.js |

I chose an integrated Next.js application instead of maintaining separate
frontend and backend repositories.

For a six-day MVP, this reduced deployment complexity and allowed me to
reuse TypeScript types and calculation logic across client and server
components.

The trade-off is increased dependence on the Next.js ecosystem and
the hosting platform's serverless execution model.

## 4. Main Application Layers

### 4.1 Presentation Layer

The presentation layer includes:

- Landing page
- Workload calculator
- Multi-line workload form
- AI-assisted intake interface
- Results dashboard
- Lead capture form
- Public report page

React components manage user interactions, while browser local storage
preserves workload inputs across page reloads.

The calculator does not require authentication.

### 4.2 Model Data Layer

The model catalogue is maintained in:

`src/lib/data/models.ts`

Each model contains information such as:

- Model identifier and provider
- Model size classification
- Input and output token prices
- Cache read and write prices
- Batch discount
- Benchmark scores
- Pricing and benchmark source URLs

The model catalogue is separated from the calculation engine so that
pricing updates do not require rewriting calculation logic.

Quality tiers are computed from available benchmark scores.

Missing benchmark data uses an explicitly identified model-size
fallback rather than fabricated benchmark values.

The sources and methodology are documented in `PRICING_SOURCES.md`
and `MODEL_TIERS.md`.

### 4.3 Domain and Calculation Layer

The calculation engine is located in:

`src/lib/engine/`

| Module | Responsibility |
|---|---|
| `cost.ts` | Calculates monthly expenditure, caching costs, and batch-adjusted costs |
| `downgrade.ts` | Selects suitable lower-cost models based on task quality requirements |
| `tiers.ts` | Converts benchmark scores into quality tiers |
| `waterfall.ts` | Applies optimisation strategies sequentially |
| `report.ts` | Aggregates workload results and savings contributions |
| `types.ts` | Defines engine-specific input and output types |

The engine is deliberately implemented independently of the UI and AI API.

This allows calculation functions to be unit-tested without requiring
a browser, database connection, or external LLM call.

### 4.4 External Integration Layer

External services are responsible for:

- Gemini: natural-language workload extraction
- Upstash Redis: persistent usage counters
- Supabase: reports and lead information
- Resend: transactional report email delivery

Secret credentials remain on the server.

The calculation engine does not depend on successful AI or email calls.

## 5. End-to-End Data Flow

### Step 1: Workload Input

A visitor opens the calculator and either manually enters workload
information or provides a plain-English description.

The structured workload includes:

- Current model
- Monthly request volume
- Average input tokens
- Average output tokens
- Task type
- Quality requirement
- Repeated-prefix share
- Batchable request share

The manual form supports up to 10 workload lines.

### Step 2: AI-Assisted Extraction

When AI intake is selected, the workload description is sent to:

`src/app/api/intake/route.ts`

The endpoint checks the input and applicable usage limits before
calling the Gemini API.

Gemini extracts the workload description into structured JSON.

The response is parsed and validated using Zod. Unknown model identifiers
and invalid workload values are not accepted as valid calculator data.

On failure, the application displays a fallback message and allows
manual input.

### Step 3: User Review and Confirmation

The extracted workload information is displayed in the editable form.

Users can review inferred values, correct token counts, and adjust
quality requirements.

Cost calculation begins only after the user confirms the workload
by selecting the calculation action.

This prevents uncertain LLM-generated assumptions from being treated
as confirmed financial inputs.

### Step 4: Deterministic Cost Calculation

The engine calculates the current monthly expenditure using the
selected model's published token prices.

The baseline formula is:

Monthly cost =
Requests per month ×
((Input tokens × Input price) + (Output tokens × Output price))
÷ 1,000,000

Prices are represented in USD per million tokens.

The engine uses the workload's task type and quality requirement
to identify suitable alternative models.

### Step 5: Optimisation Waterfall

The optimisation strategies are applied in the following order:

```mermaid
flowchart TD
    A[Current Monthly Cost]
    A --> B[Quality-aware Model Downgrade]
    B --> C[Prompt Caching]
    C --> D[Batch Processing]
    D --> E[Estimated Routing]
    E --> F[Hypothetical 20 Percent Committed Discount]
    F --> G[Optimised Monthly Cost]
```

#### Model downgrade

The engine identifies lower-cost alternatives while considering
the quality tier required for the workload.

#### Prompt caching

The repeated-prefix share is used to estimate caching savings.

The assumed cache hit rate is 90%.

Provider-specific cache read and write pricing is considered
where available.

#### Batch processing

The model's batch discount is applied to the proportion of
requests that can tolerate delayed processing.

Batch and caching discounts are assumed to stack where supported.
Groq batch requests do not receive an additional caching discount.

#### Estimated routing

A task-dependent share of simpler requests is estimated as suitable
for a cheaper small model.

Routing is skipped when the user requires frontier quality or when
a suitable small-model candidate is unavailable.

The routing estimate may involve another provider or a Tier 3 model.
It is a modelling assumption rather than a measured success rate.

#### Committed capacity

A hypothetical 20% discount is applied to the remaining cost.

This represents the committed-use opportunity described in the
fictional Meterline business model.

It is not a verified commercial offer.

### Why the order matters

Each lever operates on the cost remaining after the preceding lever.

Calculating all savings independently against the original expenditure
could count the same savings multiple times.

The sequential waterfall prevents this overlap and maintains the
following relationship:

Total savings = Current cost - Final optimised cost

The report builder aggregates these results across all workload lines.

## 6. Quality-Aware Recommendations

The application distinguishes between model size and task-specific quality.

Model size classifications are:

- Flagship
- Mid
- Small

Where benchmark scores are available, models are grouped into quality tiers
according to their relative performance for a task.

- Tier 1: within 3% of the best score
- Tier 2: within 10% of the best score, excluding Tier 1
- Tier 3: remaining models

When comparable benchmark scores are unavailable, the model-size
baseline is used:

- Flagship: Tier 1
- Mid: Tier 2
- Small: Tier 3

The fallback is identified in the results interface.

The recommendations are estimates of suitability, not guarantees
of equivalent real-world output quality.

Users should validate proposed model replacements using their own
representative prompts before switching production traffic.

## 7. Report Generation and Persistence

The report builder combines the results of individual workload lines
into a single optimisation report containing:

- Current monthly cost
- Optimised monthly cost
- Monthly savings
- Annual savings
- Per-workload recommendations
- Savings by optimisation lever

The report is generated using deterministic calculations.

There is no requirement to invoke an LLM to render the results.

### Database structure

Supabase provides persistent storage for shared reports and leads.

```mermaid
erDiagram
    REPORTS ||--o{ LEADS : associated_with

    REPORTS {
        uuid id PK
        jsonb lines
        timestamp created_at
    }

    LEADS {
        uuid id PK
        uuid report_id FK
        string email
        string company
        string role
        string spend_band
        timestamp created_at
    }
```

Reports store structured workload inputs.

The application recomputes the optimisation results when the report
is opened rather than storing duplicate calculated output.

This allows the same calculation engine to be reused across the
local results page and public report pages.

A limitation is that historical report estimates may change if model
prices or optimisation rules are updated.

## 8. Public Report Sharing

A saved report receives a unique identifier and a public URL:

```text
/r/[id]
```

The public report page retrieves the structured workload and
recomputes its results.

Personal lead information such as email and company name is not
required to display the public report.

Dynamic Open Graph images are generated from report information
to support social sharing.

Users are informed that anyone with the public report link can view
the saved workload and estimated savings.

## 9. Lead Capture and Transactional Email

Email collection occurs after users have viewed their optimisation results.

The lead form supports:

- Email address
- Optional company name
- Optional role
- Monthly LLM spending band
- Consent for storing the submitted information

The application stores lead information in Supabase and integrates
with Resend to send the report link.

The current production email delivery issue remains unresolved.
The lead capture and report-sharing features are implemented,
but successful transactional email delivery has not been confirmed.

Since Meterline is fictional, its call-to-action represents a
potential conversion opportunity rather than a real commercial service.

## 10. LLM Cost and Latency Protection

AI requests introduce variable costs, network latency, and the risk
of abuse.

The application reduces these risks through several controls.

### Input restriction

Plain-English descriptions are limited to 1,000 characters.

This reduces excessive request size and limits unnecessary processing.

The model catalogue and system prompt must also be included when
estimating the total input-token budget.

### Output restriction

The Gemini request uses a fixed maximum output-token limit.

This prevents unrestricted output generation.

### Persistent rate limiting

Per-IP usage counters are maintained using Upstash Redis.

Unlike an in-memory counter, Redis can share usage state across
multiple serverless function instances.

IP-based rate limiting provides a basic abuse-prevention layer,
although it cannot independently prevent distributed abuse.

### Daily spending protection

A daily usage counter restricts the total number of AI intake calls.

The daily budget calculation follows this formula:

Worst-case cost per call =
(Maximum input tokens × Input price +
 Maximum output tokens × Output price) / 1,000,000

Maximum daily calls =
floor(Safe daily budget / Worst-case cost per call)

The safe daily budget must remain below the assignment's
$5-per-day limit.

The estimate must include system instructions, model catalogue tokens,
user input, output tokens, and applicable reasoning-token charges.

The production hard-cap guarantee depends on accurate pricing,
bounded token usage, and atomic reservation of daily usage before
an external AI request is made.

During local testing, the daily call limit was reduced to two
requests, and the third request was blocked.

### Latency management

Only the optional AI intake operation requires an external LLM call.

Cost calculation and model recommendations are deterministic and
do not require network calls to model providers.

The AI request should have a bounded timeout, with invalid responses
and temporary service failures returning to the manual form.

### Graceful degradation

If AI intake is unavailable, rate-limited, or returns invalid data,
the visitor can continue using the manual calculator.

The tool's primary cost optimisation functionality therefore does
not depend on continuous LLM availability.

## 11. Security and Privacy

The architecture follows these principles:

- API keys and service-role credentials are kept server-side.
- Secrets are excluded from the GitHub repository.
- User-provided workload data is validated.
- LLM-generated output is treated as untrusted input.
- Email information is collected only after results are displayed.
- Public reports exclude personal lead information.
- Visitors are advised not to include confidential data or API keys
  in natural-language descriptions.
- Public report identifiers are used instead of embedding lead
  information in the URL.

For a production commercial launch, I would also strengthen abuse
protection on all writable endpoints, review database access policies,
and define data retention and deletion policies.

## 12. Scaling to 10,000 Reports per Day

At 10,000 reports per day, average traffic would be approximately:

10,000 / 86,400 = 0.116 reports per second

However, traffic from Product Hunt, social media, or newsletters
would likely arrive in bursts rather than at a uniform rate.

The deterministic calculation engine is computationally lightweight.
The primary scaling concerns are external API usage, database
connections, email delivery, and abuse protection.

### 12.1 Cache and version the model catalogue

Introduce a versioned pricing catalogue with a clear update process.

Store the catalogue version alongside saved reports so that
historical estimates remain reproducible.

Cache frequently accessed pricing information.

### 12.2 Optimise database access

Add indexes for commonly queried report and lead fields.

Use database connection pooling, pagination for administrative views,
and appropriate data retention policies.

Monitor query latency and storage growth.

### 12.3 Strengthen LLM spending protection

Keep AI intake optional.

Use atomic Redis operations to reserve the worst-case cost of a request
before calling the model.

Combine the application-level budget with provider-level spending limits
where available.

Monitor actual token consumption and reject additional AI requests
when the available daily budget is exhausted.

Manual calculations should remain available regardless of the AI budget.

### 12.4 Process transactional emails asynchronously

Move report email delivery to a background queue.

This prevents temporary email-service failures from delaying the
calculator or report-sharing experience.

Add bounded retries, idempotency keys, and delivery-status tracking.

### 12.5 Cache public reports and social preview images

Frequently accessed public reports and Open Graph images can be cached.

Cache keys should include the report identifier and pricing catalogue
version to prevent inconsistent or outdated calculations.

### 12.6 Add monitoring and observability

Track:

- AI intake latency
- Token usage and estimated daily cost
- Validation failure rates
- Rate-limit events
- Database errors
- Report generation latency
- Email delivery success rate
- Public report visits

Alerts should identify failures before they affect a large
number of visitors.

### 12.7 Improve abuse protection

Introduce stronger distributed abuse-prevention measures.

Apply rate limiting to lead submission, report creation, and AI intake.

Additional production protections could include bot detection,
duplicate submission prevention, and controlled request retries.

### 12.8 Maintain pricing and benchmark accuracy

Implement a scheduled pricing review process.

Changes to model pricing or benchmark methodology should be
versioned, reviewed, and covered by regression tests.

This is essential because the usefulness of TokenTrim depends on
the credibility of its recommendations.

## 13. Testing and Deployment

Vitest is used to test deterministic logic and LLM response validation.

The test suite covers cost calculations, quality tiers, downgrade
selection, waterfall consistency, routing, committed discounts,
report aggregation, and intake parsing.

GitHub Actions performs automated project checks.

Vercel deploys the application from the GitHub repository.

This workflow provides feedback when changes introduce type errors
or break existing tests.

## 14. Architectural Limitations

The current MVP has the following limitations:

- Pricing information is manually maintained.
- Some quality tiers depend on model-size estimates.
- Routing percentages are assumptions, not measured traffic behaviour.
- Benchmark scores do not guarantee production workload quality.
- Gemini cache-storage charges are excluded from cost calculations.
- Historical reports may change following pricing updates.
- The committed discount is hypothetical.
- Transactional email delivery requires further production verification.
- The architecture has not been load-tested at 10,000 reports per day.

These limitations are documented rather than hidden because trustworthy
cost estimation is central to the product.

## Conclusion

TokenTrim prioritises deterministic calculations, transparent assumptions,
testability, and graceful failure handling.

Its architecture uses an LLM only for optional workload extraction,
while the primary optimisation functionality remains independent of
external AI availability.

The current implementation provides a foundation that can be extended
with stronger observability, versioned pricing, asynchronous email delivery,
and production-grade abuse protection as usage grows.