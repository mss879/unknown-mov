import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import UnknownHourForm from "@/components/UnknownHourForm";
import { images } from "@/lib/data";

export const metadata: Metadata = {
  title: "The Unknown Hour — Before The World Wakes",
  description:
    "The Unknown Hour is one hour of intentional movement before sunrise. A monthly ritual and an annual seven-day challenge for riders, runners, swimmers, and triathletes. No leaderboard. The proof is showing up.",
};

const rules = [
  "Start before sunrise.",
  "Move for 60 minutes.",
  "Cycling is the core expression; running, swimming, and triathlon are welcome.",
  "Share one image or one sentence only.",
  "Use the phrase: I was here before the noise.",
];

const howItWorks: [string, string][] = [
  ["Monthly", "One community morning led by Unknown Movement or local ride leaders."],
  ["Annually", "The Unknown Hours — seven days, seven dawn sessions, any endurance discipline."],
  ["Cycling-first", "The flagship route and visual language remain cycling-led."],
  ["Open format", "Riders, runners, triathletes, trainer athletes, and swimmers can participate."],
  ["No winners", "No leaderboard. The proof is showing up."],
  ["The finish", "Coffee, a photo, or a one-line reflection. Participants earn a ritual card or limited patch tied to that year."],
];

const annual: [string, string][] = [
  ["Name", "The Unknown Hours"],
  ["Duration", "Seven consecutive days"],
  ["Rule", "Complete one hour of movement before sunrise each day"],
  ["Cycling path", "Seven dawn rides or trainer sessions"],
  ["Run path", "Seven dawn runs or mixed run sessions"],
  ["Tri path", "Swim, bike, run, brick, or mobility across the seven days"],
  ["Share format", "One black-and-white image or one sentence per day. No long captions"],
  ["Closing", "Final coffee meet-up and archive wall on the website"],
];

const community = [
  "No ego rides.",
  "No over-branded events.",
  "No gatekeeping new riders.",
  "Ride leaders brief clearly and calmly.",
  "Every event has one feeling: quiet belonging.",
  "Women-led rides are part of the calendar, not seasonal marketing.",
  "Runners and triathletes are invited through endurance language while cycling remains the core identity.",
];

