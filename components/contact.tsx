import { site } from "@/lib/site";

export function Contact() {
  return (
    <section
      id="contact"
      className="scroll-mt-32 border-t border-line bg-panel py-24 sm:scroll-mt-24 sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-10">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-accent">
              Contact
            </p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
              Let’s build something considered.
            </h2>
            <p className="mt-6 max-w-md text-base leading-relaxed text-prose">
              Share a brief note about your product, timeline, and what success
              looks like. Thoughtful inquiries receive a response within a few
              business days.
            </p>
            <p className="mt-6 text-sm font-medium text-label">
              {site.availability}
            </p>
          </div>
          <div className="flex flex-col justify-center gap-8">
            <a
              href={`mailto:${site.email}`}
              className="group block rounded-2xl border border-line bg-[color:var(--surface)] p-8 shadow-[0_12px_40px_var(--card-shadow)] backdrop-blur transition-[border-color] hover:border-[color:var(--accent-border)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              <span className="text-[0.65rem] font-semibold uppercase tracking-[0.25em] text-label">
                Direct
              </span>
              <span className="mt-3 block break-all font-mono text-xl text-accent transition-colors group-hover:text-[color:var(--mail-hover)] sm:text-2xl">
                {site.email}
              </span>
            </a>
            <div className="flex flex-wrap gap-2">
              <SocialLink href={site.social.github} label="GitHub" />
              <SocialLink href={site.social.linkedin} label="LinkedIn" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function SocialLink({ href, label }: { href: string; label: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="rounded-xl border border-[color:var(--btn-ghost-border)] bg-[color:var(--btn-ghost-bg)] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[color:var(--btn-ghost-text)] transition-colors hover:bg-[color:var(--btn-ghost-hover)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
    >
      {label}
    </a>
  );
}
