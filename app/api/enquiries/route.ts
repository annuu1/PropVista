import { Role } from "@prisma/client";
import { NextResponse } from "next/server";
import { checkRateLimit } from "@/lib/rate-limit";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/session";
import { enquirySchema } from "@/lib/validations";

export async function GET() {
  const session = await getSession();
  if (!session?.user || session.user.role !== Role.ADMIN) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const enquiries = await prisma.enquiry.findMany({
    include: { property: true },
    orderBy: { createdAt: "desc" }
  });

  return NextResponse.json(enquiries);
}

export async function POST(request: Request) {
  const forwardedFor = request.headers.get("x-forwarded-for") || "unknown";
  const rateOk = checkRateLimit(`enquiry:${forwardedFor}`, 8, 60000);

  if (!rateOk) {
    return NextResponse.json({ error: "Too many requests. Please retry shortly." }, { status: 429 });
  }

  const payload = await request.json();
  const parsed = enquirySchema.safeParse(payload);

  if (!parsed.success) {
    const flattened = parsed.error.flatten();
    return NextResponse.json(
      { error: flattened.formErrors[0] || "Validation failed", fieldErrors: flattened.fieldErrors },
      { status: 400 }
    );
  }

  const session = await getSession();

  const enquiry = await prisma.enquiry.create({
    data: {
      ...parsed.data,
      userId: session?.user?.id
    }
  });

  return NextResponse.json(enquiry, { status: 201 });
}
