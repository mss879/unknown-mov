import type { Metadata } from "next";
import Reveal from "@/components/Reveal";
import NoteCard from "@/components/NoteCard";
import { getNotes } from "@/lib/catalog";

export const metadata: Metadata = {
  title: "Notes From The Road",
  description:
    "The editorial home of Unknown Movement. Rider stories, design notes from each drop, training reflections, women in endurance, and cycling culture — not a blog.",
};

const themes = [
  "Rider stories and quiet profiles",
  "Design notes from each drop",
  "Training reflections, not generic advice",
  "Women in endurance",
  "Coffee, routes, weather, failure, discipline, and comeback stories",
  "Cycling as culture, not only sport",
];

export default async function NotesPage() {
  const notes = await getNotes();
  return (
    <div>
      <section className="mx-auto max-w-7xl px-5 pb-16 pt-16 md:px-8 md:pt-24">
        <Reveal>
          <p className="eyebrow text-ink/50">[ Journal ]</p>
          <h1 className="display mt-6 text-[8vw] leading-[0.96] md:text-[5.5rem]">
            Notes from
            <br />
            the road<span className="text-olive">.</span>
          </h1>
        </Reveal>
        <Reveal delay={100}>
          <div className="mt-12 grid gap-10 border-t border-ink/10 pt-12 lg:grid-cols-2">
            <p className="max-w-md text-lg leading-relaxed text-ink/70">
              This is not a blog. It is the editorial home of the movement.
            </p>
            <ul className="grid gap-2 sm:grid-cols-2">
              {themes.map((t) => (
                <li key={t} className="flex items-baseline gap-2 text-sm text-ink/60">
                  <span className="text-olive">—</span>
                  {t}.
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-28 md:px-8">
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {notes.map((n, i) => (
            <Reveal key={n.slug} delay={(i % 3) * 70}>
              <NoteCard note={n} />
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
}
