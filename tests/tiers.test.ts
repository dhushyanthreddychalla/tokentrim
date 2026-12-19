
import { describe, it, expect } from "vitest";

import {
  toTier,
  sizeBaseline,
  getBestScore
} from "../src/lib/engine/tiers";

describe("Tier conversion", () => {

  it("assigns Tier 1 to the best model", () => {
    expect(toTier(1, 1, "flagship")).toBe(1);
  });

  it("assigns Tier 1 when the gap is within 3%", () => {
    expect(toTier(0.976, 1, "mid")).toBe(1);
  });

  it("includes the exact 3% boundary in Tier 1", () => {
    expect(toTier(0.97, 1, "mid")).toBe(1);
  });

  it("assigns Tier 2 when the gap exceeds 3%", () => {
    expect(toTier(0.952, 1, "mid")).toBe(2);
  });

  it("includes the exact 10% boundary in Tier 2", () => {
    expect(toTier(0.90, 1, "small")).toBe(2);
  });

  it("assigns Tier 3 when the gap exceeds 10%", () => {
    expect(toTier(0.899, 1, "small")).toBe(3);
  });

  it("calculates the gap relative to the best score", () => {
    expect(toTier(0.76, 0.80, "mid")).toBe(2);
  });

  it("uses flagship fallback for missing scores", () => {
    expect(toTier(null, 1, "flagship")).toBe(1);
  });

  it("uses mid fallback for missing scores", () => {
    expect(toTier(null, 1, "mid")).toBe(2);
  });

  it("uses small fallback for missing scores", () => {
    expect(toTier(null, 1, "small")).toBe(3);
  });

  it("handles the absence of positive scores", () => {
    expect(toTier(0, 0, "mid")).toBe(2);
  });

  it("rejects invalid benchmark scores", () => {
    expect(() => toTier(-0.2, 1, "mid")).toThrow(RangeError);
  });

  it("rejects scores above the best score", () => {
    expect(() => toTier(0.98, 0.90, "mid")).toThrow(RangeError);
  });

  it("returns the correct size baseline", () => {
    expect(sizeBaseline("flagship")).toBe(1);
    expect(sizeBaseline("mid")).toBe(2);
    expect(sizeBaseline("small")).toBe(3);
  });

});

describe("Best score calculation", () => {

  const models = [
    { scores: { chat: 0.95, code_generation: 0.90 } },
    { scores: { chat: 0.98, code_generation: 0.85 } },
    { scores: { chat: null } }
  ];

  it("finds the best chat score", () => {
    expect(getBestScore(models, "chat")).toBe(0.98);
  });

  it("finds the best coding score independently", () => {
    expect(getBestScore(models, "code_generation")).toBe(0.90);
  });

  it("returns zero when task scores are unavailable", () => {
    expect(getBestScore(models, "rag_qa")).toBe(0);
  });

});
