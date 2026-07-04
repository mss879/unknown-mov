"use client";

import { useActionState } from "react";
import { joinUnknownHour } from "@/lib/actions";
import type { ActionState } from "@/lib/types";

const initialState: ActionState = { status: "idle" };

const disciplines: [string, string][] = [
  ["ride", "Ride"],
  ["run", "Run"],
  ["swim", "Swim"],
  ["tri", "Tri / Brick"],
  ["trainer", "Indoor Trainer"],
];

const inputClass =
  "h-12 w-full rounded-full border border-bone/25 bg-transparent px-5 text-sm text-bone outline-none transition-colors placeholder:text-bone/40 focus:border-bone";

export default function UnknownHourForm() {
  const [state, formAction, pending] = useActionState(
    joinUnknownHour,
    initialState
  );

  if (state.status === "success") {
    return (
      <div className="mx-auto max-w-md text-center">
        <p className="eyebrow text-signal">[ You are in ]</p>
        <p className="display mt-4 text-3xl text-bone">
          Before the world wakes, we will let you know.
        </p>
        <p className="mt-4 text-sm text-bone/60">
          One quiet email before the next hour. No leaderboard. The proof is
          showing up.
        </p>
      </div>
    );
  }

  return (
    <form action={formAction} className="mx-auto w-full max-w-lg text-left">
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hidden"
      />
      <div className="grid gap-4 sm:grid-cols-2">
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
      <input
        type="text"
        name="city"
        required
        placeholder="Your city"
        aria-label="Your city"
        className={`${inputClass} mt-4`}
      />

      <p className="eyebrow mt-6 text-bone/50">Discipline</p>
      <div className="mt-3 flex flex-wrap gap-2">
        {disciplines.map(([value, label], i) => (
          <label key={value} className="cursor-pointer">
            <input
              type="radio"
              name="discipline"
              value={value}
              defaultChecked={i === 0}
              className="peer sr-only"
            />
            <span className="inline-block rounded-full border border-bone/25 px-4 py-2 text-sm text-bone/70 transition-colors peer-checked:border-bone peer-checked:bg-bone peer-checked:text-ink">
              {label}
            </span>
          </label>
        ))}
      </div>

      <p className="eyebrow mt-6 text-bone/50">Your part</p>
      <div className="mt-3 flex flex-wrap gap-2">
        {[
          ["join", "Join the next hour"],
          ["lead", "Lead one in my city"],
        ].map(([value, label], i) => (
          <label key={value} className="cursor-pointer">
            <input
              type="radio"
              name="mode"
              value={value}
              defaultChecked={i === 0}
              className="peer sr-only"
            />
            <span className="inline-block rounded-full border border-bone/25 px-4 py-2 text-sm text-bone/70 transition-colors peer-checked:border-bone peer-checked:bg-bone peer-checked:text-ink">
              {label}
            </span>
          </label>
        ))}
      </div>

      <div className="mt-8 flex items-center gap-4">
        <button
          type="submit"
          disabled={pending}
          className="rounded-full bg-bone px-8 py-4 text-sm font-medium text-ink transition-colors hover:bg-stone disabled:opacity-60"
        >
          {pending ? "Joining…" : "I was here before the noise"}
        </button>
        {state.status === "error" && (
          <p className="text-sm text-bone/70">{state.message}</p>
        )}
      </div>
    </form>
  );
}
