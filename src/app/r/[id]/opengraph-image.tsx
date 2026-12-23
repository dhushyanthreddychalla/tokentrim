import { createReportImage } from "@/lib/reportImage";

export const alt = "TokenTrim estimated LLM cost savings";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default async function OpenGraphImage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  return createReportImage(id);
}