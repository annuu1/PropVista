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
    // We don't need to set isDeleting to false if it's successful because the row will be removed
    // But it's good practice in case of error or if refresh doesn't unmount immediately
    setIsDeleting(false);
  }

  return (
    <button
      onClick={onDelete}
      disabled={isDeleting}
      className="rounded-md border border-red-200 px-3 py-1.5 text-xs font-semibold text-red-700 disabled:opacity-50 disabled:cursor-not-allowed"
    >
      {isDeleting ? "Deleting..." : "Delete"}
    </button>
  );
}
