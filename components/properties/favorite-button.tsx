"use client";

import { Heart } from "lucide-react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";

export function FavoriteButton({ propertyId }: { propertyId: string }) {
  const { data: session } = useSession();
  const router = useRouter();

  async function toggleFavorite() {
    if (!session?.user) {
      router.push("/login");
      return;
    }

    await fetch("/api/favorites", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ propertyId })
    });

    router.refresh();
  }

  return (
    <button onClick={toggleFavorite} aria-label="Toggle favorite" className="rounded-full border border-brand-100 p-2 text-brand-700 hover:bg-brand-50">
      <Heart className="h-4 w-4" />
    </button>
  );
}
