"use client";

import { useActionState } from "react";
import { setVariantStock } from "@/lib/admin-actions";
import type { ActionState } from "@/lib/types";

const initialState: ActionState = { status: "idle" };

export default function StockEditor({
  productId,
  size,
  stock,
}: {
  productId: string;
  size: string;
  stock: number;
}) {
  const [state, formAction, pending] = useActionState(setVariantStock, initialState);

  return (
    <form
      action={formAction}
      className={`flex items-center gap-2 rounded-full border px-3 py-1.5 ${
        stock === 0 ? "border-ink/25 bg-stone/40" : "border-ink/10"
      }`}
    >
      <input type="hidden" name="productId" value={productId} />
      <input type="hidden" name="size" value={size} />
      <span className="eyebrow text-ink/50">{size}</span>
      <input
        type="number"
        name="stock"
        min={0}
        max={100000}
        defaultValue={stock}
        aria-label={`Stock for size ${size}`}
        className="w-14 rounded-md border border-ink/10 bg-transparent px-1.5 py-1 text-center text-sm outline-none focus:border-ink"
      />
      <button
        type="submit"
        disabled={pending}
        className="rounded-full bg-ink px-3 py-1 text-[11px] font-medium text-bone transition-colors hover:bg-navy disabled:opacity-60"
      >
        {pending ? "…" : state.status === "success" ? "Saved ✓" : "Save"}
      </button>
      {state.status === "error" && (
        <span className="text-[11px] text-ink/50">{state.message}</span>
      )}
    </form>
  );
}
