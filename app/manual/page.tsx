import type { Metadata } from "next";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import LogoMark from "@/components/LogoMark";

export const metadata: Metadata = {
  title: "The Movement Manual — Brand Bible",
  description:
    "The Unknown Movement brand bible: positioning, personality, language rules, the logo system, visual identity, photography rules, the drop system, and the internal approval test.",
};

const positioning: [string, string][] = [
  ["Category", "Cycling wear first. Endurance apparel and objects next."],
  ["Audience", "Riders, runners, triathletes, and people who move with intent."],
  ["Difference", "Not loud. Not generic. Not sponsor-heavy. Not copied. Engineered, restrained, and emotionally led."],
  ["Promise", "We make you feel more intentional in motion."],
  ["Philosophy", "Taste is performance."],
];

const personality: [string, string][] = [
  ["Quiet", "Does not shout for attention."],
  ["Precise", "Every word, image, stitch, and drop has a reason."],
  ["Cultured", "Looks at cycling as design, art, ritual, coffee, discipline, and identity."],
  ["Warm", "Community is invited, not gatekept."],
  ["Serious", "Respects performance without becoming boring."],
  ["Global", "Born local, built with an international standard of taste."],
];

const weSay = [
  "Movement, not workout.",
  "Drop, not collection.",
  "Piece, not item.",
  "Craft, not features.",
  "Rider, not customer.",
  "Women, not ladies version.",
  "Endurance, not just cycling.",
  "Intent, not hype.",
];

const weAvoid = [
  "Cheap, budget, discount-led language.",
  "Too many exclamation marks.",
  "Over-technical product dumping.",
  "Generic motivational quotes.",
  "Aggressive bro-culture.",
  "Claims like fastest, best, ultimate — unless they are proven.",
  "Noise pretending to be energy.",
];

const logoMeaning: [string, string][] = [
  ["The circle", "The loop of endurance. Ride, recover, return. Movement never really ends; it becomes part of the person."],
  ["The rising form", "The climb, the sunrise, the forward line, and the personal ascent from unknown to becoming."],
  ["The lower cuts", "Cadence, road rhythm, discipline, repeated sessions, and the unseen work that builds the athlete."],
  ["The dot", "A pause, a pulse, a breath between Unknown and Movement. The still point before motion."],
  ["Black and white", "The brand's discipline. No excess. No decoration. Just contrast, clarity, and restraint."],
  ["EST 2025", "The beginning. A quiet timestamp before the movement becomes known."],
];

const logoSystem: [string, string][] = [
  ["Primary use", "Full logo on website cover, packaging, labels, and key brand assets."],
  ["Symbol use", "Circle mark alone for jersey chest, sleeve, patch, socks, cap, ritual cards, and app icons."],
  ["Minimum attitude", "If the logo becomes louder than the rider, reduce it."],
  ["Clear space", "Give the logo breathing room equal to the height of the dot between words."],
  ["Colour use", "Black on light backgrounds. White on black backgrounds. Avoid random colour versions."],
  ["Do not", "Stretch, outline, shadow, glow, bevel, crowd, or place over busy imagery."],
];

const palette: { name: string; hex: string; meaning: string; className: string; dark?: boolean }[] = [
  { name: "Black", hex: "#000000", meaning: "Authority, silence, discipline.", className: "bg-ink", dark: true },
  { name: "Bone", hex: "#F6F2EA", meaning: "Warmth, editorial calm, premium softness.", className: "bg-bone" },
  { name: "Stone", hex: "#D8D2C8", meaning: "Road, dust, concrete, architecture.", className: "bg-stone" },
  { name: "Deep Navy", hex: "#111827", meaning: "Night rides and technical depth.", className: "bg-navy", dark: true },
  { name: "Forest Olive", hex: "#566052", meaning: "Earth, endurance, quiet nature.", className: "bg-olive", dark: true },
  { name: "Signal Accent", hex: "#CCFF00", meaning: "Use rarely — only when function or drop story needs controlled impact.", className: "bg-signal" },
];

const typographyRules = [
  "Large headings. Short lines. Generous spacing.",
  "Use type like an editorial magazine, not a discount store.",
  "Headlines should feel like beliefs.",
  "Body copy should feel calm, intelligent, and human.",
];

const photographFeelings = [
  "Before sunrise roads.",
  "Empty streets and quiet climbs.",
  "Coffee after effort.",
  "Hands on bars, zippers, hems, stitches, shoes, sweat, rain.",
  "Women riding with strength, not posed softness.",
  "Real bodies in motion.",
  "Details that feel remembered.",
];

const photographyAvoid = [
  "Over-smiling staged poses.",
  "Podium cliches.",
  "Loud overlays and generic sports graphics.",
  "Fake speed effects.",
  "Product photos that feel like catalogue stock.",
];

