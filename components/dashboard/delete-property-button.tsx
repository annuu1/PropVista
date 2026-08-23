"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";

export function DeletePropertyButton({ id }: { id: string }) {
  const router = useRouter();
  const [isDeleting, setIsDeleting] = useState(false);

  async function onDelete() {
    const proceed = window.confirm("Delete this property?");
    if (!proceed) return;

    try {
      setIsDeleting(true);
      const response = await fetch(`/api/properties/${id}`, { method: "DELETE" });
      if (response.ok) {
        router.refresh();
      }
    } finally {
      setIsDeleting(false);
    }
  }

  return (
    <button
      onClick={onDelete}
      disabled={isDeleting}
      className="inline-flex items-center justify-center rounded-md border border-red-200 px-3 py-1.5 text-xs font-semibold text-red-700 transition-colors hover:bg-red-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 disabled:opacity-50 disabled:cursor-not-allowed"
    >
      {isDeleting ? (
        <>
          <Loader2 className="mr-1.5 h-3 w-3 animate-spin" />
          Deleting...
        </>
      ) : (
        "Delete"
      )}
    </button>
  );
}
