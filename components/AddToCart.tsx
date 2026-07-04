"use client";

import { useState } from "react";
import Link from "next/link";
import { useCart } from "./CartProvider";
import type { Product } from "@/lib/types";

export default function AddToCart({ product }: { product: Product }) {
  const { addItem } = useCart();
  const singleSize = product.sizes.length === 1 ? product.sizes[0] : null;
  const [size, setSize] = useState<string | null>(singleSize);
  const [added, setAdded] = useState(false);
  const [touched, setTouched] = useState(false);

  const stockFor = (s: string) =>
    product.sizeStock ? (product.sizeStock[s] ?? 0) : Infinity;

  const handleAdd = () => {
    setTouched(true);
    if (!size) return;
    addItem({
      slug: product.slug,
      name: product.name,
      size,
      price: product.price,
      image: product.image,
      category: product.category,
    });
    setAdded(true);
    window.setTimeout(() => setAdded(false), 2500);
  };

  return (
    <div>
      <div className="flex items-center gap-6">
        <p className="display text-3xl">${product.price}</p>
        <button
          type="button"
          onClick={handleAdd}
          className="rounded-full bg-ink px-8 py-4 text-sm font-medium text-bone transition-colors hover:bg-navy"
        >
          {added ? "In the cart ✓" : "Own the Moment"}
        </button>
        {added && (
          <Link
            href="/cart"
            className="text-sm font-medium underline underline-offset-4 hover:text-olive"
          >
            View cart →
          </Link>
        )}
      </div>

      <div className="mt-8">
        <p className="eyebrow text-ink/40">
          {singleSize ? "Size" : "Choose a size"}
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          {product.sizes.map((s) => {
            const out = stockFor(s) <= 0;
            const selected = size === s;
            return (
              <button
                key={s}
                type="button"
                disabled={out}
                onClick={() => setSize(s)}
                aria-pressed={selected}
                className={`rounded-full border px-4 py-2 text-sm transition-colors ${
                  out
                    ? "cursor-not-allowed border-ink/10 text-ink/30 line-through"
                    : selected
                      ? "border-ink bg-ink text-bone"
                      : "border-ink/15 hover:border-ink"
                }`}
              >
                {s}
              </button>
            );
          })}
        </div>
        {touched && !size && (
          <p className="mt-3 text-sm text-ink/60">Choose a size first.</p>
        )}
      </div>
    </div>
  );
}
