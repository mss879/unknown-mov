import type { Metadata } from "next";
import Reveal from "@/components/Reveal";
import ProductCard from "@/components/ProductCard";
import type { Category } from "@/lib/types";
import { getProducts } from "@/lib/catalog";

export const metadata: Metadata = {
  title: "Shop — Premium Cycling Wear & Endurance Apparel",
  description:
    "Shop Unknown Movement: minimal cycling jerseys, cycling bib shorts, women's cycling wear, triathlon kits, running merch, and ritual objects. Limited cycling drops — released once.",
};

const order: Category[] = [
  "Cycling",
  "Women's Cycling",
  "Triathlon",
  "Run",
  "Ritual Objects",
];

export default async function ShopPage() {
  const products = await getProducts();
  return (
    <div>
      <section className="mx-auto max-w-7xl px-5 pb-14 pt-16 md:px-8 md:pt-24">
        <Reveal>
          <p className="eyebrow text-ink/50">[ Shop ]</p>
          <h1 className="display mt-6 text-[13vw] leading-[0.96] md:text-[9rem]">
            The proof<span className="text-olive">.</span>
          </h1>
          <p className="mt-8 max-w-xl text-lg leading-relaxed text-ink/70">
            The product is the proof. The emotion is the reason. Every piece
            belongs to a drop, and every drop is released once.
          </p>
        </Reveal>
        <Reveal delay={80}>
          <div className="mt-10 flex flex-wrap gap-2">
            {order.map((c) => (
              <a
                key={c}
                href={`#${c.toLowerCase().replace(/[^a-z]+/g, "-")}`}
                className="eyebrow rounded-full border border-ink/15 px-4 py-2 transition-colors hover:border-ink"
              >
                {c}
              </a>
            ))}
          </div>
        </Reveal>
      </section>

      {order.map((category) => {
        const items = products.filter((p) => p.category === category);
        if (items.length === 0) return null;
        const id = category.toLowerCase().replace(/[^a-z]+/g, "-");
        return (
          <section
            key={category}
            id={id}
            className="mx-auto max-w-7xl scroll-mt-24 px-5 pb-20 md:px-8"
          >
            <Reveal>
              <div className="flex items-baseline justify-between border-t border-ink/10 pt-10">
                <h2 className="display text-4xl md:text-5xl">{category}</h2>
                <p className="eyebrow text-ink/40">
                  {items.length} piece{items.length > 1 ? "s" : ""}
                </p>
              </div>
            </Reveal>
            <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {items.map((p, i) => (
                <Reveal key={p.slug} delay={(i % 4) * 60}>
                  <ProductCard product={p} />
                </Reveal>
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
}
