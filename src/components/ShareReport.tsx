"use client";

import { useState } from "react";
import type { WorkloadLine } from "@/lib/engine/types";

export default function ShareReport({
  lines,
}: {
  lines: WorkloadLine[];
}) {
  const [url, setUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  async function share() {
    setLoading(true);
    setMessage("");

    try {
      const response = await fetch("/api/reports", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ lines }),
      });

      const result = await response.json();

      if (!response.ok || !result.ok) {
        throw new Error(
          result.message ?? "Unable to create report"
        );
      }

      const link =
        window.location.origin + result.path;

      setUrl(link);
      setMessage("Your shareable report is ready.");
    } catch (error) {
      setMessage(
        error instanceof Error
          ? error.message
          : "Unable to share report"
      );
    } finally {
      setLoading(false);
    }
  }

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(url);
      setMessage("Link copied!");
    } catch {
      setMessage("Copy the displayed link manually.");
    }
  }

  return (
    <section className="rounded-xl border bg-white p-6">
      <h2 className="text-xl font-semibold">
        Share your report
      </h2>

      <p className="mt-2 text-sm text-slate-600">
        Anyone with the link can view the saved workload
        and estimated savings.
      </p>

      <button
        type="button"
        disabled={loading || !!url}
        onClick={share}
        className="mt-4 rounded-lg bg-teal-700 px-5 py-3 text-white disabled:opacity-50"
      >
        {loading ? "Creating link..." : "Share report"}
      </button>

      {url && (
        <div className="mt-4 space-y-3">
          <input
            aria-label="Shareable report URL"
            readOnly
            value={url}
            className="w-full rounded-lg border p-3"
          />

          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={copyLink}
              className="rounded-lg border px-4 py-2"
            >
              Copy link
            </button>

            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg border px-4 py-2"
            >
              Open report
            </a>
          </div>
        </div>
      )}

      {message && (
        <p role="status" className="mt-3 text-sm">
          {message}
        </p>
      )}
    </section>
  );
}