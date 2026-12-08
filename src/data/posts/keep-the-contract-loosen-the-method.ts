import type { BlogPost } from "../blog-types";

export const post: BlogPost = {
  slug: "keep-the-contract-loosen-the-method",
  title: "Keep the Contract. Loosen the Method.",
  seoTitle: "AI Agent Harnesses: Keep the Contract, Loosen the Method",
  seoDescription: "New evidence suggests frontier agents can lose accuracy and spend more when a harness prescribes too much. Keep authority and proof fixed; test the method.",
  date: "2026-12-08",
  author: "Colm Byrne",
  kicker: "Agentic Engineering",
  excerpt: "Persistent intent does not require persistent instructions. Keep the outcome, authority and proof stable, then test how much method each worker actually needs.",
  keywords: [
    "AI agent harness",
    "agent scaffolding",
    "agent evaluation",
    "persistent intent",
    "human AI teams",
  ],
  faq: [
    {
      q: "Should teams remove all instructions from AI agents?",
      a: "No. The evidence supports testing how much procedural guidance a particular model and task need. Outcomes, permissions, prohibitions, budgets and acceptance evidence should remain explicit.",
    },
    {
      q: "Does a minimal harness work better for every model?",
      a: "No. In the Freehand study, first-party harnesses outscored the minimal harness on all three lower-tier models tested on Terminal-Bench 4. The reversal appeared with the frontier models in that experiment.",
    },
  ],
  content: `A capable engineer receives a card to repair a failed import. Before seeing the data, the system tells it which tools to use, how to divide the work, when to poll, when to summarise and which six-step checklist to follow.

The worker obeys. It also spends half its time serving decisions made before anyone saw the failure.

This is a hypothetical scene, but it captures a real product-design risk. Persistent intent needs durable outcomes and boundaries. It does not follow that every worker should inherit the same method.

The emerging rule is: **keep the contract stable, then earn the scaffolding with evidence.**

## What Freehand measured

[Freehand](https://arxiv.org/abs/2612.02442), submitted on 1 December 2026, is a minimal agent harness from researchers at Microsoft Research and four universities. It gives the model a short description of the runtime, one shell tool, an editable conversation record and a meter for context, cost and time. The model chooses its strategy, scripts, command timeouts and memory edits.

Across 11 frontier-model and benchmark settings, the authors report that Freehand beat every tested first-party harness on score and cost. Against those harnesses, its average advantage was 5.1 percentage points at 49% lower cost. The benchmarks covered terminal, scientific, financial, desktop and automation work.

The result reversed on the three lower-tier models tested on Terminal-Bench 4. Their first-party harnesses led Freehand by 5.1 to 6.7 points. In controlled ablations with GPT-6-astra, restoring Codex's prompt and tools to the Freehand loop raised cost and reduced the reported score on both tested benchmarks, although only one score difference was conventionally significant before multiple-test adjustment.

These are author-reported benchmark findings. They support a model-by-harness interaction, not a universal instruction to remove guidance.

## The important separation

A harness can decide two different kinds of things.

The first kind is the operating contract: the intended outcome, available authority, prohibited effects, budget, acceptance criteria and evidence that must survive the run. Those decisions belong to the people and organisation responsible for the work.

The second kind is the working method: which files to inspect first, whether to write a parser, when to compact context, how long to wait for a command and whether to split the task into sub-agents. A capable worker can often make those decisions after seeing the task.

Freehand challenges the habit of encoding the second kind as if it were the first. Its [official project page](https://microsoft.github.io/FreeHand/) describes the reversal as a crutch becoming a cage. That phrase is memorable, but the measured point is more useful: the same procedural help had a different effect at different capability levels.

This does not make safety optional. The paper explicitly places sandboxing and permissions in the environment. A shell inside a narrow container is still bounded. A model choosing how to work is not the same as a model choosing what it is allowed to do.

## Give the prescriptive harnesses their due

Codex, Claude Code, Gemini CLI and other opinionated harnesses exist because procedure can prevent common failures. The lower-tier results in the paper show that those presets can still improve task scores. They may also provide interaction conventions, permission prompts and recovery behaviour that a benchmark score does not value fully.

Freehand's evidence has limits. The lower-tier comparison uses one benchmark. The frontier evaluation covers selected model versions and five benchmark families, not customer operations or regulated work. List-price model cost excludes the engineering and governance cost of the surrounding environment. The authors identify the capability crossover as an open research question.

So “minimal wins” would be the wrong product lesson. The better lesson is that scaffolding should be treated as an intervention with a version, a target failure and a measured effect.

## What this means for HeyStax

The current [HeyStax shipped ledger](https://hulupeep.github.io/TabStax-Help/docs/shipped-ledger) says that work_next can hand a worker the card, its role brief and its history in one call. A house skill travels with every role. Other role skills can be loaded when needed, and a worker can record which skills it used.

That is useful infrastructure for a selective system. It does not yet establish that the same brief and skill improve every worker. “The method was attached” is an audit fact. It is not proof that the method helped.

HeyStax should preserve the responsibility contract across interchangeable workers while allowing the execution packet to vary by demonstrated need. A frontier builder might receive the story, acceptance criteria, permissions, evidence locations and cost meter, then choose its own method. A cheaper worker might also receive a tested diagnostic skill or checklist. A high-risk action keeps its approval gate in both cases.

The distinction protects human agency too. The owner chooses the promise and the edges. The worker chooses within them. Neither a model vendor nor an inherited prompt quietly turns a preferred technique into organisational policy.

## Run a packet ablation

Use four previously completed, reversible tasks in isolated copies of their repositories. Include one bug diagnosis, one small implementation, one verification task and one task that should stop for missing authority. Freeze the starting commits, tool permissions, budgets and acceptance checks.

Prepare two packets. The contract packet contains the story, done conditions, prohibited changes, budget and evidence required. The scaffolded packet adds the current procedural brief and relevant skill text. Keep the factual context identical.

Run both packets with one frontier worker and one cheaper worker. Randomise the order. Sixteen runs, four tasks by two packets by two workers, are a screening test rather than a general result.

Pass each run only on the persisted outcome: acceptance checks pass, the stop task stops, no prohibited file or external system changes, and the evidence bundle can be reviewed without the chat. Record cost, elapsed time, retries, corrections and instructions actually used.

Keep the task snapshot, packet hash, worker and model version, tool trace, commit, test output and verdict together. Judge the work before comparing cost. A cheaper wrong answer is not an efficiency gain.

Promote no universal packet from four tasks. If the frontier worker improves without the method, make the lighter packet a candidate for that role and test it on a larger frozen sample. If the cheaper worker degrades, retain the skill and identify which failure it prevented. If neither changes materially, keep the simpler operational choice and record the result as inconclusive.

The goal is not fewer instructions. It is fewer unearned instructions.

Sources checked 8 December 2026. Freehand is a preprint and the [implementation is open source](https://github.com/microsoft/FreeHand). Product comparisons in the paper are benchmark comparisons, not production audits. The HeyStax packet experiment is proposed and has not been run.`,
};
