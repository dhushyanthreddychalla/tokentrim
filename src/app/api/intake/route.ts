import { GoogleGenAI } from "@google/genai";
import { NextResponse } from "next/server";
import { MODELS } from "@/lib/data/models";
import {
  parseIntake,
  INTAKE_PROMPT,
  INTAKE_FALLBACK,
} from "@/lib/intake";


const MAX_INPUT_LENGTH = 1000;
const MAX_OUTPUT_TOKENS = 4096;

export async function POST(request: Request) {
  // Production remains disabled until protection
  // and spending safeguards are implemented.
  if (
    process.env.NODE_ENV !== "development" ||
    process.env.INTAKE_LOCAL_ENABLED !== "true"
  ) {
    return NextResponse.json({
      ok: false,
      message:
        "AI intake is currently unavailable. Please use the manual form.",
    });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  const model = process.env.GEMINI_INTAKE_MODEL;

  if (!apiKey || !model) {
    return NextResponse.json({
      ok: false,
      message: INTAKE_FALLBACK,
    });
  }

  try {
    const body = await request.json();

    if (
      typeof body?.text !== "string" ||
      body.text.trim().length === 0 ||
      body.text.length > MAX_INPUT_LENGTH
    ) {
      return NextResponse.json(
        {
          ok: false,
          message:
            "Enter a workload description of 1 to 1000 characters.",
        },
        { status: 400 }
      );
    }

    const catalogue = MODELS.map((m) => ({
      id: m.id,
      name: m.name,
    }));

    const ai = new GoogleGenAI({ apiKey });

    const response = await ai.models.generateContent({
      model,
      contents: body.text.trim(),
      config: {
        systemInstruction:
          INTAKE_PROMPT +
          "\nAllowed model catalogue:\n" +
          JSON.stringify(catalogue),
        responseMimeType: "application/json",
        maxOutputTokens: MAX_OUTPUT_TOKENS,
        abortSignal: AbortSignal.timeout(20000),
      },
    });

    const result = parseIntake(
      response.text ?? "",
      MODELS.map((m) => m.id)
    );

    return NextResponse.json(result);
  } catch {
    return NextResponse.json({
      ok: false,
      message: INTAKE_FALLBACK,
    });
  }
}