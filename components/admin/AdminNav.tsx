"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const items = [
  { href: "/admin", label: "Dashboard" },
  { href: "/admin/orders", label: "Orders" },
  { href: "/admin/enquiries", label: "Enquiries" },
  { href: "/admin/catalog", label: "Catalog" },
];

export default function AdminNav() {
  const pathname = usePathname();

  return (
    <nav className="mt-8 flex flex-wrap gap-2 border-b border-ink/10 pb-4">
      {items.map((item) => {
        const active =
          item.href === "/admin"
            ? pathname === "/admin"
            : pathname.startsWith(item.href);
        return (
          <Link
            key={item.href}
            href={item.href}
            className={`rounded-full px-5 py-2.5 text-[13px] font-medium transition-colors ${
              active
                ? "bg-ink text-bone"
                : "border border-ink/15 text-ink/60 hover:border-ink hover:text-ink"
            }`}
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
