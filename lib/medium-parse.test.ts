import { expect, test } from "bun:test";
import { parseMediumFeed } from "./medium-parse";

test("parses a Medium RSS item into a post", () => {
  const xml = `<rss><channel><item>
    <title><![CDATA[Deploy to AWS &amp; sleep]]></title>
    <link>https://medium.com/p/abc?source=rss</link>
    <pubDate>Tue, 04 Nov 2025 10:00:00 GMT</pubDate>
    <content:encoded><![CDATA[<h3>Hi</h3><p>Short.</p><p>This is the first paragraph that is long enough to be a summary line.</p>]]></content:encoded>
  </item></channel></rss>`;
  expect(parseMediumFeed(xml)).toEqual([
    {
      title: "Deploy to AWS & sleep",
      url: "https://medium.com/p/abc",
      date: "2025-11-04",
      summary: "This is the first paragraph that is long enough to be a summary line.",
    },
  ]);
});
