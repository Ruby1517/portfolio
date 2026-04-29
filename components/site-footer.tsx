import { site } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-line py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-6 sm:flex-row sm:items-center sm:px-10">
        <p className="text-sm text-label">
          <span className="text-ink-muted">{site.name}</span>
          <span className="mx-2 text-[color:var(--footer-dot)]">·</span>
          {new Date().getFullYear()}. Crafted with care.
        </p>
        <a
          href="#top"
          className="text-xs font-semibold uppercase tracking-[0.2em] text-accent transition-colors hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          Back to top
        </a>
      </div>
    </footer>
  );
}
