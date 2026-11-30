import { experienceConfig, experienceSectionConfig } from "@/config/experience";

const enabledExperience = experienceConfig
  .filter((item) => item.enabled !== false)
  .sort((a, b) => a.order - b.order);

export function Experience() {
  if (!enabledExperience.length) {
    return null;
  }

  return (
    <section className="border-t border-dashed pt-6">
      <h2 className="section-heading">{experienceSectionConfig.title}</h2>
      <ol>
        {enabledExperience.map((item) => {
          const isCurrent = /present/i.test(item.period);
          const hasDetail = Boolean(item.highlights?.length);

          const header = (
            <div className="flex items-baseline justify-between gap-4">
              <div className="min-w-0">
                <h3 className="flex items-center gap-2 text-base font-semibold text-balance">
                  {item.company}
                  {isCurrent && (
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-dashed px-2 py-0.5 text-xs font-medium text-muted-foreground">
                      <span className="relative flex size-1.5">
                        <span className="absolute inline-flex size-full rounded-full bg-emerald-500 opacity-60 motion-safe:animate-ping" />
                        <span className="relative inline-flex size-1.5 rounded-full bg-emerald-500" />
                      </span>
                      Now
                    </span>
                  )}
                </h3>
                <p className="text-sm text-muted-foreground">{item.role}</p>
              </div>
              <span className="shrink-0 font-mono text-xs tabular-nums text-muted-foreground">
                {item.period}
              </span>
            </div>
          );

          return (
            <li key={item.id} className="border-b border-dashed last:border-b-0">
              {hasDetail ? (
                <details className="group px-6 py-4" open={isCurrent}>
                  <summary className="micro-transition cursor-pointer list-none rounded-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-foreground/20 [&::-webkit-details-marker]:hidden">
                    {header}
                    <p className="mt-2 max-w-[65ch] text-sm text-muted-foreground">
                      {item.summary}
                      <span className="ml-1 text-foreground/70 underline decoration-dashed underline-offset-4 group-open:hidden">
                        More
                      </span>
                    </p>
                  </summary>
                  <ul className="mt-3 max-w-[65ch] space-y-1.5 text-sm text-muted-foreground">
                    {(item.highlights ?? []).map((highlight) => (
                      <li key={highlight} className="flex gap-2.5">
                        <span aria-hidden="true" className="mt-2 size-1 shrink-0 rounded-full bg-muted-foreground/60" />
                        {highlight}
                      </li>
                    ))}
                  </ul>
                </details>
              ) : (
                <div className="px-6 py-4">
                  {header}
                  <p className="mt-2 text-sm text-muted-foreground">{item.summary}</p>
                </div>
              )}
            </li>
          );
        })}
      </ol>
    </section>
  );
}
