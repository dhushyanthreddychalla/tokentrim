# TokenTrim — Product Success Metrics

## 1. Measurement Objective

TokenTrim is a free lead-generation product designed to help
LLM API users discover potential cost savings and identify
qualified customers for Meterline.

Success should therefore be measured through useful optimisation
reports and qualified commercial interest rather than page views
or daily active users alone.

LLM cost optimisation is an occasional activity, so daily
engagement is not an appropriate primary success metric.

## 2. North Star Metric

**Weekly Qualified Meterline Consultation Requests**

A qualified consultation request occurs when a user:

- Completes a workload optimisation report.
- Receives estimated monthly savings above $1,000.
- Explicitly expresses interest in discussing further optimisation.

This metric connects the value delivered to users with Meterline's
commercial objective.

Email report requests alone are not counted as consultation requests,
because receiving a report does not necessarily indicate purchasing
intent.

The first-week target is two qualified consultation requests.

## 3. Supporting Input Metrics

### Metric 1: Completed Optimisation Reports

The number of unique visitors who successfully complete at least
one valid optimisation report.

This measures whether visitors receive the product's core value.

Week-one target: 20 completed reports.

### Metric 2: High-Savings Report Rate

The percentage of completed reports showing estimated monthly
savings greater than $1,000.

High-savings rate =
High-savings reports / Completed reports × 100

This helps identify whether the acquisition strategy is attracting
customers relevant to Meterline.

Week-one target: 20%, or 4 out of 20 completed reports.

### Metric 3: Qualified Consultation Conversion Rate

The percentage of high-savings users who explicitly request
a Meterline consultation.

Consultation conversion rate =
Qualified consultation requests / High-savings reports × 100

Week-one target: 50%, or 2 out of 4 high-savings users.

## 4. Initial Conversion Funnel

```text
80 qualified visitors
        |
        v
20 completed reports
        |
        v
4 high-savings reports
        |
        v
2 qualified consultation requests
        |
        v
1 booked consultation
```

These figures are proposed first-week targets, not observed results.

## 5. Analytics Instrumentation

I would initially instrument the following events:

| Event | Purpose |
|---|---|
| `landing_viewed` | Measure acquisition |
| `calculator_started` | Measure initial engagement |
| `ai_intake_succeeded` | Evaluate AI intake reliability |
| `ai_intake_failed` | Identify extraction failures |
| `report_generated` | Measure successful core usage |
| `high_savings_report_generated` | Identify potential qualified leads |
| `report_shared` | Evaluate organic distribution |
| `email_submitted` | Measure voluntary lead capture |
| `meterline_cta_clicked` | Measure initial commercial interest |
| `consultation_requested` | Measure the North Star metric |

Analytics should exclude raw prompts, email addresses, API keys,
and confidential workload contents.

Consultation requests should only be recorded after explicit
confirmation, not merely a CTA click.

This instrumentation is a proposed measurement plan rather than
a claim that all analytics events are currently implemented.

## 6. When to Change Direction

After at least 200 qualified visitors:

- If fewer than 20% complete reports, simplify workload intake
  and investigate form abandonment.
- If fewer than 10% of completed reports show high savings,
  reconsider the target audience and distribution channels.
- If fewer than 20% of high-savings users request consultations,
  investigate recommendation credibility and CTA messaging.
- If more than 15% of valid AI intake attempts fail, improve
  extraction reliability while preserving manual fallback.

These are preliminary decision thresholds and should be adjusted
after collecting sufficient real usage data.

## Conclusion

TokenTrim's success depends on converting useful cost optimisation
insights into qualified commercial opportunities.

The measurement strategy prioritises completed reports,
high-savings workloads, and genuine consultation intent.