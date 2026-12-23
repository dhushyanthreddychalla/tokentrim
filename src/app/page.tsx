import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">

      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6">
        <span className="text-2xl font-bold text-teal-700">
          TokenTrim
        </span>

        <Link
          href="/calculator"
          className="rounded-lg bg-teal-700 px-5 py-3 font-medium text-white"
        >
          Open calculator
        </Link>
      </nav>

      <section className="mx-auto max-w-4xl px-6 py-20 text-center">

        <h1 className="text-5xl font-bold leading-tight md:text-6xl">
          How much could you save on your LLM bill?
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-lg text-slate-600">
          Compare AI models across six providers and
          discover opportunities to reduce your API
          spending without unnecessarily sacrificing quality.
        </p>

        <Link
          href="/calculator"
          className="mt-8 inline-block rounded-xl bg-teal-700 px-8 py-4 text-lg font-semibold text-white hover:bg-teal-800"
        >
          Calculate my savings
        </Link>

        <p className="mt-4 text-sm text-slate-500">
          Free to use. No login required.
        </p>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-12">
        <h2 className="mb-8 text-center text-3xl font-bold">
          How it works
        </h2>

        <div className="grid gap-6 md:grid-cols-3">
          {[
            {
              title: "Describe your workload",
              description:
                "Enter your model, request volume and token usage manually or with AI assistance.",
            },
            {
              title: "Discover savings",
              description:
                "Compare suitable models and estimate savings from five optimisation strategies.",
            },
            {
              title: "Review and share",
              description:
                "Explore your recommendations and create a shareable optimisation report.",
            },
          ].map((item) => (
            <div
              key={item.title}
              className="rounded-2xl border border-slate-200 bg-white p-6"
            >
              <h3 className="text-xl font-semibold">
                {item.title}
              </h3>

              <p className="mt-3 text-slate-600">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-12">
        <h2 className="text-center text-2xl font-bold">
          Compare six AI providers
        </h2>

        <div className="mt-6 flex flex-wrap justify-center gap-3">
          {[
            "OpenAI",
            "Anthropic",
            "Google Gemini",
            "DeepSeek",
            "Mistral",
            "Groq",
          ].map((provider) => (
            <span
              key={provider}
              className="rounded-lg border bg-white px-5 py-3 font-medium"
            >
              {provider}
            </span>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-12">
        <div className="rounded-2xl bg-slate-900 p-10 text-center text-white">
          <h2 className="text-3xl font-bold">
            Find your optimisation opportunities
          </h2>

          <Link
            href="/calculator"
            className="mt-6 inline-block rounded-lg bg-teal-600 px-6 py-3 font-semibold"
          >
            Get started
          </Link>
        </div>
      </section>

      <footer className="border-t px-6 py-8 text-center text-sm text-slate-600">
        <p>TokenTrim — LLM cost optimisation calculator</p>

        <p className="mt-2">
          Savings are estimates based on model pricing
          and workload assumptions.
        </p>
      </footer>

    </main>
  );
}