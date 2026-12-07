import "server-only";
import { parseMediumFeed, type Post } from "./medium-parse";

export type { Post };

export const MEDIUM_PROFILE = "https://medium.com/@sehgalaayu";

/** Posts from Medium's RSS, refreshed twice a day. Empty on any failure. */
export async function fetchPosts(): Promise<Post[]> {
  try {
    const res = await fetch("https://medium.com/feed/@sehgalaayu", {
      headers: { "User-Agent": "Mozilla/5.0 (portfolio)" },
      next: { revalidate: 60 * 60 * 12 },
    });
    if (!res.ok) return [];
    return parseMediumFeed(await res.text());
  } catch (error) {
    console.error("Medium feed request failed.", error);
    return [];
  }
}
