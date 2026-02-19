import Link from "next/link";
import { Route } from "next";

interface NavLink {
  href: Route | URL;
  label: string;
}

const links: NavLink[] = [
  { href: "/admin", label: "Overview" },
  { href: "/admin/properties", label: "Properties" },
  { href: "/admin/properties/new" as Route, label: "Add Property" },
  { href: "/admin/enquiries", label: "Enquiries" },
  { href: "/admin/users", label: "Users" }
];

export function AdminNav() {
  return (
    <aside className="rounded-2xl border border-brand-100 bg-white p-4">
      <h2 className="mb-4 text-lg font-semibold">Admin Panel</h2>
      <nav className="space-y-2">
        {links.map((link) => (
          <Link key={link.label} href={link.href} className="block rounded-md px-3 py-2 text-sm text-brand-700 hover:bg-brand-50">
            {link.label}
          </Link>
        ))}
      </nav>
    </aside>
  );
}
