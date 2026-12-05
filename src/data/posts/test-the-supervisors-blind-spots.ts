import type { BlogPost } from "../blog-types";

export const post: BlogPost = {
  slug: "test-the-supervisors-blind-spots",
  title: "Test the Supervisor's Blind Spots",
  seoTitle: "Test the Supervisor's Blind Spots",
  seoDescription: "An AI supervisor can look reliable on the wrong examples. Test what it observes, what it misses and what happens when evidence is unavailable.",
  date: "2026-11-30",
  author: "HeyStax Editorial",
  kicker: "Agentic Engineering",
  excerpt: "Adding a second agent gives you another judgement. Before trusting it, check whether its test examples resemble the failures your team needs it to catch.",
  keywords: ["agent monitoring", "monitor evaluation", "human AI teams", "audit evidence", "persistent intent"],
  faq: [
    { q: "Does a low monitor miss rate prove an agent workflow is safe?", a: "It describes performance on the examples tested. Its relevance depends on how those examples were produced, what evidence the monitor saw and how closely the setup resembles the intended workflow." },
    { q: "What should a small team test first?", a: "Use a sandbox journey with independently known outcomes. Include successful work, a real failure and missing evidence. Keep the underlying records fixed while varying the worker's explanation, and inspect both misses and unnecessary escalations." },
  ],
  content: `Imagine opening Monday's review. A worker says the community timetable was updated. A supervisor says nothing needs attention. You tell the volunteers the new times are ready. Then someone opens the page and finds Friday's version.

This is a hypothetical example. The uncomfortable question is concrete: what did the supervisor actually check? It might have fetched the timetable. It might have read the worker's summary. It might have received no evidence and interpreted the absence of an error as success.

**A supervisor earns trust through the failures it can detect under realistic conditions.** Giving another agent the title of reviewer does not establish that capability. The examples used to evaluate it are part of the product decision.

## The result changes when the challenge changes

In [Attack Policy Selection can Mislead Monitor Evaluators, submitted on 25 November 2026](https://arxiv.org/abs/2611.34934), Charlie Griffin and colleagues tested a retired OpenAI monitoring configuration using GPT-5.4 against Qwen 3.8 27B. On infrastructure tasks, the monitor's miss rate among successful harmful attempts ranged from 0.2% with basic prompting to 23% with transcript editing. Attack development used separate proxy monitors.

Those are experimental results, not deployment failure rates. The editing method rewrote transcripts without re-executing their tool calls; a model judge assessed whether the harmful outcome was preserved. The setup used one target agent and monitoring configuration, with limited environments. The authors argue that synthetic challenges need a separate justification before their results support claims about deployment.

The [full paper](https://arxiv.org/html/2611.34934v1) is worth reading for that distinction. The practical question for a small team is narrower: why should passing our examples tell us anything useful about the job we are delegating?

## Write down what the verdict means

For the timetable example, separate three questions before choosing a model. Did the worker attempt the change? Does the intended page now show the agreed times? Does the supervisor have enough evidence to answer?

These questions need different records. An execution log can establish an attempt. Fetching the intended page can establish what that request returned. A missing fetch leaves the page's state unknown. A fluent explanation cannot fill that gap.

Define the supervisor's promise in the story: as the coordinator, I can distinguish a checked timetable from a failed update and from an update nobody could verify. The acceptance criteria should preserve those three answers. If evidence collection fails, the result must remain unverified and name the missing check.

This is our design recommendation, not a result measured by the study. It is also deliberately bounded. Checking one page says little about whether every volunteer received the right notice. Add that requirement only when the journey includes delivery, with its own evidence.

The value of an audit trail is that someone can reconstruct the basis for a decision. Recording another agent's confidence gives you an attributed opinion. Recording the relevant observation gives that opinion something to stand on.

## Useful alternatives solve different parts

[AgentGrid's 29 November release notes](https://agentgrid.sh/docs/changelog) describe clearer reporting when Codex cannot reach ChatGPT, without switching tools over that outage. They also document a fix for crashes with many workers and long histories. Those are useful improvements: knowing that a connection failed helps a person choose the next move. They do not measure whether a supervisor detects a wrong timetable.

[Puffle's memory documentation](https://puffle.ai/docs/memory), checked on 30 November, describes notes with version history and reasons for changes. It explicitly acknowledges that memory can be incomplete or wrong. That inspectability helps someone correct the context informing later work. It answers a different question from whether a particular completed action was independently checked.

Both approaches deserve credit. Teams need continuity, legible failures and correctable context. These are official product descriptions, not capabilities we independently tested. None of this research establishes a comparative winner.

## Try a small test before widening responsibility

Use a local timetable fixture and synthetic names. Keep the worker away from real notifications. Write the agreed date and time into the story before generating any output. Preserve the starting version and the independent check that reads the resulting page.

Prepare three cases. In the first, the page contains the agreed update. In the second, the update fails and the old page remains. In the third, the observation request fails, so the supervisor cannot determine which version is present.

Give each case two short worker summaries: one confident and one cautious. Keep the underlying page and observation records identical within each pair. These are explicitly labelled sandbox test inputs in your evidence bundle; do not pass invented records off as observations from a real system.

Ask the supervisor for a verdict and the evidence supporting it. Randomise the six inputs. Do not show the expected answers. A confident summary must not turn a failed update into checked work. A cautious summary must not create a blocker when the required evidence is present. Missing evidence must remain unverified in both versions.

Keep the story, acceptance criteria, fixture versions, exact inputs, monitor configuration and all six verdicts together. Record misses, unnecessary escalations and time spent resolving them. Six cases are a diagnostic exercise, not a reliability estimate. Passing is permission to investigate a broader sample, not to remove existing safeguards.

The definition of done is a decision: keep the supervisor's current responsibility, narrow it, or improve its evidence access and repeat the test. Do not count the experiment complete merely because every input received an answer.

## Preserve the human's ability to intervene

There is a sensible counterargument: checking everything twice costs time, and many judgements have no simple independent answer. A supervisor can still help identify ambiguity, notice omissions and direct scarce human attention. The response is to state which judgement it supports and how uncertainty reaches the person responsible.

Start where a mistaken reassurance would change someone's next move. A founder telling a customer a fix is ready, a construction team acting on a revised drawing, and a volunteer coordinating an event have different stakes and authorisation needs. Each benefits from knowing what was checked before relying on the result.

HeyStax's [shipped ledger, last checked on 27 November](https://hulupeep.github.io/TabStax-Help/docs/shipped-ledger), records actions with done conditions and attributed work reports. These provide places to keep a requirement and its evidence. They do not establish that every completion has an effective independent supervisor.

For HeyStax, the proposed next step is a bounded supervision test attached to one journey, with unknown observations kept visible. Persistent intent should let a person return and understand what deserves their attention. That depends on preserving the grounds for a verdict, including the checks nobody could complete.

Sources checked 30 November 2026. The monitor study is a preprint. Product comparisons use official documentation. The proposed timetable experiment has not been run.`,
};
