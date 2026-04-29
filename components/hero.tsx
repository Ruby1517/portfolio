import { hero, site } from "@/lib/site";

export function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-svh flex-col justify-center overflow-hidden border-b border-line bg-gradient-to-b from-canvas-header via-canvas to-canvas pb-16 pt-36 sm:pb-24 sm:pt-32"
    >
      <div
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
        aria-hidden
      >
        <div className="hero-mesh absolute inset-0" />
        <div className="hero-glow absolute -left-1/4 top-[15%] h-[min(560px,90vw)] w-[min(560px,90vw)] rounded-full opacity-[0.55] blur-3xl sm:left-0" />
        <div
          className="absolute right-[-15%] top-[5%] h-[420px] w-[420px] max-w-[90vw] rounded-full opacity-80 blur-[100px]"
          style={{ backgroundColor: "var(--violet-tint)" }}
        />
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[color:var(--accent-border)] to-transparent opacity-60" />
      </div>

      <div className="relative mx-auto w-full max-w-6xl px-6 sm:px-10">
        <div className="hero-rise hero-rise-1 flex flex-wrap items-center gap-x-4 gap-y-2">
          <p className="text-[0.65rem] font-bold uppercase tracking-[0.28em] text-accent sm:text-xs">
            {site.role}
          </p>
          <span className="hidden h-4 w-px bg-line sm:block" aria-hidden />
          <span className="font-mono text-[0.7rem] text-label sm:text-xs">
            {site.location}
          </span>
          <span className="h-4 w-px bg-line sm:hidden" aria-hidden />
          <span className="rounded-full border border-[color:var(--accent-border)] bg-accent-soft px-3 py-1 text-[0.65rem] font-semibold uppercase tracking-wider text-accent">
            {site.availability}
          </span>
        </div>

        <h1 className="hero-rise hero-rise-2 mt-8 max-w-4xl">
          <span className="block text-sm font-bold uppercase tracking-[0.25em] text-label sm:text-base">
            {site.name}
          </span>
          <span className="mt-5 block text-[clamp(2.5rem,7.5vw,4.5rem)] font-bold leading-[1.02] tracking-[-0.04em] text-ink">
            {hero.titleBefore}
          </span>
          <span className="hero-gradient-text mt-1 block text-[clamp(2.5rem,7.5vw,4.5rem)] font-bold leading-[1.05] tracking-[-0.04em] sm:mt-2">
            {hero.titleHighlight}
          </span>
        </h1>

        <p className="hero-rise hero-rise-3 mt-8 max-w-2xl text-base leading-[1.65] text-prose sm:mt-10 sm:max-w-3xl sm:text-xl">
          {hero.subtitle}
        </p>

        <p className="hero-rise hero-rise-3 mt-4 max-w-2xl font-medium text-prose-soft sm:text-lg">
          {hero.kicker}
        </p>

        <ul
          className="hero-rise hero-rise-4 mt-10 flex flex-wrap gap-2"
          aria-label="Highlights"
        >
          {hero.pills.map((pill) => (
            <li
              key={pill}
              className="rounded-full border border-line bg-[color:var(--surface)] px-4 py-2 text-[0.7rem] font-semibold uppercase tracking-wide text-chip-text shadow-[0_4px_24px_var(--card-shadow)] backdrop-blur-sm sm:text-xs"
            >
              {pill}
            </li>
          ))}
        </ul>

        <div className="hero-rise hero-rise-5 mt-12 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
          <a
            href="#work"
            className="inline-flex h-14 items-center justify-center rounded-xl bg-gradient-to-r from-violet-600 to-cyan-500 px-10 text-sm font-bold uppercase tracking-[0.14em] text-white shadow-[0_8px_32px_var(--cta-shadow)] transition-[transform,box-shadow] hover:shadow-[0_14px_44px_var(--cta-shadow-hover)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent motion-safe:hover:-translate-y-0.5 sm:h-12 sm:px-9"
          >
            {hero.ctaPrimary}
          </a>
          <a
            href="#about"
            className="inline-flex h-14 items-center justify-center rounded-xl border border-[color:var(--btn-ghost-border)] bg-[color:var(--btn-ghost-bg)] px-10 text-sm font-semibold uppercase tracking-[0.12em] text-[color:var(--btn-ghost-text)] transition-colors hover:bg-[color:var(--btn-ghost-hover)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:h-12 sm:px-9"
          >
            {hero.ctaSecondary}
          </a>
          <a
            href={`mailto:${site.email}`}
            className="inline-flex h-14 items-center justify-center rounded-xl px-6 text-sm font-semibold text-accent transition-colors hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:h-12"
          >
            {hero.ctaEmail}
          </a>
        </div>

        <dl className="hero-rise hero-rise-5 mt-16 grid gap-6 border-t border-line pt-10 sm:mt-20 sm:grid-cols-3 sm:gap-8">
          <div className="relative rounded-2xl border border-line bg-[color:var(--surface)] p-6 backdrop-blur-sm">
            <dt className="text-[0.65rem] font-bold uppercase tracking-[0.2em] text-label">
              Trajectory
            </dt>
            <dd className="mt-3 font-mono text-2xl font-semibold tabular-nums text-ink sm:text-3xl">
              10+
              <span className="ml-1 text-lg font-semibold text-prose sm:text-xl">
                yrs
              </span>
            </dd>
            <p className="mt-2 text-sm text-prose">
              Infrastructure → full-stack → AI &amp; data systems
            </p>
          </div>
          <div className="relative rounded-2xl border border-line bg-[color:var(--surface)] p-6 backdrop-blur-sm">
            <dt className="text-[0.65rem] font-bold uppercase tracking-[0.2em] text-label">
              In production
            </dt>
            <dd className="mt-3 text-lg font-semibold leading-snug text-ink sm:text-xl">
              AI SaaS, inspection platforms, CV &amp; MLOps
            </dd>
            <p className="mt-2 text-sm text-prose">
              Real users, billing, pipelines, and evaluation—not toy notebooks.
            </p>
          </div>
          <div className="relative rounded-2xl border border-line bg-[color:var(--surface)] p-6 backdrop-blur-sm sm:col-span-1">
            <dt className="text-[0.65rem] font-bold uppercase tracking-[0.2em] text-label">
              Core stack
            </dt>
            <dd className="mt-3 text-lg font-semibold leading-snug text-ink sm:text-xl">
              TypeScript, Python, PostgreSQL, AWS
            </dd>
            <p className="mt-2 text-sm text-prose">
              FastAPI, Node, React &amp; Next—chosen for clarity and scale.
            </p>
          </div>
        </dl>
      </div>
    </section>
  );
}
