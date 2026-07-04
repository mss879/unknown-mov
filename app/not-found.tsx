import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[70svh] max-w-7xl flex-col items-center justify-center px-5 text-center">
      <p className="eyebrow text-ink/50">[ 404 — Off route ]</p>
      <h1 className="display mt-6 text-6xl md:text-8xl">Unknown road.</h1>
      <p className="mt-5 max-w-md text-base text-ink/60">
        This page does not exist — or it belonged to a moment that already
        passed.
      </p>
      <Link
        href="/"
        className="mt-10 rounded-full bg-ink px-7 py-3.5 text-sm font-medium text-bone transition-colors hover:bg-navy"
      >
        Back to the start →
      </Link>
    </div>
  );
}
