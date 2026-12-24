# TokenTrim — Customer Conversations

## Research Objective

The objective of this customer discovery research was to understand
how developers and startup founders manage LLM expenditure, what
prevents them from switching models, and what evidence would make
them trust cost optimisation recommendations.

Three participants were contacted through LinkedIn direct messages.
They represent different approaches to LLM usage: fixed subscriptions,
pay-per-token APIs, and locally hosted open-source models.

For privacy reasons, only participants' first names are included,
and company names have been omitted.

These conversations were text-based. Exact conversation durations
were not recorded, and not all participants were confirmed
pay-per-token API customers.

---

## Conversation 1 — Aswinjay

**Name:** Aswinjay

**Role:** CEO and Co-Founder

**Company stage:** Bootstrapped technology company

**Channel:** LinkedIn DM

**Monthly LLM expenditure:** Approximately $19–$20 through fixed
subscriptions; $0 in per-token API bills.

### Discussion Summary

Aswinjay primarily uses free open-source models, including Qwen,
DeepSeek, Kimi, and GLM, alongside fixed-price subscriptions for
ElevenLabs and OpenCode Go Basic.

Since his company does not pay per token, prompt caching and batch
processing do not directly reduce its current subscription costs.

His primary difficulties are rate limits, inconsistent quality in
Tamil and other Indian languages, and uncertainty about which model
is most suitable for a particular task.

### Direct Quotes

> "We have no per-token API bills, only fixed subscriptions (ElevenLabs and OpenCode Go Basic), roughly 10 $ plus 800 rs per month in total."

> "We don't use prompt caching or batching, because a flat subscription doesn't need them."

> "The remaining pain points are rate limits, uneven quality in Tamil and other Indian languages, and not knowing which model is best for which task."

> "What would earn trust: A side-by-side test on my own real prompts, not generic benchmarks... No need to upload private customer data."

### Most Surprising Insight

Not every organisation using LLMs experiences a token-cost problem.
For subscription-based users, multilingual performance, model
suitability, and rate limits can be more important than token prices.

### Product Implications

This feedback supports TokenTrim's honest low-savings assessment
and highlights the importance of explaining which spending models
the calculator supports.

Potential future improvements include multilingual model evaluation,
subscription pricing comparisons, and private workload-specific
model testing.

These extensions are outside the current MVP scope.

---

## Conversation 2 — Ashok

**Name:** Ashok

**Role:** AI Developer

**Company stage:** Not disclosed

**Channel:** LinkedIn DM

**Monthly LLM expenditure:** Variable, depending on project
requirements and API usage. Exact expenditure was not disclosed.

### Discussion Summary

Ashok develops AI chatbots, retrieval-augmented generation
applications, and AI agents.

His experience includes OpenAI models such as GPT-4o-mini,
LangChain, and RAG pipelines.

Although he uses pay-per-token APIs, he has not extensively
compared model costs across providers. He expressed interest
in discovering more cost-effective alternatives.

However, he would not select a cheaper model based solely on
published pricing. He would first evaluate accuracy, latency,
and actual API costs using representative project data.

### Direct Quotes

> "I'm currently working as an AI Developer, mainly focusing on AI chatbots, RAG applications, and AI agents. My API spending depends on project requirements and usage."

> "I've worked with OpenAI models, including GPT-4o-mini, along with LangChain and RAG pipelines."

> "I haven't done extensive model cost comparisons yet, but I'm interested in exploring more cost-effective models."

> "I would prefer testing different models with real project data and comparing their accuracy, response time, and API costs before choosing a cheaper option."

### Most Surprising Insight

Even developers experienced with LLM frameworks may not have
systematically evaluated alternative models or API pricing.

The challenge is determining whether a less expensive model
can satisfy existing production requirements.

### Product Implications

This conversation supports TokenTrim's quality-aware model
recommendations, task categories, and top-three model comparison.

A future improvement would be a controlled evaluation feature
that compares response accuracy, latency, and actual request costs
using representative prompts.

Ashok represents the closest match to TokenTrim's primary
pay-per-token API customer segment.

---

## Conversation 3 — Akhilesh

**Name:** Akhilesh

**Role:** Founder and CTO

**Company stage:** Early-stage technology startup

**Channel:** LinkedIn DM

**Monthly LLM expenditure:** Not disclosed. The company prioritises
local inference rather than relying heavily on paid APIs.

### Discussion Summary

Akhilesh's team primarily experiments with open-source models,
including Qwen.

The team has also developed its own inference engine,
gecko.cpp, to gain greater control over local model execution.

Rather than selecting models purely on price, he emphasised
finding a balance between cost, performance, and accuracy.

His approach demonstrates that locally hosted inference can be
an alternative to purchasing external LLM API capacity.

### Direct Quotes

> "We're still at an early stage. We're more focused on running models locally rather than relying heavily on paid APIs, so I'd rather not put an exact number on our monthly API spend."

> "We mainly experiment with open-source models like Qwen. We've also recently built our own inference engine, gecko.cpp, to have more control over how models run locally."

