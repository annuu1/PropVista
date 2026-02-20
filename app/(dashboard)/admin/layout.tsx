import type { ReactNode } from "react";
import { AdminNav } from "@/components/dashboard/admin-nav";
import { requireAdmin } from "@/lib/guards";

export const dynamic = "force-dynamic";

export default async function AdminLayout({ children }: { children: ReactNode }) {
  await requireAdmin();

  return (
    <section className="section-wrap mt-8 grid gap-5 lg:grid-cols-[260px_1fr]">
      <AdminNav />
      <div>{children}</div>
    </section>
  );
}
