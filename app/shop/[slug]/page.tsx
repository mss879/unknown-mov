import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Reveal from "@/components/Reveal";
import ProductCard from "@/components/ProductCard";
import AddToCart from "@/components/AddToCart";
import { getDrop, getProduct, getProducts } from "@/lib/catalog";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const products = await getProducts();
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProduct(slug);
  if (!product) return {};
  return {
    title: product.name,
    description: `${product.statement} ${product.story.slice(0, 130)}…`,
  };
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const [product, products] = await Promise.all([
    getProduct(slug),
    getProducts(),
  ]);
  if (!product) notFound();

  const drop = await getDrop(product.drop);
  const related = products
    .filter((p) => p.slug !== product.slug && !p.soldOut)
    .filter((p) => p.category === product.category || p.drop === product.drop)
    .slice(0, 4);

  return (
    <div>
      {/* Above the fold */}
      <section className="mx-auto max-w-7xl px-5 pt-8 md:px-8 md:pt-12">
        <div className="grid gap-8 lg:grid-cols-2">
          <Reveal>
            <div className="relative overflow-hidden rounded-[2rem] bg-stone">
              <Image
                src={product.image}
                alt={product.name}
                width={1200}
                height={1500}
                priority
                className={`aspect-[4/5] w-full object-cover ${product.soldOut ? "grayscale" : ""}`}
              />
              <span className="eyebrow absolute left-5 top-5 rounded-full bg-bone/90 px-4 py-2 text-ink">
                {product.soldOut
                  ? "Archived — sold out"
                  : `Drop ${drop?.number} — ${drop?.name}`}
              </span>
            </div>
          </Reveal>

          <Reveal delay={80}>
            <div className="flex h-full flex-col justify-center py-6 lg:pl-6">
              <p className="eyebrow text-ink/50">
                [ {product.category} · {drop?.season} ]
              </p>
              <h1 className="display mt-5 text-4xl md:text-6xl">
                {product.name}
              </h1>
              <p className="display mt-6 text-lg text-ink/70 md:text-xl">
                {product.statement}
              </p>
              <p className="mt-6 max-w-md text-base leading-relaxed text-ink/60">
                Made for the rider who values restraint, silhouette, and long
                hours in motion. Every panel, stitch, hem, pocket, and mark is
                placed with intent.
              </p>

              {product.soldOut ? (
                <div className="mt-10 flex items-center gap-6">
                  <p className="display text-3xl">—</p>
                  <Link
                    href="/drops#drop-list"
                    className="rounded-full border border-ink/20 px-8 py-4 text-sm font-medium transition-colors hover:border-ink"
                  >
                    Join the Drop List
                  </Link>
                </div>
              ) : (
                <div className="mt-10">
                  <AddToCart product={product} />
                </div>
              )}
            </div>
          </Reveal>
        </div>
      </section>

      {/* The Story / The Fit */}
      <section className="mx-auto max-w-7xl px-5 py-24 md:px-8">
        <div className="grid gap-4 lg:grid-cols-2">
          <Reveal>
            <div className="h-full rounded-[2rem] border border-ink/10 bg-white/40 p-8 md:p-12">
              <p className="eyebrow text-ink/50">[ The story ]</p>
              <h2 className="display mt-5 text-3xl">Why this piece exists.</h2>
              <p className="mt-6 text-base leading-relaxed text-ink/70">
                {product.story}
              </p>
            </div>
          </Reveal>
          <Reveal delay={80}>
            <div className="h-full rounded-[2rem] border border-ink/10 bg-white/40 p-8 md:p-12">
              <p className="eyebrow text-ink/50">[ The fit ]</p>
              <h2 className="display mt-5 text-3xl">How it should feel.</h2>
              <p className="mt-6 text-base leading-relaxed text-ink/70">
                {product.fit}
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* The Details */}
      <section className="mx-auto max-w-7xl px-5 pb-24 md:px-8">
        <Reveal>
          <div className="rounded-[2rem] bg-navy p-8 text-bone md:p-14">
            <p className="eyebrow text-bone/50">[ The details ]</p>
            <h2 className="display mt-6 text-3xl md:text-4xl">
              Placed with intent.
            </h2>
            <ul className="mt-10 grid gap-x-10 gap-y-5 md:grid-cols-2">
              {product.details.map((d) => (
                <li
                  key={d}
                  className="flex items-baseline gap-3 border-t border-bone/10 pt-5 text-sm leading-relaxed text-bone/80"
                >
                  <span className="text-signal">—</span>
                  {d}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </section>

      {/* Conditions / Size guide / Care */}
      <section className="mx-auto max-w-7xl px-5 pb-24 md:px-8">
        <div className="grid gap-4 md:grid-cols-3">
          <Reveal>
            <div className="h-full rounded-3xl border border-ink/10 bg-white/40 p-8">
              <p className="eyebrow text-ink/50">[ The conditions ]</p>
              <p className="mt-5 text-sm leading-relaxed text-ink/70">
                {product.conditions}
              </p>
            </div>
          </Reveal>
          <Reveal delay={60}>
            <div className="h-full rounded-3xl border border-ink/10 bg-white/40 p-8">
              <p className="eyebrow text-ink/50">[ Size guide ]</p>
              <p className="mt-5 text-sm leading-relaxed text-ink/70">
                {product.sizes.join(" · ")}. If you are between sizes and
                prefer a relaxed feel, size up. For the race silhouette, stay
                true to size.
              </p>
            </div>
          </Reveal>
          <Reveal delay={120}>
            <div className="h-full rounded-3xl border border-ink/10 bg-white/40 p-8">
              <p className="eyebrow text-ink/50">[ Care ]</p>
              <p className="mt-5 text-sm leading-relaxed text-ink/70">
                {product.care}
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Related */}
      {related.length > 0 && (
        <section className="mx-auto max-w-7xl px-5 pb-28 md:px-8">
          <Reveal>
            <p className="eyebrow border-t border-ink/10 pt-12 text-ink/50">
              [ From the same world ]
            </p>
          </Reveal>
          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((p, i) => (
              <Reveal key={p.slug} delay={i * 60}>
                <ProductCard product={p} />
              </Reveal>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
