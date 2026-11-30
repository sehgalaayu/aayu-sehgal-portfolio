import { skillsConfig, skillsSectionConfig } from "@/config/skills";
import type { SkillIcon, SkillItem } from "@/config/types";
import { cn } from "@/lib/utils";
import NextjsIcon from "@/public/stacks/nextjs";
import ReactIcon from "@/public/stacks/react";
import TSIcon from "@/public/stacks/ts";
import JSIcon from "@/public/stacks/js";
import type { ComponentType } from "react";
import { BsClaude } from "react-icons/bs";
import { FaAws } from "react-icons/fa";
import { LuDatabaseZap, LuWorkflow } from "react-icons/lu";
import {
  SiAnthropic,
  SiDigitalocean,
  SiDocker,
  SiExpress,
  SiFastapi,
  SiGooglecloud,
  SiLinux,
  SiMongodb,
  SiNewrelic,
  SiNodedotjs,
  SiPostgresql,
  SiPython,
  SiRedis,
} from "react-icons/si";
import { TbSql } from "react-icons/tb";

const skillIconMap: Record<SkillIcon, ComponentType<{ size: string }>> = {
  python: (p) => <SiPython {...p} color="#3776AB" />,
  typescript: TSIcon,
  javascript: JSIcon,
  sql: TbSql,
  rag: LuDatabaseZap,
  agents: LuWorkflow,
  claude: (p) => <BsClaude {...p} color="#D97757" />,
  anthropic: SiAnthropic,
  fastapi: (p) => <SiFastapi {...p} color="#009688" />,
  nodejs: (p) => <SiNodedotjs {...p} color="#5FA04E" />,
  express: SiExpress,
  postgres: (p) => <SiPostgresql {...p} color="#4169E1" />,
  mongodb: (p) => <SiMongodb {...p} color="#47A248" />,
  redis: (p) => <SiRedis {...p} color="#FF4438" />,
  react: ReactIcon,
  nextjs: NextjsIcon,
  gcp: (p) => <SiGooglecloud {...p} color="#4285F4" />,
  aws: (p) => <FaAws {...p} color="#FF9900" />,
  digitalocean: (p) => <SiDigitalocean {...p} color="#0080FF" />,
  docker: (p) => <SiDocker {...p} color="#2496ED" />,
  linux: SiLinux,
  newrelic: (p) => <SiNewrelic {...p} color="#1CE783" />,
};

const enabledSkills = skillsConfig
  .filter((skill) => skill.enabled !== false)
  .sort((a, b) => a.order - b.order);

function SkillChip({ skill }: { skill: SkillItem }) {
  const Icon = skillIconMap[skill.icon];

  // Deliberately no hover:/focus-visible: styles here. These chips are labels,
  // not controls: there is nothing to click and nothing to focus (a div with
  // no tabIndex can never receive focus, so a focus ring is unreachable CSS).
  // Styling them like interactive filter chips made users click them, which
  // PostHog then recorded as $dead_click. If these ever become filters or
  // links, restore the affordances along with the handler.
  const chipClasses =
    "no-js-visible inline-flex items-center gap-1.5 rounded-lg border border-dashed px-3 py-1 text-sm text-muted-foreground";

  return (
    <div className={chipClasses} aria-label={skill.name}>
      <Icon size="18" />
      <span className="font-medium">{skill.name}</span>
    </div>
  );
}

export function Skills() {
  const skills = enabledSkills;
  const categories = skillsSectionConfig.categories;

  return (
    <section className="border-t border-dashed pt-6">
      <h2 className="no-js-visible section-heading">
        {skillsSectionConfig.title}
      </h2>
      {categories.map((category, groupIndex) => {
        const categorySkills = skills.filter(
          (skill) => skill.category === category.id,
        );

        if (categorySkills.length === 0) return null;

        return (
          <div
            key={category.id}
            className={cn(
              "flex flex-col sm:flex-row sm:items-center gap-2.5 sm:gap-6 px-6 py-3.5 border-b",
              groupIndex === skillsSectionConfig.categories.length - 1 ? "border-none" : "",
            )}
          >
            <span className="shrink-0 w-36 font-mono text-xs tracking-wider text-muted-foreground">
              {`0${groupIndex + 1}`.padStart(2, "0") + " " + category.label}
            </span>

            <div className="flex flex-wrap gap-2 flex-1">
              {categorySkills.map((skill) => (
                <SkillChip key={skill.id} skill={skill} />
              ))}
            </div>
          </div>
        );
      })}
    </section>
  );
}
