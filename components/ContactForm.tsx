"use client";

import { useActionState } from "react";
import { submitContact } from "@/lib/actions";
import type { ActionState } from "@/lib/types";

const initialState: ActionState = { status: "idle" };

const topics = ["General", "Rides & Ritual", "Press", "Women-led events"];

const inputClass =
  "h-12 w-full rounded-full border border-ink/20 bg-transparent px-5 text-sm text-ink outline-none transition-colors placeholder:text-ink/40 focus:border-ink";

export default function ContactForm() {
  const [state, formAction, pending] = useActionState(submitContact, initialState);

  if (state.status === "success") {
    return (
      <div className="rounded-[2rem] border border-ink/10 bg-white/40 p-10 text-center">
        <p className="eyebrow text-ink/50">[ Received ]</p>
        <p className="display mt-4 text-3xl">
          We read everything. Quietly.
        </p>
        <p className="mt-4 text-sm text-ink/60">
          A considered reply takes a little time. It will come.
        </p>
      </div>
    );
  }

  return (
    <form
      action={formAction}
      className="rounded-[2rem] border border-ink/10 bg-white/40 p-8 md:p-10"
    >
      <p className="eyebrow text-ink/50">[ Write to us ]</p>
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hidden"
      />
      <div className="mt-6 grid gap-4 md:grid-cols-2">
        <input
          type="text"
          name="name"
          required
          placeholder="Your name"
          aria-label="Your name"
          className={inputClass}
        />
        <input
          type="email"
          name="email"
          required
          placeholder="your@email.com"
          aria-label="Email address"
          className={inputClass}
        />
      </div>
      <div className="mt-4">
        <select
          name="topic"
          aria-label="Topic"
          defaultValue="General"
          className="h-12 w-full appearance-none rounded-full border border-ink/20 bg-transparent px-5 text-sm text-ink outline-none transition-colors focus:border-ink"
        >
          {topics.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
      </div>
      <textarea
        name="message"
        required
        minLength={10}
        rows={5}
        placeholder="Say it quietly. We are listening."
        aria-label="Message"
        className="mt-4 w-full rounded-3xl border border-ink/20 bg-transparent px-5 py-4 text-sm text-ink outline-none transition-colors placeholder:text-ink/40 focus:border-ink"
      />
      <div className="mt-6 flex items-center gap-4">
        <button
          type="submit"
          disabled={pending}
          className="rounded-full bg-ink px-8 py-4 text-sm font-medium text-bone transition-colors hover:bg-navy disabled:opacity-60"
        >
          {pending ? "Sending…" : "Send it quietly"}
        </button>
        {state.status === "error" && (
          <p className="text-sm text-ink/60">{state.message}</p>
        )}
      </div>
    </form>
  );
}
