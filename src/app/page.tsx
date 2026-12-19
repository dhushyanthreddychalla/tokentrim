import Image from "next/image";
export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4 p-8 text-center">
      <h1 className="text-4xl font-bold">TokenTrim</h1>
      <p className="text-lg text-gray-600">
        Find out how much your LLM bill can shrink.
      </p>
    </main>
  );
}