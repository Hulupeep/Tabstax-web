// node --test scripts/verbatim-drafts.test.mjs
// Proves the verbatim check passes on the real drafts and fails when a word,
// hook, link or over-long X post is added.
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawnSync } from "node:child_process";

const SCRIPT = path.resolve("scripts/verbatim-drafts.mjs");
const DRAFTS = path.resolve("docs/drafts/ci-ie-v1");
const run = (dir, ...args) => spawnSync(process.execPath, [SCRIPT, dir, ...args], { encoding: "utf8" });

function tamperedCopy(edit) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "verbatim-"));
  fs.cpSync(DRAFTS, dir, { recursive: true });
  edit(dir);
  return dir;
}

test("committed drafts pass and generated files are current", () => {
  const r = run(DRAFTS, "--check");
  assert.equal(r.status, 0, r.stderr);
  assert.match(r.stdout, /0 words added/);
});

test("an added word inside a sentence fails", () => {
  const dir = tamperedCopy((d) =>
    fs.writeFileSync(path.join(d, "x/x-1.txt"),
      "Your role is not to push buttons and move it forward. Your role is to do what the intelligence really can't do.\n"));
  const r = run(dir, "--check");
  assert.equal(r.status, 1);
  assert.match(r.stderr, /FID-002: X1 sentence not in source/);
});

test("an added hook or CTA with a link fails", () => {
  const dir = tamperedCopy((d) =>
    fs.appendFileSync(path.join(d, "linkedin/li-1.txt"), "\nTry HeyStax today: https://heystax.ai\n"));
  const r = run(dir, "--check");
  assert.equal(r.status, 1);
  assert.match(r.stderr, /FID-002: LI-1 sentence not in source: "Try HeyStax today/);
  assert.match(r.stderr, /FID-003: LI-1 contains a link or hashtag/);
});

test("an X post over 280 characters fails", () => {
  const dir = tamperedCopy((d) => {
    const s2 = fs.readFileSync(path.join(d, "source/source-2.md"), "utf8").split("\n\n");
    fs.writeFileSync(path.join(d, "x/x-2.txt"), s2.slice(20, 24).join(" ") + "\n");
  });
  const r = run(dir, "--check");
  assert.equal(r.status, 1);
  assert.match(r.stderr, /FID-006: X2 is \d+ characters/);
});

test("a hand edit to the generated article is caught", () => {
  const dir = tamperedCopy((d) =>
    fs.appendFileSync(path.join(d, "article/substack.md"), "\nSubscribe for more.\n"));
  const r = run(dir, "--check");
  assert.equal(r.status, 1);
  assert.match(r.stderr, /STALE: article\/substack.md is out of date/);
});
