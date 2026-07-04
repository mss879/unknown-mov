"use client";

import { useActionState } from "react";
import { adminLogin } from "@/lib/admin-actions";
import LogoMark from "@/components/LogoMark";
import type { ActionState } from "@/lib/types";

const initialState: ActionState = { status: "idle" };

export default function AdminLoginPage() {
  const [state, formAction, pending] = useActionState(adminLogin, initialState);

  return (
    <div className="flex min-h-[70svh] items-center justify-center px-5">
      <form
        action={formAction}
        className="w-full max-w-sm rounded-[2rem] border border-ink/10 bg-white/40 p-10 text-center"
      >
        <div className="flex justify-center">
          <LogoMark className="h-10 w-10" />
        </div>
        <p className="eyebrow mt-6 text-ink/50">[ The back room ]</p>
        <h1 className="display mt-3 text-3xl">Admin</h1>
        <input
          type="password"
          name="password"
          required
          autoFocus
          placeholder="Password"
          aria-label="Admin password"
          className="mt-8 h-12 w-full rounded-full border border-ink/20 bg-transparent px-5 text-center text-sm outline-none transition-colors placeholder:text-ink/40 focus:border-ink"
        />
        <button
          type="submit"
          disabled={pending}
          className="mt-4 h-12 w-full rounded-full bg-ink text-sm font-medium text-bone transition-colors hover:bg-navy disabled:opacity-60"
        >
          {pending ? "Checking…" : "Enter quietly"}
        </button>
        {state.status === "error" && (
          <p className="mt-4 text-sm text-ink/60">{state.message}</p>
        )}
      </form>
    </div>
  );
}
