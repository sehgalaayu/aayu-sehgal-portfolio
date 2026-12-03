import type { ExperienceItem } from "@/config/types";

export const experienceSectionConfig = {
  title: "Experience",
};

export const experienceConfig: ExperienceItem[] = [
  {
    id: "skribe",
    role: "AI Full-Stack Engineer",
    company: "Skribe",
    period: "May 2026 — Present",
    summary:
      "LLM features in production: RAG search, agentic Slack bots, and the crawlers and pipelines that feed them.",
    highlights: [
      "Built RAG search over the article and journalist database with embeddings and vector retrieval",
      "Daily cron jobs embed newly crawled articles, so search stays current with no manual re-indexing",
      "Agentic Slack bot that recommends sales packages by calling tools over the catalogue and client data",
      "Slack OpsBot that reads New Relic alerts, investigates the likely cause with an LLM and posts findings",
      "Kept 12 parallel crawlers healthy with Healthchecks.io alerts on any failure or stall",
      "Added Razorpay payments for the press release sales catalogue",
    ],
    order: 1,
    enabled: true,
  },
  {
    id: "pitchmatter",
    role: "Full-Stack Developer Intern",
    company: "Pitchmatter",
    period: "Jan 2026 — Apr 2026",
    summary:
      "Shipped features for 2 live products, CAPShield (DeFi) and Zynking (cap-table tool).",
    highlights: [
      "React + TypeScript frontend, Python and Node.js backend",
      "Document ingestion for structured financial records and unstructured files",
      "Third-party API integrations and AWS EC2 deployments",
    ],
    order: 2,
    enabled: true,
  },
];

export const educationSectionConfig = {
  title: "Education",
};

export const educationConfig: ExperienceItem[] = [
  {
    id: "bennett",
    role: "B.Tech, Computer Science",
    company: "Bennett University",
    period: "2022 — Jun 2026",
    summary: "CGPA 8.0/10.",
    highlights: [],
    order: 1,
    enabled: true,
  },
];
