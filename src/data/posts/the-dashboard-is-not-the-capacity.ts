import type { BlogPost } from "../blog-types";

export const post: BlogPost = {
  slug: "the-dashboard-is-not-the-capacity",
  title: "The Dashboard Is Not the Capacity",
  seoTitle: "Parallel Coding Agents: Measure the Human Bottleneck",
  seoDescription: "Ten coding-agent sessions can preserve total output while reducing depth and control. Measure the human-agent system before adding more parallel work.",
  date: "2026-12-14",
  author: "Colm Byrne",
  kicker: "Human + AI Teams",
  excerpt: "More agents can keep the output counter moving while work gets thinner and the owner loses the thread. Capacity belongs to the human-agent system, not the fleet.",
  keywords: [
    "parallel coding agents",
    "human AI teams",
    "agent orchestration",
    "developer workload",
    "agent observability",
  ],
  faq: [
    {
      q: "How many coding agents can one person supervise?",
      a: "There is no general number. A new 24-person study found large individual differences, and different measures favored different session counts. Test the load with your own tasks, verification rules and interface.",
    },
    {
      q: "Does running more agents always increase output?",
      a: "No. In the UNAGI study, five and ten sessions produced nearly equal mean total points, while ten sessions had lower coverage, less depth per productive task and fewer completed tasks.",
    },
  ],
  content: `Ten coding agents are moving at once. The dashboard looks alive. Branches appear, tests run and the activity counter climbs.

The person supervising them is no longer writing most of the code. Their job is to notice which agent is stuck, which result deserves trust, which decision belongs to them and which finished-looking task is still shallow.

That creates a tempting mistake: counting active agents as capacity.

A new controlled study suggests the opposite. More parallel sessions can preserve the total score while work becomes less complete and the human loses track more often. **Capacity belongs to the whole human-agent system. The fleet size is only one input.**

## The study measured the supervisor as part of the system

[UNAGI: An Operational Framework for Measuring Developer Performance in Agentic Coding](https://arxiv.org/abs/2612.16094), submitted on 10 December 2026, studied 24 technology workers supervising coding agents.

Each participant worked through five nominally twelve-minute blocks with 1, 3, 4, 5 or 10 concurrent sessions. Progress counted only when acceptance tests passed; participants also rated demand, control and how often they lost track.

Five and ten sessions produced almost identical mean total points: 399.4 and 400.2. The work underneath differed. At ten, coverage fell from 80.0% to 53.8%, depth per productive task fell from 99.8 to 74.5 points, and mean completed tasks fell from 0.96 to 0.46. Lost-track ratings rose as concurrency increased and perceived control fell.

The authors do not offer an optimal count. The confidence interval around the five-versus-ten difference was wide. Participants completed only sixty minutes of short Python work; three sessions were always the warm-up, and every load used a different task bundle. The results are descriptive, not a causal estimate of what another session does.

## Keep an artifact ledger and an attention ledger

The study gives product teams a useful distinction. The artifact ledger asks what passed, what finished and how far each story progressed. The attention ledger asks what the owner had to inspect, reconstruct, decide or rescue.

One cannot substitute for the other. A busy founder can supervise research, sales follow-up, support and product work for an hour, then inherit a larger burden of unresolved judgment. The work moved. The organisation did not necessarily become easier to own.

This also explains why an attractive control room can mislead. Seeing every worker is valuable. Seeing ten workers does not reveal whether the owner can absorb ten review packets, whether the same three decisions block them all, or whether completed work is arriving faster than it can be trusted.

Measure verified progress, completion depth, owner interventions, reconstruction time and perceived control separately. Then test the interface and workflow that connect them.

## The current products solve different parts of supervision

[GitHub Copilot's agent-session documentation](https://docs.github.com/en/copilot/how-tos/github-copilot-app/agent-sessions) lets people run multiple isolated sessions in separate worktrees, each with its own branch, mode and model. Its [delegation guide](https://docs.github.com/en/copilot/concepts/agent-capabilities/choosing-and-delegating-agent-work/delegating-and-parallelizing-work-with-agents) adds an orchestrator that can divide work and run independent subagents in parallel. Isolation and decomposition reduce code conflicts. They do not by themselves establish how many resulting decisions one person can absorb.

[AgentGrid](https://agentgrid.sh/docs) makes parallel work spatial. Agents, terminals, browsers, source control and notes share one canvas; coordinators, leads and workers remain visible together. That directly attacks the terminal-tab version of losing track. The open question from UNAGI remains: does visibility improve completion depth and sustainable control on real work, or mainly make a larger fleet easier to watch?

[Puffle automations](https://puffle.ai/docs/automations) take another sensible route for work that should not demand continuous supervision. Saved actions run from a schedule, event or webhook, and results remain in run history. Moving suitable work out of the live attention loop can be more valuable than fitting another active pane on screen.

These are complementary strengths: isolated execution, spatial oversight and durable unattended history. None should be judged by concurrent-agent count alone.

## What this means for HeyStax

The current HeyStax Help source describes useful fleet mechanics, with important limits. The [frontier-swap page](https://github.com/Hulupeep/TabStax-Help/blob/main/topics/agents/swap-frontier-brain.md) says the repository CLI can list builders and move Claude builders to a new model one at a time. It checks the model first, avoids restarting a worker mid-card and restores a listener that does not return.

The [multi-worker routing page](https://github.com/Hulupeep/TabStax-Help/blob/main/topics/agents/several-workers-one-role.md) says a worker with a broken key, exhausted credit or repeated cross-card failures hands work back and sits out temporarily, leaving healthy workers to continue.

Both pages mark these areas partial. The commands run from the repository CLI and are absent from the old npm release. These controls protect execution capacity. They do not measure owner capacity.

HeyStax should add a human-side view of the same organisation. For each period, show verified completions, work still awaiting judgment, cards reopened after review, time from “needs you” to decision, and the number of distinct missions the owner had to reconstruct. A healthy fleet with a growing judgment queue is not healthy at the organisation level.

## Run a three-morning capacity ladder

Use three matched bundles of reversible stories, each with the same acceptance structure and independent checks. On three mornings, allow 3, 5 and 8 cards to run concurrently for forty-five minutes. Rotate the load order if the experiment is repeated.

Write the owner story as: “When I return to HeyStax, I can identify the work that needs judgment, resume it from evidence and close accepted stories without reconstructing every run.”

Keep five measures: verified milestones, fully accepted stories, owner interventions, minutes spent reconstructing context, and a one-to-ten control rating. Retain each card's starting commit, run receipt, check result, review decision and any handback.

The acceptance criterion is not that the largest fleet wins. Choose the highest load that does not reduce accepted-story depth, carry a judgment backlog into the next morning or materially increase reconstruction time. If three cards perform as well as eight, spend the saved attention on customers. If eight win without an attention debt, keep the evidence and raise the next test by one step.

The aim is not to discover how many agents can run. Modern systems can run plenty. The valuable number is how much verified work the organisation can absorb while the human remains able to choose, judge and change direction.

Sources checked 14 December 2026. UNAGI is a preprint and its concurrency results are descriptive for the tested task bundles, not a general capacity limit. Product comparisons describe documented capabilities, not independent performance tests. HeyStax's fleet commands are repository-CLI capabilities marked partial; the proposed capacity ladder has not been run.`,
};
