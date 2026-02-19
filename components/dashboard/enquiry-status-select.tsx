"use client";

import { EnquiryStatus } from "@prisma/client";
import { useRouter } from "next/navigation";

export function EnquiryStatusSelect({ id, status }: { id: string; status: EnquiryStatus }) {
  const router = useRouter();

  async function onChange(nextStatus: string) {
    await fetch(`/api/admin/enquiries/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: nextStatus })
    });

    router.refresh();
  }

  return (
    <select
      defaultValue={status}
      onChange={(event) => onChange(event.target.value)}
      className="rounded-md border border-brand-100 px-3 py-2 text-sm"
    >
      {Object.values(EnquiryStatus).map((value) => (
        <option key={value} value={value}>
          {value}
        </option>
      ))}
    </select>
  );
}
