import type { TextareaHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export function Textarea(props: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <textarea
      className={cn(
        "w-full rounded-md border border-brand-100 bg-white/90 px-3 py-2 text-sm text-brand-900 shadow-sm outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-100",
        props.className
      )}
      {...props}
    />
  );
}
