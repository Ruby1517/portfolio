import { experience } from "@/lib/site";

export function Experience() {
  return (
    <section
      id="experience"
      className="scroll-mt-32 py-24 sm:scroll-mt-24 sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-10">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-accent">
            Experience
          </p>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            A trajectory of depth, not noise
          </h2>
        </div>

        <ul className="mt-14 space-y-0">
          {experience.map((job, index) => (
            <li key={job.company + job.period} className="flex gap-6 sm:gap-10">
              <div
                className="flex w-4 shrink-0 flex-col items-center sm:w-5"
                aria-hidden
              >
                <span className="mt-1.5 h-2.5 w-2.5 rounded-full border-2 border-accent bg-canvas sm:h-3 sm:w-3" />
                {index < experience.length - 1 ? (
                  <span className="mt-2 w-px grow min-h-[4.5rem] bg-line sm:min-h-[5rem]" />
                ) : null}
              </div>
              <div className={index < experience.length - 1 ? "pb-14" : ""}>
                <p className="text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-label">
                  {job.period}
                </p>
                <h3 className="mt-3 text-xl font-semibold text-ink sm:text-2xl">
                  {job.title}
                </h3>
                <p className="mt-1 text-sm font-medium text-accent sm:text-base">
                  {job.company}
                </p>
                <p className="mt-4 max-w-2xl text-base leading-relaxed text-prose">
                  {job.detail}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
