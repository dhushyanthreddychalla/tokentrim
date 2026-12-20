"use client";

import { useMemo, useSyncExternalStore } from "react";
import type { WorkloadLine } from "@/lib/engine/types";
import { workloadSchema } from "@/lib/schemas";
import { MODELS } from "@/lib/data/models";

const STORAGE_KEY = "tokentrim-workloads-v1";
const CHANGE_EVENT = "tokentrim-workloads-changed";

function subscribe(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(CHANGE_EVENT, callback);

  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(CHANGE_EVENT, callback);
  };
}

function getSnapshot(): string | null {
  try {
    return window.localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
}

function getServerSnapshot(): undefined {
  return undefined;
}

function saveWorkload(lines: WorkloadLine[]): void {
  const validated = workloadSchema.parse(lines);

  window.localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(validated)
  );

  window.dispatchEvent(new Event(CHANGE_EVENT));
}

function clearWorkload(): void {
  window.localStorage.removeItem(STORAGE_KEY);
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

export function useWorkload() {
  const snapshot = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot
  );

  const lines = useMemo((): WorkloadLine[] | null => {
    if (!snapshot) return null;

    try {
      const parsed: unknown = JSON.parse(snapshot);

      if (!Array.isArray(parsed)) return null;

      const validIds = new Set(
        MODELS.map((model) => model.id)
      );

      const filtered = parsed.filter((line: unknown) => {
        return (
          typeof line === "object" &&
          line !== null &&
          "currentModelId" in line &&
          typeof line.currentModelId === "string" &&
          validIds.has(line.currentModelId)
        );
      }).slice(0, 10);

      const result = workloadSchema.safeParse(filtered);

      return result.success ? result.data : null;
    } catch {
      return null;
    }
  }, [snapshot]);

  // Important: return the hook's values
  return {
    lines,
    isReady: snapshot !== undefined,
    saveWorkload,
    clearWorkload,
  };
}