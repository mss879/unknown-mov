import Link from "next/link";
import { fetchDashboard } from "@/lib/admin-data";
import { isAdminBackendConfigured } from "@/lib/supabase-admin";
import {
  EmptyState,
  money,
  NotConnected,
  Panel,
  shortDate,
  StatCard,
  StatusPill,
} from "@/components/admin/ui";

export default async function AdminDashboardPage() {
  if (!isAdminBackendConfigured) return <NotConnected />;

  const data = await fetchDashboard();
  if (!data) return <NotConnected />;

  const { counts, orders, newEnquiries, lowStock } = data;

  return (
    <div className="space-y-6">
      {/* The numbers that matter this morning */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-6">
        <StatCard label="Revenue" value={money(counts.revenueCents)} hint="Excludes cancelled orders" />
        <StatCard label="Orders" value={counts.orders} />
        <StatCard
          label="Pending"
          value={counts.pendingOrders}
          hint={counts.pendingOrders > 0 ? "Waiting on payment" : "All settled"}
        />
        <StatCard label="Drop list" value={counts.dropList} hint="Quiet emails, ready" />
        <StatCard
          label="New enquiries"
          value={counts.newEnquiries}
          hint={counts.newEnquiries > 0 ? "Unread in the inbox" : "Inbox is quiet"}
        />
        <StatCard label="Hour signups" value={counts.newHourSignups} hint="New, not yet contacted" />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Panel
          title="Latest orders"
          action={
            <Link href="/admin/orders" className="text-sm font-medium underline underline-offset-4 hover:text-olive">
              All orders →
            </Link>
          }
        >
          {orders.length === 0 ? (
            <EmptyState>No orders yet. The moment has not opened.</EmptyState>
          ) : (
            <ul className="divide-y divide-ink/5">
              {orders.map((o) => (
                <li key={o.id} className="flex items-center justify-between gap-4 py-4">
                  <div className="min-w-0">
                    <p className="text-sm font-semibold">{o.order_number}</p>
                    <p className="mt-1 truncate text-xs text-ink/50">
                      {o.name} · {o.order_items.reduce((n, i) => n + i.qty, 0)} piece
                      {o.order_items.reduce((n, i) => n + i.qty, 0) === 1 ? "" : "s"} ·{" "}
                      {shortDate(o.created_at)}
                    </p>
                  </div>
                  <div className="flex shrink-0 items-center gap-3">
                    <p className="text-sm font-medium">{money(o.total_cents)}</p>
                    <StatusPill status={o.status} />
                  </div>
                </li>
              ))}
            </ul>
          )}
        </Panel>

        <Panel
          title="New enquiries"
          action={
            <Link href="/admin/enquiries" className="text-sm font-medium underline underline-offset-4 hover:text-olive">
              All enquiries →
            </Link>
          }
        >
          {newEnquiries.length === 0 ? (
            <EmptyState>The inbox is quiet. That is allowed.</EmptyState>
          ) : (
            <ul className="divide-y divide-ink/5">
              {newEnquiries.map((e) => (
                <li key={e.id} className="py-4">
                  <div className="flex items-center justify-between gap-4">
                    <p className="text-sm font-semibold">
                      {e.name}
                      <span className="ml-2 font-normal text-ink/50">{e.topic}</span>
                    </p>
                    <p className="shrink-0 text-xs text-ink/45">{shortDate(e.created_at)}</p>
                  </div>
                  <p className="mt-1.5 line-clamp-2 text-sm text-ink/60">{e.message}</p>
                </li>
              ))}
            </ul>
          )}
        </Panel>
      </div>

      <Panel
        title="Low stock — 5 or fewer left"
        action={
          <Link href="/admin/catalog" className="text-sm font-medium underline underline-offset-4 hover:text-olive">
            Manage catalog →
          </Link>
        }
      >
        {lowStock.length === 0 ? (
          <EmptyState>Every size is holding. Nothing about to become archive.</EmptyState>
        ) : (
          <div className="flex flex-wrap gap-2">
            {lowStock.map((v) => (
              <span
                key={`${v.products?.slug}-${v.size}`}
                className={`eyebrow rounded-full border px-4 py-2 ${
                  v.stock === 0 ? "border-ink bg-ink text-bone" : "border-ink/15 text-ink/70"
                }`}
              >
                {v.products?.name ?? "Unknown"} · {v.size} — {v.stock} left
              </span>
            ))}
          </div>
        )}
      </Panel>
    </div>
  );
}
