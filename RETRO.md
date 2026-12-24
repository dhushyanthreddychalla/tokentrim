# TokenTrim — Development Retrospective

## 1. What was the hardest bug you encountered, and how did you find and solve it?

One of the most challenging bugs occurred while implementing the
quality-aware model downgrade engine.

I had previously refactored the model catalogue to separate raw
benchmark scores from computed quality tiers. During subsequent
engine development, the downgrade module attempted to import a
function named `tierFor` from the tiers module, although that
function was not exported.

Initially, GitHub Actions failed during the TypeScript checking
stage. The workflow displayed a TS2305 error stating that the module
had no exported member named `tierFor`.

The confusing part was that local testing had passed after corrections,
while GitHub Actions continued showing a failure. Checking the Git
status revealed that `src/lib/engine/downgrade.ts` contained changes
that had not yet been committed.

This helped me understand the difference between the local working
directory and the committed repository state used by continuous
integration.

I corrected the function import, verified the relevant type definitions,
ran the local type checker and tests, and committed the corrected file.
The subsequent GitHub Actions workflow passed.

The experience taught me that successful local tests are insufficient
if the changes responsible for that success have not been committed.

I also encountered a Next.js compatibility error during AI intake
development because an explicitly declared runtime configuration
was incompatible with the enabled Cache Components feature.
Removing the unsupported configuration resolved that build issue.

These problems improved my debugging process. I now inspect the exact
error, identify the affected module, verify the committed changes,
and run linting, type checking, tests, and the production build before
pushing important changes.

## 2. Describe a decision you reversed during the week. What changed your mind?

An important decision I reversed involved the representation of
model quality.

My initial model catalogue stored normalised benchmark values
inside a property called `tiers`.

For example, a model could have a chat value of 0.952 and a code
generation value of 0.976. Although these numbers represented
normalised benchmark scores, the property name implied that they
were actual quality classifications.

This created an uncomfortable architectural ambiguity because
a benchmark score and a quality tier represent different concepts.

A benchmark score is an input measurement, while a tier is a
classification derived from that measurement.

I changed the model structure to use a `scores` property instead.
I also introduced task-specific score source URLs so that chat
and coding measurements could be traced independently.

The numerical tier classification was moved into a dedicated
function with explicit relative-performance thresholds.

The final approach classifies models within 3% of the best
task-specific score as Tier 1, within 10% as Tier 2, and the
remaining models as Tier 3.

When reliable benchmark data is unavailable, the implementation
uses a model-size baseline and identifies that limitation in
the results interface.

This decision improved maintainability because the threshold
logic now exists in one place. It also allowed me to write
17 automated tests covering threshold boundaries, missing
scores, invalid values, and task-specific score selection.

The change introduced additional refactoring and temporarily
caused a function import mismatch elsewhere in the engine.
However, the resulting design was easier to explain, validate,
and extend.

I learned that naming and data representation are architectural
decisions, not merely stylistic preferences.

## 3. How did your AI intake prompt evolve? Give an example of a failure and explain how you fixed it.

The purpose of the AI intake feature was to reduce the difficulty
of manually entering LLM workload information.

I used Gemini to convert a natural-language description into
structured workload lines rather than asking the model to
calculate costs or independently recommend alternative providers.

The intake design evolved towards more explicit output constraints.
The application expects structured fields that correspond to
the workload schema, including model identifiers, monthly
requests, token counts, task type, quality requirements, and
caching and batching percentages.

A significant issue is that language models can return values
that appear reasonable while still being incompatible with the
application's model catalogue or validation rules.

For example, the following is an illustrative regression scenario:

"Use GPT-4-class models for approximately 40,000 support chats
per month, with a long repeated system prompt."

This description is ambiguous because it does not identify
a specific catalogue model or provide exact token counts.

An extracted response could contain an unsupported model identifier,
missing values, or percentages outside the accepted range.

I addressed these risks through structured output instructions,
a known model catalogue, JSON parsing, and Zod schema validation.

The parser can accept valid JSON and JSON wrapped inside Markdown
code fences. It drops unknown model identifiers and rejects
invalid workload values.

When no valid workload remains, or when the response cannot be
parsed, the application returns a failure and preserves the
manual calculator.

The extracted values are shown to the user for confirmation
before cost calculation.

