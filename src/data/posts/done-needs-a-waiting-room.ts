import type { BlogPost } from "../blog-types";

export const post: BlogPost = {
  slug: "done-needs-a-waiting-room",
  title: "Done Needs a Waiting Room",
  seoTitle: "AI Agent Verification: Done Needs a Waiting Room",
  seoDescription: "Independent review only works when awaiting a verdict is a real workflow state. Hold the work, preserve the proof and route failures back cleanly.",
  date: "2026-12-15",
  author: "Colm Byrne",
  kicker: "Agentic Engineering",
  excerpt: "A worker has finished its attempt. The check has not finished its job. Reliable agent organisations need a state between those two facts.",
  keywords: [
    "AI agent verification",
    "coding agent review",
    "multi-agent workflow",
    "independent critic",
    "agent reliability",
  ],
  faq: [
    {
      q: "Why should an agent task wait after the worker reports completion?",
      a: "Because the worker's completion claim and the independent verdict are different events. Holding the card prevents duplicate work and keeps unverified output out of the accepted queue.",
    },
    {
      q: "Should every agent task receive an independent review?",
      a: "No. Use it where an executable check, meaningful judgment or consequential action warrants the delay and cost. Low-risk reversible work can use lighter evidence.",
    },
  ],
  content: `At 2:03, a coding agent reports the card done. Its branch exists and its own tests are green. An independent reviewer has not opened it yet.

At 2:04, the scheduler sees the same card as unfinished and offers it back to the builder. The builder starts another attempt while the first branch is waiting for judgment.

Nothing dramatic failed. The state model did. It treated “the worker stopped” and “the work was accepted” as one event.

**Reliable agent organisations need a waiting room between a completion claim and a verdict.** While a card is there, it belongs to the check. A pass closes it. A failure returns it with evidence. Until either happens, it is not available work and it is not accepted work.

## Independent review changes the result

[Rethinking Verification in Agent Harnesses](https://arxiv.org/abs/2610.34577), submitted on 25 October 2026, compares 17 verification designs across seven coding models. The strongest measured results came from a separate critic reviewing the task and changed artifact in a fresh context.

On the tested Terminal-Bench tasks, independent review increased average accuracy by 5.9 to 9.5 percentage points; on the tested SWE-bench Verified tasks, by 3.9 to 6.6 points. Including review and revision, reported cost was 1.13 to 1.25 times baseline on Terminal-Bench and 1.00 to 1.04 times on SWE-bench. Self-checking completion gates cost more — 1.60 to 1.76 times and 1.48 to 1.56 times respectively — for smaller, less consistent gains.

The boundaries matter. The study used selected benchmark subsets, three trials per coding condition, one Qwen critic for every builder model and 18 internal visual tasks. It measured sandbox accuracy and model cost, not review queues, production latency, maintenance or shared blind spots.

The measured point is narrow: **verification is separate work, and a separate perspective can improve the artifact.**

## The workflow must preserve the separation

Adding a reviewer role is easy. Preserving its authority is harder.

If the builder can reclaim the card while review is pending, it can alter the artifact the critic is judging. If “done” moves the card straight into the completed count, dashboards overstate accepted work. If the critic fails a stale commit and the scheduler hands back a newer one, the feedback no longer identifies the thing that must be repaired.

The waiting state needs five properties.

**A frozen subject.** The check names the commit, page, record or evidence bundle it judged.

**One owner for the verdict.** The builder cannot approve or rewrite its own check.

**No duplicate claim.** The card stays out of the builder's runnable queue while the verdict is pending.

**A routed failure.** A failed verdict returns the same card with the reason and the evidence that produced it.

**A distinct accepted state.** Completion claims, pending checks and accepted outcomes remain separately countable.

That last point changes management. “Twenty agents finished” is an activity measure. “Twelve artifacts passed, five are waiting and three returned with reproducible failures” describes an organisation.

## Current products expose different parts of the waiting room

[GitHub Copilot code review](https://docs.github.com/en/copilot/how-tos/copilot-on-github/use-copilot-agents/copilot-code-review) can review a pull request in a separate session and expose the tools and MCP servers used. By default, its result is a comment rather than an approval, so it does not silently satisfy a required-approval rule. GitHub can also re-run the review on new pushes. That is a valuable separation between feedback and merge authority.

[Agent Merge](https://docs.github.com/en/copilot/how-tos/copilot-on-github/use-copilot-agents/watch-and-fix-pull-requests) watches a pull request for failed checks or conflicts and can repair those blockers. GitHub is explicit that this does not replace review or repository merge requirements. The pull request remains the waiting room; status checks, reviews and the merge rule decide when it leaves.

[Puffle automations](https://puffle.ai/docs/automations) preserve run history for scheduled and triggered work. That gives an owner durable evidence after execution. It does not claim that a recorded run is independently accepted. Run history and verdict state solve different problems.

These are documented product behaviours, not comparative performance tests. Their shared strength is that execution, evidence and acceptance are not forced into one status.

## What changed in HeyStax

The current [HeyStax checks documentation](https://github.com/Hulupeep/TabStax-Help/blob/main/topics/agents/asks-and-checks.md) now records a small but important workflow rule: a card waiting on its check stays out of its role's queue. A failure hands it back. A pass closes it. The page marks this live in production on 15 December 2026.

That protects the separation the research depends on. It does not establish that every configured check is strong, that reviewers are independent enough, or that verdicts arrive promptly. A perfect hold can still create a graveyard of work waiting for checks nobody owns.

HeyStax should now make the waiting room observable. For each stax, show how many cards are awaiting checks, the oldest wait, the named verdict owner, the exact artifact under review and the route on pass, fail or timeout. A card that has waited beyond its service window should become an explicit exception, not silently return to the general queue.

## Run a twelve-card verdict journey

Choose twelve recently completed, reversible stories: four code changes, four research or content artifacts, and four operational tasks. Give each a check that can produce a clear pass or a reproducible failure. Use a separate reviewer role and freeze the artifact identity when the builder reports done.

Write the owner story as: “When a worker finishes an attempt, I can see who owns the verdict, what exact artifact is being judged and what happens next, without the work being claimed twice.”

The acceptance criteria are concrete. While the verdict is pending, the card is absent from the builder's work queue and present in an awaiting-check view. A pass closes the exact artifact that was checked. A failure returns the same card with the review evidence. A new commit invalidates the old verdict or starts a new check. A timed-out check escalates to a named owner. The receipt keeps the completion claim, artifact identity, check start, verdict, reviewer and any repair as separate events.

Measure median verdict latency, duplicate claims, stale-artifact verdicts, failures returned with executable evidence and time from failure to accepted repair. Stop the experiment if any card disappears between queues or if a pass can attach to an artifact the reviewer did not inspect.

Do not begin by adding more critics. First prove that one independent check owns a coherent state transition. The useful unit is not “reviewer agent.” It is **candidate work moving through a reproducible verdict without being lost, duplicated or prematurely counted.**

Done is what the worker says. Accepted is what the organisation can prove. The waiting room keeps those truths from colliding.

Sources checked 15 December 2026. The verification results are from a preprint and bounded benchmark study, not a production queue experiment. Product comparisons describe official documentation rather than independent evaluations. The HeyStax workflow rule is documented as live; the proposed twelve-card journey has not been run.`,
};
