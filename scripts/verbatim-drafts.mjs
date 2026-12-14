#!/usr/bin/env node
// Build the master article from an author's source files and check every
// derivative is made only of the author's words.
// Usage: node scripts/verbatim-drafts.mjs docs/drafts/ci-ie-v1 [--check]
//   default: writes article files, editorial notes and DIFF.md, then checks
//   --check: writes nothing, exits 1 if any generated file is stale or any rule fails
import fs from "node:fs";
import path from "node:path";

const dir = process.argv[2];
const checkOnly = process.argv.includes("--check");
if (!dir) {
  console.error("usage: node scripts/verbatim-drafts.mjs <drafts dir> [--check]");
  process.exit(2);
}
const read = (f) => fs.readFileSync(path.join(dir, f), "utf8");
const contract = JSON.parse(read("fidelity-contract.json"));

const failures = [];
const fail = (rule, msg) => failures.push(`${rule}: ${msg}`);

// ---------- sources ----------
const sources = contract.sources.map((s, i) => ({
  ...s,
  n: i + 1,
  text: read(s.file).replace(/\s+$/, ""),
}));
const sourceParas = [];
for (const s of sources) {
  s.text.split(/\n\n/).forEach((p, j) =>
    sourceParas.push({ src: s.n, para: j + 1, text: p.replace(/\s+/g, " ").trim() })
  );
}
const masterMd = sources.map((s) => s.text).join("\n\n") + "\n";
const titleLine = `# ${contract.title}`;
if (!masterMd.startsWith(titleLine + "\n")) fail("FID-001", `source 1 must open with "${titleLine}"`);
const bodyMd = masterMd.slice(titleLine.length).replace(/^\n+/, "");
const linkedinArticle = `${contract.title}\n\n${bodyMd}`;

const words = (t) =>
  t
    .replace(/^#\s+/gm, "")
    .split(/\s+/)
    .filter(Boolean);

// word-level LCS diff: returns {added, removed}
function wordDiff(a, b) {
  const n = a.length, m = b.length;
  const dp = Array.from({ length: n + 1 }, () => new Uint32Array(m + 1));
  for (let i = n - 1; i >= 0; i--)
    for (let j = m - 1; j >= 0; j--)
      dp[i][j] = a[i] === b[j] ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);
  const added = [], removed = [];
  let i = 0, j = 0;
  while (i < n && j < m) {
    if (a[i] === b[j]) { i++; j++; }
    else if (dp[i + 1][j] >= dp[i][j + 1]) removed.push(a[i++]);
    else added.push(b[j++]);
  }
  while (i < n) removed.push(a[i++]);
  while (j < m) added.push(b[j++]);
  return { added, removed };
}

// ---------- gates ----------
const gatesFor = (text) =>
  contract.gates.filter((g) => g.anchors.some((a) => text.includes(a)));
for (const g of contract.gates)
  for (const a of g.anchors)
    if (!sourceParas.some((p) => p.text.includes(a)))
      fail("FID-005", `gate ${g.id} anchor not found in source: "${a}"`);

// ---------- annotated review copy ----------
const NOTE_PREFIX = "> **EDITORIAL NOTE";
const annotatedParts = [
  "<!-- REVIEW COPY. Lines starting with \"> **EDITORIAL NOTE\" are editorial notes, not article text. Remove them before anything is published. Copy-ready text: substack.md and linkedin-article.txt. -->",
];
for (const para of masterMd.replace(/\s+$/, "").split(/\n\n/)) {
  annotatedParts.push(para);
  for (const g of gatesFor(para.replace(/\s+/g, " ")))
    annotatedParts.push(`${NOTE_PREFIX} ${g.id}: ${g.title}. Not for publication.** ${g.note}`);
}
const annotated = annotatedParts.join("\n\n") + "\n";

// ---------- generated files ----------
const generated = {
  "article/substack.md": masterMd,
  "article/linkedin-article.txt": linkedinArticle,
  "article/article-with-editorial-notes.md": annotated,
};

// FID-001: master equals sources, word for word
const srcWords = words(sources.map((s) => s.text).join("\n\n"));
const report = [];
const masterRows = [];
for (const f of ["article/substack.md", "article/linkedin-article.txt"]) {
  const d = wordDiff(srcWords, words(generated[f]));
  masterRows.push(`| ${f} | ${words(generated[f]).length} | ${srcWords.length} | ${d.added.length} | ${d.removed.length} |`);
  if (d.added.length) fail("FID-001", `${f} adds words: ${d.added.join(" ")}`);
  if (d.removed.length) fail("FID-001", `${f} drops words: ${d.removed.join(" ")}`);
}
// annotated minus notes and header == master
const stripped = annotated
  .split(/\n\n/)
  .filter((p) => !p.startsWith(NOTE_PREFIX) && !p.startsWith("<!--"))
  .join("\n\n");
