import type { HeroConfig } from "@/config/types";

export const heroConfig: HeroConfig = {
  greeting: "Aayu Sehgal",
  waveEmoji: "",
  headlineBefore: "I ship",
  highlightedPhrases: ["LLM features", "production"],
  headlineAfter: ".",
  description:
    "AI full-stack engineer at Skribe. I build RAG search, agentic Slack bots with tool calling, and the Python backends and pipelines behind them.",
  descriptionHighlight: "agentic",
  trace: [
    "cron embed_new_articles() → search index stays current",
    "rag.search(\"journalists covering fintech\") → ranked matches",
    "slack /recommend → agent calls catalogue tools, posts a package",
    "newrelic alert → LLM traces the likely cause → posted in #ops",
    "healthchecks → 12 crawlers alive, alert on any stall",
  ],
};
