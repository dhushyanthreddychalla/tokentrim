import Link from "next/link";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-6 bg-slate-50 p-8 text-center text-slate-900">
      <h1 className="text-5xl font-bold tracking-tight">
        Token<span className="text-teal-600">Trim</span>
      </h1>

      <p className="max-w-xl text-lg text-slate-600">
        Find out how much your LLM bill can shrink.
        Compare model costs and discover potential savings.
      </p>

      <Link
        href="/calculator"
        className="rounded-lg bg-teal-700 px-8 py-4 font-semibold text-white hover:bg-teal-800"
      >
        Calculate my savings
      </Link>
    </main>
  );
}