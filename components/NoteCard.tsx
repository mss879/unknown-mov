import Image from "next/image";
import Link from "next/link";
import type { Note } from "@/lib/data";

export default function NoteCard({ note }: { note: Note }) {
  return (
    <Link
      href={`/notes/${note.slug}`}
      className="group block overflow-hidden rounded-3xl border border-ink/10 bg-white/40 transition-colors hover:border-ink/30"
    >
      <div className="relative aspect-[16/10] overflow-hidden bg-stone">
        <Image
          src={note.image}
          alt={note.title}
          fill
          sizes="(min-width: 1024px) 33vw, 100vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        />
      </div>
      <div className="p-6">
        <p className="eyebrow text-ink/45">
          {note.category} · {note.date}
        </p>
        <p className="display mt-3 text-2xl">{note.title}</p>
        <p className="mt-3 text-sm leading-relaxed text-ink/60">{note.dek}</p>
      </div>
    </Link>
  );
}
