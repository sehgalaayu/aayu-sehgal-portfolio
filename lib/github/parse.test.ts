import { expect, test } from "bun:test";
import { parseContributionsHtml } from "./parse-contributions";

test("reads counts from the public contributions calendar", () => {
  const html = `
    <td data-date="2026-01-02" id="d-1" data-level="1"></td>
    <td data-date="2026-01-01" id="d-0" data-level="0"></td>
    <tool-tip for="d-0">No contributions on January 1st.</tool-tip>
    <tool-tip for="d-1">1,204 contributions on January 2nd.</tool-tip>`;
  expect(parseContributionsHtml(html)).toEqual([
    { date: "2026-01-01", count: 0 },
    { date: "2026-01-02", count: 1204 },
  ]);
});
