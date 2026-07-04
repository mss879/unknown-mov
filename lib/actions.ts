"use server";

import { getSupabaseWriter } from "./supabase";
import type { ActionState } from "./types";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const NOT_CONNECTED =
  "The store backend is not connected yet. Please try again soon.";
const QUIET_ERROR = "Something went quiet in the wrong way. Please try again.";

function text(formData: FormData, key: string, max = 500): string {
  const value = formData.get(key);
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

/** Hidden field. Real people leave it empty; bots fill it in. */
function isSpam(formData: FormData): boolean {
  return text(formData, "website") !== "";
}

export async function joinDropList(
  _prev: ActionState,
  formData: FormData
): Promise<ActionState> {
  if (isSpam(formData)) return { status: "success" };

  const email = text(formData, "email", 200).toLowerCase();
  if (!EMAIL_RE.test(email)) {
    return { status: "error", message: "That email does not look right." };
  }

  const sb = getSupabaseWriter();
  if (!sb) return { status: "error", message: NOT_CONNECTED };

  const { error } = await sb
    .from("drop_list_signups")
    .insert({ email, source: text(formData, "source", 100) || "site" });

  // Unique violation means they are already on the list — that is a success.
  if (error && error.code !== "23505") {
    return { status: "error", message: QUIET_ERROR };
  }
  return { status: "success" };
}

export async function submitContact(
  _prev: ActionState,
  formData: FormData
): Promise<ActionState> {
  if (isSpam(formData)) return { status: "success" };

  const name = text(formData, "name", 200);
  const email = text(formData, "email", 200).toLowerCase();
  const topic = text(formData, "topic", 100);
  const message = text(formData, "message", 4000);

  if (!name) return { status: "error", message: "Tell us your name." };
  if (!EMAIL_RE.test(email)) {
    return { status: "error", message: "That email does not look right." };
  }
  if (message.length < 10) {
    return { status: "error", message: "Say a little more — quietly is fine." };
  }

  const sb = getSupabaseWriter();
  if (!sb) return { status: "error", message: NOT_CONNECTED };

  const { error } = await sb
    .from("contact_messages")
    .insert({ name, email, topic: topic || "General", message });

  if (error) return { status: "error", message: QUIET_ERROR };
  return { status: "success" };
}

const DISCIPLINES = ["ride", "run", "swim", "tri", "trainer"];
const HOUR_MODES = ["join", "lead"];

export async function joinUnknownHour(
  _prev: ActionState,
  formData: FormData
): Promise<ActionState> {
  if (isSpam(formData)) return { status: "success" };

  const name = text(formData, "name", 200);
  const email = text(formData, "email", 200).toLowerCase();
  const city = text(formData, "city", 200);
  const discipline = text(formData, "discipline", 20);
  const mode = text(formData, "mode", 10);

  if (!name) return { status: "error", message: "Tell us your name." };
  if (!EMAIL_RE.test(email)) {
    return { status: "error", message: "That email does not look right." };
  }
  if (!city) return { status: "error", message: "Which city moves with you?" };
  if (!DISCIPLINES.includes(discipline)) {
    return { status: "error", message: "Pick a discipline." };
  }
  if (!HOUR_MODES.includes(mode)) {
    return { status: "error", message: "Join, or lead — choose one." };
  }

  const sb = getSupabaseWriter();
  if (!sb) return { status: "error", message: NOT_CONNECTED };

  const { error } = await sb
    .from("unknown_hour_signups")
    .insert({ name, email, city, discipline, mode });

  if (error) return { status: "error", message: QUIET_ERROR };
  return { status: "success" };
}

export type CheckoutItemInput = { slug: string; size: string; qty: number };

export type CheckoutResult =
  | { ok: true; orderNumber: string; totalCents: number }
  | { ok: false; error: string };

export async function placeOrder(input: {
  email: string;
  name: string;
  address: {
    line1: string;
    line2?: string;
    city: string;
    postalCode: string;
    country: string;
  };
  items: CheckoutItemInput[];
}): Promise<CheckoutResult> {
  const email = (input.email ?? "").trim().toLowerCase().slice(0, 200);
  const name = (input.name ?? "").trim().slice(0, 200);
  const address = {
    line1: (input.address?.line1 ?? "").trim().slice(0, 300),
    line2: (input.address?.line2 ?? "").trim().slice(0, 300),
    city: (input.address?.city ?? "").trim().slice(0, 200),
    postalCode: (input.address?.postalCode ?? "").trim().slice(0, 50),
    country: (input.address?.country ?? "").trim().slice(0, 100),
  };

  if (!EMAIL_RE.test(email)) {
    return { ok: false, error: "That email does not look right." };
  }
  if (!name) return { ok: false, error: "Tell us your name." };
  if (!address.line1 || !address.city || !address.postalCode || !address.country) {
    return { ok: false, error: "The address is missing a line or two." };
  }

  const items = Array.isArray(input.items) ? input.items : [];
  if (items.length === 0 || items.length > 20) {
    return { ok: false, error: "The cart looks empty." };
  }
  const clean = items.map((i) => ({
    slug: String(i.slug ?? "").slice(0, 200),
    size: String(i.size ?? "").slice(0, 50),
    qty: Math.floor(Number(i.qty)),
  }));
  if (clean.some((i) => !i.slug || !i.size || !(i.qty >= 1 && i.qty <= 10))) {
    return { ok: false, error: "One of the pieces in the cart looks wrong." };
  }

  const sb = getSupabaseWriter();
  if (!sb) return { ok: false, error: NOT_CONNECTED };

  // Prices and stock are decided by the database, never by the client.
  const { data, error } = await sb.rpc("place_order", {
    p_email: email,
    p_name: name,
    p_address: address,
    p_items: clean,
  });

  if (error) {
    const message = error.message?.startsWith("ORDER:")
      ? error.message.replace("ORDER:", "").trim()
      : QUIET_ERROR;
    return { ok: false, error: message };
  }

  const result = data as { order_number: string; total_cents: number };
  return {
    ok: true,
    orderNumber: result.order_number,
    totalCents: result.total_cents,
  };
}
