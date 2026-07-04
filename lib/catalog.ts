import "server-only";
import { getSupabase } from "./supabase";
import {
  drops as fallbackDrops,
  notes as fallbackNotes,
  products as fallbackProducts,
} from "./data";
import type { Category, Drop, Note, Product } from "./types";

/**
 * Catalog access with a single rule: read from Supabase when it is
 * configured and reachable, otherwise serve the built-in launch catalog so
 * the site never renders empty.
 */

type DropRow = {
  slug: string;
  number: string;
  name: string;
  concept: string;
  story: string;
  status: "live" | "archived";
  image: string;
  season: string;
};

type VariantRow = { size: string; stock: number };

type ProductRow = {
  slug: string;
  name: string;
  category: Category;
  drop_slug: string;
  price_cents: number;
  statement: string;
  story: string;
  fit: string;
  details: string[];
  conditions: string;
  sizes: string[];
  care: string;
  image: string;
  women: boolean;
  sold_out: boolean;
  product_variants: VariantRow[];
  drops: { number: string } | null;
};

type NoteRow = {
  slug: string;
  title: string;
  category: string;
  date_label: string;
  dek: string;
  image: string;
  body: string[];
};

const PRODUCT_SELECT =
  "slug, name, category, drop_slug, price_cents, statement, story, fit, details, conditions, sizes, care, image, women, sold_out, product_variants(size, stock), drops(number)";

function mapDrop(row: DropRow): Drop {
  return {
    slug: row.slug,
    number: row.number,
    name: row.name,
    concept: row.concept,
    story: row.story,
    status: row.status,
    image: row.image,
    season: row.season,
  };
}

function mapProduct(row: ProductRow): Product {
  const sizeStock: Record<string, number> = {};
  for (const v of row.product_variants ?? []) sizeStock[v.size] = v.stock;
  const hasVariants = Object.keys(sizeStock).length > 0;
  const allEmpty =
    hasVariants && Object.values(sizeStock).every((s) => s <= 0);
  return {
    slug: row.slug,
    name: row.name,
    category: row.category,
    drop: row.drop_slug,
    dropNumber: row.drops?.number,
    price: row.price_cents / 100,
    statement: row.statement,
    story: row.story,
    fit: row.fit,
    details: row.details ?? [],
    conditions: row.conditions,
    sizes: row.sizes ?? [],
    sizeStock: hasVariants ? sizeStock : undefined,
    care: row.care,
    image: row.image,
    women: row.women || undefined,
    soldOut: row.sold_out || allEmpty || undefined,
  };
}

function mapNote(row: NoteRow): Note {
  return {
    slug: row.slug,
    title: row.title,
    category: row.category,
    date: row.date_label,
    dek: row.dek,
    image: row.image,
    body: row.body ?? [],
  };
}

function fallbackProductsWithDropNumber(): Product[] {
  return fallbackProducts.map((p) => ({
    ...p,
    dropNumber: fallbackDrops.find((d) => d.slug === p.drop)?.number,
  }));
}

export async function getDrops(): Promise<Drop[]> {
  const sb = getSupabase();
  if (!sb) return fallbackDrops;
  const { data, error } = await sb
    .from("drops")
    .select("*")
    .order("number", { ascending: false });
  if (error || !data || data.length === 0) return fallbackDrops;
  return (data as DropRow[]).map(mapDrop);
}

export async function getCurrentDrop(): Promise<Drop> {
  const all = await getDrops();
  return all.find((d) => d.status === "live") ?? all[0];
}

export async function getDrop(slug: string): Promise<Drop | undefined> {
  const all = await getDrops();
  return all.find((d) => d.slug === slug);
}

export async function getProducts(): Promise<Product[]> {
  const sb = getSupabase();
  if (!sb) return fallbackProductsWithDropNumber();
  const { data, error } = await sb
    .from("products")
    .select(PRODUCT_SELECT)
    .order("sort_order", { ascending: true });
  if (error || !data || data.length === 0)
    return fallbackProductsWithDropNumber();
  return (data as unknown as ProductRow[]).map(mapProduct);
}

export async function getProduct(slug: string): Promise<Product | undefined> {
  const all = await getProducts();
  return all.find((p) => p.slug === slug);
}

export async function getProductsByDrop(dropSlug: string): Promise<Product[]> {
  const all = await getProducts();
  return all.filter((p) => p.drop === dropSlug);
}

export async function getNotes(): Promise<Note[]> {
  const sb = getSupabase();
  if (!sb) return fallbackNotes;
  const { data, error } = await sb
    .from("notes")
    .select("slug, title, category, date_label, dek, image, body")
    .order("published_at", { ascending: false });
  if (error || !data || data.length === 0) return fallbackNotes;
  return (data as NoteRow[]).map(mapNote);
}

export async function getNote(slug: string): Promise<Note | undefined> {
  const all = await getNotes();
  return all.find((n) => n.slug === slug);
}
