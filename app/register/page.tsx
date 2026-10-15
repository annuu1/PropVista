"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import type { FormEvent } from "react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function RegisterPage() {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    const formData = new FormData(event.currentTarget);

    const response = await fetch("/api/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: formData.get("name"),
        email: formData.get("email"),
        password: formData.get("password")
      })
    });

    if (!response.ok) {
      const data = await response.json();
      setError(data.error || "Unable to register");
      setLoading(false);
      return;
    }

    router.push("/login");
  }

  return (
    <section className="section-wrap mt-14 max-w-md">
      <div className="rounded-2xl border border-brand-100 bg-white p-6">
        <h1 className="text-2xl font-bold">Create Account</h1>
        <form className="mt-5 space-y-3" onSubmit={handleSubmit}>
          <div className="space-y-1">
            <label htmlFor="name" className="block text-sm font-medium text-brand-900">
              Full Name <span className="text-red-500" aria-hidden="true">*</span>
            </label>
            <Input id="name" name="name" placeholder="Full Name" required />
          </div>
          <div className="space-y-1">
            <label htmlFor="email" className="block text-sm font-medium text-brand-900">
              Email <span className="text-red-500" aria-hidden="true">*</span>
            </label>
            <Input id="email" name="email" type="email" placeholder="Email" required />
          </div>
          <div className="space-y-1">
            <label htmlFor="password" className="block text-sm font-medium text-brand-900">
              Password <span className="text-red-500" aria-hidden="true">*</span>
            </label>
            <Input id="password" name="password" type="password" placeholder="Password" required />
          </div>
          {error && <p className="text-sm text-red-600">{error}</p>}
          <Button className="w-full" type="submit" disabled={loading}>
            {loading ? "Creating Account..." : "Create Account"}
          </Button>
          <p className="text-sm text-brand-700">
            Already have an account? <Link href="/login" className="font-semibold text-brand-900">Login</Link>
          </p>
        </form>
      </div>
    </section>
  );
}
