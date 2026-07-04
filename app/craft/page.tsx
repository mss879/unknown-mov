import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import { images } from "@/lib/data";

export const metadata: Metadata = {
  title: "Craft — Nothing Is Accidental",
  description:
    "The craft behind Unknown Movement performance cycling apparel: fit, fabric, hem, stitches, patterns, and panels. Every detail exists to disappear when the rider starts moving.",
};

const craftDetails: [string, string][] = [
  ["Hem", "Built to sit cleanly on the body and hold the silhouette without unnecessary bulk."],
  ["Stitches", "Chosen for durability, comfort, and movement. Visible only when they add purpose."],
  ["Panels", "Placed to follow the riding position rather than flat standing posture."],
  ["Fit", "Close enough to perform. Comfortable enough to be lived in."],
  ["Fabric", "Selected for heat, sweat, stretch, compression, and repeated use."],
  ["Branding", "Minimal placement. The rider should be seen before the logo."],
];

const microcopy = [
  "Fit is performance because it disappears while you ride.",
  "The best details are rarely the loudest ones.",
  "Everything we remove makes what remains more meaningful.",
  "Engineered quietly. Worn with confidence.",
];

const principles = [
  "Remove before adding.",
  "A jersey should look sharp next to a premium bike without copying the bike.",
  "Branding should be small enough to feel confident.",
  "Each hem, seam, stitch, panel, zipper, and gripper must justify itself.",
  "The first test is silhouette. The second is movement. The third is durability.",
  "Affordable does not mean average. It means access to better thinking.",
  "Every piece should look relevant five years from now.",
];

export default function CraftPage() {
  return (
    <div>
      {/* Headline */}
      <section className="mx-auto max-w-7xl px-5 pb-16 pt-16 md:px-8 md:pt-24">
        <Reveal>
          <p className="eyebrow text-ink/50">[ Craft ]</p>
          <h1 className="display mt-6 text-[13vw] leading-[0.96] md:text-[9.5rem]">
            Nothing is
            <br />
            accidental<span className="text-olive">.</span>
          </h1>
        </Reveal>
        <Reveal delay={100}>
          <div className="mt-12 grid gap-10 border-t border-ink/10 pt-12 md:grid-cols-2">
            <p className="text-lg leading-relaxed text-ink/70">
              Unknown Movement products are not decorated templates. They are
              considered objects for motion.
            </p>
            <p className="text-lg leading-relaxed text-ink/70">
              Every hem, seam, stitch, panel, zipper, gripper, and pocket is
              reviewed for one purpose: to disappear when the rider starts
              moving.
            </p>
          </div>
        </Reveal>
      </section>

      {/* Detail image band */}
      <section className="mx-auto max-w-7xl px-5 pb-20 md:px-8">
        <div className="grid gap-5 md:grid-cols-3">
          {[
            [images.wheelDetail, "A road bike in the studio, black on black"],
            [images.frameDetail, "A minimal bike against a concrete wall"],
            [images.heroDawn, "Hands on the bars at first light"],
          ].map(([src, alt], i) => (
            <Reveal key={alt} delay={i * 80}>
              <div className="overflow-hidden rounded-3xl">
                <Image
                  src={src}
                  alt={alt}
                  width={900}
                  height={1100}
                  className="aspect-[4/5] w-full object-cover"
                />
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* The six details */}
      <section className="mx-auto max-w-7xl px-5 pb-24 md:px-8">
        <Reveal>
          <p className="eyebrow text-ink/50">[ The details that matter ]</p>
        </Reveal>
        <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {craftDetails.map(([name, desc], i) => (
            <Reveal key={name} delay={i * 60}>
              <div className="h-full rounded-3xl border border-ink/10 bg-white/40 p-8">
                <p className="eyebrow text-olive">
                  {String(i + 1).padStart(2, "0")}
                </p>
                <p className="display mt-4 text-3xl">{name}</p>
                <p className="mt-4 text-sm leading-relaxed text-ink/60">{desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Design principles */}
      <section className="mx-auto max-w-7xl px-5 pb-24 md:px-8">
        <Reveal>
          <div className="rounded-[2rem] bg-navy p-8 text-bone md:p-14">
            <p className="eyebrow text-bone/50">[ Product design principles ]</p>
            <h2 className="display mt-6 text-4xl md:text-6xl">
              Remove before adding.
            </h2>
            <ul className="mt-10 divide-y divide-bone/10">
              {principles.map((p, i) => (
                <li key={p} className="flex items-baseline gap-5 py-5">
                  <span className="eyebrow text-signal">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="text-base leading-relaxed text-bone/80 md:text-lg">
                    {p}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </section>

      {/* Microcopy band */}
      <section className="mx-auto max-w-7xl px-5 pb-28 md:px-8">
        <div className="grid gap-4 md:grid-cols-2">
          {microcopy.map((line, i) => (
            <Reveal key={line} delay={i * 60}>
              <div className="rounded-3xl border border-ink/10 bg-stone/40 px-8 py-12 text-center">
                <p className="display text-2xl md:text-3xl">{line}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal delay={200}>
          <div className="mt-12 text-center">
            <Link
              href="/shop"
              className="inline-block rounded-full bg-ink px-8 py-4 text-sm font-medium text-bone transition-colors hover:bg-navy"
            >
              See the pieces →
            </Link>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
