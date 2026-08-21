"use client";

import { Heart, Loader2 } from "lucide-react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useState } from "react";

export function FavoriteButton({ propertyId }: { propertyId: string }) {
  const { data: session } = useSession();
  const router = useRouter();
  const [isPending, setIsPending] = useState(false);

  async function toggleFavorite(e: React.MouseEvent) {
    e.preventDefault(); // Prevent navigating to property detail page when clicked
    e.stopPropagation();

    if (!session?.user) {
      router.push("/login");
      return;
    }

    setIsPending(true);
    try {
      await fetch("/api/favorites", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ propertyId })
      });
      router.refresh();
    } finally {
      setIsPending(false);
    }
  }

  return (
    <button
      onClick={toggleFavorite}
      aria-label="Toggle favorite"
      disabled={isPending}
      className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-900/60 border border-white/20 text-white shadow backdrop-blur-md transition-all duration-300 hover:bg-white hover:text-red-500 hover:scale-110 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-slate-900/60 disabled:hover:text-white disabled:hover:scale-100"
    >
      {isPending ? (
        <Loader2 className="h-4 w-4 animate-spin" />
      ) : (
        <Heart className="h-4.5 w-4.5 transition-colors" />
      )}
    </button>
  );
}
