import { Suspense } from "react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getSavedReport } from "@/lib/reportStorage";
import ReportView from "@/components/ReportView";

export const metadata: Metadata = {
  title: "Shared TokenTrim Report",
  description: "Estimated LLM spending and savings.",
  robots: {
    index: false,
    follow: false,
  },
};

async function SharedReport({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const lines = await getSavedReport(id);

  if (!lines) {
    notFound();
  }

  return <ReportView lines={lines} />;
}

export default function SharedReportPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <Suspense fallback={<p>Loading shared report...</p>}>
      <SharedReport params={params} />
    </Suspense>
  );
}