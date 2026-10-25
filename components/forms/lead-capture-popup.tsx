"use client";

import { X } from "lucide-react";
import type { FormEvent } from "react";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const DISMISS_KEY = "propvista_lead_dismissed_at";

export function LeadCapturePopup() {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  useEffect(() => {
    const dismissedAt = Number(localStorage.getItem(DISMISS_KEY) || 0);
    const oneDay = 24 * 60 * 60 * 1000;
    if (Date.now() - dismissedAt < oneDay) {
      return;
    }

    const timer = window.setTimeout(() => {
      setOpen(true);
    }, 18000);

    return () => window.clearTimeout(timer);
  }, []);

  function closePopup() {
    localStorage.setItem(DISMISS_KEY, Date.now().toString());
    setOpen(false);
  }

  async function submitLead(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(null);

    const response = await fetch("/api/leads", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, phone })
    });

    const data = await response.json();

    setLoading(false);

    if (!response.ok) {
      const phoneError = data?.fieldErrors?.phone?.[0];
      const nameError = data?.fieldErrors?.name?.[0];
      setError(phoneError || nameError || data?.error || "Unable to submit lead");
      return;
    }

    setSuccess("Thank you. Our advisor will call you shortly.");
    localStorage.setItem(DISMISS_KEY, Date.now().toString());
    window.setTimeout(() => setOpen(false), 1800);
  }

  if (!open) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-brand-900/55 p-4 sm:items-center">
      <div className="w-full max-w-md rounded-2xl border border-brand-200 bg-white p-5 shadow-2xl">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent-600">Quick Assistance</p>
            <h3 className="mt-1 text-xl font-bold text-brand-900">Get a Callback from Jaipur Property Advisor</h3>
          </div>
          <button aria-label="Close" onClick={closePopup} className="rounded-full p-1 text-brand-700 hover:bg-brand-50">
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={submitLead} className="mt-4 space-y-3">
          <div>
            <label htmlFor="lead-name" className="mb-1 block text-sm font-medium text-brand-900">
              Name <span className="text-gray-500 font-normal text-xs ml-1">(Optional)</span>
            </label>
            <Input id="lead-name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Enter your name" />
          </div>
          <div>
            <label htmlFor="lead-phone" className="mb-1 block text-sm font-medium text-brand-900">
              Mobile Number <span className="text-red-500" aria-hidden="true">*</span>
            </label>
            <Input id="lead-phone" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="Enter your 10-digit mobile number" required />
          </div>
          {error && <p className="text-sm font-medium text-red-600">{error}</p>}
          {success && <p className="text-sm font-medium text-green-700">{success}</p>}
          <div className="flex gap-2">
            <Button type="submit" className="w-full" disabled={loading}>
              {loading ? "Submitting..." : "Request Callback"}
            </Button>
            <Button type="button" variant="outline" onClick={closePopup}>
              Later
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
