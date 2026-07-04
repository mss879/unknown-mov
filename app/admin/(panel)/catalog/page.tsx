import Image from "next/image";
import Link from "next/link";
import { fetchAdminProducts } from "@/lib/admin-data";
import { isAdminBackendConfigured } from "@/lib/supabase-admin";
import { setProductSoldOut } from "@/lib/admin-actions";
import { EmptyState, money, NotConnected, StatusPill } from "@/components/admin/ui";
import StockEditor from "@/components/admin/StockEditor";

export default async function AdminCatalogPage() {
  if (!isAdminBackendConfigured) return <NotConnected />;

  const products = await fetchAdminProducts();

  if (products.length === 0) {
    return (
      <EmptyState>
        The catalog is empty — run the seed migration, or add products in the
        Supabase dashboard.
      </EmptyState>
    );
  }

  return (
    <div className="space-y-4">
      <p className="text-sm text-ink/55">
        Stock saves per size and updates the storefront within moments. A piece
        with every size at zero reads as sold out automatically — “Mark sold
        out” closes it by hand, regardless of stock.
      </p>

      <ul className="space-y-4">
        {products.map((p) => {
          const totalStock = p.product_variants.reduce((n, v) => n + v.stock, 0);
          const variants = [...p.product_variants].sort(
            (a, b) => p.sizes.indexOf(a.size) - p.sizes.indexOf(b.size)
          );
          return (
            <li key={p.id} className="rounded-[2rem] border border-ink/10 bg-white/40 p-5 md:p-6">
              <div className="flex flex-wrap items-center gap-5">
                <span className="relative block h-20 w-16 shrink-0 overflow-hidden rounded-2xl bg-stone">
                  <Image src={p.image} alt={p.name} fill sizes="64px" className="object-cover" />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-3">
                    <Link
                      href={`/shop/${p.slug}`}
                      className="text-sm font-semibold hover:underline"
                    >
                      {p.name}
                    </Link>
                    {p.sold_out ? (
                      <StatusPill status="archived" />
                    ) : totalStock === 0 && variants.length > 0 ? (
                      <span className="eyebrow rounded-full bg-ink px-3 py-1.5 text-bone">
                        out of stock
                      </span>
                    ) : null}
                  </div>
                  <p className="mt-1 text-xs text-ink/50">
                    {p.category} · {money(p.price_cents)} · Drop {p.drop_slug}
                    {variants.length > 0 ? ` · ${totalStock} in stock` : ""}
                  </p>
                </div>
                <form action={setProductSoldOut}>
                  <input type="hidden" name="productId" value={p.id} />
                  <input type="hidden" name="soldOut" value={p.sold_out ? "false" : "true"} />
                  <button
                    type="submit"
                    className={`rounded-full px-4 py-2 text-[13px] font-medium transition-colors ${
                      p.sold_out
                        ? "bg-ink text-bone hover:bg-navy"
                        : "border border-ink/15 text-ink/50 hover:border-ink hover:text-ink"
                    }`}
                  >
                    {p.sold_out ? "Reopen" : "Mark sold out"}
                  </button>
                </form>
              </div>

              {variants.length > 0 && (
                <div className="mt-4 flex flex-wrap gap-2 border-t border-ink/5 pt-4">
                  {variants.map((v) => (
                    <StockEditor
                      key={`${p.id}-${v.size}`}
                      productId={p.id}
                      size={v.size}
                      stock={v.stock}
                    />
                  ))}
                </div>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
