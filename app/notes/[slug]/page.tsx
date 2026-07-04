import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Reveal from "@/components/Reveal";
import NoteCard from "@/components/NoteCard";
import { getNote, getNotes } from "@/lib/catalog";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const notes = await getNotes();
  return notes.map((n) => ({ slug: n.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const note = await getNote(slug);
  if (!note) return {};
  return {
    title: `${note.title} — Notes From The Road`,
    description: note.dek,
  };
}

export default async function NotePage({ params }: Props) {
  const { slug } = await params;
  const [note, notes] = await Promise.all([getNote(slug), getNotes()]);
  if (!note) notFound();

  const more = notes.filter((n) => n.slug !== note.slug).slice(0, 3);

  return (
    <div>
      <article className="mx-auto max-w-7xl px-5 pt-16 md:px-8 md:pt-24">
        <Reveal>
          <div className="mx-auto max-w-3xl text-center">
            <p className="eyebrow text-ink/50">
              [ {note.category} · {note.date} ]
            </p>
            <h1 className="display mt-6 text-5xl md:text-7xl">{note.title}</h1>
            <p className="mt-6 text-lg leading-relaxed text-ink/60">
              {note.dek}
            </p>
          </div>
        </Reveal>

        <Reveal delay={100}>
          <div className="mt-12 overflow-hidden rounded-[2rem]">
            <Image
              src={note.image}
              alt={note.title}
              width={2000}
              height={1100}
              priority
              className="h-[55svh] w-full object-cover"
            />
          </div>
        </Reveal>

        <Reveal delay={140}>
          <div className="mx-auto mt-16 max-w-2xl space-y-7 pb-20">
            {note.body.map((p, i) => (
              <p
                key={i}
                className={
                  i === note.body.length - 1
                    ? "display border-t border-ink/10 pt-8 text-2xl"
                    : "text-lg leading-relaxed text-ink/75"
                }
              >
                {p}
              </p>
            ))}
            <Link
              href="/notes"
              className="inline-block text-sm font-medium underline underline-offset-4 hover:text-olive"
            >
              ← All notes
            </Link>
          </div>
        </Reveal>
      </article>

      <section className="mx-auto max-w-7xl px-5 pb-28 md:px-8">
        <Reveal>
          <p className="eyebrow border-t border-ink/10 pt-12 text-ink/50">
            [ Keep reading ]
          </p>
        </Reveal>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {more.map((n, i) => (
            <Reveal key={n.slug} delay={i * 70}>
              <NoteCard note={n} />
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
}
