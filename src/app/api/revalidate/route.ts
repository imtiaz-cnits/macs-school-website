import { revalidatePath, revalidateTag } from "next/cache";
import { NextRequest, NextResponse } from "next/server";
import {
  filterRevalidatePayload,
  verifyRevalidateWebhook,
} from "@/lib/server/websiteSecurity";

export const dynamic = "force-dynamic";

export async function POST(request: NextRequest) {
  const secret = (process.env.MACS_REVALIDATE_SECRET ?? "").trim();
  if (!secret) {
    return NextResponse.json(
      { error: "Revalidation webhook is not configured." },
      { status: 503, headers: { "Cache-Control": "no-store" } },
    );
  }

  const rawBody = await request.text();
  const verification = verifyRevalidateWebhook({
    timestampHeader: request.headers.get("x-macs-webhook-timestamp"),
    signatureHeader: request.headers.get("x-macs-webhook-signature"),
    rawBody,
    secret,
    toleranceSeconds: 120,
  });

  if (!verification.valid) {
    return NextResponse.json(
      { error: "Unauthorized webhook signature.", code: verification.code },
      { status: 401, headers: { "Cache-Control": "no-store" } },
    );
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(rawBody);
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON payload." },
      { status: 400, headers: { "Cache-Control": "no-store" } },
    );
  }

  const filtered = filterRevalidatePayload(parsed);
  if (!filtered || (filtered.tags.length === 0 && filtered.paths.length === 0)) {
    return NextResponse.json(
      { error: "No allowed tags or paths provided." },
      { status: 400, headers: { "Cache-Control": "no-store" } },
    );
  }

  for (const tag of filtered.tags) {
    if (filtered.mode === "expire") {
      revalidateTag(tag, { expire: 0 });
    } else {
      revalidateTag(tag, "max");
    }
  }

  for (const path of filtered.paths) {
    revalidatePath(path);
  }

  return NextResponse.json(
    {
      revalidated: true,
      mode: filtered.mode,
      tags: filtered.tags,
      paths: filtered.paths,
    },
    { status: 200, headers: { "Cache-Control": "no-store" } },
  );
}
