export interface Post {
  title: string;
  url: string;
  date: string;
  summary: string;
}

const ENTITIES: Record<string, string> = {
  "&amp;": "&", "&lt;": "<", "&gt;": ">", "&quot;": '"', "&#39;": "'", "&nbsp;": " ",
};

function text(html: string) {
  return html
    .replace(/<[^>]+>/g, " ")
    .replace(/&(?:amp|lt|gt|quot|#39|nbsp);/g, (m) => ENTITIES[m])
    .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(Number(n)))
    .replace(/\s+/g, " ")
    .trim();
}

function field(item: string, tag: string) {
  const m = item.match(new RegExp(`<${tag}>(?:<!\\[CDATA\\[)?([\\s\\S]*?)(?:\\]\\]>)?</${tag}>`));
  return m?.[1].trim() ?? "";
}

/** Title, clean link, date and the first real paragraph of each RSS item. */
export function parseMediumFeed(xml: string): Post[] {
  return [...xml.matchAll(/<item>([\s\S]*?)<\/item>/g)].map(([, item]) => {
    const body = field(item, "content:encoded");
    const firstPara =
      [...body.matchAll(/<p>([\s\S]*?)<\/p>/g)].map((p) => text(p[1])).find((p) => p.length > 40) ?? "";
    return {
      title: text(field(item, "title")),
      url: field(item, "link").split("?")[0],
      date: new Date(field(item, "pubDate")).toISOString().slice(0, 10),
      summary: firstPara.length > 160 ? `${firstPara.slice(0, 157).trimEnd()}…` : firstPara,
    };
  });
}
