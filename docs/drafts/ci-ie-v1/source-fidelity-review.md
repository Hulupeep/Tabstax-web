**REWORK — five short-form drafts contain passages the review card excludes.**

### What to do

Nothing for you.

### What was done

Compared both article editions, nine social posts, two TikTok scripts and seven carousel slide texts with the three original comments. Every word in the reviewed copy matched. [Author source and media scripts](https://dash.heystax.ai/card/b11f634e-db69-4a48-b4a5-ef244167aa58)

Verified the editorial annotations for G1–G7. The short-form exclusion failed for LI-2, X4, X5 and both TikTok scripts. [Review card](https://dash.heystax.ai/card/815555b1-5c5f-4caa-afdf-594395921501)

The available media evidence was script and slide text. Rendered audio, subtitles, overlays, end cards and carousel artwork still need inspection. The Chief assigned independent QC to @artistic-reviewer and media to @hubduck-media. [Routing decision](https://dash.heystax.ai/card/748f31c9-7fba-4df3-b515-5b0d96315d1d)

### Comparison method

Read comments 6ef12db3, c48f5e47 and f252a67f in numbered order. Removed only their metadata headers and verified each source file in the editorial PR against the corresponding comment body, allowing a final newline. Compared each complete article with the concatenated source, treating whitespace and the title’s Markdown heading marker as formatting. Case, spelling, punctuation and order were preserved. The annotated article also matched after removing its reviewer header and marked editorial notes. [Editorial files at 91115b0](https://github.com/Hulupeep/Tabstax-web/tree/91115b03a165615fbc5c0001297e43ccb644de07/docs/drafts/ci-ie-v1)

For each short draft, matched every sentence, including its punctuation, to a contiguous span in one original paragraph. Slide numbers and script durations were production labels. Cross-checked the matched paragraphs against the parent card’s release notes and the annotated article. The table uses source-comment number followed by paragraph number, counting the title as 1.1.

| Asset | Matched source paragraphs | Verdict and reason |
|---|---|---|
| Substack article | All three comments in order | PASS for fidelity. Zero additions or omissions. |
| LinkedIn article | All three comments in order | PASS for fidelity. Zero additions or omissions. |
| LI-1 | 1.2–4 | PASS |
| LI-2 | 2.4–8 | REWORK. Remove the gated website, content and markets claim in 2.6 (G2). |
| LI-3 | 2.19–25 | PASS |
| X1 | 1.10 | PASS |
| X2 | 2.24–25 | PASS |
| X3 | 3.6–7 | PASS |
| X4 | 3.12–13 | REWORK. The electricity prediction in 3.12 carries G7. |
| X5 | 3.18 | REWORK. The entire post is the G7 prediction about collaboration with strangers. |
| X6 | 3.22–23 | PASS |
| TikTok 30s script | 3.6–8, 3.12–13 | REWORK. The electricity prediction in 3.12 carries G7. |
| TikTok 60s script | 2.5–6, 2.19–20, 2.24–25 | REWORK. The website, content and markets claim in 2.6 carries G2. |
| Carousel slide text | Slides 1–7 respectively use 1.1, 1.3, 1.10, 2.4, 2.22, 2.25, 3.13 | PASS on all seven texts. Slide 7 uses the infrastructure line from 3.13 and omits the gated electricity sentence in 3.12. |

### Gate evidence

The annotated article carries adjacent editorial notes for HubDuck automation (G1), product capabilities (G2), Pastor and taxes (G3), Dan Nigro (G4), Thoreau and the Gould instruction (G5), Musk (G6), and predictions (G7). All 23 marked locations had their corresponding notes. Neither copy-ready article contained editorial instructions. The parent pack explicitly mentions using the electricity image in short copy. The assigned review card excludes **every** gated passage from short assets, including that image. [Release notes](https://dash.heystax.ai/card/b11f634e-db69-4a48-b4a5-ef244167aa58) · [Review criteria](https://dash.heystax.ai/card/815555b1-5c5f-4caa-afdf-594395921501)

Specflow 0.12.1 selected a standalone audit in light mode. Source comparison and editorial-note placement passed. Short-form gate exclusion failed. Render inspection remains open. All five existing regression tests passed with `node --test scripts/verbatim-drafts.test.mjs` at editorial revision 91115b0. Those tests cover altered wording, generated files and X length. The G2/G7 findings come from the separate passage check above.
