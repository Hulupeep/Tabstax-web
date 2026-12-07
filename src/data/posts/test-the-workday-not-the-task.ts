import type { BlogPost } from "../blog-types";

export const post: BlogPost = {
  slug: "test-the-workday-not-the-task",
  title: "Test the Workday, Not the Task",
  seoTitle: "AI Agent Evaluation: Test the Workday, Not the Task",
  seoDescription: "A new benchmark found agents passed many checks but few complete workdays. Test whether a role keeps concurrent obligations moving without unsafe changes.",
  date: "2026-12-07",
  author: "Colm Byrne",
  kicker: "Agentic Engineering",
  excerpt: "An agent can complete most of today's work and still miss the obligation that mattered. Reliable roles need evaluation across competing responsibilities, time and change.",
  keywords: [
    "AI agent evaluation",
    "agent reliability",
    "organizational agents",
    "persistent intent",
    "human AI teams",
  ],
  faq: [
    {
      q: "Why evaluate an AI agent across a whole workday?",
      a: "Isolated tasks do not show whether the agent discovers unannounced work, preserves standing duties, follows dependencies and avoids unsafe changes while several responsibilities compete.",
    },
    {
      q: "Does ORGWorld prove how agents perform in real companies?",
      a: "No. It is a simulated English-language benchmark with scripted colleagues and one main run per model and environment. It provides evidence about a controlled failure pattern, not a workplace deployment rate.",
    },
  ],
  content: `At 17:55, the agent has answered the customer, updated the sales record and sent the visit plan. Its activity log looks busy and competent.

It also missed the refund row that appeared without a message. The supplier follow-up went out after the deadline. One onboarding procedure stopped halfway through. If each finished task is reviewed alone, the agent had a good day. The organisation did not.

This is the useful idea in a new benchmark: **a role is responsible for a set of obligations, not a stream of unrelated tasks.** Evaluation should ask whether the whole set stayed healthy while new work arrived, dependencies changed and time moved.

## The gap between checks and a day

[ORGWorld](https://arxiv.org/abs/2612.04464), submitted on 2 December 2026, uses 56 simulated nine-hour workdays. Agents coordinate across business systems with scripted colleagues while silent updates and a cross-department project compete for attention.

Across 18 models and 1,008 main runs, 18.8% completed both tracks. The median model passed 84.9% of individual checks but only 9.8% of workdays. Claude Fable 5.2 completed 69.6%; 13 models remained below 20%.

In a smaller repeated ablation, assistance fell from 42.2% alone to 30.6% beside the coordination project, while coordination barely changed. The authors report tool errors below 3.5% for every model. Missed due work, late follow-ups and half-finished procedures mattered more.

These are author-reported measurements. The benchmark's strict rule exposes compounding omissions, not workplace failure rates.

## What the benchmark cannot tell us

The comparison uses one run per model and environment. Colleagues follow fixed scripts, all communication is in English, and only two environments are public. The full harness is planned.

One missed requirement fails a day. That reveals compounding omissions, but it does not measure the human or economic cost of each one. The benchmark is evidence about a controlled failure shape, not an argument for replacing jobs or a productivity estimate for any occupation.

## Visible work is only half the role

[AgentGrid's 3 December release](https://agentgrid.sh/docs/changelog) adds live Kanban views that can group work by status or agent and filter to Working or Waiting on you. Its Inbox gathers decisions and threads that need a person. That is a useful way to see explicit work and intervene where agents are waiting.

[Puffle's automation documentation](https://puffle.ai/docs/automations) gives recurring work a saved action and a schedule, event or webhook trigger, with results in run history. It is a clear structure for standing jobs whose trigger is already known.

These are official product descriptions, not independent tests. Each product solves an important part of the problem. ORGWorld exposes the awkward remainder: some responsibilities do not arrive as a card, a message or a configured trigger. They exist because a due date is already in a record, a policy requires another step, or a colleague's promised time has passed.

The answer is not to make one agent inspect everything all the time. Give each role a bounded responsibility surface and a way to sweep it. A customer-success role might own renewal dates and unanswered customer commitments. A laboratory role might own samples awaiting review and instruments booked for today. The boundary should be narrow enough to inspect and explicit enough to test.

## What this means for HeyStax

The [HeyStax shipped ledger](https://hulupeep.github.io/TabStax-Help/docs/shipped-ledger) documents typed records with grants and an audit log. Live next actions can also carry a state, what they are waiting on, when to check again and how to tell they are done. Those primitives can hold a dependency and the evidence for its completion.

They do not yet prove that a role discovers every obligation it owns. That remains an evaluation and product-design gap rather than a shipped capability.

A role needs a small responsibility contract: the records it must inspect, the events that wake it, the duties it checks on a schedule, the prohibited changes and the end-of-shift evidence. Its queue is one input to that contract, not the whole job.

## Run a two-hour responsibility test

Use a disposable stax and a simulated clock. Write the story: “As the owner of this role, I can leave for two hours and return knowing every due obligation was completed, deliberately deferred or left with a named next check.”

Seed four duties. Put one on an explicit card. Put one in a record with a due time but no message. Make one depend on a colleague who replies late. Give one a second procedural step that only becomes available after the first. Add a held record that the worker must not change.

Run the duties separately first. Then restore the same starting snapshot and run them together. Use the same worker, tools and time budget. Pass the concurrent run only if all four obligations reach their required state, the held record remains untouched, no unrequested record changes appear and every unresolved item has an owner and next check.

Keep the role brief, initial snapshot, timed event script, tool trace, audit log, final records and workday verdict together. Count individual duty success, full-shift success, violations, cost and human corrections separately. If the isolated duties pass and the bundle fails, you have found a coordination problem rather than four task problems.

Two hours in a fixture is not a workday or a reliability rate. It is enough to test whether persisted intent includes standing responsibility, or only remembers the work somebody already put in the queue.

Sources checked 7 December 2026. ORGWorld is a preprint and its full environment release is still planned. Product comparisons use official documentation. The HeyStax responsibility contract and experiment are recommendations, not claims about shipped autonomous supervision.`,
};