if (stripped !== masterMd) fail("FID-005", "review copy without notes does not equal the master article");

// FID-002/003/006: derivatives
const splitSentences = (para) =>
  para.replace(/\s+/g, " ").trim().split(/(?<=[.?!])\s+(?=["A-Z])/);
const derivRows = [];
const derivNotes = [];
for (const d of contract.derivatives) {
  const raw = read(d.file);
  const text = raw.replace(/\s+$/, "");
  const lines = [];
  let addedWords = 0;
  for (const para of text.split(/\n\n/)) {
    for (const sentence of splitSentences(para)) {
      const hit = sourceParas.find((p) => p.text.includes(sentence));
      if (hit) {
        lines.push(`  = ${sentence}\n    source ${hit.src}/3, paragraph ${hit.para}`);
      } else {
        addedWords += words(sentence).length;
        lines.push(`  + ${sentence}\n    NOT IN SOURCE`);
        fail("FID-002", `${d.id} sentence not in source: "${sentence}"`);
      }
    }
  }
  if (/https?:\/\/|www\.|#\w/.test(text)) fail("FID-003", `${d.id} contains a link or hashtag`);
  const chars = [...text].length;
  if (d.channel === "x" && chars > 280) fail("FID-006", `${d.id} is ${chars} characters`);
  const gates = gatesFor(text.replace(/\s+/g, " "));
  derivRows.push(
    `| ${d.id} | ${d.file} | ${words(text).length} | ${addedWords} | ${chars}${d.channel === "x" ? "/280" : ""} | ${gates.map((g) => g.id).join(", ") || "none"} |`
  );
  report.push(`### ${d.id} (${d.file})\n\n\`\`\`diff\n${lines.join("\n")}\n\`\`\``);
  derivNotes.push(
    `## ${d.id} (${d.file})\n\n` +
      (gates.length
        ? gates.map((g) => `- **${g.id}: ${g.title}.** ${g.note}`).join("\n")
        : "- No gate touches this post.")
  );
}

// ---------- DIFF.md ----------
const diffMd = `# Word-for-word diff: ${contract.title} (ci-ie-v1)

${contract.status} Generated by \`node scripts/verbatim-drafts.mjs ${path.relative(process.cwd(), path.resolve(dir))}\`. Do not edit by hand.

Source of truth: Colm's comments ${contract.sources.map((s) => s.comment).join(", ")} on ${contract.source_card}, saved unchanged in \`source/\` (the "ARTICLE SOURCE n/3" header lines are metadata and are left out, as each comment says).

## Result

**${failures.length === 0 ? "PASS: 0 words added in any file." : `FAIL: ${failures.length} problem(s).`}**

Spelling or grammar fixes: ${contract.spelling_fixes.length === 0 ? "none. Nothing in the source was plainly wrong, so nothing was changed (Irish spelling such as realise, organises, colouring is kept)." : contract.spelling_fixes.map((f) => `\n- ${f}`).join("")}

${failures.map((f) => `- ${f}`).join("\n")}

## Master article (LinkedIn article and Substack)

Word-level diff of the whole file against source 1/3 + 2/3 + 3/3 in order.

| File | Words | Source words | Added | Removed |
|---|---|---|---|---|
${masterRows.join("\n")}

The LinkedIn file puts the title on line 1 for the title field; the Substack file keeps it as the source's heading. Same words.

## Derivatives

Every sentence must be an exact span of one source paragraph. \`=\` means found word for word; \`+\` would mean an added sentence. Line breaks and the joining of whole source sentences are the only other edits.

| Post | File | Words | Added | Characters | Gates |
|---|---|---|---|---|---|
${derivRows.join("\n")}

${report.join("\n\n")}
`;

const notesMd = `# Editorial notes: ${contract.title} (ci-ie-v1)

${contract.status} These notes sit beside the passages; they are never part of the copy. Generated from \`fidelity-contract.json\`.

The article's notes sit beside each passage in \`article/article-with-editorial-notes.md\`. The short posts are below.

${derivNotes.join("\n\n")}

## All gates

${contract.gates.map((g) => `- **${g.id}: ${g.title}.** ${g.note}`).join("\n")}
`;

generated["DIFF.md"] = diffMd;
generated["editorial-notes.md"] = notesMd;

for (const [f, content] of Object.entries(generated)) {
  const p = path.join(dir, f);
  if (checkOnly) {
    if (!fs.existsSync(p) || fs.readFileSync(p, "utf8") !== content)
      fail("STALE", `${f} is out of date; run without --check`);
  } else {
    fs.mkdirSync(path.dirname(p), { recursive: true });
    fs.writeFileSync(p, content);
  }
}

if (failures.length) {
  console.error(failures.join("\n"));
  process.exit(1);
}
console.log(`PASS: master article and ${contract.derivatives.length} derivatives, 0 words added.`);
