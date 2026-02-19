import Link from "next/link";
import { Role } from "@prisma/client";
import { NAV_LINKS } from "@/lib/constants";
import { getSession } from "@/lib/session";

export async function Header() {
  const session = await getSession();

  return (
    <header className="border-b border-brand-100 bg-white/95 backdrop-blur">
      <div className="section-wrap flex h-16 items-center justify-between gap-6">
        <Link href="/" className="text-lg font-bold text-brand-900">
          PropVista Jaipur
        </Link>
        <nav className="hidden items-center gap-5 text-sm text-brand-700 md:flex">
          {NAV_LINKS.map((link) => (
            <Link key={link.label} href={link.href} className="hover:text-brand-900">
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-3 text-sm">
          {session?.user ? (
            <>
              <Link href="/favorites" className="rounded px-2 py-1 hover:bg-brand-50">
                Favorites
              </Link>
              {session.user.role === Role.ADMIN && (
                <Link href="/admin" className="rounded px-2 py-1 hover:bg-brand-50">
                  Dashboard
                </Link>
              )}
              <Link href="/api/auth/signout" className="rounded bg-brand-600 px-3 py-1.5 text-white hover:bg-brand-700">
                Logout
              </Link>
            </>
          ) : (
            <Link href="/login" className="rounded bg-brand-600 px-3 py-1.5 text-white hover:bg-brand-700">
              Login
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
