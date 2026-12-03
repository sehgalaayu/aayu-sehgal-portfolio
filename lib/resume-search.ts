/**
 * A tiny BM25 retriever over Aayu's resume. Runs in the browser, no model,
 * no network: the point is to show retrieval working on real facts.
 */

export interface Chunk {
  id: string;
  source: string;
  text: string;
}

export const corpus: Chunk[] = [
  { id: "skribe-rag", source: "Skribe, 2026", text: "Built a RAG search over the company's article and journalist database using embeddings and vector retrieval, so the team can find relevant articles and journalists with a plain-language query." },
  { id: "skribe-cron", source: "Skribe, 2026", text: "Set up daily cron jobs that embed newly crawled articles, keeping search results current with no manual re-indexing." },
  { id: "skribe-sales-bot", source: "Skribe, 2026", text: "Built an agentic Slack bot that recommends the right sales package by calling tools over the product catalogue and client data." },
  { id: "skribe-opsbot", source: "Skribe, 2026", text: "Built a Slack OpsBot that reads New Relic alerts, uses an LLM to investigate the likely cause and posts its findings in Slack. Created New Relic dashboards through the New Relic API." },
  { id: "skribe-crawlers", source: "Skribe, 2026", text: "Kept 12 parallel crawlers running in tmux reliably by adding Healthchecks.io monitoring that alerts as soon as any crawler fails or stalls." },
  { id: "skribe-payments", source: "Skribe, 2026", text: "Added Razorpay payments to the backend for the press release sales catalogue, and handled debugging and data fixes on the production database." },
  { id: "pitchmatter-products", source: "Pitchmatter, 2026", text: "Shipped features for 2 live products, CAPShield (DeFi) and Zynking (cap-table tool), across a React and TypeScript frontend and a Python and Node.js backend." },
  { id: "pitchmatter-ingestion", source: "Pitchmatter, 2026", text: "Built document ingestion flows for cap-table modules that handle both structured financial records and unstructured files." },
  { id: "pitchmatter-aws", source: "Pitchmatter, 2026", text: "Integrated third-party APIs and supported AWS EC2 deployments, bringing down reported production errors." },
  { id: "ruleoutmed", source: "RuleOutMed", text: "RuleOutMed is an FMGE prep platform: question bank, past papers and weekly ranked subject, mini and grand tests, a readiness score, Word-file question uploads for admins and a usage stats dashboard." },
  { id: "private-qa", source: "Private Knowledge Q&A", text: "A RAG app where users upload documents and ask questions about them. Designed the PostgreSQL schema and FastAPI endpoints for ingestion, chunking, embedding and semantic search; caching and async fetches cut average query time by about 30%." },
  { id: "aajao", source: "Aajao", text: "Aajao is a group RSVP app for Indian users with WhatsApp sharing and automatic RSVP tracking, built with Next.js, React, TypeScript and Node.js." },
  { id: "wealthsense", source: "WealthSense", text: "WealthSense shows Indian retail investors how much commission regular mutual funds cost them, compares direct plans and post-tax fixed deposit returns against inflation." },
  { id: "ethreal", source: "Ethreal Vault", text: "A browser crypto wallet that generates a BIP39 seed phrase and derives Ethereum and Solana wallets." },
  { id: "skills-ai", source: "Skills", text: "Applied AI: LLM integration, RAG, embedding models, vector search, AI agents, tool calling, context engineering and prompt design, with the Claude API, Claude Code and Codex." },
  { id: "skills-backend", source: "Skills", text: "Backend and data: Python, FastAPI, Node.js, Express, REST APIs, PostgreSQL, MongoDB, Redis and SQL." },
  { id: "skills-infra", source: "Skills", text: "Infra and ops: GCP, AWS EC2, DigitalOcean, Docker, Linux, cron, tmux, New Relic, Healthchecks.io, Razorpay and Git." },
  { id: "skills-frontend", source: "Skills", text: "Frontend: React, Next.js and TypeScript." },
  { id: "education", source: "Bennett University", text: "B.Tech in Computer Science at Bennett University, Greater Noida, graduating June 2026 with a CGPA of 8.0 out of 10." },
  { id: "certs", source: "Certificates", text: "Microsoft Generative AI Foundations certification. Over 400 GitHub commits across full-stack and AI projects; solved 250+ DSA problems." },
  { id: "writing", source: "Writing", text: "Published Deploying a Full-Stack App to AWS in AWS in Plain English on Medium." },
];

const STOP = new Set(
  "a an and are as at be by can do does for from has have how i in is it its of on or so that the their them this to was what when where which who why with you your about did".split(" "),
);

/** Lowercase words with a light stem, so "crawlers" meets "crawler". */
export function tokenize(text: string): string[] {
  return (text.toLowerCase().match(/[a-z0-9.]+/g) ?? [])
    .map((w) => w.replace(/\.+$/, ""))
    .filter((w) => w && !STOP.has(w))
    .map((w) => w.replace(/(ing|ed|es|s)$/, (m) => (w.length - m.length >= 3 ? "" : m)));
}

const K1 = 1.4;
const B = 0.75;

const docs = corpus.map((c) => tokenize(`${c.source} ${c.text}`));
const avgLen = docs.reduce((n, d) => n + d.length, 0) / docs.length;
const df = new Map<string, number>();
for (const d of docs) for (const t of new Set(d)) df.set(t, (df.get(t) ?? 0) + 1);

export interface Hit {
  chunk: Chunk;
  score: number;
  terms: string[];
}

export function search(query: string, k = 3): Hit[] {
  const q = [...new Set(tokenize(query))];
  if (!q.length) return [];
  const N = docs.length;
  return docs
    .map((d, i) => {
      let score = 0;
      const terms: string[] = [];
      for (const t of q) {
        const tf = d.filter((x) => x === t).length;
        if (!tf) continue;
        const n = df.get(t) ?? 0;
        const idf = Math.log(1 + (N - n + 0.5) / (n + 0.5));
        score += idf * ((tf * (K1 + 1)) / (tf + K1 * (1 - B + (B * d.length) / avgLen)));
        terms.push(t);
      }
      return { chunk: corpus[i], score, terms };
    })
    .filter((h) => h.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, k);
}
