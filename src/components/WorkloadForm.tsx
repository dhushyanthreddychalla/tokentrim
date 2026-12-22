"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { MODELS } from "@/lib/data/models";
import { WorkloadSchema } from "@/lib/schemas";
import { useWorkload } from "@/lib/hooks/useWorkload";
import type { WorkloadLine } from "@/lib/engine/types";
import type { Provider } from "@/lib/types";
import IntakeBox from "./IntakeBox";
import type {
  IntakeSuccess,
  InferredField,
} from "@/lib/intake";

const MAX_LINES = 10;

const providers: Record<Provider, string> = {
  openai: "OpenAI",
  anthropic: "Anthropic",
  google: "Google Gemini",
  deepseek: "DeepSeek",
  mistral: "Mistral",
  groq: "Groq",
};

const fieldClass =
  "mt-2 w-full rounded-lg border border-slate-300 bg-white p-3 text-slate-900 focus:outline-teal-600";

function createLine(): WorkloadLine {
  return {
    id: globalThis.crypto?.randomUUID?.() ??
      `${Date.now()}-${Math.random()}`,
    currentModelId: MODELS[0]?.id ?? "",
    requestsPerMonth: 100000,
    inputTokens: 1500,
    outputTokens: 500,
    task: "chat",
    quality: "good_enough",
    prefixShare: 0.4,
    batchableShare: 0.3,
  };
}

function NumberField({
  label,
  value,
  onChange,
  min = 0,
  max,
  step = "any",
  hint,
}: {
  label: string;
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  step?: number | "any";
  hint?: string;
}) {
  return (
    <label className="block text-sm font-medium">
      {label}

      <input
        type="number"
        className={fieldClass}
        value={value}
        min={min}
        max={max}
        step={step}
        onChange={(e) =>
          onChange(Number(e.target.value))
        }
      />

      {hint && (
        <span className="mt-1 block text-xs font-normal text-slate-500">
          {hint}
        </span>
      )}
    </label>
  );
}