const dropSystem: [string, string][] = [
  ["Drop name", "Short, memorable, emotional."],
  ["Drop story", "One paragraph explaining the feeling."],
  ["Product scope", "Core cycling piece, supporting pieces, women's version, optional endurance extension."],
  ["Limit", "Produced once. Restock only if the brand chooses to call it a second chapter, not a repeat."],
  ["Archive", "Every sold-out drop lives in the archive with photography and story."],
];

const packaging = [
  "Minimal recycled or premium matte packaging.",
  "One card with the drop story.",
  "One care instruction card written beautifully.",
  "No loud stickers unless they are ritual-specific.",
  "Use the logo as a signature, not a pattern.",
  "Packaging should feel like opening a design object, not a retail parcel.",
];

const socialSystem: [string, string, string][] = [
  ["70%", "Feeling", "Rides, coffee, roads, reflections, people, ritual moments."],
  ["20%", "Craft", "Fabric, stitches, fit, prototype notes, design decisions."],
  ["10%", "Product", "Drop availability, size guides, launch reminders, archive."],
];

const captionStyle = [
  "Short. Sharp. Human.",
  "Make people feel something before asking them to buy.",
  "Avoid over-explaining.",
  "Use repetition carefully.",
  "Never sound like generic sportswear advertising.",
];

const approvalTest = [
  "Does this feel quiet but powerful?",
  "Are we adding noise or removing it?",
  "Would this still feel tasteful in five years?",
  "Does this respect cycling as our core?",
  "Does this allow endurance to grow naturally?",
  "Does this make women feel central, not included later?",
  "Does this strengthen the movement?",
];

