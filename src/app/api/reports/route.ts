import { NextResponse } from "next/server";
import { WorkloadSchema } from "@/lib/schemas";
import { saveReport } from "@/lib/reportStorage";
import { allowPublicWrite } from "@/lib/publicLimits";

export async function POST(request: Request) {
  try {
    const reader = request.body?.getReader();

    if (!reader) {
      return NextResponse.json(
        { ok: false, message: "Missing request body" },
        { status: 400 }
      );
    }

    let bytes = 0;
    let text = "";
    const decoder = new TextDecoder();

    try {
      while (true) {
        const { done, value } = await reader.read();

        if (done) break;

        bytes += value.byteLength;

        if (bytes > 16384) {
          await reader.cancel();

          return NextResponse.json(
            { ok: false, message: "Report is too large" },
            { status: 413 }
          );
        }

        text += decoder.decode(value, { stream: true });
      }

      text += decoder.decode();
    } finally {
      reader.releaseLock();
    }

    const body = JSON.parse(text);
    const parsed = WorkloadSchema.safeParse(body?.lines);

    if (!parsed.success) {
      return NextResponse.json(
        { ok: false, message: "Invalid workload data" },
        { status: 400 }
      );
    }

    if (!(await allowPublicWrite(request, "reports"))) {
      return NextResponse.json(
        { ok: false, message: "Report sharing limit reached" },
        { status: 429 }
      );
    }

    const id = await saveReport(parsed.data);

    return NextResponse.json({
      ok: true,
      id,
      path: `/r/${id}`,
    });
  } catch {
    return NextResponse.json(
      {
        ok: false,
        message: "Unable to save report. Please try again.",
      },
      { status: 500 }
    );
  }
}