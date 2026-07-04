import Link from "next/link";
import LogoMark from "./LogoMark";

const primary = [
  { href: "/drops", label: "Drops" },
  { href: "/craft", label: "Craft" },
  { href: "/women", label: "Women" },
  { href: "/unknown-hour", label: "The Unknown Hour" },
  { href: "/notes", label: "Notes" },
  { href: "/contact", label: "Contact" },
  { href: "https://instagram.com", label: "Instagram" },
];

const secondary = [
  { href: "/philosophy", label: "Philosophy" },
  { href: "/endurance", label: "Endurance" },
  { href: "/manual", label: "The Movement Manual" },
  { href: "/shop", label: "Shop" },
];

export default function Footer() {
  return (
    <footer className="bg-ink text-bone">
      <div className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-28">
        <p className="eyebrow text-bone/50">[ Unknown Movement — EST 2025 ]</p>
        <p className="display mt-8 max-w-4xl text-4xl md:text-6xl">
          Built for those who understand that the finest things rarely need to
          introduce themselves.
        </p>

        <div className="mt-16 flex flex-col gap-12 border-t border-bone/15 pt-12 md:flex-row md:justify-between">
          <div className="flex items-start gap-3">
            <LogoMark className="h-9 w-9" />
            <div>
              <p className="display text-xl">
                Unknown<span className="mx-1 align-middle text-[0.5em]">●</span>Movement
              </p>
              <p className="mt-2 max-w-xs text-sm leading-relaxed text-bone/60">
                A minimal endurance wear house built around taste, craft, and
                movement. Cycling first. Endurance always.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-12 sm:grid-cols-2">
            <ul className="space-y-3">
              {primary.map((l) => (
                <li key={l.label}>
                  <Link
                    href={l.href}
                    className="text-sm text-bone/70 transition-colors hover:text-bone"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
            <ul className="space-y-3">
              {secondary.map((l) => (
                <li key={l.label}>
                  <Link
                    href={l.href}
                    className="text-sm text-bone/70 transition-colors hover:text-bone"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-3 border-t border-bone/15 pt-8 text-xs text-bone/45 md:flex-row md:items-center md:justify-between">
          <p>© 2025 Unknown Movement. Moments, not collections.</p>
          <p className="eyebrow">Stay quiet. Stay precise. Stay unknown enough to keep moving.</p>
        </div>
      </div>
    </footer>
  );
}