I did not preserve the exact natural-language input that caused
the earliest unsuccessful extraction. The example above is
therefore a representative regression scenario, not a claim
that it was the original failure.

The complete prompt and validation approach are documented
in PROMPTS.md.

This experience reinforced that prompt instructions alone
are not a replacement for deterministic validation.

## 4. How did you use AI coding tools? What did you not trust AI with, and when was it wrong?

I used ChatGPT and Claude as development assistants throughout
the project. These tools helped me understand requirements,
explore implementation approaches, generate code examples,
debug errors, design tests, and prepare documentation.

I integrated the suggested implementations incrementally and
verified them through local execution, automated testing,
TypeScript checking, and GitHub Actions rather than treating
generated code as automatically correct.

It helped me understand the assignment requirements, establish
the project structure, generate implementation examples, resolve
TypeScript errors, design test cases, and organise the required
engineering and entrepreneurial documentation.

Instead of generating the entire application in one operation,
I worked through the project incrementally. I integrated features,
ran local tests, inspected errors, and pushed individual changes
to GitHub.

One example where AI-assisted implementation guidance required
correction was the use of an explicit runtime declaration in
the Next.js AI intake route.

The suggested configuration was incompatible with the project's
enabled Cache Components feature. When I tested the AI extraction
button, Next.js produced a build error.

I inspected the error, removed the incompatible declaration,
and verified that the intake functionality could run again.

Another lesson involved model pricing and benchmark information.
An AI-generated pricing catalogue should not automatically be
treated as authoritative because model names, pricing tiers,
caching charges, and benchmark rankings change frequently.

I used provider pricing references and benchmark source URLs
as the basis for documenting the catalogue. Where comparable
benchmark information was unavailable, I preferred explicit
fallback assumptions over invented precise scores.

I also avoided using generative AI for financial calculations
inside the application. Monthly expenditure, model selection,
and optimisation savings are computed using deterministic
TypeScript functions.

Automated testing provided additional verification instead of
relying only on generated explanations.

AI also assisted with drafting documentation, but the customer
conversations were based on actual LinkedIn discussions rather
than fabricated interviews.

The project taught me that AI tools are most valuable when
combined with independent testing, source verification,
and clear ownership of implementation decisions.

## 5. Rate yourself on discipline, code quality, design sense, problem-solving, and product thinking.

### Self-Assessment

| Category | Rating |
|---|---:|
| Discipline | 7/10 |
| Code quality | 8/10 |
| Design sense | 7/10 |
| Problem-solving | 8/10 |
| Product thinking | 8/10 |

### Reasoning

- **Discipline — 7/10:** I maintained incremental Git commits and
  worked across multiple development days, but deployment,
  outreach, and some documentation tasks took longer than planned,
  resulting in additional pressure near the submission deadline.

- **Code quality — 8/10:** I separated typed data, validation,
  calculation logic, and user interface components and achieved
  45 passing automated tests, although external integration
  coverage and several modelling assumptions still need improvement.

- **Design sense — 7/10:** I developed a clear landing page,
  accessible workload inputs, and an understandable results
  dashboard, while recognising that further refinement could
  improve visual consistency and mobile presentation.

- **Problem-solving — 8/10:** I resolved dependency conflicts,
  Git authentication issues, TypeScript failures, serverless
  integration challenges, and AI intake configuration errors,
  although transactional email delivery remains unresolved.

- **Product thinking — 8/10:** I considered quality requirements,
  transparent savings assumptions, manual fallback, privacy,
  honest low-savings assessments, and high-intent lead generation,
  while using customer feedback to identify future product
  opportunities and gaps in the current target market.

## Overall Reflection

The most valuable lesson from this project is that building
a useful product requires more than implementing a list of features.

The application must provide trustworthy results, recover from
external service failures, explain its assumptions, and address
a meaningful customer problem.

Given more time, I would prioritise verified transactional email
delivery, stronger production abuse protection, more targeted
customer interviews, versioned pricing data, and live workload
comparison.

I would also complete customer discovery earlier in the
development process rather than relying primarily on assumptions
during the initial implementation.

The project improved my understanding of full-stack development,
TypeScript, testing, continuous integration, serverless deployment,
AI validation, and product-oriented engineering decisions.