import { ArrowUpRight } from "@/components/shared/site-icons";
import { fetchPosts, MEDIUM_PROFILE } from "@/lib/medium";
import { CalendarDays } from "lucide-react";

const SHOWN = 3;
const dateFormat = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric" });

export async function Blog() {
  const posts = await fetchPosts();
  if (!posts.length) return null;

  return (
    <section className="border-t border-dashed pt-6">
      <h2 className="section-heading">Blog</h2>
      <ol className="px-6">
        {posts.slice(0, SHOWN).map((post) => (
          <li key={post.url} className="reveal border-b border-dashed py-6 last:border-b-0">
            <article className="group grid gap-x-8 gap-y-3 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center">
              <div className="min-w-0">
                <h3 className="font-serif text-2xl italic leading-tight text-balance [overflow-wrap:break-word]">
                  <a
                    href={post.url}
                    target="_blank"
                    rel="noreferrer"
                    className="press inline rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
                  >
                    <span className="underline-draw pb-0.5">{post.title}</span>
                  </a>
                </h3>
                {post.summary && (
                  <p className="mt-2 line-clamp-1 text-sm text-muted-foreground">{post.summary}</p>
                )}
                <p className="mt-2 flex items-center gap-1.5 text-xs text-muted-foreground">
                  <CalendarDays aria-hidden="true" className="size-3.5" />
                  <time dateTime={post.date}>{dateFormat.format(new Date(post.date))}</time>
                </p>
              </div>
              <a
                href={post.url}
                target="_blank"
                rel="noreferrer"
                tabIndex={-1}
                aria-hidden="true"
                className="micro-transition inline-flex items-center gap-1.5 text-sm text-muted-foreground group-hover:text-foreground"
              >
                Read
                <ArrowUpRight className="size-3.5 transition-transform duration-300 ease-out motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5" />
              </a>
            </article>
          </li>
        ))}
      </ol>
      <div className="flex justify-center px-6 pb-6 pt-2">
        <a
          href={MEDIUM_PROFILE}
          target="_blank"
          rel="noreferrer"
          className="micro-transition press rounded-full border bg-muted/30 px-4 py-1.5 text-sm hover:bg-muted/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
        >
          All posts on Medium
        </a>
      </div>
    </section>
  );
}
