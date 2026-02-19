import { EnquiryStatusSelect } from "@/components/dashboard/enquiry-status-select";
import { prisma } from "@/lib/prisma";

export default async function AdminEnquiriesPage() {
  const enquiries = await prisma.enquiry.findMany({
    include: { property: true },
    orderBy: { createdAt: "desc" }
  });

  return (
    <div className="space-y-4">
      <h1 className="text-3xl font-bold">Manage Enquiries</h1>
      <div className="space-y-3">
        {enquiries.map((enquiry) => (
          <article key={enquiry.id} className="rounded-xl border border-brand-100 bg-white p-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="font-semibold">{enquiry.name} ({enquiry.phone})</p>
                <p className="text-sm text-brand-700">{enquiry.email}</p>
                <p className="text-sm text-brand-700">{enquiry.property?.title || "General enquiry"}</p>
              </div>
              <EnquiryStatusSelect id={enquiry.id} status={enquiry.status} />
            </div>
            <p className="mt-3 text-sm text-brand-700">{enquiry.message}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
