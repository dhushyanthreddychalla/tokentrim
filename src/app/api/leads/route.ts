import { NextResponse } from "next/server";
import { z } from "zod";
import { Resend } from "resend";
import { Redis } from "@upstash/redis";
import { createHash } from "node:crypto";
import { WorkloadSchema } from "@/lib/schemas";
import { saveReport } from "@/lib/reportStorage";
import { getSupabase } from "@/lib/supabaseServer";
import { allowPublicWrite } from "@/lib/publicLimits";

const LeadSchema = z.object({
  email: z.string().trim().email().max(254),
  company: z.string().trim().max(150),
  role: z.string().trim().max(100),
  spendBand: z.enum([
    "under_100",
    "100_500",
    "500_1000",
    "1000_5000",
    "over_5000",
    "undisclosed",
  ]),
  consent: z.literal(true),
  lines: WorkloadSchema,
});

async function readBody(request: Request) {
  const reader = request.body?.getReader();

  if (!reader) throw new Error("Missing request");

  const decoder = new TextDecoder();
  let bytes = 0;
  let text = "";

  try {
    while (true) {
      const { done, value } = await reader.read();

      if (done) break;

      bytes += value.byteLength;

      if (bytes > 16384) {
        await reader.cancel();
        throw new Error("Request too large");
      }

      text += decoder.decode(value, { stream: true });
    }

    return JSON.parse(text + decoder.decode());
  } finally {
    reader.releaseLock();
  }
}

async function sendReportEmail(
  email: string,
  path: string
): Promise<boolean> {
  try {
    const apiKey = process.env.RESEND_API_KEY;
    const from = process.env.RESEND_FROM_EMAIL;
    const base = process.env.APP_URL;
    const testRecipient =
      process.env.RESEND_TEST_RECIPIENT?.toLowerCase().trim();

    if (!apiKey || !from || !base) return false;

    if (
      (testRecipient && email !== testRecipient) ||
      (from.includes("@resend.dev") && !testRecipient)
    ) {
      return false;
    }

    const appUrl = new URL(base);

    if (appUrl.protocol !== "https:") return false;

    const link = new URL(path, appUrl.origin).toString();

    // Prevent repeated emails to the same recipient.
    const hash = createHash("sha256")
      .update(email)
      .digest("hex");

    const reserved = await Redis.fromEnv().set(
      `tokentrim:email:${hash}`,
      "1",
      { nx: true, ex: 86400 }
    );

    if (reserved !== "OK") return false;

    const resend = new Resend(apiKey);

    const { data, error } = await resend.emails.send({
      from,
      to: email,
      subject: "Your TokenTrim optimisation report",
      text:
        "Thank you for using TokenTrim.\n\n" +
        "Your LLM cost optimisation report is available here:\n" +
        link +
        "\n\nSavings are estimates and should be reviewed before implementation.",
    });

    return !error && !!data;
  } catch {
    return false;
  }
}

export async function POST(request: Request) {
  try {
    const body = await readBody(request);
    const parsed = LeadSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          ok: false,
          message: "Please check your details and consent.",
        },
        { status: 400 }
      );
    }

    if (!(await allowPublicWrite(request, "leads"))) {
      return NextResponse.json(
        {
          ok: false,
          message:
            "Submission limit reached. Please try later.",
        },
        { status: 429 }
      );
    }

    const lead = parsed.data;

    const reportId = await saveReport(lead.lines);
    const email = lead.email.toLowerCase();

    const db = getSupabase();

    const { error } = await db.from("leads").insert({
      report_id: reportId,
      email,
      company: lead.company || null,
      role: lead.role || null,
      spend_band: lead.spendBand,
    });

    if (error) {
      throw new Error("Lead could not be saved");
    }

    const path = `/r/${reportId}`;

    const emailSent = await sendReportEmail(email, path);

    return NextResponse.json({
      ok: true,
      emailSent,
      path,
      message: emailSent
        ? "Report saved and email submitted successfully."
        : "Report saved. Email unavailable; use the report link below.",
    });
  } catch {
    return NextResponse.json(
      {
        ok: false,
        message:
          "Unable to save your details. Please try again.",
      },
      { status: 500 }
    );
  }
}