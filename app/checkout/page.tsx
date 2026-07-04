"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCart } from "@/components/CartProvider";
import { placeOrder } from "@/lib/actions";

const inputClass =
  "h-12 w-full rounded-full border border-ink/20 bg-transparent px-5 text-sm text-ink outline-none transition-colors placeholder:text-ink/40 focus:border-ink";

export default function CheckoutPage() {
  const { items, subtotal, clear } = useCart();
  const router = useRouter();
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (pending || items.length === 0) return;
    setPending(true);
    setError(null);

    const form = new FormData(e.currentTarget);
    const result = await placeOrder({
      email: String(form.get("email") ?? ""),
      name: String(form.get("name") ?? ""),
      address: {
        line1: String(form.get("line1") ?? ""),
        line2: String(form.get("line2") ?? ""),
        city: String(form.get("city") ?? ""),
        postalCode: String(form.get("postalCode") ?? ""),
        country: String(form.get("country") ?? ""),
      },
      items: items.map((i) => ({ slug: i.slug, size: i.size, qty: i.qty })),
    });

    if (result.ok) {
      clear();
      router.push(
        `/checkout/confirmation?order=${encodeURIComponent(result.orderNumber)}&total=${result.totalCents}`
      );
    } else {
      setError(result.error);
      setPending(false);
    }
  };

  if (items.length === 0) {
    return (
      <section className="mx-auto max-w-7xl px-5 pb-28 pt-16 md:px-8 md:pt-24">
        <p className="eyebrow text-ink/50">[ Checkout ]</p>
        <h1 className="display mt-6 text-4xl md:text-6xl">
          The cart is empty<span className="text-olive">.</span>
        </h1>
        <Link
          href="/shop"
          className="mt-10 inline-block rounded-full bg-ink px-7 py-3.5 text-sm font-medium text-bone transition-colors hover:bg-navy"
        >
          Explore the pieces →
        </Link>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-7xl px-5 pb-28 pt-16 md:px-8 md:pt-24">
      <p className="eyebrow text-ink/50">[ Checkout ]</p>
      <h1 className="display mt-6 text-4xl md:text-6xl">
        Own the moment<span className="text-olive">.</span>
      </h1>

      <div className="mt-14 grid gap-10 lg:grid-cols-3">
        <form onSubmit={handleSubmit} className="lg:col-span-2">
          <div className="rounded-[2rem] border border-ink/10 bg-white/40 p-8 md:p-10">
            <p className="eyebrow text-ink/50">[ Who is riding ]</p>
            <div className="mt-6 grid gap-4 md:grid-cols-2">
              <input type="text" name="name" required placeholder="Full name" aria-label="Full name" className={inputClass} />
              <input type="email" name="email" required placeholder="your@email.com" aria-label="Email address" className={inputClass} />
            </div>

            <p className="eyebrow mt-10 text-ink/50">[ Where it lands ]</p>
            <div className="mt-6 space-y-4">
              <input type="text" name="line1" required placeholder="Address line 1" aria-label="Address line 1" className={inputClass} />
              <input type="text" name="line2" placeholder="Address line 2 (optional)" aria-label="Address line 2" className={inputClass} />
              <div className="grid gap-4 md:grid-cols-3">
                <input type="text" name="city" required placeholder="City" aria-label="City" className={inputClass} />
                <input type="text" name="postalCode" required placeholder="Postal code" aria-label="Postal code" className={inputClass} />
                <input type="text" name="country" required placeholder="Country" aria-label="Country" className={inputClass} />
              </div>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <button
                type="submit"
                disabled={pending}
                className="rounded-full bg-ink px-8 py-4 text-sm font-medium text-bone transition-colors hover:bg-navy disabled:opacity-60"
              >
                {pending ? "Placing the order…" : `Place the order — $${subtotal}`}
              </button>
              {error && <p className="text-sm text-ink/60">{error}</p>}
            </div>
            <p className="mt-6 max-w-md text-xs leading-relaxed text-ink/45">
              Your order is reserved against the drop and confirmed by email
              with payment instructions. Moments, not collections — stock is
              held the second the order lands.
            </p>
          </div>
        </form>

        <div className="h-fit rounded-[2rem] bg-ink p-8 text-bone">
          <p className="eyebrow text-bone/50">[ The pieces ]</p>
          <ul className="mt-6 space-y-4">
            {items.map((item) => (
              <li key={`${item.slug}-${item.size}`} className="flex items-center gap-4">
                <span className="relative block h-14 w-12 shrink-0 overflow-hidden rounded-xl bg-navy">
                  <Image src={item.image} alt={item.name} fill sizes="48px" className="object-cover" />
                </span>
                <span className="flex-1 text-sm text-bone/80">
                  {item.name}
                  <span className="block text-xs text-bone/45">
                    {item.size} × {item.qty}
                  </span>
                </span>
                <span className="text-sm text-bone/80">${item.price * item.qty}</span>
              </li>
            ))}
          </ul>
          <div className="mt-6 flex justify-between border-t border-bone/15 pt-6">
            <p className="display text-xl">Total</p>
            <p className="display text-xl">${subtotal}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
