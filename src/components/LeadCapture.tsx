"use client";

import { useState, type FormEvent } from "react";
import type { WorkloadLine } from "@/lib/engine/types";

const fieldClass =
  "mt-2 w-full rounded-lg border border-slate-300 bg-white p-3 text-slate-900";

export default function LeadCapture({
  lines,
}: {
  lines: WorkloadLine[];
}) {
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [reportUrl, setReportUrl] = useState("");

  async function submit(
    event: FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    const form = new FormData(event.currentTarget);

    setLoading(true);
    setMessage("");

    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: form.get("email"),
          company: form.get("company"),
          role: form.get("role"),
          spendBand: form.get("spendBand"),
          consent: form.get("consent") === "on",
          lines,
        }),
      });

      const result = await response.json();

      if (!response.ok || !result.ok) {
        throw new Error(
          result.message ?? "Submission failed"
        );
      }

      setReportUrl(window.location.origin + result.path);
      setMessage(result.message);
    } catch (error) {
      setMessage(
        error instanceof Error
          ? error.message
          : "Submission failed"
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="rounded-xl border bg-white p-6">
      <h2 className="text-xl font-semibold">
        Get your optimisation report by email
      </h2>

      <p className="mt-2 text-sm text-slate-600">
        Save a shareable copy of your estimated
        LLM spending and savings.
      </p>

      <form
        onSubmit={submit}
        className="mt-5 space-y-4"
      >
        <div className="grid gap-4 md:grid-cols-2">
          <label className="text-sm font-medium">
            Email address
            <input
              name="email"
              type="email"
              required
              maxLength={254}
              className={fieldClass}
            />
          </label>

          <label className="text-sm font-medium">
            Company (optional)
            <input
              name="company"
              maxLength={150}
              className={fieldClass}
            />
          </label>

          <label className="text-sm font-medium">
            Role (optional)
            <input
              name="role"
              maxLength={100}
              className={fieldClass}
            />
          </label>

          <label className="text-sm font-medium">
            Monthly LLM spending
            <select
              name="spendBand"
              required
              className={fieldClass}
              defaultValue="undisclosed"
            >
              <option value="undisclosed">
                Prefer not to say
              </option>
              <option value="under_100">
                Under $100
              </option>
              <option value="100_500">
                $100 – $500
              </option>
              <option value="500_1000">
                $500 – $1,000
              </option>
              <option value="1000_5000">
                $1,000 – $5,000
              </option>
              <option value="over_5000">
                Over $5,000
              </option>
            </select>
          </label>
        </div>

        <label className="flex items-start gap-2 text-sm">
          <input
            name="consent"
            type="checkbox"
            required
            className="mt-1"
          />
          <span>
            I agree to storing my submitted details
            and receiving my requested report by email.
            I understand that anyone with the report
            link can view the workload and savings.
          </span>
        </label>

        <button
          type="submit"
          disabled={loading || !!reportUrl}
          className="rounded-lg bg-teal-700 px-5 py-3 font-semibold text-white disabled:opacity-50"
        >
          {loading
            ? "Saving report..."
            : "Email my report"}
        </button>
      </form>

      {message && (
        <p role="status" className="mt-4 text-sm">
          {message}
        </p>
      )}

      {reportUrl && (
        <a
          href={reportUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-3 inline-block font-medium text-teal-700 underline"
        >
          Open saved report
        </a>
      )}
    </section>
  );
}