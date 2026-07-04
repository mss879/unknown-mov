import type { Metadata } from "next";
import Link from "next/link";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Philosophy — Taste. Not Fashion.",
  description:
    "The philosophy of Unknown Movement: performance does not need permission to be elegant. Taste is performance. Movement is identity. Restraint is power.",
};

const emotional: [string, string][] = [
  ["Not just apparel", "A feeling of becoming more intentional in the way you move."],
  ["Not just minimal design", "A quiet confidence that does not need sponsors, noise, or overstatement."],
  ["Not just cycling wear", "A culture where the bike, the rider, and the clothing speak the same language."],
  ["Not just scarcity", "A memory. A drop that belongs to a moment and does not return forever."],
  ["Not just women's sizing", "Independent design that respects women as serious endurance athletes."],
  ["Not just a club", "A shared philosophy carried by riders, runners, triathletes, and people who choose movement."],
];

const brandLines = [
  "Taste is performance.",
  "Performance does not need permission to be elegant.",
  "The strongest presence on the road is often the quietest one.",
  "Cycling first. Endurance always.",
  "Minimal by design. Engineered by intent.",
  "Moments, not collections.",
  "Built independently. Never adapted.",
  "I was here before the noise.",
  "The finest things rarely need to introduce themselves.",
];

export default function PhilosophyPage() {
  return (
    <div>
      {/* Headline */}
      <section className="mx-auto max-w-7xl px-5 pb-20 pt-16 md:px-8 md:pt-24">
        <Reveal>
          <p className="eyebrow text-ink/50">[ Philosophy ]</p>
          <h1 className="display mt-6 text-[8vw] leading-[0.96] md:text-[5.5rem]">
            Taste.
            <br />
            Not fashion<span className="text-olive">.</span>
          </h1>
          <p className="eyebrow mt-8 text-ink/50">
            Taste is performance. Movement is identity. Restraint is power.
          </p>
        </Reveal>
        <Reveal delay={100}>
          <div className="mt-12 grid gap-10 border-t border-ink/10 pt-12 md:grid-cols-2">
            <p className="text-lg leading-relaxed text-ink/70">
              Cycling has always celebrated precision. But precision should not
              stop at the bike. Unknown Movement exists for riders who believe
              performance deserves restraint. The loudest kit is not always the
              strongest statement. Sometimes the most powerful thing on the
              road is the person who does not need to explain themselves.
            </p>
            <p className="text-lg leading-relaxed text-ink/70">
              We believe style is performance. Not because it makes you faster,
              but because it changes how you carry yourself. How you clip in.
              How you stand at the cafe. How you remember the ride.
            </p>
          </div>
        </Reveal>
      </section>

      {/* Quote block */}
      <section className="mx-auto max-w-7xl px-5 pb-24 md:px-8">
        <Reveal>
          <div className="rounded-[2rem] bg-ink px-6 py-20 text-center text-bone md:py-28">
            <p className="eyebrow text-bone/50">[ The belief ]</p>
            <p className="display mx-auto mt-6 max-w-4xl text-4xl md:text-6xl">
              Performance does not need permission to be elegant.
            </p>
          </div>
        </Reveal>
      </section>

      {/* The brand idea */}
      <section className="mx-auto max-w-7xl px-5 pb-24 md:px-8">
        <div className="grid gap-12 lg:grid-cols-5">
          <Reveal className="lg:col-span-2">
            <p className="eyebrow text-ink/50">[ The brand idea ]</p>
            <h2 className="display mt-6 text-4xl md:text-5xl">
              A culture of restraint, movement, and taste.
            </h2>
          </Reveal>
          <Reveal delay={80} className="space-y-6 text-base leading-relaxed text-ink/70 lg:col-span-3">
            <p>
              Unknown Movement is not built as another cycling apparel label.
              It is built as a culture of restraint, movement, and taste.
            </p>
            <p>
              The first product expression is cycling wear. That is the centre
              of gravity. But the world is wider: triathlon kits, run merch,
              and endurance objects will become part of the same language over
              time.
            </p>
            <p>
              The brand exists for people who understand that the finest
              things do not need to announce themselves. They are felt in
              proportion, fit, silhouette, discipline, and the way a person
              carries themselves before and after the ride.
            </p>
            <p className="display text-2xl text-ink">
              We are cycling first. Endurance always.
            </p>
          </Reveal>
        </div>
      </section>

      {/* The story */}
      <section className="mx-auto max-w-7xl px-5 pb-24 md:px-8">
        <div className="grid gap-12 lg:grid-cols-5">
          <Reveal className="lg:col-span-2">
            <p className="eyebrow text-ink/50">[ The story ]</p>
            <h2 className="display mt-6 text-4xl md:text-5xl">
              The machine became beautiful. The kit became loud.
            </h2>
          </Reveal>
          <Reveal delay={80} className="space-y-6 text-base leading-relaxed text-ink/70 lg:col-span-3">
            <p>
              Cycling has always celebrated precision. Tyre pressure. Frame
              geometry. Wheel depth. Aerodynamics. Power. Every gram. Every
              watt. Every detail.
            </p>
            <p>
              Yet expression has often been left behind. Riders invested in
              carbon, ceramics, helmets, wheels, and technology, then accepted
              clothing that looked generic, over-branded, or made without
              taste. Unknown Movement questions that contradiction.
            </p>
            <p>
              We believe performance can be quiet. We believe minimalism is not
              emptiness — it is discipline. A kit should make you look sharp
              without needing to shout. It should feel engineered, not
              decorated.
            </p>
            <p className="display text-2xl text-ink">
              A beautiful machine deserves a rider dressed with the same
              intent.
            </p>
          </Reveal>
        </div>
      </section>

      {/* What we sell emotionally */}
      <section className="mx-auto max-w-7xl px-5 pb-24 md:px-8">
        <Reveal>
          <p className="eyebrow text-ink/50">[ What we sell, emotionally ]</p>
        </Reveal>
        <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {emotional.map(([head, body], i) => (
            <Reveal key={head} delay={i * 60}>
              <div className="h-full rounded-3xl border border-ink/10 bg-white/40 p-7">
                <p className="display text-2xl">{head}.</p>
                <p className="mt-4 text-sm leading-relaxed text-ink/60">{body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Why we stand apart */}
      <section className="mx-auto max-w-7xl px-5 pb-24 md:px-8">
        <Reveal>
          <div className="rounded-[2rem] bg-navy p-8 text-bone md:p-14">
            <p className="eyebrow text-bone/50">
              [ Why Unknown Movement stands apart ]
            </p>
            <ul className="mt-8 divide-y divide-bone/10">
              {[
                "We lead with taste, not trend.",
                "We make the rider look considered, not branded.",
                "We design around restraint, proportion, fit, texture, and movement.",
                "We treat cycling wear as culture, not uniform.",
                "We build cycling as the core, with endurance as the wider world.",
                "We build women's pieces independently, not as smaller male versions.",
                "We release drops as moments, not endless collections.",
                "We build community through rituals, not only products.",
              ].map((line, i) => (
                <li key={line} className="flex items-baseline gap-5 py-5">
                  <span className="eyebrow text-signal">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="text-base leading-relaxed text-bone/85 md:text-lg">
                    {line}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </section>

      {/* Unknown is freedom */}
      <section className="mx-auto max-w-7xl px-5 pb-24 md:px-8">
        <Reveal>
          <div className="rounded-[2rem] border border-ink/10 bg-stone/40 p-8 md:p-14">
            <p className="eyebrow text-ink/50">[ The movement philosophy ]</p>
            <h2 className="display mt-6 max-w-3xl text-4xl md:text-6xl">
              Unknown is not weakness. Unknown is freedom.
            </h2>
            <div className="mt-8 grid gap-8 md:grid-cols-2">
              <p className="text-base leading-relaxed text-ink/70">
                It means there is no expectation to perform for anyone. No
                crowd. No spotlight. No need to explain why you ride, run,
                swim, train, suffer, recover, or begin again.
              </p>
              <p className="text-base leading-relaxed text-ink/70">
                Every strong athlete was unknown once. Every rider who becomes
                respected started as someone nobody noticed. Unknown Movement
                celebrates that space before recognition — the quiet place
                where the real work happens.
              </p>
            </div>
            <p className="display mt-12 border-t border-ink/10 pt-10 text-2xl md:text-3xl">
              The ride was never about proving something to the world. It was
              about becoming someone to yourself.
            </p>
          </div>
        </Reveal>
      </section>

      {/* Core brand lines */}
      <section className="mx-auto max-w-7xl px-5 pb-24 md:px-8">
        <Reveal>
          <p className="eyebrow text-ink/50">[ Core brand lines ]</p>
        </Reveal>
        <ul className="mt-8 divide-y divide-ink/10 border-y border-ink/10">
          {brandLines.map((line, i) => (
            <Reveal key={line} delay={i * 40}>
              <li className="flex items-baseline gap-6 py-6">
                <span className="eyebrow w-8 text-ink/35">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="display text-2xl md:text-4xl">{line}</span>
              </li>
            </Reveal>
          ))}
        </ul>
      </section>

      {/* Closing manifesto */}
      <section className="mx-auto max-w-7xl px-5 pb-28 md:px-8">
        <Reveal>
          <div className="rounded-[2rem] bg-ink p-8 text-bone md:p-16">
            <p className="eyebrow text-bone/50">[ Closing manifesto ]</p>
            <h2 className="display mt-6 max-w-4xl text-4xl md:text-6xl">
              We are not here to decorate endurance athletes. We are here to
              change how they see themselves.
            </h2>
            <div className="mt-10 grid gap-8 md:grid-cols-2">
              <p className="text-base leading-relaxed text-bone/70">
                The kit matters because the rider matters. The details matter
                because the ride matters. The silence matters because not
                everything meaningful needs an audience.
              </p>
              <p className="text-base leading-relaxed text-bone/70">
                We are not chasing attention. We are building appreciation. For
                craft. For movement. For restraint. For the people who show up
                before anyone sees the work.
              </p>
            </div>
            <Link
              href="/drops"
              className="mt-12 inline-block rounded-full bg-bone px-7 py-3.5 text-sm font-medium text-ink transition-colors hover:bg-stone"
            >
              Enter the current drop →
            </Link>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
