import { about } from "@/lib/site";

export function About() {
  return (
    <section
      id="about"
      className="scroll-mt-32 border-t border-line bg-panel py-24 sm:scroll-mt-24 sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-10">
        <div className="grid gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-20">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-accent">
              About
            </p>
            <h2 className="mt-4 text-3xl font-semibold leading-tight tracking-tight text-ink sm:text-4xl lg:text-[2.75rem]">
              {about.headline}
            </h2>
          </div>
          <div className="space-y-6 text-base leading-[1.75] text-prose sm:text-lg">
            <p className="text-prose-soft">{about.lead}</p>
            {about.body.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
