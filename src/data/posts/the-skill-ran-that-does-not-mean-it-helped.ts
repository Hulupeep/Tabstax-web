import type { BlogPost } from "../blog-types";

export const post: BlogPost = {
  slug: "the-skill-ran-that-does-not-mean-it-helped",
  title: "The Skill Ran. That Does Not Mean It Helped.",
  seoTitle: "Agent Skill Usage Is Not Evidence of Value",
  seoDescription:
    "A skill-use receipt proves routing, not value. Promote agent skills only when representative work shows better verified outcomes without hidden regressions.",
  date: "2026-12-18",
  author: "Colm Byrne",
  kicker: "Agentic Engineering",
  excerpt:
    "A skill-use receipt proves routing. It does not prove the work improved. New evidence shows why agent teams must test requirement coverage, regressions and cost before promoting a skill.",
  keywords: [
    "agent skill evaluation",
    "coding agent reliability",
    "AI agent auditability",
    "acceptance criteria",
    "human AI teams",
  ],
  faq: [
    {
      q: "Does recording that an agent used a skill prove the skill worked?",
      a: "No. It proves that the skill was available or invoked. Value needs separate evidence that the resulting work satisfied its requirements, preserved protected behaviour and justified its cost.",
    },
    {
      q: "What should a team record when testing an agent skill?",
      a: "Keep the story and acceptance criteria, skill version, model and harness, starting and result commits, requirement-to-check map, independent test output, tool trace, cost, rescued cases, broken cases and the promotion decision.",
    },
  ],
  content: `The agent followed the library. It ran a failing test before editing in 92% of sessions. Resolution improved by 0.6 percentage points.

That result, from a [preprint submitted on 16 December 2026](https://arxiv.org/abs/2612.26833), is a useful warning for anyone building an agent-driven product. A visible change in behaviour can look like progress while the customer outcome barely moves.

A skill-use receipt proves that an instruction reached the work. It does not prove that the instruction helped.

The practical standard is stricter. A skill should pass three gates: the agent reached it, followed it and verified the result against the full set of requirements. Only the third gate can earn promotion.

## The behaviour changed more often than the outcome

Jiarui Zhang and co-authors evaluated three skill libraries across three coding models, two agent harnesses and three benchmarks. That produced 54 settings. The libraries changed at least 5% of task outcomes in every setting, with a median change rate of 20%.

Yet only 9 of the 54 settings produced a statistically significant improvement in resolution rate. All nine were on SWE-bench Verified. Estimated input-token use rose between 1.1 and 2.9 times, depending on the library.

This is measured evidence from the study, not a universal failure rate for skills. It shows that skills can alter what agents do without reliably improving whether they finish the task.

The researchers separate the problem into routing, adherence and scope. Routing asks whether the agent reached the relevant skill. Adherence asks whether it followed the workflow. Scope asks whether that workflow covered the requirements that determined success.

The distinction matters because the first two can become excellent-looking proxy metrics. In one setting, requiring a failing test before the edit increased adherence from below 9% to 92%. The corresponding resolution improvement was 0.6 points. The agent performed the ritual. The work did not measurably improve.

## Scope was the useful intervention

The paper also tested modifications rather than stopping at the aggregate result.

Improving routing raised skill invocation from 22% to 80% and adherence from 32% to 86%. Resolution increased by another 1.8 points over the control, but the result was not statistically significant. A separate adherence intervention raised adherence from 73% to 81.8% while resolution fell by 0.4 points against the original skill, also not significant.

The strongest intervention changed scope. The revised skill required the agent to track requirements through verification instead of treating one test as proof. On SWE-bench Pro it improved resolution by 11.3 points over the original skill and 9.2 points over the no-skill baseline. The improvement over the original skill was statistically significant.

That result came with a warning label. The scope intervention rescued 60 tasks and broke 28 compared with the original skill. Sessions ran longer, and some agents waited for approval that the task did not require. On Terminal-bench, four sessions stalled this way.

So even the best intervention in the paper was not a safe global upgrade. It created a better distribution of outcomes in the tested setting, with visible regressions and extra cost.

The study is a preprint, and its limits are material. It used three libraries, three models, two harnesses and selected coding benchmarks. Each task-setting pair ran once, so model variability remains. Routing, adherence and scope are proxy measurements. Every configuration in which all three conditions were strong occurred on SWE-bench Verified, which confounds the diagnostic pattern with the benchmark. The authors also note possible benchmark contamination. This is strong enough to change a test plan, not to establish a universal law.

## What other products get right

[Puffle's instructions and skills documentation](https://puffle.ai/docs/instructions-and-skills) tells teams to give a skill a clear trigger, ordered steps and an expected output, then check it on a small example and refine unclear steps. That is a sensible authoring loop. Its public documentation does not report comparative outcome measurements.

[AgentGrid exposes personal and project skills](https://agentgrid.sh/docs/concepts/agents-and-workers) alongside built-in workflows for shipping, tickets, worktrees and reviews. Its [16 December changelog](https://agentgrid.sh/docs/changelog) also says scheduled factory reflections now ask for a concrete example behind each proposed improvement. That makes operating advice easier to inspect. The documentation does not show that a listed skill improves task resolution.

These are useful parts of the system. Puffle makes the procedure explicit. AgentGrid makes skills available across agent work and asks for evidence behind reflection. The missing layer for the whole category is a promotion decision tied to independently checked outcomes.

We [previously argued that a skill must preserve the whole journey](/blog/skills-must-pass-the-journey). The new evidence sharpens that idea. The failure can occur before the journey test: teams may celebrate invocation and compliance because those are easy to count. The customer only benefits if the completed work satisfies the contract.

## A small promotion test for HeyStax

Use a synthetic scheduling service so the experiment contains no customer data. Write one story: as an authorised roster manager, I can copy a week of shifts without creating work on days when the service is closed.

Freeze four acceptance criteria before any agent runs. Normal shifts copy correctly. Public holidays are skipped. Service closures are skipped. An explicit per-day override works for an authorised manager and is refused for an unauthorised user.

Compare the current skill with a candidate scope-tracking skill. Keep the starter repository, model, harness and budget constant. Run four representative tasks twice with each skill, in random order. Sixteen runs are a screening test, not proof that the result will generalise.

Instrument the three gates separately.

**Reached.** Did the agent actually load the intended skill version?

**Followed.** Did it enumerate the requirements before editing and use them during the work?

**Verified.** Is every criterion linked to an independent check that passed on the resulting commit?

Judge the result before the process metrics. Record which cases the candidate rescued, which cases it broke, tokens, tool calls, elapsed time and human interventions. A candidate that improves three positive cases but permits one unauthorised override should not be promoted.

Keep one evidence bundle per run: story, acceptance criteria, skill version or hash, model and harness, starting and result commits, requirement-to-check map, independent test output, tool trace, cost and verdict. Preserve failed runs. They reveal where a method stops being safe.

The stop rule is simple. Hold or reject the candidate if a protected negative case regresses, if verified outcomes do not improve, or if the extra cost outweighs the observed gain. One successful run is a reason to repeat, not a reason to promote.

## What this means for HeyStax

HeyStax already has useful foundations. Its public [shipped ledger](https://hulupeep.github.io/TabStax-Help/docs/shipped-ledger) records versioned skills in the user's library, carries skills through roles and lets a work report record which skills were used. That creates attribution: a reviewer can see which method was attached to the work.

The ledger does not claim that skill usage improves outcomes. The next product move should preserve that honesty and add a promotion record rather than a popularity score.

A candidate skill needs an incumbent version, representative stories, acceptance criteria, requirement-level checks, rescued and broken cases, cost and an accountable verdict: promote, hold or reject. The evidence should remain inspectable after the agent session ends.

That turns a skill library from a shelf of plausible instructions into a body of tested operating knowledge. It also protects human agency. People can see why a method earned authority, where it failed and when to stop using it.

Sources checked 18 December 2026. The coding-agent study is a preprint submitted on 16 December. Puffle and AgentGrid descriptions come from current official documentation and are not independent performance evaluations. The proposed HeyStax experiment has not yet been run.`,
};
