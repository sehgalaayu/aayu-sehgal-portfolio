import { expect, test } from "bun:test";
import { search, tokenize } from "./resume-search";

test("stems plurals so crawlers matches crawler", () => {
  expect(tokenize("Crawlers crawling")).toEqual(["crawler", "crawl"]);
});

test("ranks the obvious chunk first", () => {
  expect(search("how do you keep crawlers alive")[0].chunk.id).toBe("skribe-crawlers");
  expect(search("slack bot tool calling")[0].chunk.id).toBe("skribe-sales-bot");
  expect(search("FMGE")[0].chunk.id).toBe("ruleoutmed");
});

test("empty and stopword-only queries return nothing", () => {
  expect(search("")).toEqual([]);
  expect(search("the and of")).toEqual([]);
});