export default function UnknownHourPage() {
  return (
    <div className="bg-ink text-bone">
      {/* Headline */}
      <section className="relative">
        <div className="absolute inset-0">
          <Image
            src={images.unknownHourRoad}
            alt="A runner alone on an empty road before sunrise"
            fill
            priority
            sizes="100vw"
            className="object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-ink/40 via-ink/60 to-ink" />
        </div>
        <div className="relative mx-auto flex min-h-[85svh] max-w-7xl flex-col justify-center px-5 py-24 md:px-8">
          <Reveal>
            <p className="eyebrow text-bone/60">
              [ The ritual — monthly, and one week each year ]
            </p>
            <h1 className="display mt-6 max-w-5xl text-4xl md:text-6xl">
              Before the world wakes, the unknown become known to themselves.
            </h1>
            <p className="mt-8 max-w-xl text-lg leading-relaxed text-bone/70">
              The Unknown Hour is one hour of intentional movement before
              sunrise. It can be a ride, a run, a swim, a brick, or a quiet
              trainer session. The format changes. The philosophy does not.
            </p>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-bone/70">
              There is no leaderboard. No podium. No need to prove anything.
              Start quiet. Move with intent. Finish with coffee, a note, or one
              image.
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              <Link
                href="#join"
                className="rounded-full bg-bone px-7 py-3.5 text-sm font-medium text-ink transition-colors hover:bg-stone"
              >
                Join The Next Unknown Hour
              </Link>
              <Link
                href="#rules"
                className="rounded-full border border-bone/30 px-7 py-3.5 text-sm font-medium text-bone transition-colors hover:border-bone"
              >
                Start Your Own
              </Link>
              <Link
                href="/shop/unknown-hour-ride-card"
                className="rounded-full border border-bone/30 px-7 py-3.5 text-sm font-medium text-bone transition-colors hover:border-bone"
              >
                Download Ride Card
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Rules */}
      <section id="rules" className="mx-auto max-w-7xl px-5 py-24 md:px-8">
        <div className="grid gap-12 lg:grid-cols-2">
          <Reveal>
            <p className="eyebrow text-bone/50">[ The rules ]</p>
            <h2 className="display mt-6 text-4xl md:text-6xl">
              Five rules.
              <br />
              Nothing else.
            </h2>
            <p className="eyebrow mt-10 inline-block rounded-full border border-signal/40 px-5 py-3 text-signal">
              “I was here before the noise.”
            </p>
          </Reveal>
          <Reveal delay={80}>
            <ul className="divide-y divide-bone/10">
              {rules.map((r, i) => (
                <li key={r} className="flex items-baseline gap-6 py-6">
                  <span className="eyebrow text-bone/40">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="display text-2xl md:text-3xl">{r}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* How it works */}
      <section className="mx-auto max-w-7xl px-5 pb-24 md:px-8">
        <Reveal>
          <p className="eyebrow text-bone/50">[ How it works ]</p>
        </Reveal>
        <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {howItWorks.map(([name, desc], i) => (
            <Reveal key={name} delay={i * 60}>
              <div className="h-full rounded-3xl border border-bone/15 p-8">
                <p className="display text-2xl">{name}</p>
                <p className="mt-3 text-sm leading-relaxed text-bone/60">{desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Annual challenge */}
      <section className="mx-auto max-w-7xl px-5 pb-24 md:px-8">
        <div className="grid gap-10 lg:grid-cols-2">
          <Reveal>
            <p className="eyebrow text-bone/50">[ Annual challenge ]</p>
            <h2 className="display mt-6 text-4xl md:text-6xl">
              The Unknown Hours.
            </h2>
            <p className="mt-6 max-w-md text-base leading-relaxed text-bone/70">
              Seven days. Seven dawn sessions. Any endurance discipline. Once a
              year, the ritual becomes a week — and the people who complete it
              carry a mark that cannot be bought.
            </p>
            <div className="relative mt-10 overflow-hidden rounded-3xl">
              <Image
                src={images.riderDawn}
                alt="A rider at first light"
                width={1200}
                height={800}
                className="aspect-[16/10] w-full object-cover opacity-80"
              />
            </div>
          </Reveal>
          <Reveal delay={80}>
            <div className="overflow-hidden rounded-3xl border border-bone/15">
              {annual.map(([k, v]) => (
                <div
                  key={k}
                  className="grid grid-cols-3 gap-4 border-b border-bone/10 px-6 py-5 last:border-0"
                >
                  <p className="eyebrow self-center text-bone/50">{k}</p>
                  <p className="col-span-2 text-sm leading-relaxed text-bone/85">
                    {v}.
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Community system */}
      <section className="mx-auto max-w-7xl px-5 pb-24 md:px-8">
        <Reveal>
          <div className="rounded-[2rem] bg-navy p-8 md:p-14">
            <p className="eyebrow text-bone/50">[ Community system ]</p>
            <h2 className="display mt-6 text-3xl md:text-5xl">
              One feeling: quiet belonging.
            </h2>
            <ul className="mt-10 grid gap-x-10 gap-y-5 md:grid-cols-2">
              {community.map((c) => (
                <li key={c} className="flex items-baseline gap-3 border-t border-bone/10 pt-5 text-base text-bone/80">
                  <span className="text-signal">—</span>
                  {c}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </section>

      {/* Join */}
      <section id="join" className="mx-auto max-w-7xl px-5 pb-28 md:px-8">
        <Reveal>
          <div className="flex flex-col items-center rounded-[2rem] border border-bone/15 px-6 py-16 text-center md:py-24">
            <p className="eyebrow text-bone/50">[ The next hour ]</p>
            <h2 className="display mt-6 max-w-3xl text-3xl md:text-5xl">
              First Saturday of every month. Before sunrise. Your city.
            </h2>
            <p className="mt-5 max-w-md text-base text-bone/60">
              Group ride, solo ride, indoor trainer, or coffee roll. Start
              quiet. Finish with coffee, reflection, or one image.
            </p>
            <div className="mt-12 w-full">
              <UnknownHourForm />
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
