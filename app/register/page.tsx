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

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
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
      return;
    }

    router.push("/login");
  }

  return (
    <section className="section-wrap mt-14 max-w-md">
      <div className="rounded-2xl border border-brand-100 bg-white p-6">
        <h1 className="text-2xl font-bold">Create Account</h1>
        <form className="mt-5 space-y-3" onSubmit={handleSubmit}>
          <Input name="name" placeholder="Full Name" required />
          <Input name="email" type="email" placeholder="Email" required />
          <Input name="password" type="password" placeholder="Password" required />
          {error && <p className="text-sm text-red-600">{error}</p>}
          <Button className="w-full" type="submit">Create Account</Button>
          <p className="text-sm text-brand-700">
            Already have an account? <Link href="/login" className="font-semibold text-brand-900">Login</Link>
          </p>
        </form>
      </div>
    </section>
  );
}
