# TokenTrim — Unit Economics

## 1. Business Model

TokenTrim is a free lead-generation product for Meterline, a fictional
company offering discounted committed-use LLM API capacity and intelligent
request routing.

TokenTrim itself does not charge users. Its commercial purpose is to
identify teams with significant LLM expenditure and convert qualified
users into Meterline customers.

All financial figures below are hypothetical planning assumptions,
not actual revenue, contracts, customer acquisition results, or
verified commercial margins.

## 2. Customer Value

Consider a startup currently spending $5,000 per month at standard
LLM API prices.

Assume Meterline can obtain the equivalent capacity for $3,200 per month
and sell it to the customer for $4,000 per month.

| Metric | Monthly value |
|---|---:|
| Customer's original expenditure | $5,000 |
| Meterline contract revenue | $4,000 |
| Meterline capacity cost | $3,200 |
| Customer savings | $1,000 |
| Meterline gross profit | $800 |

Customer discount:

($5,000 - $4,000) / $5,000 = 20%

Meterline gross margin:

$800 / $4,000 = 20%

Assuming a 12-month customer relationship:

- Annual contract revenue = $4,000 × 12 = $48,000
- Annual gross profit = $800 × 12 = $9,600

This assumes sufficient committed-capacity utilisation and excludes
fixed operating costs, taxes, and additional support expenses.

## 3. Customer Acquisition Cost

The first-month GTM plan targets 100 completed reports without paid
advertising.

However, organic acquisition is not completely free. Founder and
engineering time must be included when estimating acquisition costs.

Assumptions:

- Labour cost: $25 per hour
- Allocated calculator infrastructure cost: $0.20 per completed report
- Report-to-booked-call conversion: 5%
- Booked-call-to-customer conversion: 20%
- Overall report-to-customer conversion: 1%

| Channel | Reports | Labour cost | Allocated infrastructure | Expected customers | Estimated CAC |
|---|---:|---:|---:|---:|---:|
| Developer communities | 30 | $100 | $6 | 0.30 | $353.33 |
| Personalised outreach | 25 | $150 | $5 | 0.25 | $620.00 |
| LinkedIn and technical content | 25 | $125 | $5 | 0.25 | $520.00 |
| Referrals and shared reports | 20 | $50 | $4 | 0.20 | $270.00 |
| **Total** | **100** | **$425** | **$20** | **1.00** | **$445.00** |

Fractional customers represent statistical expectations rather than
actual individual conversions.

Blended CAC:

$445 / 1 acquired customer = $445

The infrastructure allocation is a planning estimate, not an
observed service bill.

## 4. Conversion and Profitability

The proposed monthly conversion funnel is:

```text
400 qualified website visitors
              |
              v
100 completed reports (25%)
              |
              v
5 booked consultations (5%)
              |
              v
1 paying customer (20%)
```

At an anticipated CAC of $445 and monthly gross profit of $800:

CAC payback period:

$445 / $800 = 0.56 months

Assuming the customer remains for 12 months:

Gross-profit LTV / CAC:

$9,600 / $445 = 21.57

The mathematical gross-profit break-even report-to-customer
conversion rate is:

$445 / (100 × $9,600) = 0.0464%

However, this excludes sales overhead, customer support, unused
capacity, and churn.

A more conservative operating target is a CAC payback period of
three months or less.

Maximum acceptable CAC:

3 × $800 = $2,400

Required report-to-customer conversion:

$445 / (100 × $2,400) = 0.1854%

The proposed 1% conversion target exceeds both thresholds under
these assumptions.

## 5. Path to $1 Million ARR in 18 Months

Assuming each active customer generates $4,000 in monthly contract
revenue:

Annualised revenue per customer:

$4,000 × 12 = $48,000

Required active customers:

ceil($1,000,000 / $48,000) = 21 customers

At 21 active customers:

ARR = 21 × $48,000 = $1,008,000

At a 1% report-to-customer conversion rate:

21 / 0.01 = 2,100 completed reports

Over 18 months, this requires approximately 117 completed reports
per month, assuming no customer churn.

With 2% monthly churn and approximately constant acquisition,
the target increases to roughly 140 completed reports per month.

This calculation assumes Meterline recognises the full contract
value as revenue.

If Meterline acts as an intermediary and recognises only its
$800 monthly fee or spread as revenue, the requirement is
approximately 105 active customers rather than 21.

Therefore, revenue recognition and contract structure materially
affect the ARR target.

## 6. Key Business Risks

- Customers may not consume their committed capacity.
- Provider pricing changes may compress margins.
- Smaller models may not meet real-world quality requirements.
- Free calculator users may not convert into paying customers.
- Large workloads may require longer sales cycles.
- Customer churn may increase the required acquisition volume.

## Conclusion

TokenTrim could become a commercially useful lead-generation
product if it attracts high-spending engineering teams,
produces credible savings estimates, and converts qualified
reports into retained Meterline customers.

The most important next step would be validating the assumed
contract size, gross margin, and conversion rates with real
customer conversations before investing in larger-scale
acquisition.