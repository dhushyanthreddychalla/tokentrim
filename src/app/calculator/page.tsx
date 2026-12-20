import WorkloadForm from "@/components/WorkloadForm";

export default function CalculatorPage() {
  return (
    <main className="min-h-screen bg-slate-50 px-6 py-12 text-slate-900">
      <div className="mx-auto max-w-4xl">
        <header className="mb-8">
          <h1 className="text-3xl font-bold">
            LLM cost calculator
          </h1>

          <p className="mt-2 text-slate-600">
            Enter your workloads to estimate potential savings.
          </p>
        </header>

        <WorkloadForm />
      </div>
    </main>
  );
}