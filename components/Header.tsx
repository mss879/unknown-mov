"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import LogoMark from "./LogoMark";
import { useCart } from "./CartProvider";

const nav = [
  { href: "/drops", label: "Drops" },
  { href: "/craft", label: "Craft" },
  { href: "/women", label: "Women" },
  { href: "/unknown-hour", label: "The Unknown Hour" },
  { href: "/notes", label: "Notes" },
  { href: "/shop", label: "Shop" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const { count } = useCart();

  return (
    <header className="sticky top-0 z-50 border-b border-ink/10 bg-bone/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 md:px-8">
        <Link
          href="/"
          className="flex items-center gap-2.5 text-ink"
          onClick={() => setOpen(false)}
        >
          <LogoMark className="h-7 w-7" />
          <span className="display text-lg tracking-wide">
            Unknown<span className="mx-1 align-middle text-[0.5em]">●</span>Movement
          </span>
        </Link>

        <nav className="hidden items-center gap-7 lg:flex">
          {nav.map((item) => {
            const active = pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`text-[13px] font-medium tracking-wide transition-colors hover:text-ink ${
                  active ? "text-ink underline underline-offset-8" : "text-ink/60"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/drops#drop-list"
            className="hidden rounded-full bg-ink px-5 py-2.5 text-[13px] font-medium text-bone transition-colors hover:bg-navy sm:block"
          >
            Join the Drop List
          </Link>
          <Link
            href="/cart"
            aria-label={`Cart, ${count} item${count === 1 ? "" : "s"}`}
            onClick={() => setOpen(false)}
            className={`flex h-10 items-center gap-2 rounded-full border px-4 text-[13px] font-medium transition-colors ${
              pathname.startsWith("/cart") || count > 0
                ? "border-ink text-ink"
                : "border-ink/15 text-ink/60 hover:border-ink hover:text-ink"
            }`}
          >
            Cart
            {count > 0 && (
              <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-ink px-1.5 text-[11px] text-bone">
                {count}
              </span>
            )}
          </Link>
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen(!open)}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-ink/15 lg:hidden"
          >
            <span className="relative block h-3 w-4">
              <span
                className={`absolute left-0 top-0 h-[1.5px] w-full bg-ink transition-transform ${
                  open ? "top-1/2 rotate-45" : ""
                }`}
              />
              <span
                className={`absolute bottom-0 left-0 h-[1.5px] w-full bg-ink transition-transform ${
                  open ? "bottom-auto top-1/2 -rotate-45" : ""
                }`}
              />
            </span>
          </button>
        </div>
      </div>

      {open && (
        <nav className="border-t border-ink/10 bg-bone px-5 pb-8 pt-4 lg:hidden">
          <ul className="space-y-1">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="display block py-2 text-3xl text-ink"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <Link
            href="/drops#drop-list"
            onClick={() => setOpen(false)}
            className="mt-6 inline-block rounded-full bg-ink px-6 py-3 text-sm font-medium text-bone"
          >
            Join the Drop List
          </Link>
        </nav>
      )}
    </header>
  );
}
