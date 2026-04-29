import { projects } from "@/lib/site";

export function Projects() {
  return (
    <section
      id="work"
      className="scroll-mt-32 border-t border-line py-24 sm:scroll-mt-24 sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-10">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-accent">
            Selected work
          </p>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            Products and platforms, built to last
          </h2>
        </div>

        <ul className="mt-14 space-y-6">
          {projects.map((project, i) => (
            <li key={project.title}>
              <article className="group relative overflow-hidden rounded-2xl border border-line bg-[linear-gradient(to_bottom_right,var(--card-shade),transparent)] transition-[border-color,box-shadow] hover:border-[color:var(--card-hover-border)] hover:shadow-[0_20px_50px_var(--card-shadow)]">
                <div className="grid gap-8 p-8 sm:grid-cols-[auto_1fr] sm:items-start sm:gap-12 sm:p-10">
                  <span
                    className="font-mono text-4xl font-light tabular-nums text-mono-dim transition-colors group-hover:text-accent sm:text-5xl"
                    aria-hidden
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:gap-4">
                      <h3 className="text-2xl font-semibold text-ink sm:text-3xl">
                        {project.title}
                      </h3>
                      <span className="text-sm text-prose">{project.subtitle}</span>
                    </div>
                    <p className="mt-4 max-w-2xl text-base leading-relaxed text-prose">
                      {project.description}
                    </p>
                    <ul
                      className="mt-6 flex flex-wrap gap-2"
                      aria-label="Technologies"
                    >
                      {project.tech.map((t) => (
                        <li
                          key={t}
                          className="rounded-full bg-chip-bg px-3 py-1 text-[10px] font-semibold uppercase tracking-wide text-chip-text"
                        >
                          {t}
                        </li>
                      ))}
                    </ul>
                    <a
                      href={project.href}
                      className="mt-8 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.14em] text-accent transition-[gap] hover:gap-3 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                    >
                      Case study
                      <span aria-hidden>→</span>
                    </a>
                  </div>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
