import Link from "next/link";
import { Role } from "@prisma/client";
import { NAV_LINKS } from "@/lib/constants";
import { getSession } from "@/lib/session";

export async function Header() {
  const session = await getSession();

  return (
    <header className="sticky top-0 z-40 border-b border-white/60 bg-white/75 backdrop-blur-lg">
      <div className="section-wrap flex h-16 items-center justify-between gap-6">
        <Link href="/" className="text-lg font-bold tracking-tight text-brand-900">
          PropVista Jaipur
        </Link>
        <nav className="hidden items-center gap-5 text-sm font-semibold text-brand-700 md:flex">
          {NAV_LINKS.map((link) => (
            <Link key={link.label} href={link.href} className="rounded-md px-2 py-1 transition hover:bg-brand-50 hover:text-brand-900">
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-3 text-sm">
          {session?.user ? (
            <>
              <Link href="/favorites" className="rounded-md px-2 py-1.5 font-semibold hover:bg-brand-50">
                Favorites
              </Link>
              {session.user.role === Role.ADMIN && (
                <Link href="/admin" className="rounded-md px-2 py-1.5 font-semibold hover:bg-brand-50">
                  Dashboard
                </Link>
              )}
              <Link href="/api/auth/signout" className="rounded-md bg-brand-600 px-3 py-1.5 font-semibold text-white hover:bg-brand-700">
                Logout
              </Link>
            </>
          ) : (
            <Link href="/login" className="rounded-md bg-brand-600 px-3 py-1.5 font-semibold text-white hover:bg-brand-700">
              Login
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
