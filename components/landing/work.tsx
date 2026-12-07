import { ArrowUpRight } from "@/components/shared/site-icons";
import { projectsConfig, projectsSectionConfig } from "@/config/projects";
import type { Project } from "@/config/types";
import type React from "react";
import Image from "next/image";
import Link from "next/link";
import type { IconType } from "react-icons";
import {
  SiDocker,
  SiEthereum,
  SiExpress,
  SiFastapi,
  SiMapbox,
  SiMongodb,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiPython,
  SiReact,
  SiRedis,
  SiSolana,
  SiSupabase,
  SiThreedotjs,
  SiTypescript,
} from "react-icons/si";

const STACK_ICONS: Record<string, { icon: IconType; color: string }> = {
  "Next.js": { icon: SiNextdotjs, color: "currentColor" },
  React: { icon: SiReact, color: "#61DAFB" },
  TypeScript: { icon: SiTypescript, color: "#3178C6" },
  "Node.js": { icon: SiNodedotjs, color: "#5FA04E" },
  Python: { icon: SiPython, color: "#3776AB" },
  FastAPI: { icon: SiFastapi, color: "#009688" },
  PostgreSQL: { icon: SiPostgresql, color: "#4169E1" },
  Redis: { icon: SiRedis, color: "#FF4438" },
  Supabase: { icon: SiSupabase, color: "#3FCF8E" },
  MongoDB: { icon: SiMongodb, color: "#47A248" },
  Express: { icon: SiExpress, color: "currentColor" },
  Docker: { icon: SiDocker, color: "#2496ED" },
  Ethers: { icon: SiEthereum, color: "currentColor" },
  Solana: { icon: SiSolana, color: "#9945FF" },
  Mapbox: { icon: SiMapbox, color: "currentColor" },
  "Three.js": { icon: SiThreedotjs, color: "currentColor" },
};

const MAX_ICONS = 3;

const projects = projectsConfig
  .filter((project) => project.enabled !== false)
  .sort((a, b) => a.order - b.order);

const years = [...new Set(projects.map((project) => project.year))].sort((a, b) => b - a);

function StackIcons({ tags }: { tags: string[] }) {
  const shown = tags.filter((tag) => STACK_ICONS[tag]).slice(0, MAX_ICONS);
  const more = tags.length - shown.length;

  return (
    <div className="flex items-center gap-2">
      <ul className="flex -space-x-2">
        {shown.map((tag, i) => {
          const { icon: Icon, color } = STACK_ICONS[tag];
          return (
            <li
              key={tag}
              title={tag}
              style={{ "--i": i } as React.CSSProperties}
              className="grid size-8 place-items-center rounded-full border bg-card ring-2 ring-background transition-transform duration-300 ease-out motion-safe:group-hover:[transform:translateX(calc(var(--i)*7px))]"
            >
              <Icon aria-hidden="true" className="size-4" color={color} />
              <span className="sr-only">{tag}</span>
            </li>
          );
        })}
      </ul>
      {more > 0 && <span className="text-xs text-muted-foreground">+{more} more</span>}
    </div>
  );
}

function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="group reveal min-w-0">
      <Link
        href={`/project/${project.id}`}
        tabIndex={-1}
        aria-hidden="true"
        className="block overflow-hidden rounded-xl border bg-muted/20 transition-[transform,box-shadow,border-color] duration-300 ease-out group-hover:border-foreground/20 motion-safe:group-hover:-translate-y-1 motion-safe:group-hover:shadow-[0_14px_32px_-14px_rgb(0_0_0/0.55)]"
      >
        <Image
          src={project.image}
          alt=""
          width={1200}
          height={750}
          sizes="(min-width: 640px) 320px, 100vw"
          className="aspect-[16/10] w-full object-cover object-left-top transition-transform duration-500 ease-out motion-safe:group-hover:scale-[1.03]"
        />
      </Link>

      <div className="mt-4 flex items-start justify-between gap-3">
        <h3 className="min-w-0 font-serif text-2xl italic leading-tight [overflow-wrap:break-word]">
          <Link
            href={`/project/${project.id}`}
            className="press inline-block rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
          >
            <span className="underline-draw pb-0.5">{project.title}</span>
          </Link>
        </h3>
        {project.liveUrl && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noreferrer"
            aria-label={`Open ${project.title} live site`}
            className="micro-transition mt-1 shrink-0 rounded-sm text-muted-foreground hover:text-foreground focus-visible:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
          >
            <ArrowUpRight className="size-5 transition-transform duration-300 ease-out motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5" />
          </a>
        )}
      </div>
      <p className="mt-0.5 text-xs text-muted-foreground">{project.category}</p>
      <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
        {project.description}
      </p>

      <div className="mt-4 flex items-center justify-between gap-3">
        <StackIcons tags={project.tags} />
        {project.liveUrl && (
          <span className="rounded-md border border-success/30 bg-success/10 px-2 py-0.5 text-xs text-success transition-colors duration-300 group-hover:bg-success/15">
            Live
          </span>
        )}
      </div>
    </article>
  );
}

export function Work() {
  return (
    <section className="border-t border-dashed pt-6">
      <h2 className="section-heading">{projectsSectionConfig.title}</h2>
      {years.map((year) => (
        <div key={year}>
          <h3 className="border-b border-dashed px-6 pb-1.5 pt-5 font-serif text-lg italic text-muted-foreground">
            {year}
          </h3>
          <div className="grid grid-cols-[minmax(0,1fr)] gap-x-6 gap-y-10 px-6 py-6 sm:grid-cols-[repeat(2,minmax(0,1fr))]">
            {projects
              .filter((project) => project.year === year)
              .map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
          </div>
        </div>
      ))}
    </section>
  );
}
