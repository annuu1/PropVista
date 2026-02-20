import { NextResponse } from "next/server";
import { checkRateLimit } from "@/lib/rate-limit";
import { prisma } from "@/lib/prisma";
import { leadSchema } from "@/lib/validations";

export async function POST(request: Request) {
  const forwardedFor = request.headers.get("x-forwarded-for") || "unknown";
  const rateOk = checkRateLimit(`lead:${forwardedFor}`, 4, 60000);

  if (!rateOk) {
    return NextResponse.json({ error: "Too many requests. Please retry shortly." }, { status: 429 });
  }

  const payload = await request.json();
  const parsed = leadSchema.safeParse(payload);

  if (!parsed.success) {
    const flattened = parsed.error.flatten();
    return NextResponse.json(
      { error: flattened.formErrors[0] || "Validation failed", fieldErrors: flattened.fieldErrors },
      { status: 400 }
    );
  }

  const digits = parsed.data.phone.replace(/\D/g, "");

  await prisma.enquiry.create({
    data: {
      name: parsed.data.name?.trim() || "Website Visitor",
      email: `lead-${digits}@propvista.local`,
      phone: digits,
      message: "Lead captured from timed phone popup"
    }
  });

  return NextResponse.json({ ok: true });
}
