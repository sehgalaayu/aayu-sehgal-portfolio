import { ProjectVideo } from "@/components/shared/project-video";
import { ArrowUpRight } from "@/components/shared/site-icons";
import { projectsConfig, projectsSectionConfig } from "@/config/projects";
import Image from "next/image";
import Link from "next/link";

const projects = projectsConfig
  .filter((project) => project.enabled !== false)
  .sort((a, b) => a.order - b.order);

const [featured, ...rest] = projects;
const years = [...new Set(rest.map((project) => project.year))].sort((a, b) => b - a);

function host(url?: string) {
  return url ? new URL(url).hostname.replace(/^www\./, "") : null;
}

export function Work() {
  if (!featured) return null;
  const featuredHost = host(featured.liveUrl);

  return (
    <section className="border-t border-dashed pt-6">
      <h2 className="section-heading">{projectsSectionConfig.title}</h2>

      <article className="grid gap-6 px-6 py-6 md:grid-cols-[1.15fr_1fr] md:items-center">
        <Link
          href={`/project/${featured.id}`}
          className="group relative block overflow-hidden rounded-xl border bg-muted/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/60"
        >
          {featured.video ? (
            <ProjectVideo
              video={featured.video}
              label={`${featured.title} product film`}
              className="aspect-video w-full object-cover"
            />
          ) : (
            <Image
              src={featured.image}
              alt={featured.imageAlt}
              width={1600}
              height={900}
              sizes="(min-width: 768px) 420px, 100vw"
              className="aspect-[16/10] w-full object-cover object-left-top transition-transform duration-500 ease-out motion-safe:group-hover:scale-[1.03]"
              priority
            />
          )}
        </Link>

        <div className="min-w-0">
          <h3 className="font-serif text-4xl leading-none tracking-tight text-balance">
            {featured.title}
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground text-pretty">
            {featured.description}
          </p>
          <ul className="mt-4 flex flex-wrap gap-1.5">
            {featured.tags.slice(0, 4).map((tag) => (
              <li
                key={tag}
                className="rounded-md border border-dashed px-2 py-0.5 font-mono text-[11px] text-muted-foreground"
              >
                {tag}
              </li>
            ))}
          </ul>
          <div className="mt-5 flex flex-wrap items-center gap-4 text-sm">
            {featured.liveUrl && (
              <a
                href={featured.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="micro-transition inline-flex items-center gap-1.5 rounded-full bg-primary px-4 py-1.5 font-medium text-primary-foreground hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/60 focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                {featuredHost}
                <ArrowUpRight className="size-3.5" />
              </a>
            )}
            <Link
              href={`/project/${featured.id}`}
              className="micro-transition text-muted-foreground underline decoration-dashed underline-offset-4 hover:text-foreground"
            >
              Read the case study
            </Link>
          </div>
        </div>
      </article>

      {years.map((year) => (
        <div key={year}>
          <h3 className="border-y border-dashed bg-muted/10 px-6 py-1.5 font-serif text-lg italic text-muted-foreground">
            {year}
          </h3>
          <ol>
            {rest
              .filter((project) => project.year === year)
              .map((project) => (
                <li key={project.id} className="border-b border-dashed last:border-b-0">
                  <Link
                    href={`/project/${project.id}`}
                    className="group micro-transition grid grid-cols-[1fr_auto] items-baseline gap-x-6 gap-y-0.5 px-6 py-3.5 hover:bg-muted/30 focus-visible:bg-muted/30 focus-visible:outline-none sm:grid-cols-[12.5rem_1fr_auto]"
                  >
                    <span className="font-medium">{project.title}</span>
                    <span className="col-start-1 row-start-2 truncate text-sm text-muted-foreground sm:col-start-2 sm:row-start-1">
                      {project.tagline}
                    </span>
                    <ArrowUpRight className="col-start-2 row-span-2 row-start-1 size-3.5 self-center text-muted-foreground transition-transform duration-200 ease-out motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5 sm:col-start-3 sm:row-span-1" />
                  </Link>
                </li>
              ))}
          </ol>
        </div>
      ))}
    </section>
  );
}
