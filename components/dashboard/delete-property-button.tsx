"use client";

import { Loader2 } from "lucide-react";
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
    // Note: We don't necessarily need to set isDeleting(false) if the page refreshes/navigates,
    // but doing it for safety in case of error (though currently errors aren't handled here)
    if (!response.ok) {
        setIsDeleting(false);
    }
  }

  return (
    <button
      onClick={onDelete}
      disabled={isDeleting}
      className="inline-flex items-center gap-1.5 rounded-md border border-red-200 px-3 py-1.5 text-xs font-semibold text-red-700 hover:bg-red-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
      aria-label="Delete property"
    >
      {isDeleting ? (
        <>
          <Loader2 className="h-3 w-3 animate-spin" aria-hidden="true" />
          <span>Deleting...</span>
        </>
      ) : (
        "Delete"
      )}
    </button>
  );
}
