import type { SkillCategoryConfig, SkillItem } from "@/config/types";

export const skillsSectionConfig = {
  title: "Stack",
  categories: [
    { id: "ai", label: "Applied AI" },
    { id: "language", label: "Language" },
    { id: "backend", label: "Backend & Data" },
    { id: "frontend", label: "Frontend" },
    { id: "infra", label: "Infra & Ops" },
  ] as SkillCategoryConfig[],
};

const s = (
  id: string,
  name: string,
  icon: SkillItem["icon"],
  category: SkillItem["category"],
  order: number,
): SkillItem => ({ id, name, icon, category, order, enabled: true });

export const skillsConfig: SkillItem[] = [
  s("rag", "RAG & vector search", "rag", "ai", 1),
  s("agents", "Agents & tool calling", "agents", "ai", 2),
  s("claude-api", "Claude API", "anthropic", "ai", 3),
  s("claude-code", "Claude Code", "claude", "ai", 4),

  s("python", "Python", "python", "language", 5),
  s("typescript", "TypeScript", "typescript", "language", 6),
  s("javascript", "JavaScript", "javascript", "language", 7),
  s("sql", "SQL", "sql", "language", 8),

  s("fastapi", "FastAPI", "fastapi", "backend", 9),
  s("nodejs", "Node.js", "nodejs", "backend", 10),
  s("express", "Express", "express", "backend", 11),
  s("postgres", "PostgreSQL", "postgres", "backend", 12),
  s("mongodb", "MongoDB", "mongodb", "backend", 13),
  s("redis", "Redis", "redis", "backend", 14),

  s("react", "React", "react", "frontend", 15),
  s("nextjs", "Next.js", "nextjs", "frontend", 16),

  s("gcp", "GCP", "gcp", "infra", 16.5),
  s("aws", "AWS EC2", "aws", "infra", 17),
  s("digitalocean", "DigitalOcean", "digitalocean", "infra", 17.5),
  s("docker", "Docker", "docker", "infra", 18),
  s("linux", "Linux, cron, tmux", "linux", "infra", 19),
  s("newrelic", "New Relic", "newrelic", "infra", 20),
];
