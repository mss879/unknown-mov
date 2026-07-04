import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import ProductCard from "@/components/ProductCard";
import DropListForm from "@/components/DropListForm";
import { getCurrentDrop, getDrops, getProductsByDrop } from "@/lib/catalog";

export const metadata: Metadata = {
  title: "Drops — Moments, Not Collections",
  description:
    "Limited cycling drops from Unknown Movement. Every release exists for its moment in time — designed carefully, produced intentionally, released once. Explore the current drop and the archive.",
};

export default async function DropsPage() {
  const [drops, currentDrop] = await Promise.all([getDrops(), getCurrentDrop()]);
  const liveProducts = await getProductsByDrop(currentDrop.slug);
  const archived = drops.filter((d) => d.status === "archived");

  return (
    <div>
      {/* Headline */}
      <section className="mx-auto max-w-7xl px-5 pb-16 pt-16 md:px-8 md:pt-24">
        <Reveal>
          <p className="eyebrow text-ink/50">[ Drops ]</p>
          <h1 className="display mt-6 text-[13vw] leading-[0.96] md:text-[9rem]">
            Moments,
            <br />
            not collections<span className="text-olive">.</span>
          </h1>
        </Reveal>
        <Reveal delay={100}>
          <div className="mt-12 grid gap-10 border-t border-ink/10 pt-12 md:grid-cols-2">
            <p className="text-lg leading-relaxed text-ink/70">
              Every Unknown Movement release exists for its moment in time.
              Designed carefully. Produced intentionally. Released once.
            </p>
            <p className="text-lg leading-relaxed text-ink/70">
              We do not flood the road with endless colourways. We do not
              repeat a design until it loses meaning. When a chapter closes, it
              becomes part of the archive.
            </p>
          </div>
        </Reveal>
      </section>

      {/* Current drop feature */}
      <section className="mx-auto max-w-7xl px-5 pb-20 md:px-8">
        <Reveal>
          <Link
            href={`/drops/${currentDrop.slug}`}
            className="group relative block overflow-hidden rounded-[2rem] bg-navy"
          >
            <Image
              src={currentDrop.image}
              alt={`${currentDrop.name} — drop mood`}
              width={2200}
              height={1200}
              className="h-[70svh] w-full object-cover opacity-60 transition-transform duration-1000 ease-out group-hover:scale-[1.02]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-ink/30" />
            <span className="eyebrow absolute left-6 top-6 flex items-center gap-2 rounded-full bg-bone/90 px-4 py-2 text-ink">
              <span className="h-1.5 w-1.5 rounded-full bg-signal ring-1 ring-ink/20" />
              Live now
            </span>
            <span className="eyebrow absolute right-6 top-6 rounded-full border border-bone/25 px-4 py-2 text-bone/90">
              {currentDrop.season}
            </span>
            <div className="absolute inset-x-0 bottom-0 p-8 md:p-12">
              <p className="eyebrow text-bone/60">Drop {currentDrop.number}</p>
              <p className="display mt-3 text-6xl text-bone md:text-8xl">
                {currentDrop.name}
              </p>
              <p className="mt-4 max-w-md text-base text-bone/80">
                {currentDrop.concept}
              </p>
              <span className="mt-6 inline-block rounded-full bg-bone px-6 py-3 text-sm font-medium text-ink">
                Explore Current Drop →
              </span>
            </div>
          </Link>
        </Reveal>
      </section>

      {/* Product grid */}
      <section className="mx-auto max-w-7xl px-5 pb-24 md:px-8">
        <Reveal>
          <p className="eyebrow text-ink/50">
            [ The pieces — Drop {currentDrop.number} ]
          </p>
        </Reveal>
        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {liveProducts.map((p, i) => (
            <Reveal key={p.slug} delay={(i % 4) * 60}>
              <ProductCard product={p} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* Archive */}
      <section id="archive" className="mx-auto max-w-7xl px-5 pb-24 md:px-8">
        <Reveal>
          <p className="eyebrow text-ink/50">[ The archive ]</p>
          <h2 className="display mt-4 text-5xl md:text-7xl">
            Chapters that closed.
          </h2>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-ink/60">
            Every sold-out drop lives here with its photography and its story.
            Produced once. Restocked only if the brand chooses to call it a
            second chapter — never a repeat.
          </p>
        </Reveal>
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {archived.map((d, i) => (
            <Reveal key={d.slug} delay={i * 80}>
              <Link
                href={`/drops/${d.slug}`}
                className="group relative block overflow-hidden rounded-[2rem]"
              >
                <Image
                  src={d.image}
                  alt={`${d.name} — archived drop`}
                  width={1400}
                  height={900}
                  className="aspect-[16/10] w-full object-cover opacity-90 grayscale transition-transform duration-1000 group-hover:scale-[1.02]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/80 to-transparent" />
                <span className="eyebrow absolute left-5 top-5 rounded-full bg-ink/70 px-4 py-2 text-bone">
                  Archived — sold out
                </span>
                <div className="absolute inset-x-0 bottom-0 p-7">
                  <p className="eyebrow text-bone/60">Drop {d.number}</p>
                  <p className="display mt-2 text-4xl text-bone">{d.name}</p>
                  <p className="mt-2 text-sm text-bone/70">{d.concept}</p>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Drop list */}
      <section id="drop-list" className="mx-auto max-w-7xl px-5 pb-28 md:px-8">
        <Reveal>
          <div className="flex flex-col items-center rounded-[2rem] bg-ink px-6 py-16 text-center text-bone md:py-24">
            <p className="eyebrow text-bone/50">[ Join Drop List ]</p>
            <h2 className="display mt-6 max-w-3xl text-4xl md:text-6xl">
              Be there when the moment opens.
            </h2>
            <p className="mt-5 max-w-md text-base text-bone/60">
              One quiet email per drop. No discounts. No noise. When it is
              gone, it is gone.
            </p>
            <div className="mt-10 flex w-full justify-center">
              <DropListForm dark />
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
