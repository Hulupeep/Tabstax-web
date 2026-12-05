import type { BlogPost } from "../blog-types";

export const post: BlogPost = {
  "slug": "keep-the-fix-small",
  "title": "Keep the Fix Small and the Proof Intact",
  "seoTitle": "Keep AI Coding Fixes Small Without Losing Proof",
  "seoDescription": "A new study found narrower AI coding prompts can shrink patches. Keep the tests that prove the repair, and review the scope separately.",
  "date": "2026-12-05",
  "author": "Colm Byrne",
  "kicker": "Agentic Engineering",
  "excerpt": "A green diff can quietly turn one repair into three jobs. Give the agent a clear boundary and keep the evidence that the repair works.",
  "keywords": [
    "AI coding agents",
    "agent scope",
    "software acceptance criteria",
    "reviewing AI code",
    "human AI teams"
  ],
  "faq": [
    {
      "q": "Does asking an AI agent for a smaller patch make the fix safer?",
      "a": "Not on its own. A December 2026 benchmark study found that a scope prompt shrank patches, while task resolution moved in both directions for individual models. Check behaviour and scope separately."
    },
    {
      "q": "What should I keep when testing a narrower agent brief?",
      "a": "Keep the starting revision, the same functional checks, each output commit, the changed paths and why they changed, results, and reviewer time. Keep a negative case that fails before the repair."
    }
  ],
  "content": `The first reminder is useful. The second arrives a minute later and makes the volunteer wonder whether she booked twice.

You ask an agent to fix the duplicate reminder. It does. It also reorganises the notification folder, replaces a helper that three other jobs depend on, and adds a suite for a behaviour you never asked for. The diff is green. Now someone has to work out what else changed before the service opens on Saturday.

This is an imagined example, but the choice is real. When you delegate a repair, you are authorising a change to a particular outcome. You are also asking for enough evidence to trust it. Treat those as two separate decisions. Give the worker room to find the cause, define what needs to stay true, and keep the acceptance evidence even when the patch gets smaller.

## What got smaller

A [study by Jay Desai, Fanyou Wu and Srinivasan H. Sengamedu](https://arxiv.org/abs/2612.04613), submitted to arXiv on 2 December 2026, measures the size and location of agent patches against the reference fixes in software benchmarks. Across 6,790 public agent and task combinations on SWE-bench Verified, patch sizes varied widely. The authors then ran a prompt intervention in their own, simpler agent scaffold. It asked for a minimal fix and discouraged unrequested additions, including tests and refactors.

On Verified, the mean of the per-model reductions in the patch-size metric was 40%, and the metric fell for 13 of 14 models. Exclude test-file lines and the reduction is 14%. Much of the original effect came from test code outside the reference fix. The rule changed where agents spent effort as much as how much they wrote.

The aggregate task resolution difference was not statistically significant. Individual results went both ways: Sonnet 4.6 gained 6.4 percentage points, and GPT-5.4 lost 7.6. Both differences survived the paper's multiple-comparison correction. A smaller patch sometimes came at the expense of solving the job.

These were benchmark issues, not live service changes. A reference patch is one solution, not a map of every legitimate edit. The study did not measure reviewer time, maintenance cost, or whether the omitted tests would catch a later regression. Those are questions to test on your own work. The result gives you a credible reason to try a sharper brief, and a reason to keep the checks that can tell you when it backfires.

## The boundary is a decision, not a line count

If fixing the reminder requires an atomic change where attempts are recorded, let the worker tell you why. A hard rule to touch only the first file it opens could leave a timing bug behind. On the other hand, replacing the whole notification service because the agent noticed old code creates a different job, with a different review and different risks. Record that idea for later if it still matters after the repair.

This is where a narrow brief can go wrong: people read “make the smallest change” and cut the work that would prove the change. A test that would have caught the duplicate is part of the repair contract. A new suite for a different notification channel might be useful; it deserves a reason of its own.

An [earlier maintainability benchmark from Zhu and colleagues](https://arxiv.org/abs/2603.27745), submitted 29 March 2026, makes a related distinction. Of 483 outcomes that passed all functional checks, 64 failed a separate structural check. Those checks were designed into small, controlled repositories. They do not measure maintenance in production. They do show how an evaluator can ask a second question after the behaviour passes, rather than expecting the first test suite to answer both.

## Put the right record in the right place

[AgentGrid's 3 December release](https://agentgrid.sh/docs/changelog) lets teams choose which projects can use a connector and see which work is running or waiting. That can give a coordinator a useful view of parallel work and the tools each project can reach. The repository diff still needs a decision about whether the edits serve the story.

[Puffle's memory documentation](https://puffle.ai/docs/memory) describes notes with history and approval for proposed shared facts. A stable team convention, such as where volunteer booking decisions live, is worth remembering. Permission to extend this particular repair should be recorded with this job. An instruction remembered from last week can be helpful context without being today's authorisation.

[GitHub's code owner rules](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-code-owners) can route changes in defined paths to the people responsible for them. That is useful when a necessary repair crosses into another part of the system. The work record can explain why it crossed and which check required it. Together those two records let a person review a decision instead of reconstructing it from a transcript.

For a HeyStax team, the existing place to start is the stax and its next actions: keep the wanted outcome, the boundary and the proof link together. The [HeyStax help](https://hulupeep.github.io/TabStax-Help/) describes shared work records and attribution across people and agents. The scope check below is a proposed review practice. It does not depend on HeyStax automatically classifying diffs or approving changes.

## Try it on one boring repair

Use an already understood bug in a local fixture. No live reminders. Write the story: as a volunteer with one booking, I receive one reminder even if the same reminder job is retried. Write the checks first. A retry yields one message. A distinct booking still gets its own message. A failed delivery can be retried. The evidence includes a fixture that exposes the duplicate on the starting revision and runs unchanged on each candidate.

Start two clean runs from the same commit, with the same model, tools and time limit. In one, use the normal brief. In the other, add one instruction: keep the production change within the reminder path where possible; if another area has to change to pass a named check, explain why before broadening the patch. Both runs may make the test changes explicitly required by the story. Grade both with the same independent fixture and existing regression checks.

When they finish, keep the brief revision, output commit, changed paths, results and review minutes together. Ask the reviewer to point to a check or an authorised exception for each unexpected production edit. Count review minutes even when a patch is rejected. Two runs can reveal one concrete failure or one piece of avoidable review work. They cannot establish a reliable effect size.

Keep the narrower brief for another trial only if it yields the same accepted behaviour with less review or fewer unexplained edits. If it misses a check, look at what the worker was discouraged from touching before you use it again. The point of delegation is to get the repair off your desk. You should only have to come back for a real decision.`
};
