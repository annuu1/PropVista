"use client";

import { PhoneCall, Heart, LogOut, Menu, User, UserPlus, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

type HeaderUserMenuProps = {
  isLoggedIn: boolean;
  userName?: string | null;
  isAdmin?: boolean;
};

export function HeaderUserMenu({ isLoggedIn, userName, isAdmin = false }: HeaderUserMenuProps) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  return (
    <div ref={rootRef} className="relative" onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)}>
      <button
        type="button"
        aria-label="Open user menu"
        aria-expanded={open}
        aria-controls="user-menu-panel"
        className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 text-slate-700 transition hover:bg-slate-100"
        onClick={() => setOpen((prev) => !prev)}
      >
        {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
      </button>

      {open && (
        <div
          id="user-menu-panel"
          role="menu"
          aria-label="User options"
          className="absolute right-0 top-12 w-64 rounded-2xl border border-slate-200 bg-white p-2 shadow-2xl z-50"
        >
          <div className="rounded-xl bg-slate-50 px-3 py-2">
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-500">Profile</p>
            <p className="mt-0.5 truncate text-sm font-semibold text-slate-800">{isLoggedIn ? userName || "My Account" : "Guest User"}</p>
          </div>

          {/* Responsive Mobile Nav Links */}
          <div className="xl:hidden border-b border-slate-100 pb-2 mb-2 mt-2 flex flex-col gap-0.5">
            <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400 px-3 py-1">Navigate</p>
            <Link
              href="/buy"
              role="menuitem"
              onClick={() => setOpen(false)}
              className="flex items-center gap-2 rounded-lg px-3 py-1.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-100"
            >
              Buy Properties
            </Link>
            <Link
              href="/rent"
              role="menuitem"
              onClick={() => setOpen(false)}
              className="flex items-center gap-2 rounded-lg px-3 py-1.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-100"
            >
              Rent Properties
            </Link>
            <Link
              href="/projects"
              role="menuitem"
              onClick={() => setOpen(false)}
              className="flex items-center gap-2 rounded-lg px-3 py-1.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-100"
            >
              New Projects
            </Link>
            <Link
              href="/contact"
              role="menuitem"
              onClick={() => setOpen(false)}
              className="flex items-center gap-2 rounded-lg px-3 py-1.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-100"
            >
              Contact Agents
            </Link>
          </div>

          <div className="mt-2 space-y-1">
            {isLoggedIn ? (
              <>
                {isAdmin && (
                  <Link
                    href="/admin"
                    role="menuitem"
                    className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100"
                  >
                    <User className="h-4 w-4 text-slate-500" />
                    Admin Panel
                  </Link>
                )}
                <Link
                  href="/dashboard"
                  role="menuitem"
                  className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100"
                >
                  <User className="h-4 w-4 text-slate-500" />
                  My Dashboard
                </Link>
                <Link
                  href="/favorites"
                  role="menuitem"
                  className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100"
                >
                  <Heart className="h-4 w-4 text-slate-500" />
                  Saved Properties
                </Link>
                <Link
                  href={isAdmin ? "/admin/enquiries" : "/contact"}
                  role="menuitem"
                  className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100"
                >
                  <PhoneCall className="h-4 w-4 text-slate-500" />
                  My Inquiries
                </Link>
                <Link
                  href="/api/auth/signout"
                  role="menuitem"
                  className="mt-1 flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-sm font-semibold text-slate-800 transition hover:bg-slate-100"
                >
                  <LogOut className="h-4 w-4 text-slate-500" />
                  Logout
                </Link>
              </>
            ) : (
              <>
                <Link
                  href="/login"
                  role="menuitem"
                  className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100"
                >
                  <User className="h-4 w-4 text-slate-500" />
                  Sign In
                </Link>
                <Link
                  href="/register"
                  role="menuitem"
                  className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100"
                >
                  <UserPlus className="h-4 w-4 text-slate-500" />
                  Sign Up
                </Link>
                <Link
                  href="/favorites"
                  role="menuitem"
                  className="mt-1 flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-sm font-semibold text-slate-800 transition hover:bg-slate-100"
                >
                  <Heart className="h-4 w-4 text-slate-500" />
                  Saved Properties
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
