"use client";

import { heroConfig } from "@/config/hero";
import { useEffect, useState } from "react";

const TYPE_MS = 28;
const HOLD_MS = 2600;

/** Types each line of what Aayu's systems do, holds it, then moves on. */
export function AgentTrace() {
  const lines = heroConfig.trace;
  const [index, setIndex] = useState(0);
  const [shown, setShown] = useState(lines[0].length);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let timer: number;
    let i = 0;
    let chars = lines[0].length;

    const tick = () => {
      const line = lines[i];
      if (chars < line.length) {
        chars += 1;
        setShown(chars);
        timer = window.setTimeout(tick, TYPE_MS);
        return;
      }
      timer = window.setTimeout(() => {
        i = (i + 1) % lines.length;
        chars = reduce ? lines[i].length : 0;
        setIndex(i);
        setShown(chars);
        tick();
      }, HOLD_MS);
    };

    timer = window.setTimeout(tick, HOLD_MS);
    return () => window.clearTimeout(timer);
  }, [lines]);

  const [command, result] = lines[index].slice(0, shown).split(" → ");

  return (
    <div className="mt-4 flex items-center gap-3 rounded-xl border border-dashed bg-muted/30 px-3.5 py-2.5">
      <span aria-hidden="true" className="relative flex size-2 shrink-0">
        <span className="absolute inline-flex size-full rounded-full bg-primary opacity-50 motion-safe:animate-ping" />
        <span className="relative inline-flex size-2 rounded-full bg-primary" />
      </span>
      <p className="sr-only">Things my systems do: {lines.join(". ")}</p>
      <p
        aria-hidden="true"
        className="min-w-0 truncate font-mono text-xs text-muted-foreground"
      >
        <span className="text-foreground/90">{command}</span>
        {result !== undefined && (
          <>
            <span className="text-primary"> → </span>
            {result}
          </>
        )}
        <span className="ml-0.5 inline-block h-3.5 w-[0.55ch] translate-y-0.5 bg-primary/80 motion-safe:animate-pulse" />
      </p>
    </div>
  );
}
