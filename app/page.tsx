import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import ProductCard from "@/components/ProductCard";
import NoteCard from "@/components/NoteCard";
import DropListForm from "@/components/DropListForm";
import LogoMark from "@/components/LogoMark";
import { images } from "@/lib/data";
import { getCurrentDrop, getNotes, getProductsByDrop } from "@/lib/catalog";

export default async function Home() {
  const [currentDrop, notes] = await Promise.all([getCurrentDrop(), getNotes()]);
  const dropProducts = (await getProductsByDrop(currentDrop.slug)).slice(0, 4);

  return (
    <div>
      {/* ============ HERO ============ */}
      <section className="px-3 pt-3 md:px-4 md:pt-4">
        <Reveal>
          <div className="relative h-[calc(100svh-5.25rem)] min-h-[620px] overflow-hidden rounded-[1.75rem] bg-navy md:rounded-[2.25rem]">
            <Image
              src={images.heroDawn}
              alt="An empty road at dawn, before the world wakes"
              fill
              priority
              sizes="100vw"
              className="object-cover opacity-70"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/30 to-ink/45" />

            <div className="absolute inset-0 flex flex-col p-6 md:p-10 lg:p-14">
              {/* Top row */}
              <div className="flex items-center justify-between">
                <p className="eyebrow flex items-center gap-2.5 text-bone/90">
                  <span className="text-signal">+</span>
                  A quiet brand world — EST 2025
                </p>
                <p className="eyebrow hidden rounded-full border border-bone/25 px-4 py-2 text-bone/80 md:block">
                  [ 05:00 — First Light ]
                </p>
              </div>

              {/* Headline block */}
              <div className="mt-auto">
                <h1 className="display max-w-[11.5em] text-[9vw] leading-[1.02] text-bone [text-wrap:balance] sm:text-[7vw] xl:text-[5.5rem]">
                  There comes a point when you stop adding more.
                </h1>
                <div className="mt-8 flex flex-wrap items-center gap-3 md:mt-10">
                  <Link
                    href="/philosophy"
                    className="rounded-full bg-bone px-7 py-3.5 text-sm font-medium text-ink transition-colors hover:bg-stone"
                  >
                    Enter the Movement →
                  </Link>
                  <Link
                    href="/drops"
                    className="rounded-full border border-bone/35 px-7 py-3.5 text-sm font-medium text-bone backdrop-blur-sm transition-colors hover:border-bone"
                  >
                    Explore Drop 01
                  </Link>
                </div>
              </div>

              {/* Bottom row */}
              <div className="mt-10 flex flex-col justify-between gap-6 border-t border-bone/15 pt-6 md:mt-12 md:flex-row md:items-end md:pt-8">
                <p className="max-w-md text-sm leading-relaxed text-bone/80 md:text-base">
                  More logos. More colours. More noise. More things trying to
                  prove who you are. And you begin removing everything that
                  does not matter.
                </p>
                <div className="md:text-right">
                  <p className="display text-2xl text-bone md:text-3xl">
                    What remains is intent.
                  </p>
                  <p className="eyebrow mt-3 text-bone/60">
                    Cycling first. Endurance always.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* ============ SCROLL STATEMENT ============ */}
      <section className="mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-36">
        <Reveal>
          <p className="eyebrow text-center text-ink/40">[ Scroll statement ]</p>
          <p className="display mx-auto mt-6 max-w-5xl text-center text-3xl md:text-5xl">
            The strongest presence on the road is often the quietest one.
          </p>
        </Reveal>
      </section>

      {/* ============ BRAND INTRODUCTION ============ */}
      <section className="mx-auto max-w-7xl px-5 pb-24 md:px-8 md:pb-36">
        <div className="grid gap-6 lg:grid-cols-5">
          <Reveal className="lg:col-span-3">
            <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-[2rem] bg-ink p-8 text-bone md:p-12">
              <video
                src="/Cyclist_climbing_hill_dusk_202607030135.mp4"
                autoPlay
                loop
                muted
                playsInline
                className="absolute inset-0 h-full w-full object-cover opacity-25 mix-blend-lighten"
              />
              <div className="relative z-10 flex items-center justify-between">
                <span className="eyebrow rounded-full border border-bone/25 px-4 py-2">
                  Our world
                </span>
                <LogoMark className="h-8 w-8" />
              </div>
              <div className="relative z-10 mt-14">
                <p className="max-w-md text-lg leading-relaxed text-bone/70 md:text-xl">
                  Unknown Movement is a minimal endurance wear house built
                  around <span className="text-bone">taste</span>,{" "}
                  <span className="text-bone">craft</span>, and{" "}
                  <span className="text-bone">movement</span>.
                </p>
                <p className="display mt-10 border-t border-bone/15 pt-8 text-xl md:text-[2.25rem]">
                  Cycling is our centre.
                  <br />
                  Endurance is our world.
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={100} className="lg:col-span-2">
            <div className="flex h-full flex-col justify-between gap-10 rounded-[2rem] border border-ink/10 bg-white/40 p-8 md:p-10">
              <p className="text-base leading-relaxed text-ink/70">
                We create pieces for riders who understand that the bike, the
                body, and the clothing should speak the same language. Not
                fashion pretending to be sport — sport expressed with taste.
              </p>
              <ul className="space-y-4 border-t border-ink/10 pt-8">
                {[
                  ["01", "Taste, not trend"],
                  ["02", "Moments, not collections"],
                  ["03", "Built independently. Never adapted"],
                  ["04", "Rituals, not only products"],
                ].map(([n, line]) => (
                  <li key={n} className="flex items-baseline gap-4">
                    <span className="eyebrow text-ink/40">{n}</span>
                    <span className="display text-lg">{line}.</span>
                  </li>
                ))}
              </ul>
              <Link
                href="/philosophy"
                className="text-sm font-medium underline underline-offset-4 hover:text-olive"
              >
                Read the philosophy →
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ============ CURRENT DROP ============ */}
      <section className="mx-auto max-w-7xl px-5 pb-24 md:px-8 md:pb-36">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="eyebrow flex items-center gap-2 text-ink/50">
                <span className="h-2 w-2 rounded-full bg-signal ring-1 ring-ink/20" />
                [ Current drop — live ]
              </p>
              <h2 className="display mt-4 text-4xl md:text-6xl">
                Drop {currentDrop.number} — {currentDrop.name}
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-ink/60">
                {currentDrop.concept} Designed carefully. Produced
                intentionally. Released once.
              </p>
            </div>
            <div className="flex gap-3">
              <Link
                href={`/drops/${currentDrop.slug}`}
                className="rounded-full bg-ink px-6 py-3 text-sm font-medium text-bone transition-colors hover:bg-navy"
              >
                Explore Current Drop
              </Link>
              <Link
                href="/drops#archive"
                className="rounded-full border border-ink/20 px-6 py-3 text-sm font-medium transition-colors hover:border-ink"
              >
                View Archive
              </Link>
            </div>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {dropProducts.map((p, i) => (
            <Reveal key={p.slug} delay={i * 70}>
              <ProductCard product={p} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* ============ CRAFT TEASER ============ */}
      <section className="mx-auto max-w-7xl px-5 pb-24 md:px-8 md:pb-36">
        <Reveal>
          <div className="overflow-hidden rounded-[2rem] bg-navy text-bone">
            <div className="grid lg:grid-cols-2">
              <div className="relative min-h-[320px] overflow-hidden lg:min-h-full">
                <video
                  src="/Black_carbon_fiber_bike_frame_202607030230.mp4"
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="absolute inset-0 h-full w-full object-cover opacity-90"
                />
              </div>
              <div className="p-8 md:p-14">
                <p className="eyebrow text-bone/50">[ Craft ]</p>
                <h2 className="display mt-6 text-4xl md:text-5xl">
                  Nothing is accidental.
                </h2>
                <p className="mt-6 max-w-md text-base leading-relaxed text-bone/70">
                  Every hem, seam, stitch, panel, zipper, gripper, and pocket is
                  reviewed for one purpose: to disappear when the rider starts
                  moving.
                </p>
                <ul className="mt-10 space-y-4 border-t border-bone/15 pt-8">
                  {[
                    "Fit is performance because it disappears while you ride.",
                    "The best details are rarely the loudest ones.",
                    "Everything we remove makes what remains more meaningful.",
                  ].map((line) => (
                    <li key={line} className="flex items-baseline gap-3 text-sm text-bone/80">
                      <span className="text-signal">—</span>
                      {line}
                    </li>
                  ))}
                </ul>
                <Link
                  href="/craft"
                  className="mt-10 inline-block rounded-full bg-bone px-7 py-3.5 text-sm font-medium text-ink transition-colors hover:bg-stone"
                >
                  See the details →
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* ============ WOMEN TEASER ============ */}
      <section className="mx-auto max-w-7xl px-5 pb-24 md:px-8 md:pb-36">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <Reveal>
            <p className="eyebrow text-ink/50">[ Women ]</p>
            <h2 className="display mt-6 text-4xl md:text-6xl">
              Built independently.
              <br />
              Never adapted.
            </h2>
            <p className="mt-6 max-w-md text-base leading-relaxed text-ink/60">
              Women do not deserve borrowed performance. They deserve their own
              expression — independent fit logic, proportion, support,
              confidence, and silhouette. Not a smaller version. Not a softer
              version. A complete version.
            </p>
            <Link
              href="/women"
              className="mt-8 inline-block rounded-full bg-ink px-7 py-3.5 text-sm font-medium text-bone transition-colors hover:bg-navy"
            >
              Explore Women →
            </Link>
          </Reveal>
          <Reveal delay={100}>
            <div className="relative overflow-hidden rounded-[2rem]">
              <Image
                src={images.climb}
                alt="A rider climbing at dawn"
                width={1000}
                height={1200}
                className="aspect-[4/5] w-full object-cover"
              />
              <span className="eyebrow absolute bottom-5 left-5 rounded-full bg-bone/90 px-4 py-2">
                Performance was never meant to be resized.
              </span>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ============ THE UNKNOWN HOUR ============ */}
      <section className="mx-auto max-w-7xl px-5 pb-24 md:px-8 md:pb-36">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] bg-ink">
            <Image
              src={images.quietRoad}
              alt="A lone athlete moving on a quiet road before sunrise"
              width={2200}
              height={1100}
              className="h-[70svh] w-full object-cover opacity-50"
            />
            <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center">
              <p className="eyebrow text-bone/60">[ The ritual ]</p>
              <h2 className="display mt-6 max-w-4xl text-3xl text-bone md:text-5xl">
                Before the world wakes, the unknown become known to themselves.
              </h2>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-bone/70">
                The Unknown Hour — one hour of intentional movement before
                sunrise. No leaderboard. No podium. The proof is showing up.
              </p>
              <p className="eyebrow mt-8 text-signal">
                “I was here before the noise.”
              </p>
              <Link
                href="/unknown-hour"
                className="mt-8 rounded-full bg-bone px-7 py-3.5 text-sm font-medium text-ink transition-colors hover:bg-stone"
              >
                Join The Next Unknown Hour
              </Link>
            </div>
          </div>
        </Reveal>
      </section>

      {/* ============ ENDURANCE SCOPE ============ */}
      <section className="mx-auto max-w-7xl px-5 pb-24 md:px-8 md:pb-36">
        <div className="grid gap-10 lg:grid-cols-2">
          <Reveal>
            <p className="eyebrow text-ink/50">[ Endurance scope ]</p>
            <h2 className="display mt-6 text-4xl md:text-6xl">
              Cycling first.
              <br />
              Endurance always.
            </h2>
            <p className="mt-6 max-w-md text-base leading-relaxed text-ink/60">
              Unknown Movement begins on the bike, but the feeling does not
              stop there. The same discipline carries a runner through the
              final kilometre and a triathlete through transition.
            </p>
            <Link
              href="/endurance"
              className="mt-8 inline-block text-sm font-medium underline underline-offset-4 hover:text-olive"
            >
              The wider world →
            </Link>
          </Reveal>
          <Reveal delay={100}>
            <ul className="divide-y divide-ink/10 rounded-[2rem] border border-ink/10 bg-white/40 px-8">
              {[
                ["01", "Cycling", "Flagship. Jerseys, bibs, gilets, socks, caps, base layers."],
                ["02", "Women's Cycling", "Independent fit system and visual identity. Core, not secondary."],
                ["03", "Triathlon", "Limited tri kits carrying the same minimal language."],
                ["04", "Run", "Run merch and training pieces, introduced carefully."],
                ["05", "Ritual Objects", "Patches, ride cards, cups, and keepsakes tied to drops."],
              ].map(([n, name, desc]) => (
                <li key={n} className="flex items-baseline gap-6 py-6">
                  <span className="eyebrow text-olive">{n}</span>
                  <div>
                    <p className="display text-2xl">{name}</p>
                    <p className="mt-1 text-sm text-ink/55">{desc}</p>
                  </div>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* ============ NOTES TEASER ============ */}
      <section className="mx-auto max-w-7xl px-5 pb-24 md:px-8 md:pb-36">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="eyebrow text-ink/50">[ Notes from the road ]</p>
              <h2 className="display mt-4 text-4xl md:text-6xl">
                Not a blog.
                <br />
                An editorial home.
              </h2>
            </div>
            <Link
              href="/notes"
              className="rounded-full border border-ink/20 px-6 py-3 text-sm font-medium transition-colors hover:border-ink"
            >
              All notes →
            </Link>
          </div>
        </Reveal>
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {notes.slice(0, 3).map((n, i) => (
            <Reveal key={n.slug} delay={i * 70}>
              <NoteCard note={n} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* ============ DROP LIST ============ */}
      <section className="mx-auto max-w-7xl px-5 pb-28 md:px-8">
        <Reveal>
          <div className="flex flex-col items-center rounded-[2rem] border border-ink/10 bg-stone/40 px-6 py-16 text-center md:py-24">
            <p className="eyebrow text-ink/50">[ Moments, not collections ]</p>
            <h2 className="display mt-6 max-w-3xl text-3xl md:text-5xl">
              When a chapter closes, it does not return.
            </h2>
            <p className="mt-5 max-w-md text-base text-ink/60">
              Join the drop list. One quiet email when a moment opens. Nothing
              else, ever.
            </p>
            <div className="mt-10 flex w-full justify-center">
              <DropListForm />
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
