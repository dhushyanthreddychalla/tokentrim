import { GoogleGenAI } from "@google/genai";
import { NextResponse } from "next/server";
import { MODELS } from "@/lib/data/models";
import {
  parseIntake,
  INTAKE_PROMPT,
  INTAKE_FALLBACK,
} from "@/lib/intake";
import { reserveIntake } from "@/lib/intakeProtection";

const MAX_INPUT_LENGTH = 1000;
const MAX_BODY_BYTES = 8192;
const MAX_INPUT_TOKENS = 8192;
const MAX_OUTPUT_TOKENS = 4096;

async function readBody(request: Request) {
  const reader = request.body?.getReader();

  if (!reader) throw new Error("Missing body");

  const decoder = new TextDecoder();
  let bytes = 0;
  let body = "";

  try {
    while (true) {
      const { done, value } = await reader.read();

      if (done) break;

      bytes += value.byteLength;

      if (bytes > MAX_BODY_BYTES) {
        await reader.cancel();
        throw new Error("Request too large");
      }

      body += decoder.decode(value, { stream: true });
    }

    body += decoder.decode();

    return JSON.parse(body);
  } finally {
    reader.releaseLock();
  }
}

export async function POST(request: Request) {
  const localEnabled =
    process.env.NODE_ENV === "development" &&
    process.env.INTAKE_LOCAL_ENABLED === "true";

  const publicEnabled =
    process.env.VERCEL === "1" &&
    process.env.VERCEL_ENV === "production" &&
    process.env.INTAKE_PUBLIC_ENABLED === "true";

  if (!localEnabled && !publicEnabled) {
    return NextResponse.json({
      ok: false,
      message:
        "AI intake is unavailable. Please use the manual form.",
    });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  const model = process.env.GEMINI_INTAKE_MODEL;

  if (!apiKey || model !== "gemini-3.5-flash-lite") {
    return NextResponse.json({
      ok: false,
      message: INTAKE_FALLBACK,
    });
  }

  try {
    const body = await readBody(request);

    if (
      typeof body?.text !== "string" ||
      !body.text.trim() ||
      body.text.length > MAX_INPUT_LENGTH
    ) {
      return NextResponse.json(
        {
          ok: false,
          message:
            "Enter a description of 1 to 1000 characters.",
        },
        { status: 400 }
      );
    }

    const permission = await reserveIntake(request);

    if (permission === "daily") {
      return NextResponse.json(
        {
          ok: false,
          message:
            "AI intake is paused for today. Please use the manual form.",
        },
        { status: 429 }
      );
    }

    if (permission === "hourly") {
      return NextResponse.json(
        {
          ok: false,
          message:
            "Hourly AI intake limit reached. Please use the manual form.",
        },
        { status: 429 }
      );
    }

    const text = body.text.trim();

    const catalogue = MODELS.map((m) => ({
      id: m.id,
      name: m.name,
    }));

    const systemInstruction =
      INTAKE_PROMPT +
      "\nAllowed model catalogue:\n" +
      JSON.stringify(catalogue);

    const ai = new GoogleGenAI({
      apiKey,
      httpOptions: {
        retryOptions: { attempts: 1 },
      },
    });

    const count = await ai.models.countTokens({
      model,
      contents: systemInstruction + "\n" + text,
      config: {
        abortSignal: AbortSignal.timeout(10000),
      },
    });

    if (
      count.totalTokens === undefined ||
      count.totalTokens > MAX_INPUT_TOKENS
    ) {
      return NextResponse.json({
        ok: false,
        message:
          "The AI prompt exceeds the token limit. Please use the manual form.",
      });
    }

    const response = await ai.models.generateContent({
      model,
      contents: text,
      config: {
        systemInstruction,
        responseMimeType: "application/json",
        maxOutputTokens: MAX_OUTPUT_TOKENS,
        candidateCount: 1,
        abortSignal: AbortSignal.timeout(20000),
      },
    });

    return NextResponse.json(
      parseIntake(
        response.text ?? "",
        MODELS.map((m) => m.id)
      )
    );
  } catch {
    return NextResponse.json({
      ok: false,
      message: INTAKE_FALLBACK,
    });
  }
}