import { z } from "zod";
import { MODELS } from "./data/models";

export const taskTypeSchema = z.enum([
  "chat",
  "classification_extraction",
  "summarisation",
  "code_generation",
  "rag_qa",
  "agentic",
]);

export const qualityNeedSchema = z.enum([
  "frontier",
  "good_enough",
  "cheapest",
]);

export const workloadLineSchema = z.object({
  id: z.string().min(1),

  currentModelId: z.string().refine(
    (id) => MODELS.some((model) => model.id === id),
    { message: "Please select a valid model" }
  ),

  requestsPerMonth: z.number()
    .int()
    .positive(),

  inputTokens: z.number()
    .finite()
    .nonnegative(),

  outputTokens: z.number()
    .finite()
    .nonnegative(),

  task: taskTypeSchema,

  quality: qualityNeedSchema,

  prefixShare: z.number()
    .min(0)
    .max(1),

  batchableShare: z.number()
    .min(0)
    .max(1),
}).refine(
  (line) => line.inputTokens + line.outputTokens > 0,
  {
    message: "At least one token count must be greater than zero",
    path: ["inputTokens"],
  }
);

export const WorkloadSchema = z.array(workloadLineSchema)
  .min(1, "Add at least one workload")
  .max(10, "A maximum of 10 workloads is allowed")
  .refine(
    (lines) =>
      new Set(lines.map((line) => line.id)).size === lines.length,
    { message: "Workload IDs must be unique" }
  );

export const workloadSchema = WorkloadSchema;