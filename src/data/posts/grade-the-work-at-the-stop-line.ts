import type { BlogPost } from "../blog-types";

export const post: BlogPost = {
  slug: "grade-the-work-at-the-stop-line",
  title: "Grade the Work at the Stop Line",
  seoTitle: "AI Coding Agents: Grade the Work at the Stop Line",
  seoDescription: "A budget-stopped coding agent may leave working code without declaring completion. Grade the persisted artifact before calling the run a failure.",
  date: "2026-12-09",
  author: "Colm Byrne",
  kicker: "Agentic Engineering",
  excerpt: "A run can end before the agent says done while its repository already passes. Evaluate the persisted work separately from the worker's completion signal.",
  keywords: [
    "AI coding agent evaluation",
    "agent budget",
    "partial work",
    "persistent intent",
    "agent handoff",
  ],
  faq: [
    {
      q: "Should a stopped agent run count as successful?",
      a: "Only after an independent check of the artifact it left. The run status and the work's acceptance verdict should be recorded separately.",
    },
    {
      q: "Does this mean agents do not need to declare completion?",
      a: "No. Timely completion still matters operationally. The evidence shows that missing the declaration deadline and leaving invalid work are different failures.",
    },
  ],
  content: `At step 18, a coding agent repairs a SymPy crash. It spends the next twelve steps rerunning the failing case, comparing the original code and reading tests. At step 30, the budget ends before the agent submits.

The hidden tests pass. The leaderboard records a failure.

This is a measured example, not a parable. It exposes a distinction that matters beyond benchmarks: **a worker can fail to finish its turn while leaving useful, verifiable work behind.** A bounded agent system should record both facts.

## The ranking changed when the researchers graded the repository

[Same Runs, Different Winner](https://arxiv.org/abs/2612.06816), submitted on 4 December 2026, compares two ways to score coding agents under a step limit. Completion-only scoring counts a task when the agent submits a passing answer before the limit. The proposed stopped-state score grades the repository at the point where the limit cuts the run off.

The authors pre-registered a test on 150 held-out SWE-bench Verified tasks. GPT-5.4-mini and MiniMax-M3 each ran twice under two harnesses at a real 30-call limit. Completion-only scoring put GPT-5.4-mini ahead by 22 and 32 percentage points. Grading the code left at the limit put MiniMax-M3 ahead by 13 and 20 points. All four reported 95% intervals excluded zero.

On mini-swe-agent, the limit stopped 292 of MiniMax-M3's 300 runs before submission. The code already passed in 167 of those stopped runs. Across five models in longer runs, completion-only scoring understated every model at ten steps. The reported gaps ranged from 16 to 52 points under one harness and 3.0 to 37.8 under the other.

The paper's CURVE system snapshots the repository after commands and grades content-addressed states with the hidden tests. Live capture added about one third of the agents' container time in the reported aggregate. Replay matched real 30-step results in three of four model-harness cells; the fourth did not match.

These are author-reported benchmark findings. They show that a scoring rule can reverse a model choice under a short budget. They do not establish that MiniMax is generally better than GPT, or that partial work is safe to deploy.

## Completion and condition are different observations

Completion-only scoring answers a legitimate question: did this worker declare the job finished in time? Teams need that signal. A worker that never yields can occupy a lease, delay review and conceal uncertainty.

The repository answers another question: what condition is the work in now? It may be untouched, broken, promising but incomplete, or already acceptable. Treating every stopped run as empty collapses those states into one administrative label.

The distinction matters when intelligence is interchangeable. If a cheap worker reaches a valid repair and spends the remaining budget checking it, a frontier worker should not restart from the original bug. If the artifact is invalid, the next worker should inherit the failed checks and the diff rather than an optimistic summary. In both cases, the persisted state is part of the handoff.

The paper also warns against an easy shortcut. Telling the agent its limit changed its behaviour and increased confirmed completion for some models, but not all. A countdown may improve submission discipline; it does not make the work-state question disappear.

## Give the finished-in-time metric its due

Production systems sometimes require the declaration, not just the artifact. A database migration is not useful merely because a file looks correct. A customer email draft is not sent. A construction decision is not authorised because an agent prepared it. External actions may be unsafe to infer from a local snapshot.

The stopped-state result is strongest where acceptance can be evaluated independently: code in an isolated repository with frozen tests. The confirmed ranking reversal covers one model pair, one benchmark, two harnesses and short step limits. Token and dollar curves were retrospective. Some agents accessed upstream code; the authors' post-hoc exclusion preserved the main flip, but that check was not pre-registered.

So the product lesson is not “partial equals done.” It is: **stop status and artifact verdict need separate fields, separate evidence and separate consequences.**

## Continuity tools already preserve useful pieces

[AgentGrid's current changelog](https://agentgrid.sh/docs/changelog) documents background jobs returning their exit code and saved output, workers resuming after a restart, and a still-running job reporting its real result rather than being labelled lost. Those are strong continuity patterns because they preserve evidence across an interruption.

[Puffle's automation documentation](https://puffle.ai/docs/automations) separates a saved automation from its run history, where people can inspect results. Its webhook guidance recommends checking that history before replaying an event that may already have produced an external action.

These are documented product behaviours, not independent evaluations. Neither page claims to grade a partial repository against the original story. That is a different layer: continuity keeps the material; evaluation decides what the material proves.

## What this means for HeyStax

The current [HeyStax shipped ledger](https://hulupeep.github.io/TabStax-Help/docs/shipped-ledger) records several relevant foundations at different proof levels. Worker claims have leases. A worker out of quota can hand a card back, and a worker that loses its card can preserve work on a stale branch. A bounded per-card runner for cheaper workers is merged but remains partial while its token reduction and live use are being proved.

None of that establishes an automatic verdict on the artifact left by a bounded run. HeyStax should not call the card done merely because tests pass, and should not erase the attempt merely because the worker missed its report. The next state should preserve the owner's story, the stop reason, the exact artifact and the independent checks that ran against it.

For code, that could mean a branch or content-addressed snapshot marked stopped with evidence. For research, it might be a source set and claims table whose gaps remain visible. For regulated or external work, the artifact can be retained while authority-sensitive actions remain blocked.

## Run a stop-line journey

Choose four previously completed, reversible coding stories with frozen starting commits and executable acceptance checks. Use one cheap worker and a fixed call budget. Run each story twice at two limits, giving sixteen runs. Keep the worker blind to the limit so the measurement does not change its strategy.

Write the story from the owner's side: “When a bounded worker stops, I can see what valid work remains and hand it to another worker without treating an unverified artifact as done.”

At the stop line, save the repository state before cleanup. Run the same independent checks used for the original story. Record the starting commit, story and acceptance-criteria hash, worker and model version, harness, call limit, cost, stop reason, snapshot commit, diff, test output and prohibited-change check. Record declared completion and artifact verdict separately.

A run passes this journey when the snapshot is recoverable, its verdict is reproducible and the next worker receives it with the original contract. A passing artifact remains reviewable and unmerged. A failing artifact carries its failed evidence. A missing snapshot is a system failure, even if the transcript sounds useful.

Do not build dense checkpoint infrastructure from one attractive paper. First snapshot only the final stopped state. If fewer than two stopped runs contain reusable work, keep the simpler final-state handoff and investigate the failure pattern. If useful work appears repeatedly, test intermediate snapshots at a few fixed limits before expanding.

The budget ending is an event. “Failed” is a conclusion. Put evidence between them.

Sources checked 9 December 2026. The coding-agent study is a preprint accepted at an AAAI-27 workshop; its main reversal is pre-registered but narrow. Product comparisons reflect official documentation. The HeyStax stop-line journey is proposed and has not been run.`,
};
