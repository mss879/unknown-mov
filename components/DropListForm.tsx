"use client";

import { useActionState } from "react";
import { joinDropList } from "@/lib/actions";
import type { ActionState } from "@/lib/types";

const initialState: ActionState = { status: "idle" };

export default function DropListForm({
  dark = false,
  source = "site",
}: {
  dark?: boolean;
  source?: string;
}) {
  const [state, formAction, pending] = useActionState(joinDropList, initialState);

  if (state.status === "success") {
    return (
      <p className={`eyebrow ${dark ? "text-bone" : "text-ink"}`}>
        [ You are on the list. We will be quiet until it matters. ]
      </p>
    );
  }

  return (
    <div className="w-full max-w-md">
      <form action={formAction} className="flex w-full flex-col gap-3 sm:flex-row">
        <input
          type="text"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          className="hidden"
        />
        <input type="hidden" name="source" value={source} />
        <input
          type="email"
          name="email"
          required
          placeholder="your@email.com"
          aria-label="Email address"
          className={`h-12 flex-1 rounded-full border bg-transparent px-5 text-sm outline-none transition-colors ${
            dark
              ? "border-bone/25 text-bone placeholder:text-bone/40 focus:border-bone"
              : "border-ink/20 text-ink placeholder:text-ink/40 focus:border-ink"
          }`}
        />
        <button
          type="submit"
          disabled={pending}
          className={`h-12 rounded-full px-7 text-sm font-medium transition-colors disabled:opacity-60 ${
            dark
              ? "bg-bone text-ink hover:bg-stone"
              : "bg-ink text-bone hover:bg-navy"
          }`}
        >
          {pending ? "Joining…" : "Join the Drop List"}
        </button>
      </form>
      {state.status === "error" && (
        <p className={`mt-3 text-sm ${dark ? "text-bone/70" : "text-ink/60"}`}>
          {state.message}
        </p>
      )}
    </div>
  );
}
