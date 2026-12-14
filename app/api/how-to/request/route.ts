import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { z } from "zod";
import { howToRequestLimiter, globalFormLimiter, GLOBAL_KEY } from "@/lib/rate-limit";
import { getClientIp } from "@/lib/security";
import { allowedOrigin, cleanStrings } from "@/lib/formGuard";

const schema = z.object({
  query: z.string().trim().min(3, "Query must be at least 3 characters").max(300, "Query cannot exceed 300 characters"),
  email: z.string().trim().email("Invalid email address").max(254, "Email cannot exceed 254 characters"),
});

export async function POST(req: NextRequest) {
  const origin = req.headers.get("origin") || req.headers.get("referer") || "";
  if (!allowedOrigin(origin)) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const ip = getClientIp(req);
  if (howToRequestLimiter.isRateLimited(`howto_req_${ip}`) || globalFormLimiter.isRateLimited(GLOBAL_KEY)) {
    return NextResponse.json(
      { error: "Too many requests. Please try again later." },
      { status: 429 }
    );
  }

  try {
    const body = await req.json();
    const parsed = schema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid request data." }, { status: 400 });
    }

    const { query, email } = cleanStrings(parsed.data);

    await prisma.howToRequest.create({
      data: { query, email },
    });

    // Return only success: echoing the stored record leaks internal ids
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Failed to submit how-to request:", error);
    return NextResponse.json(
      { error: "Failed to submit request" },
      { status: 500 }
    );
  }
}
