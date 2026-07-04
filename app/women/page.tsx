import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import ProductCard from "@/components/ProductCard";
import { images } from "@/lib/data";
import { getProducts } from "@/lib/catalog";

export const metadata: Metadata = {
  title: "Women — Built Independently. Never Adapted.",
  description:
    "Women's cycling wear built with independent fit logic — proportion, support, confidence, and silhouette. Women's cycling jerseys and bib shorts designed for serious endurance athletes, never resized from men's patterns.",
};

const pillars = [
  "Female-specific jersey cut and length.",
  "Proportions made for movement, not resizing.",
  "Confidence in posture, coverage, compression, and silhouette.",
  "Visual language that feels elite, sharp, and minimal.",
];

export default async function WomenPage() {
  const products = await getProducts();
  const womens = products.filter((p) => p.women);

  return (
    <div>
      {/* Headline */}
      <section className="mx-auto max-w-7xl px-5 pb-16 pt-16 md:px-8 md:pt-24">
        <Reveal>
          <p className="eyebrow text-ink/50">[ Women ]</p>
          <h1 className="display mt-6 text-[8vw] leading-[0.96] md:text-[5.5rem]">
            Built independently.
            <br />
            Never adapted<span className="text-olive">.</span>
          </h1>
        </Reveal>
        <Reveal delay={100}>
          <div className="mt-12 grid gap-10 border-t border-ink/10 pt-12 md:grid-cols-2">
            <p className="text-lg leading-relaxed text-ink/70">
              Women do not deserve borrowed performance. They deserve their own
              expression.
            </p>
            <p className="text-lg leading-relaxed text-ink/70">
              Unknown Movement develops female pieces with independent fit
              logic, proportion, support, confidence, and silhouette. Not a
              smaller version. Not a softer version. A complete version.
            </p>
          </div>
        </Reveal>
      </section>

      {/* Statement image */}
      <section className="mx-auto max-w-7xl px-5 pb-20 md:px-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] bg-navy">
            <Image
              src={images.womenClimb}
              alt="A rider climbing with strength at dawn"
              width={2200}
              height={1100}
              className="h-[65svh] w-full object-cover opacity-70"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/70 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 flex flex-col items-center px-6 pb-14 text-center">
              <p className="display max-w-3xl text-4xl text-bone md:text-6xl">
                Performance was never meant to be resized.
              </p>
              <p className="eyebrow mt-6 text-bone/60">
                [ The message is not softer. It is sharper. ]
              </p>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Pillars */}
      <section className="mx-auto max-w-7xl px-5 pb-24 md:px-8">
        <Reveal>
          <p className="eyebrow text-ink/50">[ The fit logic ]</p>
        </Reveal>
        <ul className="mt-8 grid gap-4 md:grid-cols-2">
          {pillars.map((p, i) => (
            <Reveal key={p} delay={i * 60}>
              <li className="flex h-full items-baseline gap-5 rounded-3xl border border-ink/10 bg-white/40 p-8">
                <span className="eyebrow text-olive">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="display text-2xl md:text-3xl">{p}</span>
              </li>
            </Reveal>
          ))}
        </ul>
      </section>

      {/* Central, not included later */}
      <section className="mx-auto max-w-7xl px-5 pb-24 md:px-8">
        <Reveal>
          <div className="rounded-[2rem] bg-ink p-8 text-bone md:p-14">
            <p className="eyebrow text-bone/50">[ From the manifesto ]</p>
            <h2 className="display mt-6 max-w-4xl text-4xl md:text-6xl">
              Women are central. Not an afterthought. Not a smaller size
              option. Not a second campaign.
            </h2>
            <p className="mt-8 max-w-2xl text-base leading-relaxed text-bone/70">
              Female riders and endurance athletes are powerful, disciplined,
              technical, and often more resilient than the culture gives them
              credit for. Every female silhouette begins independently:
              proportion, paneling, length, support, movement, compression, and
              confidence. Women-led rides are part of the calendar — not
              seasonal marketing.
            </p>
          </div>
        </Reveal>
      </section>

      {/* Products */}
      <section className="mx-auto max-w-7xl px-5 pb-28 md:px-8">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="eyebrow text-ink/50">[ Women&apos;s pieces — Drop 01 ]</p>
              <h2 className="display mt-4 text-5xl md:text-6xl">
                The complete version.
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
          {womens.map((p, i) => (
            <Reveal key={p.slug} delay={i * 70}>
              <ProductCard product={p} />
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
}
