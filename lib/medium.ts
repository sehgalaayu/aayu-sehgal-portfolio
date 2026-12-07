import "server-only";
import { parseMediumFeed, type Post } from "./medium-parse";

export type { Post };

export const MEDIUM_PROFILE = "https://medium.com/@sehgalaayu";

/** Medium posts that stay on Medium but are not shown here, matched by URL. */
const HIDDEN = ["the-app-review-job-no-one-is-talking-about"];

/** Posts from Medium's RSS, refreshed twice a day. Empty on any failure. */
export async function fetchPosts(): Promise<Post[]> {
  try {
    const res = await fetch("https://medium.com/feed/@sehgalaayu", {
      headers: { "User-Agent": "Mozilla/5.0 (portfolio)" },
      next: { revalidate: 60 * 60 * 12 },
    });
    if (!res.ok) return [];
    return parseMediumFeed(await res.text()).filter(
      (post) => !HIDDEN.some((slug) => post.url.includes(slug)),
    );
  } catch (error) {
    console.error("Medium feed request failed.", error);
    return [];
  }
}
