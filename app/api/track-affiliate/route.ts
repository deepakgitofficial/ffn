import { NextResponse } from "next/server";
import { z } from "zod";

const TrackClickSchema = z.object({
  productId: z.number().int().positive(),
  productSlug: z.string().min(1).max(120),
  network: z.string().min(1).max(40),
  placement: z.string().min(1).max(60),
});

/**
 * Privacy-conscious outbound affiliate click telemetry endpoint.
 * Validates payload with Zod and avoids storing cookies, IP addresses, or PII.
 */
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = TrackClickSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { ok: false, error: "Invalid telemetry payload" },
        { status: 400 }
      );
    }

    // In production, forward aggregate non-PII event counts to your analytics store.
    return NextResponse.json({ ok: true }, { status: 202 });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Malformed request" },
      { status: 400 }
    );
  }
}
