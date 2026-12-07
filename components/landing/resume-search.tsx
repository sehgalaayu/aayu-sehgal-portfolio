"use client";

import { corpus, search, tokenize } from "@/lib/resume-search";
import type React from "react";
import { useEffect, useMemo, useState } from "react";

const SUGGESTIONS = ["how do you keep search fresh", "slack bots", "crawlers", "payments", "FMGE"];
const DEFAULT_QUERY = SUGGESTIONS[0];

function Highlighted({ text, terms }: { text: string; terms: string[] }) {
  const hit = new Set(terms);
  return (
    <>
      {text.split(/(\s+)/).map((part, i) => {
        const stem = tokenize(part)[0];
        return stem && hit.has(stem) ? (
          <mark key={i} className="rounded-sm bg-primary/20 px-0.5 text-foreground">
            {part}
          </mark>
        ) : (
          part
        );
      })}
    </>
  );
}

export function ResumeSearch() {
  const [query, setQuery] = useState(DEFAULT_QUERY);
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const { hits, ms } = useMemo(() => {
    const start = performance.now();
    const hits = search(query);
    return { hits, ms: performance.now() - start };
  }, [query]);

  return (
    <section className="border-t border-dashed pt-6">
      <h2 className="section-heading">Search my resume</h2>
      <div className="px-6 py-6">
        <p className="max-w-[58ch] text-sm text-muted-foreground">
          A small BM25 retriever runs in your browser over the facts on this page. No model,
          nothing generated, just ranking.
        </p>

        <label htmlFor="resume-query" className="sr-only">
          Search my resume
        </label>
        <input
          id="resume-query"
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Ask about crawlers, agents, payments…"
          autoComplete="off"
          spellCheck={false}
          className="mt-4 w-full rounded-lg border bg-muted/20 px-4 py-3 text-base text-foreground placeholder:text-muted-foreground/70 focus-visible:border-primary/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30"
        />

        <div className="mt-3 flex flex-wrap items-baseline gap-x-4 gap-y-1 text-sm text-muted-foreground">
          <span>Try</span>
          {SUGGESTIONS.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setQuery(s)}
              aria-pressed={query === s}
              className="micro-transition press rounded-sm underline decoration-border underline-offset-4 hover:text-foreground hover:decoration-foreground focus-visible:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 aria-pressed:text-foreground aria-pressed:decoration-primary"
            >
              {s}
            </button>
          ))}
        </div>

        <ol className="mt-6 divide-y divide-dashed border-y border-dashed">
          {hits.map((hit, i) => (
            <li
              key={hit.chunk.id}
              style={{ "--i": i } as React.CSSProperties}
              className="result-in py-4"
            >
              <div className="flex items-center justify-between gap-4">
                <span className="text-sm font-medium">{hit.chunk.source}</span>
                <span className="flex items-center gap-2.5">
                  <span aria-hidden="true" className="h-1 w-14 overflow-hidden rounded-full bg-muted">
                    <span
                      className="block h-full origin-left rounded-full bg-primary/70 transition-transform duration-500 ease-out"
                      style={{ transform: `scaleX(${hit.score / hits[0].score})` }}
                    />
                  </span>
                  <span className="font-mono text-xs tabular-nums text-muted-foreground">
                    {hit.score.toFixed(2)}
                  </span>
                </span>
              </div>
              <p className="mt-1 max-w-[65ch] text-sm leading-relaxed text-muted-foreground">
                <Highlighted text={hit.chunk.text} terms={hit.terms} />
              </p>
            </li>
          ))}
          {query.trim() && hits.length === 0 && (
            <li className="py-4 text-sm text-muted-foreground">
              Nothing in my resume matches that. Try agents, AWS or RAG.
            </li>
          )}
        </ol>

        <p aria-live="polite" className="mt-3 font-mono text-xs tabular-nums text-muted-foreground">
          {hits.length} of {corpus.length} chunks{mounted ? ` in ${ms < 0.01 ? "under 0.01" : ms.toFixed(2)} ms` : ""}
        </p>
      </div>
    </section>
  );
}
