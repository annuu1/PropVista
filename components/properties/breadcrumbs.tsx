import Link from "next/link";
import { Route } from "next";

export function Breadcrumbs({ items }: { items: Array<{ label: string; href?: Route }> }) {
  return (
    <nav aria-label="Breadcrumb" className="text-sm text-brand-700">
      <ol className="flex flex-wrap items-center gap-2">
        {items.map((item, index) => (
          <li key={item.label} className="flex items-center gap-2">
            {item.href ? <Link href={item.href}>{item.label}</Link> : <span>{item.label}</span>}
            {index < items.length - 1 && <span>/</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
}
