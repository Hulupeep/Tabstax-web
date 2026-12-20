import type { BlogPost } from "../blog-types";

export const post: BlogPost = {
  slug: "the-agent-is-busy-but-the-work-is-not-moving",
  title: "The Agent Is Busy. The Work Is Not Moving.",
  seoTitle: "AI Agent Livelock: Activity Is Not Progress",
  seoDescription:
    "An agent can reread the right files forever while context compaction prevents completion. Reliable products need progress evidence and bounded waste.",
  date: "2026-12-20",
  author: "Colm Byrne",
  kicker: "Agentic Engineering",
  excerpt:
    "A harness sent 132 million input tokens without producing a result. New evidence shows how context compaction can create endless work, and what an auditable stop should prove.",
  keywords: [
    "AI agent livelock",
    "agent harness reliability",
    "context compaction",
    "bounded agent runs",
    "AI agent auditability",
  ],
  faq: [
    {
      q: "What is self-induced livelock in an AI agent harness?",
      a: "It is a cycle in which harness mechanisms such as context compaction keep the agent active while preventing it from holding the inputs needed to finish. The agent repeats work without producing a new durable result.",
    },
    {
      q: "Why is a token limit not enough to prove an agent is reliable?",
      a: "A limit bounds the bill, but it does not explain whether the run was making progress, trapped by its harness or stopped after useful work. A reliable product needs a progress record, a distinct stop reason and preserved evidence for recovery.",
    },
  ],
  content: `The agent read file A, then file B. By the time it read B, context compaction had removed A. It read A again. Compaction removed B.

One harness in a new study forwarded 132 million input tokens through this cycle and produced no result.

The obvious diagnosis would be a stubborn model. The researchers removed that explanation. They replaced the language model with a deterministic script that read every missing file and acted as soon as all required inputs were present. The script still became trapped.

The harness was busy. The work was not moving.

That distinction should change how agent-driven products define progress. A model call, file read, summary, retry or green activity light shows motion. Progress requires a new durable state: a verified result, previously unseen evidence, a completed subgoal recorded outside the disposable context, or a specific blocker handed to someone who can resolve it.

## The recovery mechanism caused the failure

[Self-Induced Livelock in LLM Agent Harnesses](https://arxiv.org/abs/2612.29384), submitted on 17 December 2026 by Xin Xu, Yuxiang Liu, Yang Liu and Jiayu Lu, examines a narrow but important failure.

Agent harnesses compact long conversations so a model has room to continue. A summary replaces older messages. Instructions and memories may then be re-injected. The agent reads whatever the summary omitted. That read can cross the compaction threshold again, evicting a different prerequisite. A mechanism intended to preserve the run creates the next reason it cannot finish.

The team derived predictions from harness source code and calibrated request sizes. Predictions registered before testing new file counts or sizes matched 60 of 62 outcomes. At selected settings, they reproduced loops in six released open-source harnesses: pi, Hermes, opencode, Codex CLI, OpenClaw and the OpenHands agent SDK.

Four ran until the researchers’ timers expired. Two reached step or retry limits after oversized requests. The largest measured run was Hermes: 716 compactions, 3,583 reads, no write, no result and 132,051,919 prompt tokens.

This is measured evidence that those tested configurations admit the failure. It is not a claim that every run on those products loops, or that one harness is generally less reliable than another. At larger context settings, the scripted tasks completed.

## A limit can bound waste without proving progress

The researchers also built an external governor. It did not treat a completed reply or compaction as progress. It looked for previously unseen text from a new tool call or a write using a new combination of tool and arguments.

On held-out settings, the frozen governor stopped all 48 scripted loops and allowed all 48 controls to finish. It forwarded 86.8% to 99.8% fewer tokens on the loops than unguarded runs with the same time limit.

That result is encouraging, but the development runs reveal the design problem. The governor prematurely stopped four pi controls that compacted several times before completing. In a separate GPT-5-mini experiment, interrupted and successful work could look alike. The authors are explicit: lack of visible progress cannot establish that a run will never finish.

A reliable product therefore needs two separate decisions.

First, bound the waste. Stop paying after a declared number of compactions, tokens, retries or minutes without externally visible progress.

Second, preserve an honest verdict. “Livelock suspected” is different from “task failed,” “task completed” and “budget exceeded.” The trace must survive so a person or another agent can recover the work rather than restart the same cycle.

## The prevalence evidence is weaker than the reproduction

The paper also searched public issue trackers for 20 coding-agent harnesses. A language-model classifier kept 2,452 of 6,011 screened reports as loop-related. The reported rate rose from 34.6 to 88.3 per 10,000 issues between the first quarter of 2025 and the third quarter of 2026.

Treat that trend cautiously. A stratified audit found 85% precision under a broad definition and 61.7% under the strict requirement that a harness mechanism was clearly causal. User populations, reporting habits and repository volume changed. The guard comparisons were observational. The counts cannot estimate how often users experience a loop or how many loops existing guards prevent.

The controlled reproductions are the useful evidence. They show a causal failure at selected settings, predict its boundary and demonstrate one way to contain the cost. The issue corpus says where to investigate, not how common the problem is.

## Other products expose useful controls, not proof of movement

[AgentGrid’s current worker documentation](https://agentgrid.sh/docs/concepts/agents-and-workers) exposes duration and token counts for completed turns and makes persistent effort an explicit choice. Its 16 December release lets a long-running worker show when it is resting. These are useful operational signals. The public documentation does not claim that they detect context-compaction livelock or distinguish repeated activity from durable progress.

[Puffle’s automation documentation](https://puffle.ai/docs/automations) gives each scheduled occurrence a run-history entry, while its [chat controls](https://puffle.ai/docs/chat) let a person stop active work. Run history and a stop button are good foundations for human control. They still leave the product-level question: what evidence says the work moved before it stopped?

The point is not that these products missed an obvious feature. The paper shows why this feature is hard. Slow, legitimate work and livelock can share the same surface pattern. The category needs progress definitions tied to the environment, not a universal spinner detector.

## A small HeyStax experiment

HeyStax already has partial foundations in its public [shipped ledger](https://hulupeep.github.io/TabStax-Help/docs/shipped-ledger). The repo CLI can report tokens and cost at the end of a run. A large-file read guard tells listeners to use slices. A bounded per-card runner exists, although its promised token reduction has not yet been demonstrated. Current help also describes an over-budget routine receipt that raises a card without stopping the job.

Those controls manage size and visibility. They do not yet establish that a run is advancing.

Test one narrow story: as the owner of a scheduled role, when context compaction prevents the worker from holding all prerequisites together, I get a bounded stop with enough evidence to recover the work.

Build a synthetic repository with three prerequisite files sized around the compaction threshold. The required result must combine one fact from each file. Run a deterministic reader first, then one real model, against two configurations: one below and one above the predicted working-set boundary.

Freeze the acceptance criteria before running it.

**Control completion.** The feasible configuration completes and writes the correct result.

**Detection.** The trapped configuration is detected after a declared number of compaction epochs without a new durable result.

**Bounded waste.** The run stops inside an explicit token and time budget.

**Honest status.** Its verdict is “livelock suspected,” never “done.”

**Auditable evidence.** The bundle preserves the starting commit, file hashes and sizes, harness version and settings, reads, tool arguments, compaction events, token total, repeated-state fingerprint and stop decision.

**False-positive control.** A second control that legitimately repeats a read before finishing is not stopped.

The recovery run must begin from the preserved evidence, not from a fresh prompt that forgets the failure. Give it a larger feasible context or require it to write completed subgoals to a progress file. It passes only if the result is independently verified.

Do not turn this into a general anomaly-detection project. Promote the guard if it catches every synthetic trap, leaves both controls alone and materially reduces tokens without losing a successful outcome. Hold it if normal retries are stopped. Keep the token and time caps either way.

## What this means for HeyStax

A role marked “working” should mean only that a run is active. It should not imply that the mission advanced.

The next useful receipt needs three clocks: time since the run began, spend since it began and time since the last durable progress event. Every reset should point to evidence: a changed artifact, a newly verified criterion, new external information, a completed subgoal stored outside context, or a blocker with a named owner.

That makes the system more honest to both sides of a human–AI team. The agent gets a finite budget and a recoverable state. The person gets a truthful distinction between effort, progress and completion.

Sources checked 20 December 2026. The livelock study is a preprint submitted on 17 December. Its controlled tasks establish possibility at selected settings, not production incidence. AgentGrid, Puffle and HeyStax descriptions come from current official documentation and are not independent performance evaluations. The proposed HeyStax experiment has not yet been run.`,
};
