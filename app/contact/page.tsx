import type { Metadata } from "next";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Reach Unknown Movement. Quiet inbox, considered replies — for drops, rides, women-led events, and everything in between.",
};

export default function ContactPage() {
  return (
    <div>
      <section className="mx-auto max-w-7xl px-5 pb-28 pt-16 md:px-8 md:pt-24">
        <Reveal>
          <p className="eyebrow text-ink/50">[ Contact ]</p>
          <h1 className="display mt-6 text-[11vw] leading-[0.96] md:text-[7.5rem]">
            Say it quietly<span className="text-olive">.</span>
          </h1>
          <p className="mt-8 max-w-xl text-lg leading-relaxed text-ink/70">
            A quiet inbox, considered replies. Drops, rides, women-led events,
            press, or leading an Unknown Hour in your city — write to us.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-4 md:grid-cols-3">
          {[
            ["General", "hello@unknownmovement.cc", "Anything. We read everything."],
            ["Rides & Ritual", "hour@unknownmovement.cc", "Join or lead The Unknown Hour."],
            ["Press", "press@unknownmovement.cc", "Stories, not announcements."],
          ].map(([label, email, desc], i) => (
            <Reveal key={label} delay={i * 70}>
              <a
                href={`mailto:${email}`}
                className="block h-full rounded-3xl border border-ink/10 bg-white/40 p-8 transition-colors hover:border-ink/30"
              >
                <p className="eyebrow text-ink/50">[ {label} ]</p>
                <p className="display mt-4 break-all text-xl">{email}</p>
                <p className="mt-3 text-sm text-ink/55">{desc}</p>
              </a>
            </Reveal>
          ))}
        </div>

        <Reveal delay={140}>
          <div className="mt-14">
            <ContactForm />
          </div>
        </Reveal>

        <Reveal delay={200}>
          <div className="mt-14 rounded-[2rem] bg-ink px-6 py-16 text-center text-bone">
            <p className="display mx-auto max-w-2xl text-3xl md:text-4xl">
              We are not chasing attention. We are building appreciation.
            </p>
            <Link
              href="https://instagram.com"
              className="eyebrow mt-8 inline-block rounded-full border border-bone/25 px-6 py-3 text-bone/80 transition-colors hover:border-bone"
            >
              Instagram → @unknown.movement
            </Link>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
