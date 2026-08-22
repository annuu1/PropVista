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
    try {
      const response = await fetch(`/api/properties/${id}`, { method: "DELETE" });
      if (response.ok) {
        router.refresh();
      } else {
        setIsDeleting(false);
      }
    } catch (error) {
      setIsDeleting(false);
    }
  }

  return (
    <button
      onClick={onDelete}
      disabled={isDeleting}
      aria-label="Delete property"
      className="rounded-md border border-red-200 px-3 py-1.5 text-xs font-semibold text-red-700 hover:bg-red-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
    >
      {isDeleting ? "Deleting..." : "Delete"}
    </button>
  );
}
