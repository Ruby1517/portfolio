import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-canvas px-6 text-center">
      <p className="text-xs font-semibold uppercase tracking-[0.3em] text-accent">
        404
      </p>
      <h1 className="mt-4 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
        This page is not in the portfolio.
      </h1>
      <p className="mt-4 max-w-md text-prose">
        The route may have moved, or the link may be outdated.
      </p>
      <Link
        href="/"
        className="mt-10 inline-flex rounded-xl border border-[color:var(--btn-ghost-border)] bg-[color:var(--btn-ghost-bg)] px-8 py-3 text-sm font-semibold uppercase tracking-[0.12em] text-[color:var(--btn-ghost-text)] transition-colors hover:bg-[color:var(--btn-ghost-hover)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
      >
        Return home
      </Link>
    </div>
  );
}
