import "server-only";
import { ImageResponse } from "next/og";
import { getSavedReport } from "./reportStorage";
import { buildReport } from "./engine/report";
import { MODELS } from "./data/models";

const money = (value: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
    notation: Math.abs(value) >= 10000000
      ? "compact"
      : "standard",
  }).format(value);

export async function createReportImage(id: string) {
  let monthly: string | null = null;
  let annual: string | null = null;

  try {
    const lines = await getSavedReport(id);

    if (lines) {
      const report = buildReport(MODELS, lines);

      if (
        Number.isFinite(report.monthlySavings) &&
        Number.isFinite(report.annualSavings)
      ) {
        monthly = money(report.monthlySavings);
        annual = money(report.annualSavings);
      }
    }
  } catch {
    // Display a generic preview if loading fails.
  }

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#0f172a",
          color: "#ffffff",
          padding: "60px",
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: 42,
            fontWeight: 700,
            color: "#5eead4",
          }}
        >
          TokenTrim
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
          }}
        >
          <div
            style={{
              display: "flex",
              fontSize: 30,
              color: "#cbd5e1",
            }}
          >
            Estimated monthly savings
          </div>

          <div
            style={{
              display: "flex",
              fontSize: monthly ? 100 : 50,
              fontWeight: 700,
              color: "#5eead4",
            }}
          >
            {monthly ?? "Report unavailable"}
          </div>

          <div
            style={{
              display: "flex",
              fontSize: 32,
            }}
          >
            {annual
              ? `Estimated annual savings: ${annual}`
              : "Open TokenTrim to calculate your savings."}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            fontSize: 26,
            color: "#cbd5e1",
          }}
        >
          Compare models. Reduce API costs.
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
    }
  );
}