> "Yes, but I think it's more about finding the right balance between cost, performance and accuracy rather than just switching to the cheapest model available. That's also one of the reasons we're exploring local inference."

> "I'd probably want to test it on my own workload first. Actual cost savings, response quality and latency comparisons would be more convincing to me than theoretical numbers."

### Most Surprising Insight

Switching between hosted API providers is not the only way to
control LLM expenditure. Some technical founders choose local
inference to gain greater infrastructure control.

### Product Implications

This feedback supports TokenTrim's distinction between model
price and task-specific quality.

It also identifies a limitation: the current calculator does
not account for self-hosted inference expenditure.

A future version could compare hosted APIs with local inference
by considering hardware, electricity, maintenance, and
operational costs.

---

## Common Findings

### 1. Quality Matters as Much as Price

All three participants highlighted the importance of model
suitability and testing recommendations against actual workloads.

A cheaper model is not necessarily a better alternative if it
reduces accuracy, increases latency, or performs poorly on
important tasks.

This supports TokenTrim's quality-aware recommendation approach
rather than simply ranking models by price.

### 2. Real-World Testing Builds Trust

The participants preferred evidence from their own workloads
over generic performance claims.

Important evaluation criteria included:

- Response accuracy
- Response quality
- Response latency
- Actual API cost
- Multilingual performance
- Task-specific model suitability

Published benchmarks provide a useful starting point but cannot
guarantee equivalent quality for every production workload.

TokenTrim therefore presents recommendations as estimates rather
than guaranteed replacements.

### 3. LLM Spending Models Are Diverse

The conversations revealed three distinct approaches:

| Participant | Spending approach |
|---|---|
| Aswinjay | Fixed subscriptions and free models |
| Ashok | Variable pay-per-token API usage |
| Akhilesh | Primarily local inference |

TokenTrim's existing cost engine is most directly applicable to
developers using hosted APIs with token-based pricing.

Subscription-based users and teams running local inference may
represent future customer segments, but their expenditure
requires different calculation methodologies.

### 4. Privacy Is an Adoption Requirement

Aswinjay specifically highlighted the importance of testing
models without uploading private customer data.

TokenTrim's deterministic calculator does not require actual
production prompt contents to estimate expenditure.

Users only need to provide workload characteristics such as
model name, request volume, average token counts, and task type.

The AI intake interface also advises visitors against submitting
confidential information or API credentials.

Future model-comparison functionality should provide clear
privacy controls and minimise unnecessary data collection.

## Product Decisions Supported by Customer Feedback

| Customer feedback | Existing design or future improvement |
|---|---|
| Cheaper models must satisfy quality requirements | Existing quality-aware model recommendations |
| Developers want alternative model comparisons | Existing top-three model comparison |
| Some organisations have little equivalent API expenditure to optimise | Existing honest low-savings assessment |
| Generic benchmarks may not represent production workloads | Existing benchmark limitations disclosure |
| Users prefer testing their own prompts | Future live workload comparison |
| Latency influences model selection | Future latency benchmarking |
| Indian-language performance is inconsistent | Future multilingual model evaluation |
| Fixed subscriptions differ from token pricing | Future subscription cost modelling |
| Local inference offers infrastructure control | Future hosted-versus-local cost comparison |
| Private data should remain protected | Minimal workload input and privacy-conscious design |

These conversations support several existing product decisions
and identify opportunities for future development.

They do not establish that every existing feature was originally
implemented because of customer feedback.

## Research Limitations

This research has several limitations:

- The sample consists of only three participants.
- Conversations were conducted through LinkedIn direct messages.
- Exact conversation durations were not recorded.
- Only one participant explicitly confirmed pay-per-token API usage.
- Exact monthly API expenditure was unavailable for some participants.
- Participants were not confirmed to be paying Meterline customers.
- The research does not establish willingness to purchase a
  committed-capacity contract.

Therefore, the findings should be treated as qualitative customer
discovery rather than statistically representative market validation.

Further research should focus on engineering leads and founders
with substantial monthly pay-per-token API expenditure.

## Future Research

The next stage of customer discovery would involve:

1. Conducting structured 10–15-minute interviews with additional
   API-paying engineering teams.
2. Observing users completing their first TokenTrim report.
3. Measuring whether users understand the recommended savings.
4. Evaluating willingness to switch models after receiving
   a recommendation.
5. Testing demand for side-by-side model comparisons.
6. Understanding willingness to purchase discounted committed
   API capacity.

## Conclusion

The conversations demonstrate that LLM optimisation is not simply
a pricing problem. It is also a problem of trust, model suitability,
performance, and infrastructure decisions.

TokenTrim's current approach provides transparent cost estimates
and quality-aware recommendations for token-priced hosted APIs.

The strongest future opportunity is to complement these estimates
with real-world model evaluations that help teams determine whether
suggested alternatives meet their actual quality and latency needs.

This would improve user confidence and strengthen the potential
conversion from optimisation reports to qualified Meterline leads.