"use client";

import { signIn } from "next-auth/react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import type { Route } from "next";
import type { FormEvent } from "react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const next = searchParams.get("next") || "/";
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    const formData = new FormData(event.currentTarget);
    const response = await signIn("credentials", {
      email: formData.get("email"),
      password: formData.get("password"),
      redirect: false
    });

    if (response?.error) {
      setError("Invalid credentials");
      setLoading(false);
      return;
    }

    const sessionResponse = await fetch("/api/auth/session");
    const session = await sessionResponse.json();
    const target = next !== "/" ? next : session?.user?.role === "ADMIN" ? "/admin" : "/";
    router.push(target as Route);

    router.refresh();
  }

  return (
    <div className="rounded-2xl border border-brand-100 bg-white p-6">
      <h1 className="text-2xl font-bold">Login</h1>
      <form className="mt-5 space-y-4" onSubmit={handleSubmit}>
        <div className="space-y-1">
          <label htmlFor="email" className="text-sm font-medium text-slate-700">
            Email <span className="text-red-500" aria-hidden="true">*</span>
          </label>
          <Input id="email" name="email" type="email" placeholder="Enter your email address" required />
        </div>
        <div className="space-y-1">
          <label htmlFor="password" className="text-sm font-medium text-slate-700">
            Password <span className="text-red-500" aria-hidden="true">*</span>
          </label>
          <Input id="password" name="password" type="password" placeholder="Enter your password" required />
        </div>
        {error && <p className="text-sm text-red-600">{error}</p>}
        <Button className="w-full" type="submit" disabled={loading}>
          {loading ? "Logging in..." : "Login"}
        </Button>
        {process.env.NEXT_PUBLIC_GOOGLE_AUTH_ENABLED === "true" && (
          <Button
            className="w-full"
            type="button"
            variant="outline"
            onClick={() => signIn("google", { callbackUrl: next })}
          >
            Continue with Google
          </Button>
        )}
        <p className="text-sm text-brand-700">
          New user? <Link href="/register" className="font-semibold text-brand-900">Create account</Link>
        </p>
      </form>
    </div>
  );
}
