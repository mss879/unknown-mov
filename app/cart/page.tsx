"use client";

import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/components/CartProvider";

export default function CartPage() {
  const { items, count, subtotal, updateQty, removeItem } = useCart();

  return (
    <div>
      <section className="mx-auto max-w-7xl px-5 pb-28 pt-16 md:px-8 md:pt-24">
        <p className="eyebrow text-ink/50">[ The cart ]</p>
        <h1 className="display mt-6 text-[8vw] leading-[0.96] md:text-[5.5rem]">
          Your moment<span className="text-olive">.</span>
        </h1>

        {items.length === 0 ? (
          <div className="mt-14 max-w-xl">
            <p className="text-lg leading-relaxed text-ink/70">
              Nothing here yet. The current chapter is open — when it closes,
              it becomes archive.
            </p>
            <Link
              href="/shop"
              className="mt-8 inline-block rounded-full bg-ink px-7 py-3.5 text-sm font-medium text-bone transition-colors hover:bg-navy"
            >
              Explore the pieces →
            </Link>
          </div>
        ) : (
          <div className="mt-14 grid gap-10 lg:grid-cols-3">
            <ul className="space-y-4 lg:col-span-2">
              {items.map((item) => (
                <li
                  key={`${item.slug}-${item.size}`}
                  className="flex gap-5 rounded-3xl border border-ink/10 bg-white/40 p-4"
                >
                  <Link
                    href={`/shop/${item.slug}`}
                    className="relative block h-28 w-24 shrink-0 overflow-hidden rounded-2xl bg-stone"
                  >
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      sizes="96px"
                      className="object-cover"
                    />
                  </Link>
                  <div className="flex flex-1 flex-col justify-between py-1">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <Link
                          href={`/shop/${item.slug}`}
                          className="text-sm font-semibold hover:underline"
                        >
                          {item.name}
                        </Link>
                        <p className="eyebrow mt-1.5 text-ink/45">
                          {item.category} · Size {item.size}
                        </p>
                      </div>
                      <p className="text-sm font-medium text-ink/70">
                        ${item.price * item.qty}
                      </p>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1 rounded-full border border-ink/15">
                        <button
                          type="button"
                          aria-label="Decrease quantity"
                          onClick={() => updateQty(item.slug, item.size, item.qty - 1)}
                          className="h-9 w-9 rounded-full text-ink/60 transition-colors hover:text-ink"
                        >
                          −
                        </button>
                        <span className="w-6 text-center text-sm">{item.qty}</span>
                        <button
                          type="button"
                          aria-label="Increase quantity"
                          onClick={() => updateQty(item.slug, item.size, item.qty + 1)}
                          className="h-9 w-9 rounded-full text-ink/60 transition-colors hover:text-ink"
                        >
                          +
                        </button>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeItem(item.slug, item.size)}
                        className="text-xs text-ink/40 underline underline-offset-4 transition-colors hover:text-ink"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            <div className="h-fit rounded-[2rem] bg-ink p-8 text-bone">
              <p className="eyebrow text-bone/50">[ Summary ]</p>
              <div className="mt-6 space-y-3 border-b border-bone/15 pb-6 text-sm">
                <div className="flex justify-between text-bone/70">
                  <span>
                    {count} piece{count === 1 ? "" : "s"}
                  </span>
                  <span>${subtotal}</span>
                </div>
                <div className="flex justify-between text-bone/70">
                  <span>Shipping</span>
                  <span>Calculated at dispatch</span>
                </div>
              </div>
              <div className="mt-6 flex justify-between">
                <p className="display text-xl">Total</p>
                <p className="display text-xl">${subtotal}</p>
              </div>
              <Link
                href="/checkout"
                className="mt-8 block rounded-full bg-bone px-7 py-4 text-center text-sm font-medium text-ink transition-colors hover:bg-stone"
              >
                Own the moment →
              </Link>
              <p className="mt-4 text-center text-xs text-bone/45">
                Released once. When it is gone, it becomes archive.
              </p>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
