import type { Metadata } from "next";
import Link from "next/link";
import LogoMark from "@/components/LogoMark";

export const metadata: Metadata = {
  title: "Order Confirmed",
  robots: { index: false },
};

type Props = {
  searchParams: Promise<{ order?: string; total?: string }>;
};

export default async function ConfirmationPage({ searchParams }: Props) {
  const { order, total } = await searchParams;
  const totalCents = Number(total);
  const totalLabel =
    Number.isFinite(totalCents) && totalCents > 0
      ? `$${(totalCents / 100).toFixed(2).replace(/\.00$/, "")}`
      : null;

  return (
    <section className="mx-auto max-w-7xl px-5 pb-28 pt-16 md:px-8 md:pt-24">
      <div className="flex flex-col items-center rounded-[2rem] bg-ink px-6 py-20 text-center text-bone md:py-28">
        <LogoMark className="h-10 w-10" />
        <p className="eyebrow mt-8 text-bone/50">[ The moment is yours ]</p>
        <h1 className="display mt-6 max-w-3xl text-4xl md:text-7xl">
          Order confirmed. Quietly.
        </h1>
        {order && (
          <p className="eyebrow mt-8 rounded-full border border-bone/25 px-5 py-3 text-bone/90">
            {order}
            {totalLabel ? ` — ${totalLabel}` : ""}
          </p>
        )}
        <p className="mt-6 max-w-md text-base leading-relaxed text-bone/60">
          A confirmation with payment and dispatch details is on its way to
          your inbox. The piece is held against the drop — when the chapter
          closes, you were part of it.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <Link
            href="/drops"
            className="rounded-full bg-bone px-7 py-3.5 text-sm font-medium text-ink transition-colors hover:bg-stone"
          >
            Back to the drop
          </Link>
          <Link
            href="/unknown-hour"
            className="rounded-full border border-bone/30 px-7 py-3.5 text-sm font-medium text-bone transition-colors hover:border-bone"
          >
            Join The Unknown Hour
          </Link>
        </div>
        <p className="eyebrow mt-12 text-bone/40">
          I was here before the noise.
        </p>
      </div>
    </section>
  );
}
