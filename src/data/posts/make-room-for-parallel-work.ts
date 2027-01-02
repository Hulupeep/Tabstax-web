import type { BlogPost } from "../blog-types";

export const post: BlogPost = {
  slug: "make-room-for-parallel-work",
  title: "Make Room for Parallel Work",
  seoTitle: "AI Agent Teams: Make Room for Parallel Work",
  seoDescription: "Adding an AI worker only helps if it can make progress on its own. A coding study suggests testing how you divide the work before increasing the team size.",
  date: "2027-01-02",
  author: "HeyStax Editorial",
  kicker: "Agentic Engineering",
  excerpt: "When two agents keep waiting on the same thing, the next useful job may be changing how the work is divided.",
  keywords: ["AI agent teams", "parallel work", "agent collaboration", "workflow organization", "human agency"],
  faq: [
    { q: "When should an AI team add a worker?", a: "When there is a bounded piece of work the new worker can advance independently, with clear inputs, outputs and an owner who can check the result." },
    { q: "What should a stable role keep when the working team changes?", a: "Keep the outcome, acceptance criteria, spending and access limits, and ownership of the final result. Let temporary assignments change within those boundaries." },
  ],
  content: `Two assistants are helping a community theatre put out its programme. One is checking performance times, the other is preparing the listings. Both keep waiting for the same producer. The schedule, room bookings and copy are in one working document, and neither assistant knows which dates are safe to use. A third assistant would have the same question.

The useful extra job might be fifteen minutes of the producer’s time: mark the confirmed dates in a small table, name who can change them and agree what happens to a disputed date. Now someone can draft the Friday listing while someone else checks Saturday’s access information. The producer still owns the programme. Fewer decisions have to pass through the producer while the work is in motion.

That theatre is imagined, but the idea is worth testing: **before adding people or agents, make a piece of the work possible to do independently.**

## The worker who changed what could be delegated

In [a preprint submitted on 21 December 2026](https://arxiv.org/abs/2612.34628), Xinglang Zhang and colleagues describe Self-Managing Agent Teams, or SMAT. Workers can recruit peers, pause, resume or retire, and update a shared board. In one run on an FFmpeg reconstruction task, a worker identified an integration bottleneck and created a plugin interface. Current and later workers could build pieces against that interface, opening a way to contribute in parallel. The paper’s [project page](https://delicatenorman.github.io/SMAT/) also shows how recruiting and coordination were distributed during another run.

On five difficult ProgramBench reconstruction tasks, the authors report an average advantage of 8.9 percentage points over a fixed 32-agent Agensh configuration, with 43 per cent lower model cost. That is a comparison between particular systems on selected tasks. Team organisation, shared context and other parts of the setup differ. The aggregate result cannot tell us how much the interface change contributed, and a trace shows what happened in that run rather than what will happen elsewhere. It also does not price the human work of reviewing an agent team in production.

The example matters because the useful action was neither better prompting nor a more industrious manager. Someone made it possible for work to happen without waiting for one person or one contested file. That can matter even if a single helper is all you can afford.

## Keep the responsibility while changing the assignment

A founder does not need to turn every piece of work into a permanent job. A temporary assignment can read a set of confirmed dates, check one exception or return a draft in a form someone else can use. The responsibility is longer-lived. Someone answers for the published programme, knows what counts as correct and decides what should happen when an unconfirmed act asks to be moved.

The [AgentGrid worker docs](https://agentgrid.sh/docs/concepts/agents-and-workers) describe a lead that starts workers with bounded tasks, with workers and their transcripts visible to the operator. A lead is useful when someone has to choose among competing changes or watch a shared budget. SMAT studies what happens when workers can also reorganise around a problem they see. It does not show that everyone should be able to allocate spend, grant access or make external commitments.

A predictable sequence can be simpler still. [Temporal documents](https://docs.temporal.io/workflow-definition) how a workflow definition uses event history to replay decisions without rerunning Activities that already completed. For a known sequence with expensive exceptions, decide the handoffs in advance and use a durable execution system. For new work where the split is unknown, give workers a way to propose a better boundary. Keep the final approval where it belongs. One team can use both approaches.

In [Hire Roles, Not Bots](/blog/hire-roles-not-bots), we described why the job and its work need to survive a change of worker. There is a second question: which parts of the job need to exist for only an afternoon? HeyStax’s documented goals, next actions and records give you a place to hold the enduring responsibility and record a temporary assignment. The ability for workers to redesign and staff their own team is an experiment here, not a shipped feature.

## Change one boundary and compare the result

Choose a task two agents have touched before, with a specific place they waited for each other. Use a copy of the inputs and one acceptance check. In the first pass, have the existing lead split the work as usual. In the second, spend the first fifteen minutes creating a boundary: a small fixture, a set of approved facts, or a file with defined inputs and expected output. Give one helper a piece it can finish and check without waiting on the rest.

Keep the model, time cap and access rules the same. Count time spent defining the boundary as part of the run. Record acceptance results, collisions or rework, and how many times the owner had to reconstruct context or decide what to do. Save the two briefs and the resulting artefacts in the same stax. A single trial will teach you about that workflow; it will not establish a universal staffing rule.

Give the helper an end condition too. Once the draft and its source checks are returned, close the assignment. If it needs continuing access or someone has to keep interpreting the handoff, count that maintenance before calling the division a success.

If the setup took longer than the wait it removed, keep the simpler route. If it made one recurring piece of work independently checkable, reuse the boundary before extending the team.

Sources checked 2 January 2027. The theatre example is hypothetical, and the proposed comparison has not been run.`,
};
