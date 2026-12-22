"use client";

import { useState } from "react";
import type {
  IntakeResult,
  IntakeSuccess,
} from "@/lib/intake";

interface IntakeBoxProps {
  onApply: (result: IntakeSuccess) => void;
}

export default function IntakeBox({
  onApply,
}: IntakeBoxProps) {
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [preview, setPreview] =
    useState<IntakeSuccess | null>(null);

  async function extract() {
    setMessage("");
    setPreview(null);
    setLoading(true);

    try {
      const response = await fetch("/api/intake", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ text }),
      });

      const result: IntakeResult = await response.json();

      if (!result.ok) {
        setMessage(result.message);
        return;
      }

      if (!response.ok) {
        throw new Error("Intake request failed");
      }

      setPreview(result);

      setMessage(
        `${result.lines.length} workload(s) extracted. ` +
        "Review them before calculating." +
        (result.skippedUnknown > 0
          ? ` ${result.skippedUnknown} unknown model(s) skipped.`
          : "")
      );
    } catch {
      setMessage(
        "AI intake failed. You can still use the manual form."
      );
    } finally {
      setLoading(false);
    }
  }

  function apply() {
    if (!preview) return;

    onApply(preview);
    setPreview(null);
    setMessage(
      "Workloads loaded. Review all values in the form below."
    );
  }

  return (
    <section className="rounded-2xl border border-teal-200 bg-teal-50 p-6">
      <h2 className="text-xl font-semibold text-slate-900">
        Describe your LLM usage
      </h2>

      <p className="mt-2 text-sm text-slate-600">
        Describe your models, request volume and token usage.
        AI will help fill in the calculator.
      </p>

      <label
        htmlFor="intake-description"
        className="mt-4 block text-sm font-medium text-slate-900"
      >
        Workload description
      </label>

      <textarea
        id="intake-description"
        value={text}
        maxLength={1000}
        rows={5}
        disabled={loading}
        onChange={(e) => {
          setText(e.target.value);
          setPreview(null);
          setMessage("");
        }}
        placeholder="We use GPT-6.1 Terra for 100,000 support requests per month, with 2,000 input tokens and 500 output tokens per request."
        className="mt-2 w-full rounded-lg border border-slate-300 bg-white p-3 text-slate-900"
      />

      <div className="mt-1 text-right text-xs text-slate-500">
        {text.length}/1000 characters
      </div>

      <p className="mt-2 text-xs text-slate-600">
        Do not include API keys, customer details or confidential
        information. Your description is sent to Google Gemini.
      </p>

      <button
        type="button"
        disabled={loading || !text.trim()}
        onClick={extract}
        className="mt-4 rounded-lg bg-teal-700 px-5 py-3 font-semibold text-white disabled:opacity-40"
      >
        {loading
          ? "Extracting workloads..."
          : "Extract with AI"}
      </button>

      {message && (
        <p
          role="status"
          className="mt-4 rounded-lg bg-white p-3 text-sm text-slate-700"
        >
          {message}
        </p>
      )}

      {preview && (
        <div className="mt-4 rounded-lg border border-teal-200 bg-white p-4">
          <h3 className="font-semibold text-slate-900">
            Extracted workloads
          </h3>

          {preview.lines.map((line) => (
            <div
              key={line.id}
              className="mt-3 border-b border-slate-200 pb-3 text-sm text-slate-700"
            >
              <p className="font-medium">
                {line.currentModelId}
              </p>

              <p>
                {line.requestsPerMonth.toLocaleString()} requests/month
              </p>

              <p>
                Input: {line.inputTokens} tokens |
                Output: {line.outputTokens} tokens
              </p>
            </div>
          ))}

          <p className="mt-3 text-sm text-slate-600">
            Applying these results will replace the current form.
          </p>

          <button
            type="button"
            onClick={apply}
            className="mt-3 rounded-lg bg-teal-700 px-4 py-2 text-white"
          >
            Use extracted workloads
          </button>
        </div>
      )}
    </section>
  );
}