export default function ManualPage() {
  return (
    <div>
      {/* Headline */}
      <section className="mx-auto max-w-7xl px-5 pb-16 pt-16 md:px-8 md:pt-24">
        <Reveal>
          <p className="eyebrow text-ink/50">[ Document 03 — Brand bible ]</p>
          <h1 className="display mt-6 text-[13vw] leading-[0.96] md:text-[9rem]">
            The Movement
            <br />
            Manual<span className="text-olive">.</span>
          </h1>
          <p className="mt-8 max-w-xl text-lg leading-relaxed text-ink/70">
            Identity rules, ritual system, and creative direction — published
            openly, because a philosophy you have to hide is not a philosophy.
          </p>
          <p className="eyebrow mt-6 text-ink/50">
            Taste is performance. Movement is identity. Restraint is power.
          </p>
        </Reveal>
      </section>

      {/* Positioning */}
      <section className="mx-auto max-w-7xl px-5 pb-24 md:px-8">
        <div className="grid gap-10 lg:grid-cols-2">
          <Reveal>
            <p className="eyebrow text-ink/50">[ Positioning ]</p>
            <h2 className="display mt-6 text-4xl md:text-6xl">
              A minimal endurance culture brand.
            </h2>
            <p className="mt-6 max-w-md text-base leading-relaxed text-ink/60">
              Unknown Movement is a minimal endurance culture brand with
              cycling wear as its flagship product category. It builds apparel
              and rituals for people who believe movement, taste, and
              craftsmanship belong together.
            </p>
          </Reveal>
          <Reveal delay={80}>
            <div className="overflow-hidden rounded-3xl border border-ink/10 bg-white/40">
              {positioning.map(([k, v]) => (
                <div
                  key={k}
                  className="grid grid-cols-3 gap-4 border-b border-ink/10 px-6 py-5 last:border-0"
                >
                  <p className="eyebrow self-center text-ink/50">{k}</p>
                  <p className="col-span-2 text-sm leading-relaxed text-ink/80">{v}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Brand personality */}
      <section className="mx-auto max-w-7xl px-5 pb-24 md:px-8">
        <Reveal>
          <p className="eyebrow text-ink/50">[ Brand personality ]</p>
        </Reveal>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {personality.map(([name, desc], i) => (
            <Reveal key={name} delay={i * 50}>
              <div className="h-full rounded-3xl border border-ink/10 bg-white/40 p-7">
                <p className="display text-3xl">{name}</p>
                <p className="mt-3 text-sm leading-relaxed text-ink/60">{desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Language rules */}
      <section className="mx-auto max-w-7xl px-5 pb-24 md:px-8">
        <Reveal>
          <div className="rounded-[2rem] bg-navy p-8 text-bone md:p-14">
            <p className="eyebrow text-bone/50">[ Language rules ]</p>
            <h2 className="display mt-6 text-4xl md:text-6xl">
              Every word has a reason.
            </h2>
            <div className="mt-10 grid gap-12 md:grid-cols-2">
              <div>
                <p className="eyebrow text-signal">We say</p>
                <ul className="mt-5 divide-y divide-bone/10">
                  {weSay.map((line) => (
                    <li key={line} className="py-3 text-base text-bone/85">
                      {line}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="eyebrow text-bone/50">We avoid</p>
                <ul className="mt-5 divide-y divide-bone/10">
                  {weAvoid.map((line) => (
                    <li key={line} className="py-3 text-base text-bone/60">
                      {line}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* The mark */}
      <section className="mx-auto max-w-7xl px-5 pb-24 md:px-8">
        <div className="grid gap-10 lg:grid-cols-2">
          <Reveal>
            <p className="eyebrow text-ink/50">[ The logo system ]</p>
            <h2 className="display mt-6 text-4xl md:text-6xl">
              Not decoration. A signature.
            </h2>
            <p className="mt-6 max-w-md text-base leading-relaxed text-ink/60">
              The Unknown Movement mark is intentionally simple. It does not
              try to explain everything. It gives the brand a symbol that can
              live quietly on a jersey, bib, cap, run tee, tri kit, coffee
              cup, ride card, or patch.
            </p>
            <div className="mt-10 flex items-center gap-10">
              <div className="flex h-40 w-40 items-center justify-center rounded-3xl bg-ink text-bone">
                <LogoMark className="h-20 w-20" />
              </div>
              <div className="flex h-40 w-40 items-center justify-center rounded-3xl border border-ink/10 bg-bone text-ink">
                <LogoMark className="h-20 w-20" />
              </div>
            </div>
            <p className="eyebrow mt-10 text-ink/50">
              Black on light. White on black. Nothing else.
            </p>
          </Reveal>
          <Reveal delay={80}>
            <ul className="divide-y divide-ink/10 rounded-3xl border border-ink/10 bg-white/40 px-7">
              {logoMeaning.map(([name, desc]) => (
                <li key={name} className="py-5">
                  <p className="display text-xl">{name}</p>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink/60">{desc}</p>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {logoSystem.map(([name, desc], i) => (
            <Reveal key={name} delay={i * 50}>
              <div className="h-full rounded-3xl border border-ink/10 bg-stone/40 p-7">
                <p className="eyebrow text-olive">{name}</p>
                <p className="mt-3 text-sm leading-relaxed text-ink/70">{desc}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={100}>
          <div className="mt-10 rounded-[2rem] bg-ink px-6 py-16 text-center text-bone">
            <p className="display mx-auto max-w-3xl text-3xl md:text-5xl">
              The mark is not a badge of status. It is a symbol of intent.
            </p>
          </div>
        </Reveal>
      </section>

      {/* Visual identity */}
      <section className="mx-auto max-w-7xl px-5 pb-24 md:px-8">
        <Reveal>
          <p className="eyebrow text-ink/50">[ Visual identity — colour palette ]</p>
        </Reveal>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {palette.map((c, i) => (
            <Reveal key={c.name} delay={i * 50}>
              <div
                className={`h-full rounded-3xl border border-ink/10 p-7 ${c.className} ${
                  c.dark ? "text-bone" : "text-ink"
                }`}
              >
                <div className="flex items-baseline justify-between">
                  <p className="display text-2xl">{c.name}</p>
                  <p className="eyebrow opacity-60">{c.hex}</p>
                </div>
                <p className={`mt-10 text-sm leading-relaxed ${c.dark ? "text-bone/70" : "text-ink/60"}`}>
                  {c.meaning}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={100}>
          <div className="mt-10 rounded-[2rem] border border-ink/10 bg-white/40 p-8 md:p-12">
            <p className="eyebrow text-ink/50">[ Typography direction ]</p>
            <ul className="mt-6 grid gap-x-10 gap-y-4 md:grid-cols-2">
              {typographyRules.map((r) => (
                <li key={r} className="flex items-baseline gap-3 text-base text-ink/70">
                  <span className="text-olive">—</span>
                  {r}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </section>

      {/* Photography rules */}
      <section className="mx-auto max-w-7xl px-5 pb-24 md:px-8">
        <Reveal>
          <div className="rounded-[2rem] bg-navy p-8 text-bone md:p-14">
            <p className="eyebrow text-bone/50">[ Photography rules ]</p>
            <h2 className="display mt-6 text-4xl md:text-6xl">
              Photograph feelings, not products.
            </h2>
            <div className="mt-10 grid gap-12 md:grid-cols-2">
              <div>
                <p className="eyebrow text-signal">Always</p>
                <ul className="mt-5 divide-y divide-bone/10">
                  {photographFeelings.map((line) => (
                    <li key={line} className="py-3 text-base text-bone/85">
                      {line}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="eyebrow text-bone/50">Avoid</p>
                <ul className="mt-5 divide-y divide-bone/10">
                  {photographyAvoid.map((line) => (
                    <li key={line} className="py-3 text-base text-bone/60">
                      {line}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Drop system */}
      <section className="mx-auto max-w-7xl px-5 pb-24 md:px-8">
        <div className="grid gap-10 lg:grid-cols-2">
          <Reveal>
            <p className="eyebrow text-ink/50">[ Drop system ]</p>
            <h2 className="display mt-6 text-4xl md:text-6xl">
              Drops are chapters.
            </h2>
            <p className="mt-6 max-w-md text-base leading-relaxed text-ink/60">
              Unknown Movement does not release random products. Each release
              must have a name, mood, story, palette, and reason to exist.
            </p>
            <Link
              href="/drops"
              className="mt-8 inline-block rounded-full bg-ink px-7 py-3.5 text-sm font-medium text-bone transition-colors hover:bg-navy"
            >
              See the chapters →
            </Link>
          </Reveal>
          <Reveal delay={80}>
            <div className="overflow-hidden rounded-3xl border border-ink/10 bg-white/40">
              {dropSystem.map(([k, v]) => (
                <div
                  key={k}
                  className="grid grid-cols-3 gap-4 border-b border-ink/10 px-6 py-5 last:border-0"
                >
                  <p className="eyebrow self-center text-ink/50">{k}</p>
                  <p className="col-span-2 text-sm leading-relaxed text-ink/80">{v}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Packaging */}
      <section className="mx-auto max-w-7xl px-5 pb-24 md:px-8">
        <Reveal>
          <div className="rounded-[2rem] border border-ink/10 bg-stone/40 p-8 md:p-14">
            <p className="eyebrow text-ink/50">[ Packaging & physical touchpoints ]</p>
            <h2 className="display mt-6 max-w-3xl text-4xl md:text-5xl">
              Opening a design object, not a retail parcel.
            </h2>
            <ul className="mt-10 grid gap-x-10 gap-y-5 md:grid-cols-2">
              {packaging.map((p) => (
                <li key={p} className="flex items-baseline gap-3 border-t border-ink/10 pt-5 text-base text-ink/70">
                  <span className="text-olive">—</span>
                  {p}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </section>

      {/* Social media system */}
      <section className="mx-auto max-w-7xl px-5 pb-24 md:px-8">
        <Reveal>
          <p className="eyebrow text-ink/50">[ Social media system ]</p>
        </Reveal>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {socialSystem.map(([pct, name, desc], i) => (
            <Reveal key={name} delay={i * 60}>
              <div className="h-full rounded-3xl border border-ink/10 bg-white/40 p-8">
                <p className="display text-5xl">{pct}</p>
                <p className="eyebrow mt-3 text-olive">{name}</p>
                <p className="mt-3 text-sm leading-relaxed text-ink/60">{desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal delay={120}>
          <div className="mt-6 rounded-3xl border border-ink/10 bg-white/40 p-8">
            <p className="eyebrow text-ink/50">[ Caption style ]</p>
            <ul className="mt-5 grid gap-x-10 gap-y-3 md:grid-cols-2">
              {captionStyle.map((c) => (
                <li key={c} className="flex items-baseline gap-3 text-sm text-ink/70">
                  <span className="text-olive">—</span>
                  {c}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </section>

      {/* Internal approval test */}
      <section className="mx-auto max-w-7xl px-5 pb-24 md:px-8">
        <Reveal>
          <p className="eyebrow text-ink/50">[ Internal approval test ]</p>
          <h2 className="display mt-4 max-w-3xl text-4xl md:text-6xl">
            Before approving anything, ask:
          </h2>
          <p className="mt-4 max-w-xl text-base text-ink/60">
            Product, web page, photo, caption, event, package, route, or
            collaboration — everything passes through the same seven
            questions.
          </p>
        </Reveal>
        <ul className="mt-10 divide-y divide-ink/10 border-y border-ink/10">
          {approvalTest.map((q, i) => (
            <Reveal key={q} delay={i * 40}>
              <li className="flex items-baseline gap-6 py-6">
                <span className="eyebrow w-8 text-olive">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="display text-2xl md:text-3xl">{q}</span>
              </li>
            </Reveal>
          ))}
        </ul>
      </section>

      {/* The last page */}
      <section className="mx-auto max-w-7xl px-5 pb-28 md:px-8">
        <Reveal>
          <div className="rounded-[2rem] bg-ink p-8 text-bone md:p-16">
            <p className="eyebrow text-bone/50">[ The last page ]</p>
            <h2 className="display mt-6 max-w-4xl text-3xl md:text-5xl">
              Unknown Movement is not selling clothing. It is teaching
              endurance athletes that taste, craftsmanship, and movement
              belong together.
            </h2>
            <p className="mt-8 max-w-2xl text-base leading-relaxed text-bone/70">
              Every decision must protect this belief. If the brand becomes
              loud, generic, over-produced, or careless, it loses the very
              thing that makes it different.
            </p>
            <p className="eyebrow mt-10 text-signal">
              Stay quiet. Stay precise. Stay unknown enough to keep moving.
            </p>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
