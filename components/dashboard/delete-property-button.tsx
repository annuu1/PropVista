"use client";

import { useRouter } from "next/navigation";

export function DeletePropertyButton({ id }: { id: string }) {
  const router = useRouter();

  async function onDelete() {
    const proceed = window.confirm("Delete this property?");
    if (!proceed) return;

    const response = await fetch(`/api/properties/${id}`, { method: "DELETE" });
    if (response.ok) {
      router.refresh();
    }
  }

  return (
    <button onClick={onDelete} className="rounded-md border border-red-200 px-3 py-1.5 text-xs font-semibold text-red-700">
      Delete
    </button>
  );
}
