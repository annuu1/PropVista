import { Role } from "@prisma/client";
import { redirect } from "next/navigation";
import { getSession } from "@/lib/session";

export async function requireAuth() {
  const session = await getSession();
  if (!session?.user) {
    redirect("/login");
  }
  return session;
}

export async function requireAdmin() {
  const session = await requireAuth();
  if (session.user.role !== Role.ADMIN) {
    redirect("/");
  }
  return session;
}
