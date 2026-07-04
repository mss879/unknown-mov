import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Reveal from "@/components/Reveal";
import ProductCard from "@/components/ProductCard";
import { getDrop, getDrops, getProductsByDrop } from "@/lib/catalog";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const drops = await getDrops();
  return drops.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const drop = await getDrop(slug);
  if (!drop) return {};
  return {
    title: `Drop ${drop.number} — ${drop.name}`,
    description: `${drop.concept} A limited cycling drop from Unknown Movement. ${drop.story.slice(0, 120)}…`,
  };
}

const detailPoints: [string, string][] = [
  ["Hem", "Sits cleanly on the body and holds the silhouette without bulk."],
  ["Stitch", "Durable, comfortable, visible only when it adds purpose."],
  ["Pocket", "Three at the rear, tensioned to carry without sag."],
  ["Gripper", "Soft hold that stays put without marking the skin."],
  ["Fit", "Close enough to perform. Comfortable enough to be lived in."],
  ["Panel", "Cut for the riding position, not flat standing posture."],
  ["Fabric", "Selected for heat, sweat, stretch, compression, repeated use."],
  ["Cut", "Silhouette first. Movement second. Durability third."],
];

const fitGuide: [string, string, string][] = [
  ["XS", "84–89", "68–73"],
  ["S", "90–95", "74–79"],
  ["M", "96–101", "80–85"],
  ["L", "102–107", "86–92"],
  ["XL", "108–114", "93–99"],
  ["XXL", "115–121", "100–107"],
];

export default async function DropPage({ params }: Props) {
  const { slug } = await params;
  const drop = await getDrop(slug);
  if (!drop) notFound();

  const items = await getProductsByDrop(drop.slug);
  const archived = drop.status === "archived";

  return (
    <div>
      {/* Opening mood */}
      <section className="mx-auto max-w-7xl px-5 pt-8 md:px-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] bg-navy">
            <Image
              src={drop.image}
              alt={`${drop.name} — opening mood`}
              width={2200}
              height={1200}
              priority
              className={`h-[75svh] w-full object-cover ${archived ? "opacity-50 grayscale" : "opacity-60"}`}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-ink/30" />
            <span className="eyebrow absolute left-6 top-6 rounded-full bg-bone/90 px-4 py-2 text-ink">
              {archived ? "Archived — sold out" : "Live now"}
            </span>
            <span className="eyebrow absolute right-6 top-6 rounded-full border border-bone/25 px-4 py-2 text-bone/90">
              {drop.season}
            </span>
            <div className="absolute inset-x-0 bottom-0 flex flex-col items-center px-6 pb-14 text-center">
              <p className="eyebrow text-bone/60">Drop {drop.number}</p>
              <h1 className="display mt-3 text-6xl text-bone md:text-9xl">
                {drop.name}
              </h1>
              <p className="mt-4 max-w-md text-base text-bone/80">
                {drop.concept}
              </p>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Story of the drop */}
      <section className="mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-32">
        <div className="grid gap-12 lg:grid-cols-5">
          <Reveal className="lg:col-span-2">
            <p className="eyebrow text-ink/50">[ Why this release exists ]</p>
            <h2 className="display mt-6 text-4xl md:text-5xl">
              The story of {drop.name}.
            </h2>
          </Reveal>
          <Reveal delay={80} className="lg:col-span-3">
            <p className="text-lg leading-relaxed text-ink/70">{drop.story}</p>
          </Reveal>
        </div>
      </section>

      {/* Product grid */}
      <section className="mx-auto max-w-7xl px-5 pb-24 md:px-8">
        <Reveal>
          <p className="eyebrow text-ink/50">[ The pieces ]</p>
        </Reveal>
        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((p, i) => (
            <Reveal key={p.slug} delay={(i % 4) * 60}>
              <ProductCard product={p} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* Detail section */}
      <section className="mx-auto max-w-7xl px-5 pb-24 md:px-8">
        <Reveal>
          <div className="rounded-[2rem] bg-navy p-8 text-bone md:p-14">
            <p className="eyebrow text-bone/50">[ The details ]</p>
            <h2 className="display mt-6 text-4xl md:text-6xl">
              Reviewed until they disappear.
            </h2>
            <div className="mt-12 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
              {detailPoints.map(([name, desc]) => (
                <div key={name} className="border-t border-bone/15 pt-5">
                  <p className="display text-xl">{name}</p>
                  <p className="mt-2 text-sm leading-relaxed text-bone/60">
                    {desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </section>

      {/* Fit guide */}
      <section className="mx-auto max-w-7xl px-5 pb-24 md:px-8">
        <div className="grid gap-10 lg:grid-cols-2">
          <Reveal>
            <p className="eyebrow text-ink/50">[ Fit guide ]</p>
            <h2 className="display mt-6 text-4xl md:text-6xl">
              Clean. Clear. Confidence-building.
            </h2>
            <p className="mt-6 max-w-md text-base leading-relaxed text-ink/60">
              A performance cut that follows the riding position. If you are
              between sizes and prefer a relaxed feel, size up. For the race
              silhouette, stay true to size. Women&apos;s pieces follow an
              independent fit block — see each product page.
            </p>
          </Reveal>
          <Reveal delay={80}>
            <div className="overflow-hidden rounded-3xl border border-ink/10 bg-white/40">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-ink/10">
                    <th className="eyebrow px-6 py-4 font-medium text-ink/50">Size</th>
                    <th className="eyebrow px-6 py-4 font-medium text-ink/50">Chest (cm)</th>
                    <th className="eyebrow px-6 py-4 font-medium text-ink/50">Waist (cm)</th>
                  </tr>
                </thead>
                <tbody>
                  {fitGuide.map(([size, chest, waist]) => (
                    <tr key={size} className="border-b border-ink/5 last:border-0">
                      <td className="display px-6 py-4 text-lg">{size}</td>
                      <td className="px-6 py-4 text-ink/70">{chest}</td>
                      <td className="px-6 py-4 text-ink/70">{waist}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Final CTA */}
      <section className="mx-auto max-w-7xl px-5 pb-28 md:px-8">
        <Reveal>
          <div className="flex flex-col items-center rounded-[2rem] bg-ink px-6 py-16 text-center text-bone md:py-24">
            <p className="eyebrow text-bone/50">
              [ Drop {drop.number} — {drop.name} ]
            </p>
            <h2 className="display mt-6 text-5xl md:text-8xl">
              {archived ? "The moment passed." : "Own the moment."}
            </h2>
            <p className="mt-5 max-w-md text-base text-bone/60">
              {archived
                ? "This chapter is closed. It lives in the archive now — join the drop list to be there for the next one."
                : "Released once. When it is gone, it becomes archive."}
            </p>
            <Link
              href={archived ? "/drops#drop-list" : "/shop"}
              className="mt-10 rounded-full bg-bone px-8 py-4 text-sm font-medium text-ink transition-colors hover:bg-stone"
            >
              {archived ? "Join the Drop List" : "Shop the Drop →"}
            </Link>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
