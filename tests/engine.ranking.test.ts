import { describe, expect, it } from "vitest";
import { rankModelOptions } from "@/lib/engine/downgrade";
import { makeLine, makeModel } from "./helpers";

const models = [
  makeModel({
    id: "test/a",
    inputPerM: 4,
    scores: { chat: 1 },
  }),
  makeModel({
    id: "test/b",
    inputPerM: 2,
    scores: { chat: 0.99 },
  }),
  makeModel({
    id: "test/c",
    inputPerM: 1,
    scores: { chat: 0.98 },
  }),
  makeModel({
    id: "test/d",
    inputPerM: 0.1,
    scores: { chat: 0.8 },
  }),
];

describe("model rankings", () => {
  it("returns no more than three options in cost order", () => {
    const options = rankModelOptions(
      models,
      makeLine({ quality: "cheapest" }),
      100
    );

    expect(options).toHaveLength(3);
    expect(options.map((o) => o.modelId)).toEqual([
      "test/d",
      "test/c",
      "test/b",
    ]);
  });

  it("excludes models below the frontier requirement", () => {
    const options = rankModelOptions(
      models,
      makeLine({ quality: "frontier" }),
      100
    );

    expect(options).toHaveLength(3);
    expect(options.every((option) => option.tier === 1))
      .toBe(true);

    expect(options.map((o) => o.modelId))
      .not.toContain("test/d");
  });

  it("returns fewer than three when fewer are available", () => {
    const options = rankModelOptions(
      [models[0]],
      makeLine({ quality: "frontier" }),
      100
    );

    expect(options).toHaveLength(1);
  });
});