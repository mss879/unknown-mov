import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import ProductCard from "@/components/ProductCard";
import { images } from "@/lib/data";
import { getProducts } from "@/lib/catalog";

export const metadata: Metadata = {
  title: "Endurance — Cycling First. Endurance Always.",
  description:
    "Unknown Movement begins on the bike but the feeling does not stop there. Minimal endurance apparel — triathlon kits, running merch, and training pieces that preserve the same engineered language.",
};

const categories: [string, string, string][] = [
  ["01", "Cycling", "Flagship category. Jerseys, bibs, shorts, gilets, socks, caps, base layers."],
  ["02", "Women's Cycling", "Independent fit system and visual identity. Core, not secondary."],
  ["03", "Triathlon", "Limited tri kits and race pieces that carry the same minimal language."],
  ["04", "Run", "Run merch and training pieces, introduced carefully as community demand grows."],
  ["05", "Ritual Objects", "Patches, ride cards, caps, coffee cups, towels, bags, and keepsakes linked to drops and events."],
];

export default async function EndurancePage() {
  const products = await getProducts();
  const extension = products.filter(
    (p) => p.category === "Triathlon" || p.category === "Run" || p.category === "Ritual Objects"
  );

  return (
    <div>
      {/* Headline */}
      <section className="mx-auto max-w-7xl px-5 pb-16 pt-16 md:px-8 md:pt-24">
        <Reveal>
          <p className="eyebrow text-ink/50">[ Endurance scope ]</p>
          <h1 className="display mt-6 text-[8vw] leading-[0.96] md:text-[5.5rem]">
            Cycling first.
            <br />
            Endurance always<span className="text-olive">.</span>
          </h1>
        </Reveal>
        <Reveal delay={100}>
          <div className="mt-12 grid gap-10 border-t border-ink/10 pt-12 md:grid-cols-2">
            <p className="text-lg leading-relaxed text-ink/70">
              Unknown Movement begins on the bike, but the feeling does not
              stop there. The same discipline that carries a rider through a
              climb also carries a runner through the final kilometre and a
              triathlete through transition.
            </p>
            <p className="text-lg leading-relaxed text-ink/70">
              The wider endurance line is introduced carefully: triathlon kits,
              run merch, training pieces, and ritual objects that preserve the
              same minimal, engineered language — without diluting the core.
            </p>
          </div>
        </Reveal>
      </section>

      {/* Image band */}
      <section className="mx-auto max-w-7xl px-5 pb-20 md:px-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem]">
            <Image
              src={images.runnerDawn}
              alt="A runner moving through dawn light"
              width={2200}
              height={1000}
              className="h-[55svh] w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/70 to-transparent" />
            <p className="display absolute bottom-8 left-8 max-w-xl text-3xl text-bone md:text-5xl">
              The discipline travels. The language stays the same.
            </p>
          </div>
        </Reveal>
      </section>

      {/* Category architecture */}
      <section className="mx-auto max-w-7xl px-5 pb-24 md:px-8">
        <Reveal>
          <p className="eyebrow text-ink/50">[ Category architecture ]</p>
        </Reveal>
        <ul className="mt-8 divide-y divide-ink/10 border-y border-ink/10">
          {categories.map(([n, name, desc], i) => (
            <Reveal key={n} delay={i * 50}>
              <li className="grid gap-3 py-8 md:grid-cols-12 md:items-baseline">
                <span className="eyebrow text-olive md:col-span-1">{n}</span>
                <span className="display text-3xl md:col-span-4 md:text-5xl">
                  {name}
                </span>
                <span className="text-base leading-relaxed text-ink/60 md:col-span-7">
                  {desc}
                </span>
              </li>
            </Reveal>
          ))}
        </ul>
      </section>

      {/* Design rule */}
      <section className="mx-auto max-w-7xl px-5 pb-24 md:px-8">
        <Reveal>
          <div className="rounded-[2rem] bg-ink px-6 py-20 text-center text-bone md:py-24">
            <p className="eyebrow text-bone/50">[ The design rule ]</p>
            <p className="display mx-auto mt-6 max-w-4xl text-3xl md:text-5xl">
              Every product must feel like it belongs to the same quiet,
              engineered, minimal world.
            </p>
          </div>
        </Reveal>
      </section>

      {/* Extension pieces */}
      <section className="mx-auto max-w-7xl px-5 pb-28 md:px-8">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="eyebrow text-ink/50">[ The endurance extension ]</p>
              <h2 className="display mt-4 text-5xl md:text-6xl">
                Beyond the bike.
              </h2>
            </div>
            <Link
              href="/shop"
              className="rounded-full border border-ink/20 px-6 py-3 text-sm font-medium transition-colors hover:border-ink"
            >
              Full shop →
            </Link>
          </div>
        </Reveal>
        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {extension.map((p, i) => (
            <Reveal key={p.slug} delay={(i % 4) * 60}>
              <ProductCard product={p} />
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
}