function FormContent({
  initialLines,
  save,
}: {
  initialLines: WorkloadLine[] | null;
  save: (lines: WorkloadLine[]) => void;
}) {
  const router = useRouter();

  const [lines, setLines] = useState<WorkloadLine[]>(() => {
    const result = WorkloadSchema.safeParse(initialLines);

    return result.success
      ? result.data
      : [createLine()];
  });

  const [error, setError] = useState("");
  const [inferredFields, setInferredFields] =
   useState<Record<string, InferredField[]>>({});

  function applyIntake(result: IntakeSuccess) {
    setLines(result.lines);
    setInferredFields(result.inferredFields);
    setError("");
  }
  function updateLine(
    id: string,
    changes: Partial<WorkloadLine>
  ) {
    setLines((previous) =>
      previous.map((line) =>
        line.id === id
          ? { ...line, ...changes }
          : line
      )
    );
  }

  function addLine() {
    setLines((previous) =>
      previous.length < MAX_LINES
        ? [...previous, createLine()]
        : previous
    );
  }

  function removeLine(id: string) {
    setLines((previous) =>
      previous.length > 1
        ? previous.filter((line) => line.id !== id)
        : previous
    );
  }

  function calculate() {
    setError("");

    const result = WorkloadSchema.safeParse(lines);

    if (!result.success) {
      setError(
        result.error.issues[0]?.message ??
        "Please check your input values."
      );
      return;
    }

    try {
      save(result.data);
      router.push("/results");
    } catch {
      setError("Failed to save workloads.");
    }
  }

  return (
    <div className="space-y-6">
      <IntakeBox onApply={applyIntake} />
      {lines.map((line, index) => (
        <section
          key={line.id}
          className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
        >
          <div className="mb-6 flex items-center justify-between">
            <h2 className="text-xl font-semibold">
              Workload {index + 1}
            </h2>

            <button
              type="button"
              disabled={lines.length === 1}
              onClick={() => removeLine(line.id)}
              className="rounded-lg bg-red-50 px-4 py-2 text-sm text-red-700 disabled:opacity-40"
            >
              Remove
            </button>
          </div>
          {(inferredFields[line.id]?.length ?? 0) > 0 && (
            <div className="mb-4 rounded-lg border border-amber-200 bg-amber-50 p-3 text-sm text-amber-800">
              <p className="font-semibold">
                AI-inferred or defaulted fields
              </p>

              <p className="mt-1">
                {inferredFields[line.id].join(", ")}
              </p>

              <p className="mt-1">
                Review these values before calculating savings.
              </p>
            </div>
          )}
          <div className="grid gap-5 md:grid-cols-2">
            <label className="block text-sm font-medium">
              Current model

              <select
                className={fieldClass}
                value={line.currentModelId}
                onChange={(e) =>
                  updateLine(line.id, {
                    currentModelId: e.target.value,
                  })
                }
              >
                {Object.entries(providers).map(
                  ([provider, name]) => (
                    <optgroup key={provider} label={name}>
                      {MODELS
                        .filter((m) => m.provider === provider)
                        .map((model) => (
                          <option
                            key={model.id}
                            value={model.id}
                          >
                            {model.name}
                          </option>
                        ))}
                    </optgroup>
                  )
                )}
              </select>
            </label>

            <NumberField
              label="Requests per month"
              value={line.requestsPerMonth}
              min={1}
              step={1}
              onChange={(value) =>
                updateLine(line.id, {
                  requestsPerMonth: value,
                })
              }
            />

            <NumberField
              label="Average input tokens"
              value={line.inputTokens}
              onChange={(value) =>
                updateLine(line.id, {
                  inputTokens: value,
                })
              }
            />

            <NumberField
              label="Average output tokens"
              value={line.outputTokens}
              onChange={(value) =>
                updateLine(line.id, {
                  outputTokens: value,
                })
              }
            />

            <label className="block text-sm font-medium">
              Task type

              <select
                className={fieldClass}
                value={line.task}
                onChange={(e) =>
                  updateLine(line.id, {
                    task: e.target.value as WorkloadLine["task"],
                  })
                }
              >
                <option value="chat">Chat</option>
                <option value="classification_extraction">
                  Classification and extraction
                </option>
                <option value="summarisation">
                  Summarisation
                </option>
                <option value="code_generation">
                  Code generation
                </option>
                <option value="rag_qa">RAG Q&A</option>
                <option value="agentic">Agentic</option>
              </select>
            </label>

            <label className="block text-sm font-medium">
              Quality requirement

              <select
                className={fieldClass}
                value={line.quality}
                onChange={(e) =>
                  updateLine(line.id, {
                    quality: e.target.value as WorkloadLine["quality"],
                  })
                }
              >
                <option value="frontier">
                  Must stay frontier
                </option>
                <option value="good_enough">
                  Good enough is fine
                </option>
                <option value="cheapest">
                  Cheapest that works
                </option>
              </select>
            </label>

            <NumberField
              label="Repeated-prefix share (%)"
              value={line.prefixShare * 100}
              max={100}
              hint="Percentage of input tokens that repeat across requests."
              onChange={(value) =>
                updateLine(line.id, {
                  prefixShare: value / 100,
                })
              }
            />

            <NumberField
              label="Batchable share (%)"
              value={line.batchableShare * 100}
              max={100}
              hint="Percentage of requests that can wait up to 24 hours."
              onChange={(value) =>
                updateLine(line.id, {
                  batchableShare: value / 100,
                })
              }
            />
          </div>
        </section>
      ))}

      {error && (
        <p
          role="alert"
          className="rounded-lg bg-red-50 p-4 text-red-700"
        >
          {error}
        </p>
      )}

      <div className="flex flex-wrap items-center justify-between gap-4">
        <button
          type="button"
          disabled={lines.length >= MAX_LINES}
          onClick={addLine}
          className="rounded-lg border border-teal-700 px-5 py-3 font-medium text-teal-700 disabled:opacity-40"
        >
          + Add line ({lines.length}/{MAX_LINES})
        </button>

        <button
          type="button"
          onClick={calculate}
          className="rounded-lg bg-teal-700 px-6 py-3 font-semibold text-white hover:bg-teal-800"
        >
          Calculate savings
        </button>
      </div>
    </div>
  );
}

export default function WorkloadForm() {
  const { lines, isReady, saveWorkload } = useWorkload();

  if (!isReady) {
    return <p>Loading workloads...</p>;
  }

  return (
    <FormContent
      initialLines={lines}
      save={saveWorkload}
    />
  );
}