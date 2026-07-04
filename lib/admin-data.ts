import "server-only";
import { getSupabaseAdmin } from "./supabase-admin";

export type AdminOrder = {
  id: string;
  order_number: string;
  email: string;
  name: string;
  address: {
    line1?: string;
    line2?: string;
    city?: string;
    postalCode?: string;
    country?: string;
  };
  total_cents: number;
  status: "pending" | "paid" | "fulfilled" | "cancelled";
  created_at: string;
  order_items: {
    product_name: string;
    size: string;
    qty: number;
    unit_price_cents: number;
  }[];
};

export type AdminEnquiry = {
  id: string;
  name: string;
  email: string;
  topic: string;
  message: string;
  status: "new" | "read" | "replied" | "archived";
  created_at: string;
};

export type AdminHourSignup = {
  id: string;
  name: string;
  email: string;
  city: string;
  discipline: string;
  mode: "join" | "lead";
  status: "new" | "contacted" | "archived";
  created_at: string;
};

export type AdminDropSignup = {
  id: string;
  email: string;
  source: string;
  created_at: string;
};

export type AdminProduct = {
  id: string;
  slug: string;
  name: string;
  category: string;
  price_cents: number;
  sold_out: boolean;
  sizes: string[];
  image: string;
  drop_slug: string;
  product_variants: { size: string; stock: number }[];
};

export type LowStockRow = {
  size: string;
  stock: number;
  products: { name: string; slug: string } | null;
};

export async function fetchOrders(status?: string): Promise<AdminOrder[]> {
  const sb = getSupabaseAdmin();
  if (!sb) return [];
  let query = sb
    .from("orders")
    .select("*, order_items(product_name, size, qty, unit_price_cents)")
    .order("created_at", { ascending: false })
    .limit(200);
  if (status) query = query.eq("status", status);
  const { data } = await query;
  return (data as AdminOrder[] | null) ?? [];
}

export async function fetchEnquiries(): Promise<AdminEnquiry[]> {
  const sb = getSupabaseAdmin();
  if (!sb) return [];
  const { data } = await sb
    .from("contact_messages")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(200);
  return (data as AdminEnquiry[] | null) ?? [];
}

export async function fetchHourSignups(): Promise<AdminHourSignup[]> {
  const sb = getSupabaseAdmin();
  if (!sb) return [];
  const { data } = await sb
    .from("unknown_hour_signups")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(200);
  return (data as AdminHourSignup[] | null) ?? [];
}

export async function fetchDropSignups(): Promise<AdminDropSignup[]> {
  const sb = getSupabaseAdmin();
  if (!sb) return [];
  const { data } = await sb
    .from("drop_list_signups")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(500);
  return (data as AdminDropSignup[] | null) ?? [];
}

export async function fetchAdminProducts(): Promise<AdminProduct[]> {
  const sb = getSupabaseAdmin();
  if (!sb) return [];
  const { data } = await sb
    .from("products")
    .select(
      "id, slug, name, category, price_cents, sold_out, sizes, image, drop_slug, product_variants(size, stock)"
    )
    .order("sort_order", { ascending: true });
  return (data as AdminProduct[] | null) ?? [];
}

export type DashboardData = {
  orders: AdminOrder[];
  newEnquiries: AdminEnquiry[];
  lowStock: LowStockRow[];
  counts: {
    orders: number;
    pendingOrders: number;
    revenueCents: number;
    dropList: number;
    newEnquiries: number;
    newHourSignups: number;
  };
};

export async function fetchDashboard(): Promise<DashboardData | null> {
  const sb = getSupabaseAdmin();
  if (!sb) return null;

  const [ordersRes, enquiriesRes, lowStockRes, dropCount, hourCount] =
    await Promise.all([
      sb
        .from("orders")
        .select("*, order_items(product_name, size, qty, unit_price_cents)")
        .order("created_at", { ascending: false }),
      sb
        .from("contact_messages")
        .select("*")
        .eq("status", "new")
        .order("created_at", { ascending: false })
        .limit(5),
      sb
        .from("product_variants")
        .select("size, stock, products(name, slug)")
        .lte("stock", 5)
        .order("stock", { ascending: true })
        .limit(12),
      sb
        .from("drop_list_signups")
        .select("*", { count: "exact", head: true }),
      sb
        .from("unknown_hour_signups")
        .select("*", { count: "exact", head: true })
        .eq("status", "new"),
    ]);

  const orders = (ordersRes.data as AdminOrder[] | null) ?? [];
  const newEnquiries = (enquiriesRes.data as AdminEnquiry[] | null) ?? [];
  const lowStock = (lowStockRes.data as unknown as LowStockRow[] | null) ?? [];

  const active = orders.filter((o) => o.status !== "cancelled");
  return {
    orders: orders.slice(0, 6),
    newEnquiries,
    lowStock,
    counts: {
      orders: orders.length,
      pendingOrders: orders.filter((o) => o.status === "pending").length,
      revenueCents: active.reduce((n, o) => n + o.total_cents, 0),
      dropList: dropCount.count ?? 0,
      newEnquiries: newEnquiries.length,
      newHourSignups: hourCount.count ?? 0,
    },
  };
}
