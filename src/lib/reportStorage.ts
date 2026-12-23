import "server-only";
import { getSupabase } from "./supabaseServer";
import { WorkloadSchema } from "./schemas";
import type { WorkloadLine } from "./engine/types";
import { buildReport } from "./engine/report";
import { MODELS } from "./data/models";

export async function saveReport(input: unknown) {
  const parsed = WorkloadSchema.safeParse(input);

  if (!parsed.success) {
    throw new Error("Invalid workloads");
  }

  const lines = parsed.data.map((line, index) => ({
    ...line,
    id: `line-${index + 1}`,
  }));

  const report = buildReport(MODELS, lines);

  if (
    !Number.isFinite(report.currentMonthlySpend) ||
    !Number.isFinite(report.optimisedMonthlySpend) ||
    !Number.isFinite(report.annualSavings)
  ) {
    throw new Error("Invalid report totals");
  }

  const db = getSupabase();

  const { data, error } = await db
    .from("reports")
    .insert({ lines })
    .select("id")
    .single();

  if (error || !data) {
    throw new Error("Could not save report");
  }

  return data.id as string;
}

export async function getSavedReport(
  id: string
): Promise<WorkloadLine[] | null> {
  const validId =
    /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

  if (!validId.test(id)) return null;

  const db = getSupabase();

  const { data, error } = await db
    .from("reports")
    .select("lines")
    .eq("id", id)
    .maybeSingle();

  if (error) {
    throw new Error("Could not load report");
  }

  if (!data) return null;

  const parsed = WorkloadSchema.safeParse(data.lines);

  return parsed.success ? parsed.data : null;
}