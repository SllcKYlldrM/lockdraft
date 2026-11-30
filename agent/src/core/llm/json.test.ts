import assert from "node:assert/strict";
import test from "node:test";
import { extractJson } from "./json.ts";

test("extracts valid JSON with Markdown code fences", () => {
  const fence = String.fromCharCode(96).repeat(3);
  const raw = JSON.stringify({
    title: "MCP setup",
    body: "## Steps\n\n" + fence + "json\n{\"server\":\"example\"}\n" + fence,
  });
  const parsed = extractJson<{ title: string; body: string }>(raw);
  assert.equal(parsed.title, "MCP setup");
  assert.match(parsed.body, /json/);
});

test("normalizes literal line breaks and tabs inside JSON string values", () => {
  const raw = '{"title":"Guide","body":"first line' + "\n" + 'second line' + "\t" + 'tabbed"}';
  const parsed = extractJson<{ title: string; body: string }>(raw);
  assert.equal(parsed.body, "first line\nsecond line\ttabbed");
});

test("preserves escaped quotes and backslashes while repairing control characters", () => {
  const raw = '{"body":"A \\"quoted\\" path C:\\\\tools' + "\r" + 'continued"}';
  const parsed = extractJson<{ body: string }>(raw);
  assert.equal(parsed.body, 'A "quoted" path C:\\tools\rcontinued');
});
