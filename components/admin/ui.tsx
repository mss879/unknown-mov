import type { ReactNode } from "react";

export function money(cents: number): string {
  const dollars = cents / 100;
  return Number.isInteger(dollars) ? `$${dollars}` : `$${dollars.toFixed(2)}`;
}

export function shortDate(iso: string): string {
  return new Date(iso).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export function timeOf(iso: string): string {
  return new Date(iso).toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
  });
}

const pillStyles: Record<string, string> = {
  pending: "bg-signal/30 text-ink border-ink/10",
  paid: "bg-olive text-bone border-transparent",
  fulfilled: "bg-ink text-bone border-transparent",
  cancelled: "bg-stone text-ink/60 border-transparent line-through",
  new: "bg-signal/30 text-ink border-ink/10",
  read: "bg-stone text-ink border-transparent",
  replied: "bg-olive text-bone border-transparent",
  contacted: "bg-olive text-bone border-transparent",
  archived: "bg-stone text-ink/60 border-transparent",
  join: "bg-stone text-ink border-transparent",
  lead: "bg-navy text-bone border-transparent",
};

export function StatusPill({ status }: { status: string }) {
  return (
    <span
      className={`eyebrow inline-block rounded-full border px-3 py-1.5 ${
        pillStyles[status] ?? "bg-stone text-ink border-transparent"
      }`}
    >
      {status}
    </span>
  );
}

export function StatCard({
  label,
  value,
  hint,
}: {
  label: string;
  value: string | number;
  hint?: string;
}) {
  return (
    <div className="rounded-3xl border border-ink/10 bg-white/40 p-6">
      <p className="eyebrow text-ink/50">{label}</p>
      <p className="display mt-3 text-4xl">{value}</p>
      {hint && <p className="mt-2 text-xs text-ink/45">{hint}</p>}
    </div>
  );
}

export function Panel({
  title,
  action,
  children,
}: {
  title: string;
  action?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section className="rounded-[2rem] border border-ink/10 bg-white/40 p-6 md:p-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="eyebrow text-ink/50">[ {title} ]</p>
        {action}
      </div>
      <div className="mt-5">{children}</div>
    </section>
  );
}

export function EmptyState({ children }: { children: ReactNode }) {
  return (
    <p className="rounded-2xl border border-dashed border-ink/15 px-6 py-10 text-center text-sm text-ink/45">
      {children}
    </p>
  );
}

export function NotConnected() {
  return (
    <div className="rounded-[2rem] bg-navy p-8 text-bone md:p-12">
      <p className="eyebrow text-bone/50">[ Setup needed ]</p>
      <h2 className="display mt-4 text-3xl md:text-4xl">
        The back room is not connected yet.
      </h2>
      <p className="mt-4 max-w-xl text-sm leading-relaxed text-bone/70">
        Add <code className="rounded bg-bone/10 px-1.5 py-0.5">SUPABASE_SERVICE_ROLE_KEY</code>{" "}
        to <code className="rounded bg-bone/10 px-1.5 py-0.5">.env.local</code> (Project
        Settings → API in Supabase — keep it secret, server-side only) and restart the
        server. Orders, enquiries, and stock will appear here.
      </p>
    </div>
  );
}
