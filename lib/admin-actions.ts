"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { revalidatePath, revalidateTag } from "next/cache";
import {
  ADMIN_COOKIE,
  createSessionToken,
  isAdmin,
  isAdminAuthConfigured,
  sessionCookieOptions,
  verifyPassword,
} from "./admin-auth";
import { getSupabaseAdmin } from "./supabase-admin";
import type { ActionState } from "./types";

const NOT_CONNECTED =
  "The admin backend is not connected. Set SUPABASE_SERVICE_ROLE_KEY in .env.local.";

/** Server actions are reachable by direct POST — every one must check the session. */
async function assertAdmin(): Promise<void> {
  if (!(await isAdmin())) redirect("/admin/login");
}

export async function adminLogin(
  _prev: ActionState,
  formData: FormData
): Promise<ActionState> {
  if (!isAdminAuthConfigured()) {
    return {
      status: "error",
      message: "Admin access is not configured. Set ADMIN_PASSWORD in .env.local.",
    };
  }

  const password = formData.get("password");
  if (typeof password !== "string" || !verifyPassword(password)) {
    return { status: "error", message: "That is not the password." };
  }

  const store = await cookies();
  store.set(ADMIN_COOKIE, createSessionToken(), sessionCookieOptions);
  redirect("/admin");
}

export async function adminLogout(): Promise<void> {
  const store = await cookies();
  store.delete(ADMIN_COOKIE);
  redirect("/admin/login");
}

const ORDER_STATUSES = ["pending", "paid", "fulfilled", "cancelled"];
const ENQUIRY_STATUSES = ["new", "read", "replied", "archived"];
const HOUR_STATUSES = ["new", "contacted", "archived"];

function refreshAdmin(path: string) {
  revalidatePath("/admin");
  revalidatePath(path);
}

export async function setOrderStatus(formData: FormData): Promise<void> {
  await assertAdmin();
  const id = String(formData.get("id") ?? "");
  const status = String(formData.get("status") ?? "");
  if (!id || !ORDER_STATUSES.includes(status)) return;

  const sb = getSupabaseAdmin();
  if (!sb) return;
  await sb.from("orders").update({ status }).eq("id", id);
  refreshAdmin("/admin/orders");
}

export async function setEnquiryStatus(formData: FormData): Promise<void> {
  await assertAdmin();
  const id = String(formData.get("id") ?? "");
  const status = String(formData.get("status") ?? "");
  if (!id || !ENQUIRY_STATUSES.includes(status)) return;

  const sb = getSupabaseAdmin();
  if (!sb) return;
  await sb.from("contact_messages").update({ status }).eq("id", id);
  refreshAdmin("/admin/enquiries");
}

export async function setHourSignupStatus(formData: FormData): Promise<void> {
  await assertAdmin();
  const id = String(formData.get("id") ?? "");
  const status = String(formData.get("status") ?? "");
  if (!id || !HOUR_STATUSES.includes(status)) return;

  const sb = getSupabaseAdmin();
  if (!sb) return;
  await sb.from("unknown_hour_signups").update({ status }).eq("id", id);
  refreshAdmin("/admin/enquiries");
}

export async function setVariantStock(
  _prev: ActionState,
  formData: FormData
): Promise<ActionState> {
  await assertAdmin();
  const productId = String(formData.get("productId") ?? "");
  const size = String(formData.get("size") ?? "");
  const stock = Math.floor(Number(formData.get("stock")));

  if (!productId || !size || !Number.isFinite(stock) || stock < 0 || stock > 100000) {
    return { status: "error", message: "Stock must be a number from 0 up." };
  }

  const sb = getSupabaseAdmin();
  if (!sb) return { status: "error", message: NOT_CONNECTED };

  const { error } = await sb
    .from("product_variants")
    .update({ stock })
    .eq("product_id", productId)
    .eq("size", size);
  if (error) return { status: "error", message: "Could not save. Try again." };

  // The storefront caches the catalog — make the change visible now.
  revalidateTag("catalog", "max");
  refreshAdmin("/admin/catalog");
  return { status: "success", message: "Saved" };
}

export async function setProductSoldOut(formData: FormData): Promise<void> {
  await assertAdmin();
  const productId = String(formData.get("productId") ?? "");
  const soldOut = String(formData.get("soldOut") ?? "") === "true";
  if (!productId) return;

  const sb = getSupabaseAdmin();
  if (!sb) return;
  await sb.from("products").update({ sold_out: soldOut }).eq("id", productId);
  revalidateTag("catalog", "max");
  refreshAdmin("/admin/catalog");
}
