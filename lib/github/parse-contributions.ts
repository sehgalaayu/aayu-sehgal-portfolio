import type { Contribution } from "./github";

export function parseContributionsHtml(html: string): Contribution[] {
  const dates = new Map<string, string>();
  for (const td of html.matchAll(/<td\b[^>]*>/g)) {
    const date = td[0].match(/data-date="(\d{4}-\d{2}-\d{2})"/)?.[1];
    const id = td[0].match(/\bid="([^"]+)"/)?.[1];
    if (date && id) dates.set(id, date);
  }
  const counts = new Map<string, number>();
  for (const tip of html.matchAll(/<tool-tip\b[^>]*\bfor="([^"]+)"[^>]*>([^<]*)/g)) {
    const n = tip[2].match(/^(\d[\d,]*) contribution/)?.[1];
    counts.set(tip[1], n ? Number(n.replace(/,/g, "")) : 0);
  }
  return [...dates]
    .map(([id, date]) => ({ date, count: counts.get(id) ?? 0 }))
    .sort((a, b) => a.date.localeCompare(b.date));
}
