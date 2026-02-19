import { Role } from "@prisma/client";
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/session";

export async function GET() {
  const session = await getSession();
  if (!session?.user || session.user.role !== Role.ADMIN) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const [properties, enquiries, users, featured] = await Promise.all([
    prisma.property.count(),
    prisma.enquiry.count(),
    prisma.user.count(),
    prisma.property.count({ where: { featured: true } })
  ]);

  return NextResponse.json({ properties, enquiries, users, featured });
}
