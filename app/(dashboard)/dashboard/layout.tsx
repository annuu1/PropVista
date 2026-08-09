import type { ReactNode } from "react";
import { DashboardNav } from "@/components/dashboard/dashboard-nav";
import { requireAuth } from "@/lib/guards";

export const dynamic = "force-dynamic";

export default async function DashboardLayout({ children }: { children: ReactNode }) {
  await requireAuth();

  return (
    <section className="section-wrap mt-8 grid gap-5 lg:grid-cols-[260px_1fr]">
      <DashboardNav />
      <div>{children}</div>
    </section>
  );
}
