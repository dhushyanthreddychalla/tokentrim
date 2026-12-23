"use client";

import Link from "next/link";
import { useWorkload } from "@/lib/hooks/useWorkload";
import ReportView from "@/components/ReportView";
import ShareReport from "@/components/ShareReport";

export default function ResultsPage() {
  const { lines, isReady } = useWorkload();

  if (!isReady) {
    return <p>Loading report...</p>;
  }

  if (!lines?.length) {
    return (
      <main className="p-10">
        <h1>No workloads found</h1>
        <Link href="/calculator">
          Open calculator
        </Link>
      </main>
    );
  }

  return (
    <ReportView
      lines={lines}
      actions={<ShareReport lines={lines} />}
    />
  );
}