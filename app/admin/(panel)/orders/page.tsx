import Link from "next/link";
import { fetchOrders } from "@/lib/admin-data";
import { isAdminBackendConfigured } from "@/lib/supabase-admin";
import { setOrderStatus } from "@/lib/admin-actions";
import {
  EmptyState,
  money,
  NotConnected,
  shortDate,
  StatusPill,
  timeOf,
} from "@/components/admin/ui";

const FILTERS = [
  ["", "All"],
  ["pending", "Pending"],
  ["paid", "Paid"],
  ["fulfilled", "Fulfilled"],
  ["cancelled", "Cancelled"],
] as const;

// One obvious next step per state, plus cancel while it still makes sense.
const nextSteps: Record<string, [string, string][]> = {
  pending: [
    ["paid", "Mark paid"],
    ["cancelled", "Cancel"],
  ],
  paid: [
    ["fulfilled", "Mark fulfilled"],
    ["cancelled", "Cancel"],
  ],
  fulfilled: [],
  cancelled: [["pending", "Reopen"]],
};

type Props = { searchParams: Promise<{ status?: string }> };

export default async function AdminOrdersPage({ searchParams }: Props) {
  if (!isAdminBackendConfigured) return <NotConnected />;

  const { status } = await searchParams;
  const filter = FILTERS.some(([value]) => value === status) ? status : undefined;
  const orders = await fetchOrders(filter || undefined);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-2">
        {FILTERS.map(([value, label]) => {
          const active = (filter ?? "") === value;
          return (
            <Link
              key={label}
              href={value ? `/admin/orders?status=${value}` : "/admin/orders"}
              className={`rounded-full px-4 py-2 text-[13px] font-medium transition-colors ${
                active
                  ? "bg-ink text-bone"
                  : "border border-ink/15 text-ink/60 hover:border-ink hover:text-ink"
              }`}
            >
              {label}
            </Link>
          );
        })}
      </div>

      {orders.length === 0 ? (
        <EmptyState>
          {filter ? `No ${filter} orders.` : "No orders yet. The moment has not opened."}
        </EmptyState>
      ) : (
        <ul className="space-y-4">
          {orders.map((o) => (
            <li key={o.id} className="rounded-[2rem] border border-ink/10 bg-white/40 p-6 md:p-8">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <div className="flex flex-wrap items-center gap-3">
                    <p className="display text-2xl">{o.order_number}</p>
                    <StatusPill status={o.status} />
                  </div>
                  <p className="mt-2 text-sm text-ink/60">
                    {o.name} ·{" "}
                    <a href={`mailto:${o.email}`} className="underline underline-offset-4 hover:text-olive">
                      {o.email}
                    </a>
                  </p>
                  <p className="mt-1 text-xs text-ink/45">
                    {shortDate(o.created_at)} at {timeOf(o.created_at)}
                    {o.address?.city ? ` · ${o.address.city}, ${o.address.country ?? ""}` : ""}
                  </p>
                </div>
                <div className="text-right">
                  <p className="display text-3xl">{money(o.total_cents)}</p>
                  {nextSteps[o.status]?.length > 0 && (
                    <div className="mt-3 flex flex-wrap justify-end gap-2">
                      {nextSteps[o.status].map(([value, label]) => (
                        <form key={value} action={setOrderStatus}>
                          <input type="hidden" name="id" value={o.id} />
                          <input type="hidden" name="status" value={value} />
                          <button
                            type="submit"
                            className={`rounded-full px-4 py-2 text-[13px] font-medium transition-colors ${
                              value === "cancelled"
                                ? "border border-ink/15 text-ink/50 hover:border-ink hover:text-ink"
                                : "bg-ink text-bone hover:bg-navy"
                            }`}
                          >
                            {label}
                          </button>
                        </form>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              <ul className="mt-5 divide-y divide-ink/5 border-t border-ink/10">
                {o.order_items.map((item, i) => (
                  <li key={i} className="flex items-center justify-between gap-4 py-3 text-sm">
                    <span className="text-ink/75">
                      {item.product_name}
                      <span className="eyebrow ml-3 text-ink/40">
                        {item.size} × {item.qty}
                      </span>
                    </span>
                    <span className="text-ink/60">{money(item.unit_price_cents * item.qty)}</span>
                  </li>
                ))}
              </ul>

              {o.address?.line1 && (
                <p className="mt-4 text-xs text-ink/45">
                  Ships to: {o.address.line1}
                  {o.address.line2 ? `, ${o.address.line2}` : ""}, {o.address.city}{" "}
                  {o.address.postalCode}, {o.address.country}
                </p>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
