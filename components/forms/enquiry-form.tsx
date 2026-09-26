"use client";

import type { FormEvent } from "react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export function EnquiryForm({ propertyId }: { propertyId?: string }) {
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string[]>>({});

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    setLoading(true);
    setMessage(null);
    setFieldErrors({});

    const response = await fetch("/api/enquiries", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        propertyId,
        name: formData.get("name"),
        email: formData.get("email"),
        phone: formData.get("phone"),
        message: formData.get("message")
      })
    });

    setLoading(false);

    const data = await response.json();

    if (!response.ok) {
      setFieldErrors(data?.fieldErrors || {});
      setMessage(data?.error || "Unable to send enquiry. Please retry.");
      return;
    }

    setMessage("Enquiry submitted successfully. Our team will contact you shortly.");
    event.currentTarget.reset();
  }

  return (
    <form className="space-y-4 rounded-2xl border border-brand-100 bg-white p-5" onSubmit={onSubmit}>
      <h3 className="text-lg font-semibold mb-2">Request Property Call Back</h3>

      <div className="space-y-1.5">
        <label htmlFor="name" className="text-sm font-medium text-brand-900">
          Full Name <span className="text-red-500" aria-hidden="true">*</span>
        </label>
        <Input id="name" name="name" placeholder="Full Name" required />
        {fieldErrors.name?.[0] && <p className="text-xs text-red-600">{fieldErrors.name[0]}</p>}
      </div>

      <div className="space-y-1.5">
        <label htmlFor="enquiry-email" className="text-sm font-medium text-brand-900">
          Email Address <span className="text-red-500" aria-hidden="true">*</span>
        </label>
        <Input id="enquiry-email" type="email" name="email" placeholder="Email Address" required />
        {fieldErrors.email?.[0] && <p className="text-xs text-red-600">{fieldErrors.email[0]}</p>}
      </div>

      <div className="space-y-1.5">
        <label htmlFor="phone" className="text-sm font-medium text-brand-900">
          Phone Number <span className="text-red-500" aria-hidden="true">*</span>
        </label>
        <Input id="phone" name="phone" placeholder="Phone Number" required />
        {fieldErrors.phone?.[0] && <p className="text-xs text-red-600">{fieldErrors.phone[0]}</p>}
      </div>

      <div className="space-y-1.5">
        <label htmlFor="message" className="text-sm font-medium text-brand-900">
          Requirement <span className="text-red-500" aria-hidden="true">*</span>
        </label>
        <Textarea id="message" name="message" placeholder="Tell us your requirement" rows={4} required />
        {fieldErrors.message?.[0] && <p className="text-xs text-red-600">{fieldErrors.message[0]}</p>}
      </div>

      <Button type="submit" className="w-full mt-2" disabled={loading}>
        {loading ? "Sending..." : "Send Enquiry"}
      </Button>
      {message && <p className="text-sm text-brand-700">{message}</p>}
    </form>
  );
}
