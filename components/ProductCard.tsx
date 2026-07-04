import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/lib/types";

export default function ProductCard({ product }: { product: Product }) {
  return (
    <Link
      href={`/shop/${product.slug}`}
      className="group block overflow-hidden rounded-3xl border border-ink/10 bg-white/40 transition-colors hover:border-ink/30"
    >
      <div className="relative aspect-[4/5] overflow-hidden bg-stone">
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        />
        {product.soldOut ? (
          <span className="eyebrow absolute left-4 top-4 rounded-full bg-ink/80 px-3 py-1.5 text-bone">
            Archived
          </span>
        ) : (
          <span className="eyebrow absolute left-4 top-4 flex items-center gap-2 rounded-full bg-bone/90 px-3 py-1.5 text-ink">
            <span className="h-1.5 w-1.5 rounded-full bg-signal ring-1 ring-ink/20" />
            {product.dropNumber ? `Drop ${product.dropNumber}` : "Live"}
          </span>
        )}
      </div>
      <div className="flex items-start justify-between gap-3 p-5">
        <div>
          <p className="text-sm font-semibold">{product.name}</p>
          <p className="eyebrow mt-1.5 text-ink/45">{product.category}</p>
        </div>
        <p className="text-sm font-medium text-ink/70">
          {product.soldOut ? "—" : `$${product.price}`}
        </p>
      </div>
    </Link>
  );
}
