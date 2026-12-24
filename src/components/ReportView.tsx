import Link from "next/link";
import type { ReactNode } from "react";
import { MODELS } from "@/lib/data/models";
import { buildReport } from "@/lib/engine/report";
import type {
  LeverName,
  WorkloadLine,
} from "@/lib/engine/types";

const money = (value: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(value);

const labels: Record<LeverName, string> = {
  downgrade: "Model downgrade",
  caching: "Prompt caching",
  batch: "Batch processing",
  routing: "Estimated routing",
  committed: "Hypothetical committed discount",
};

export default function ReportView({
  lines,
  actions,
}: {
  lines: WorkloadLine[];
  actions?: ReactNode;
}) {
  const report = buildReport(MODELS, lines);

  const metrics = [
    {
      label: "Current monthly spend",
      value: report.currentMonthlySpend,
    },
    {
      label: "Optimised monthly spend",
      value: report.optimisedMonthlySpend,
    },
    {
      label: "Potential monthly savings",
      value: report.monthlySavings,
    },
  ];

  return (
    <main className="min-h-screen bg-slate-50 p-6 text-slate-900">
      <div className="mx-auto max-w-6xl space-y-8 py-8">
        <header>
          <h1 className="text-3xl font-bold">
            Your optimisation report
          </h1>

          <p className="mt-2 text-slate-600">
            Estimated annual savings:{" "}
            {money(report.annualSavings)}
          </p>
        </header>

        <div className="grid gap-4 md:grid-cols-3">
          {metrics.map((metric) => (
            <section
              key={metric.label}
              className="rounded-xl border border-slate-200 bg-white p-6"
            >
              <p className="text-sm text-slate-500">
                {metric.label}
              </p>

              <h2 className="mt-3 text-3xl font-bold text-teal-700">
                {money(metric.value)}
              </h2>
            </section>
          ))}
        </div>

        {report.monthlySavings < 50 && (
          <p className="rounded-xl bg-slate-100 p-5">
            There is little to save at your current usage.
            Model switching may not justify the effort.
          </p>
        )}

        {report.monthlySavings > 1000 && (
          <section className="rounded-xl bg-teal-800 p-6 text-white">
            <h2 className="text-xl font-bold">
              Explore further savings with Meterline
              <a
                href="#"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-block rounded-lg bg-white px-5 py-3 font-semibold text-teal-800 hover:bg-gray-100"
              >
              Contact Meterline
              </a>
            </h2>

            <p className="mt-2">
              Contact Meterline for a detailed review of
              your LLM expenditure and optimisation opportunities.
            </p>
          </section>
        )}

        <section className="rounded-xl border bg-white p-6">
          <h2 className="mb-6 text-xl font-semibold">
            Savings by optimisation lever
          </h2>

          <div className="space-y-5">
            {(Object.keys(report.leverTotals) as LeverName[]).map(
              (lever) => (
                <div key={lever}>
                  <div className="mb-2 flex justify-between gap-4 text-sm">
                    <span>{labels[lever]}</span>
                    <strong>
                      {money(report.leverTotals[lever])}
                    </strong>
                  </div>

                  <div className="h-4 overflow-hidden rounded-full bg-slate-100">
                    <div
                      className="h-full rounded-full bg-teal-600"
                      style={{
                        width: `${
                          report.monthlySavings > 0
                            ? (report.leverTotals[lever] /
                              report.monthlySavings) * 100
                            : 0
                        }%`,
                      }}
                    />
                  </div>
                </div>
              )
            )}
          </div>
        </section>

        {report.lineResults.map((result, index) => {
          const line = lines[index];

          const current = MODELS.find(
            (model) => model.id === result.currentModelId
          );

          const recommended = MODELS.find(
            (model) => model.id === result.recommendedModelId
          );

          const hasBenchmark = MODELS.some(
            (model) => (model.scores[line.task] ?? 0) > 0
          );

          const currentUsesFallback =
            !hasBenchmark ||
            current?.scores[line.task] == null;

          const recommendedUsesFallback =
            !hasBenchmark ||
            recommended?.scores[line.task] == null;

          return (
            <section
              key={result.lineId}
              className="rounded-xl border bg-white p-6"
            >
              <h2 className="mb-4 text-lg font-semibold">
                Workload {index + 1}
              </h2>

              <div className="grid gap-4 md:grid-cols-3">
                <div>
                  <p className="text-sm text-slate-500">
                    Current model
                  </p>
                  <strong>{current?.name}</strong>
                  <p>{money(result.currentCost)}/month</p>

                  {currentUsesFallback && (
                    <p className="text-sm text-amber-700">
                      Tier estimated from model size
                    </p>
                  )}
                </div>

                <div>
                  <p className="text-sm text-slate-500">
                    Recommended model
                  </p>
                  <strong>{recommended?.name}</strong>
                  <p>{money(result.finalCost)}/month estimated</p>

                  {recommendedUsesFallback && (
                    <p className="text-sm text-amber-700">
                      Tier estimated from model size
                    </p>
                  )}
                </div>

                <div>
                  <p className="text-sm text-slate-500">
                    Potential savings
                  </p>
                  <strong className="text-xl text-teal-700">
                    {money(
                      result.currentCost - result.finalCost
                    )}
                  </strong>
                </div>
              </div>

              <p className="mt-4 text-sm text-slate-600">
                {result.currentModelId !== result.recommendedModelId
                  ? "A lower-cost model was selected based on your estimated task quality requirement."
                  : "Retain the current model and consider the remaining cost-saving levers."}
              </p>
              <div className="mt-6">
                <h3 className="font-semibold text-slate-900">
                  Top model options
                </h3>

                <p className="mt-1 text-sm text-slate-500">
                  Lowest estimated monthly cost while meeting your
                  task quality requirement, before other savings levers.
                </p>

                {result.modelOptions.length === 0 && (
                  <p className="mt-3 text-sm text-slate-600">
                    No models meet the estimated quality requirement.
                  </p>
                )}

                <div className="mt-4 grid gap-3 md:grid-cols-3">
                  {result.modelOptions.map((option, rank) => (
                <div
                  key={option.modelId}
                  className="rounded-xl border border-slate-200 bg-slate-50 p-4"
                >
                  <p className="text-sm text-slate-500">
                    Option {rank + 1}
                  </p>

                  <h4 className="mt-1 font-semibold">
                   {option.name}
                  </h4>

                <p className="mt-2 text-lg font-bold">
                  {money(option.monthlySpend)}/month
                </p>

                <p className="mt-1 text-sm">
                   Quality Tier {option.tier}
                </p>

                {option.monthlySavings >= 0 ? (
                  <p className="mt-2 text-sm text-teal-700">
                    Save {money(option.monthlySavings)}/month
                  </p>
                ) : (
                      <p className="mt-2 text-sm text-amber-700">
                         Costs {money(-option.monthlySavings)} more/month
                      </p>
                    )}

                    {option.modelId === result.recommendedModelId && (
                      <p className="mt-2 text-sm font-semibold text-teal-700">
                        Recommended
                      </p>
                    )}

                    {option.usesSizeBaseline && (
                      <p className="mt-2 text-xs text-amber-700">
                        Tier estimated from model size
                      </p>
                    )}
              </div>
            ))}
          </div>
        </div>
              <div className="mt-4 space-y-2">
                {result.steps.map((step) => (
                  <div
                    key={step.lever}
                    className="flex justify-between gap-4 border-t py-3 text-sm"
                  >
                    <div>
                      <p>{labels[step.lever]}</p>
                      <p className="text-xs text-slate-500">
                        {step.note}
                      </p>
                    </div>

                    <strong>{money(step.savings)}</strong>
                  </div>
                ))}
              </div>
            </section>
          );
        })}

        <section className="rounded-xl border border-amber-200 bg-amber-50 p-5">
          <h2 className="font-semibold">
            Assumptions and limitations
          </h2>

          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm">
            <li>90% assumed cache hit rate.</li>
            <li>
              Batch and caching discounts are assumed to stack
              where supported. Groq batch requests do not receive
              an additional caching discount.
            </li>
            <li>
              Routing uses estimated easy-request shares
              and may involve a different provider or Tier 3 model.
            </li>
            <li>
              The committed discount is a hypothetical 20%.
            </li>
            <li>
              Gemini hourly cache storage charges are excluded.
            </li>
            <li>
              Actual savings and output quality are not guaranteed.
            </li>
          </ul>
        </section>
        {actions}
        <Link
          href="/calculator"
          className="inline-block rounded-lg bg-teal-700 px-6 py-3 font-medium text-white"
        >
          Edit workloads
        </Link>
      </div>
    </main>
  );
}

