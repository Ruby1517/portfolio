import { expertise } from "@/lib/site";

export function Expertise() {
  return (
    <section
      id="expertise"
      className="scroll-mt-32 py-24 sm:scroll-mt-24 sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-10">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-accent">
              Expertise
            </p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
              Engineering &amp; intelligence
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-prose sm:text-base">
            A deliberate split: hardened product engineering alongside applied
            AI that survives real users and real budgets.
          </p>
        </div>

        <div className="mt-14 grid gap-8 lg:grid-cols-2">
          <ExpertiseCard
            label="Software engineering"
            items={expertise.engineering}
          />
          <ExpertiseCard label="AI &amp; ML" items={expertise.ai} highlighted />
        </div>
      </div>
    </section>
  );
}

function ExpertiseCard({
  label,
  items,
  highlighted,
}: {
  label: string;
  items: readonly string[];
  highlighted?: boolean;
}) {
  return (
    <div
      className={
        highlighted
          ? "rounded-2xl border border-[color:var(--expert-border)] bg-[linear-gradient(to_bottom,var(--expert-violet-from),var(--panel))] p-8 shadow-[0_12px_40px_var(--expert-violet-shadow)] sm:p-10"
          : "rounded-2xl border border-line bg-[color:var(--surface)] p-8 shadow-[0_12px_40px_var(--card-shadow)] backdrop-blur sm:p-10"
      }
    >
      <h3 className="text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-accent">
        {label}
      </h3>
      <ul className="mt-8 grid gap-3 sm:grid-cols-2">
        {items.map((item) => (
          <li
            key={item}
            className="flex items-center gap-3 text-sm text-ink sm:text-base"
          >
            <span className="h-px w-8 shrink-0 bg-accent" aria-hidden />
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
