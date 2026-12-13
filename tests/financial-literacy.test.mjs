import assert from "node:assert/strict";
import { readdir, readFile } from "node:fs/promises";
import { join } from "node:path";
import test from "node:test";

const outputDirectory = new URL("../out/", import.meta.url);
const lessonHtml = await readFile(
  new URL("class-5/financial-literacy/index.html", outputDirectory),
  "utf8",
);

const sections = [
  ["welcome", "money matters!!"],
  ["riya", "Meet Riya"],
  ["money", "What is money?"],
  ["needs-wants", "Needs vs wants"],
  ["saving", "The magic of saving"],
  ["shopping", "Smart shopping"],
  ["budget", "What is a budget?"],
  ["banks", "Why do we need banks?"],
  ["digital-money", "Digital money"],
  ["spend-save-share", "Spend, Save, Share"],
  ["lets-play", "Let’s Play"],
  ["responsibility", "My money, my responsibility"],
];

test("the Class 5 catalog links to the financial literacy chapter", async () => {
  const classHtml = await readFile(
    new URL("class-5/index.html", outputDirectory),
    "utf8",
  );
  assert.match(classHtml, /href="\/class-5\/financial-literacy\/"/);
});

test("all twelve requested topics are present in navigation and lesson content", () => {
  for (const [id, title] of sections) {
    assert.ok(lessonHtml.includes(`href="#${id}"`), `missing navigation link for ${title}`);
    assert.ok(lessonHtml.includes(`id="${id}"`), `missing lesson section for ${title}`);
    assert.ok(lessonHtml.includes(title), `missing lesson title: ${title}`);
  }
  assert.equal((lessonHtml.match(/aria-label="In this lesson"/g) ?? []).length, 1);
  assert.match(lessonHtml, /Download lesson/);
  assert.match(lessonHtml, /PIN, password or one-time code/);
});

test("the exported lesson includes print styles for the content", async () => {
  const cssDirectory = new URL("_next/static/chunks/", outputDirectory);
  const cssFiles = await readdir(cssDirectory);
  const css = (
    await Promise.all(
      cssFiles
        .filter((file) => file.endsWith(".css"))
        .map((file) => readFile(join(cssDirectory.pathname, file), "utf8")),
    )
  ).join("\n");

  assert.match(css, /lessonShell/);
  assert.match(css, /@media print/);
  assert.match(css, /display:none!important/);
});
