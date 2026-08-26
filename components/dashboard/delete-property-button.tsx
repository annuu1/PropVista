"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export function DeletePropertyButton({ id }: { id: string }) {
  const router = useRouter();
  const [isDeleting, setIsDeleting] = useState(false);

  async function onDelete() {
    const proceed = window.confirm("Delete this property?");
    if (!proceed) return;

    setIsDeleting(true);
    const response = await fetch(`/api/properties/${id}`, { method: "DELETE" });
    if (response.ok) {
      router.refresh();
    }
    // We don't necessarily need to set isDeleting to false if successful since the component will unmount or refresh,
    // but we should set it to false on error or if we want to be safe.
    setIsDeleting(false);
  }

  return (
    <button
      onClick={onDelete}
      disabled={isDeleting}
      className="rounded-md border border-red-200 px-3 py-1.5 text-xs font-semibold text-red-700 transition-colors hover:bg-red-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 disabled:cursor-not-allowed disabled:opacity-50"
    >
      {isDeleting ? "Deleting..." : "Delete"}
    </button>
  );
}
