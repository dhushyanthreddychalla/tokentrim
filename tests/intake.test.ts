import { describe, expect, it } from "vitest";
import { parseIntake } from "@/lib/intake";
import { MODELS } from "@/lib/data/models";

const knownIds = MODELS.map((model) => model.id);

const validLine = {
  currentModelId: MODELS[0].id,
  requestsPerMonth: 100000,
  inputTokens: 2000,
  outputTokens: 500,
  task: "chat",
  quality: "good_enough",
  prefixShare: 0.4,
  batchableShare: 0.3,
  inferredFields: ["quality"],
};

describe("AI intake validation", () => {
  it("accepts valid JSON", () => {
    const result = parseIntake(
      JSON.stringify({ lines: [validLine] }),
      knownIds
    );

    expect(result.ok).toBe(true);

    if (result.ok) {
      expect(result.lines).toHaveLength(1);
      expect(result.lines[0].requestsPerMonth).toBe(100000);
      expect(
        result.inferredFields[result.lines[0].id]
      ).toContain("quality");
    }
  });

  it("accepts fenced JSON", () => {
    const raw =
      "```json\n" +
      JSON.stringify({ lines: [validLine] }) +
      "\n```";

    expect(parseIntake(raw, knownIds).ok).toBe(true);
  });

  it("drops unknown model IDs", () => {
    const raw = JSON.stringify({
      lines: [
        validLine,
        {
          ...validLine,
          currentModelId: "unknown/fake-model",
        },
      ],
    });

    const result = parseIntake(raw, knownIds);

    expect(result.ok).toBe(true);

    if (result.ok) {
      expect(result.lines).toHaveLength(1);
      expect(result.skippedUnknown).toBe(1);
    }
  });

  it("rejects out-of-range values", () => {
    const raw = JSON.stringify({
      lines: [
        {
          ...validLine,
          prefixShare: 1.5,
        },
      ],
    });

    expect(parseIntake(raw, knownIds).ok).toBe(false);
  });

  it("returns failure for non-JSON responses", () => {
    const result = parseIntake(
      "Sorry, I cannot process this request.",
      knownIds
    );

    expect(result.ok).toBe(false);
  });

  it("fails when all model IDs are unknown", () => {
    const raw = JSON.stringify({
      lines: [
        {
          ...validLine,
          currentModelId: "unknown/model",
        },
      ],
    });

    expect(parseIntake(raw, knownIds).ok).toBe(false);
  });
});