import Link from "next/link";
import type { Route } from "next";

type BrandLogoProps = {
  compact?: boolean;
  href?: Route;
  className?: string;
  tone?: "dark" | "light";
};

export function BrandLogo({ compact = false, href = "/", className = "", tone = "dark" }: BrandLogoProps) {
  const titleColor = tone === "light" ? "text-white" : "text-brand-900";
  const subtitleColor = tone === "light" ? "text-slate-300" : "text-brand-600";

  const content = (
    <>
      <svg
        aria-hidden="true"
        className={compact ? "h-8 w-8" : "h-10 w-10"}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <rect x="4" y="4" width="56" height="56" rx="16" fill="#2F2919" />
        <path d="M14 44L31.5 22L50 44H43V52H21V44H14Z" fill="#F6F6EF" />
        <rect x="28" y="40" width="8" height="12" rx="2" fill="#0F766E" />
        <circle cx="46" cy="18" r="7" fill="#8A7B4B" />
      </svg>
      {!compact && (
        <span className="flex flex-col leading-tight">
          <span className={`text-lg font-bold tracking-tight ${titleColor}`}>PropVista</span>
          <span className={`text-xs font-semibold uppercase tracking-[0.16em] ${subtitleColor}`}>Jaipur</span>
        </span>
      )}
    </>
  );

  return (
    <Link href={href} className={`inline-flex items-center gap-2.5 ${className}`.trim()}>
      {content}
    </Link>
  );
}
