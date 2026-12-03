import type { BlogPost } from "../blog-types";

export const post: BlogPost = {
  "slug": "prove-the-check-can-fail",
  "title": "Prove the Check Can Fail",
  "seoTitle": "Prove the Check Can Fail Before Accepting an AI Repair",
  "seoDescription": "An agent can clear a warning and leave the bug. Test the promised failure behaviour on the old and repaired versions before accepting the change.",
  "date": "2026-12-03",
  "author": "HeyStax Editorial",
  "kicker": "Agentic Engineering",
  "excerpt": "A clean build can hide the same broken promise. Run one check against the old bug and the repair, then keep both results with the story.",
  "keywords": [
    "agentic engineering",
    "error path testing",
    "acceptance criteria",
    "coding agents",
    "software verification"
  ],
  "faq": [
    {
      "q": "What makes an error check useful?",
      "a": "It fails on the known broken version for the reason the story describes, then passes on the repaired version with the same input."
    },
    {
      "q": "Does this replace lint or review?",
      "a": "No. Lint finds suspicious patterns, review checks the intent, and a behaviour test verifies the specific result promised to the person using the software."
    }
  ],
  "content": `At nine on Saturday, Alice opens the stock sheet for the community repair café. It says there are no spare plugs. She starts writing a shopping list. Then someone checks the cupboard: there are two boxes. The stock service was unreachable. The sheet treated that as zero.

Imagine the next morning. A coding agent has removed the warning in the import routine. The build is green. Alice opens the sheet again. It still says zero.

This is an invented example. The two states it confuses are real design choices: stock counted and found empty, or stock never counted. A clean build does not tell Alice which happened. **When a warning points to a broken promise, write a check that can tell the broken behaviour from the repair.**

## What the warning did and did not say

In [Green CI, Swallowed Errors, submitted on 1 December 2026](https://arxiv.org/abs/2612.02421), Xiaobo Chen, Yan Mo and Sihong He studied Python functions whose documentation required an error to reach the caller. In the seeded failures, a handler swallowed it. A common agent repair narrowed the handler enough to satisfy the linter while still swallowing the very error the caller needed.

On the study's selected real functions with injected faults, seven agents left the documented error swallowed in 9.7% to 51.5% of cases under the original checks. A separate review turn reduced that behaviour for all seven, although it also gave the agents more tool calls. An executable check reduced it for four of the five agents tested for that reduction. The authors could produce usable checks for only about half the units.

That is evidence about a particular failure class, under controlled conditions. The faults were injected, the main harness was limited, and the sample does not tell us how often ordinary production changes fail this way. The [full report](https://arxiv.org/html/2612.02421v1) also distinguishes the main comparison from the stronger results seen later in the subset that had a usable check. Those results should not be applied to the uncovered half.

## The person relying on the result writes the promise

Alice needs an answer to a stock question. The code can use a typed error, an unavailable status or a dated last-known count. What matters to her is that a failed read cannot silently become a new count. The right outcome belongs in the story before a worker touches the handler.

Write down one rule: **if the stock source does not answer, the list says the count is unavailable and leaves the last confirmed value untouched.** If the source answers with a confirmed zero, the list says zero. Both cases are useful. A repair that simply throws on everything would protect one case by breaking the other.

The distinction travels. A founder checking a weekly invoice export needs to know whether there were no invoices or the export failed. A scientist opening an analysis record needs to know whether a measurement was absent or the reader could not retrieve it. They may choose different policies for continuing, but each needs access to what actually happened.

## Use each tool for the question it answers

The linter still earns its place. It can flag patterns that are hard to inspect by hand across a large repository. A review can notice that a proposed change contradicts the story. The executable check answers something narrower: when this input meets this failure, did the promised behaviour occur?

A [30 November paper by Hannah Estes and colleagues](https://arxiv.org/abs/2611.40622) proposes review summaries whose claims point back to recorded tool steps. The proposal distinguishes project tests from checks the agent wrote itself. It is a useful way to make the source of a claim visible; the paper proposes reviewer studies rather than reporting measured gains from those summaries.

[AgentGrid's 30 November release notes](https://agentgrid.sh/docs/changelog) document a turn that ends visibly as done, failed or stopped. That helps someone read the execution history. [Puffle's memory documentation](https://puffle.ai/docs/memory) describes notes with version history and reasons for edits, useful for tracing how an instruction changed. These documented strengths help a team understand a run or recover context. Whether the stock count remains intact calls for a check at the point where the result is recorded and shown.

## Prove the check can fail

Choose one exception path from a real story and reproduce it with local test data. Freeze the expected result and the starting revision. For Alice's story, prepare a source that returns stock, one that returns a genuine zero, and one that cannot respond. Put a prior confirmed count into the local record before the last case.

Run the new check on the buggy revision first. It should fail for the intended reason: the source did not answer and the screen shows a new zero or the record loses its previous count. A missing fixture or a browser that never reached the stock screen does not establish that the check can detect the bug.

Run the same check after the repair. The screen should explain that the count is unavailable. The old count should still be marked with its original observation time. Confirm that a real zero still appears as zero and that a valid positive count still updates the record.

Keep the story and its acceptance rule with the starting and final revisions, test input, failing assertion and passing result. Include the displayed state and the stored value. A reviewer should be able to tell what the first version got wrong without reading a transcript of the build session.

Sometimes the existing text is stale. An error may have been deliberately converted into a fallback during an earlier change. Ask the person responsible which behaviour the product offers now. Record a revised rule if that is the decision, then test it. Treating every old comment as binding can preserve the wrong promise.

## Put the proof where the decision happens

The [HeyStax shipped ledger](https://hulupeep.github.io/TabStax-Help/docs/shipped-ledger) documents that actions can carry a condition for completion. That gives the team a place to describe what counts. Attaching the old failure and the new passing result is a workflow recommendation. It does not imply that HeyStax can generate or verify every check automatically.

Start with a single path where a false success would prompt somebody to act. Ask the next reviewer to point to the exact assertion and its earlier failure. If they cannot, the warning may have been addressed, but that part of the promised behaviour still needs proof.

Sources checked 3 December 2026. The exception study is a preprint; the product comparisons reflect official documentation. The stock example and proposed check are illustrative.`
};
