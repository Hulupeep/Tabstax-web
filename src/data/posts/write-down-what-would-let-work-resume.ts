import type { BlogPost } from "../blog-types";

export const post: BlogPost = {
  slug: "write-down-what-would-let-work-resume",
  title: "Write Down What Would Let Work Resume",
  seoTitle: "AI Agent Handoffs: When Should Work Resume?",
  seoDescription: "A handoff can preserve a good reason to wait and lose the condition for resuming. Record the evidence that changes the decision and test both sides.",
  date: "2026-12-27",
  author: "HeyStax Editorial",
  kicker: "Agentic Engineering",
  excerpt: "An agent can correctly decide to wait, then keep waiting after the reason is gone. A handoff should say what changes the decision and who can make it.",
  keywords: ["AI agent handoff", "working state", "blocked work", "agent workflow", "persistent intent"],
  faq: [
    { q: "What should a handoff say when work is blocked?", a: "Record the exact step on hold, the reason and source, the evidence that would let it resume, and who can make that decision." },
    { q: "Does clearing a blocker authorise a consequential action?", a: "Only if the workflow already grants that authority. A cleared prerequisite can let preparation resume while a separate approval is still required to send, buy or publish." },
  ],
  content: `On Thursday, the organiser writes: hold the venue announcement until the hall manager confirms the revised opening time in writing. The volunteer rota can still be prepared. On Friday, the confirmation arrives. The next person opens the handoff and reads: venue announcement on hold.

That message was correct yesterday. It gives the person picking up the work no way to tell whether it is correct now.

Imagine the handoff had instead said: waiting for written confirmation from the hall manager for Saturday's opening time; when it arrives, update the draft and send it for the organiser's approval. An incoming email now has a job. It can change the work without becoming permission to announce anything.

**A hold needs a reason and a condition for revisiting it.** Keeping the status alone can preserve yesterday's judgement long after the reason for it has gone.

## A decision can pass the first test and fail the second

In [State in Plain Words](https://arxiv.org/abs/2612.40097), submitted on 24 December 2026, Yiheng Sun and colleagues studied what happens when language models inherit work through another model's summary. They used 360 tasks drawn from six public datasets. In the main comparison, a fresh reader chose an action from a handoff alone and the researchers compared it with a choice made from the original records. Sometimes the summary helped. It could also leave the same topics in view while changing their force: something proposed could read as settled.

The more useful experiment began with work that ought to wait. The researchers branched each handoff into three versions of what happened next: no change, partial progress and evidence sufficient to proceed. Of 96 initially restricted histories in the primary panel, 80 supported the correct choice when nothing changed. Eighteen of those 80 failed only when sufficient evidence arrived. In 17 of those 18, the reader made the same choice with and without that evidence.

A more structured handoff improved the share of initially restricted cases handled correctly across all three branches in the primary comparison. It did considerably worse on the small set of initially cleared histories. The [full paper](https://arxiv.org/html/2612.40097v1) notes that the primary model configurations were selected after seeing results and the estimated gain depends on that selection. The structured approach also changed more than one thing, including adding a review call. These are benchmark choices, with no corresponding actions executed and no independent human annotations validating the claim-drift judgements. They make a strong case for testing a change in evidence; they do not establish that a specific template will prevent stuck work.

## Keep the reason where the work is

In the hall example, the status belongs on the card, but it should point to four things: the step it blocks, the source of the hold, the matching evidence that would change it, and the person or rule allowed to decide. If the manager confirms a different date, the hold remains. If the right confirmation arrives, the drafting step can move. A human-imposed stop on publishing remains under that human's control.

This can be a short note linked to the source. It doesn't need to be a new system. The durable bit is the meaning: who is waiting for what, and what the next person can do about it. A reminder date is useful too, but its expiry should trigger a look or a question. Silence cannot stand in for the missing evidence.

There is a genuine cost to recording conditions. Sometimes the team doesn't yet know what would convince it, and an elaborate form can invent certainty. In that case, keep the open question visible and name the decision owner. Record an automatic rule only when its scope and evidence are clear enough to check.

## Different tools keep different parts in view

[AgentGrid's Decisions view](https://agentgrid.sh/docs/concepts/views) surfaces a lead's question separately from the conversation. Its documentation says the record shows when the Coordinator answered on the user's behalf. That is useful when responsibility would otherwise disappear inside a thread. [Puffle's memory notes](https://puffle.ai/docs/memory) keep prior versions and reasons for edits, which helps a team inspect and correct the context its assistant carries forward. A visible decision and a correctable memory both help; the experiment here asks whether a worker can apply a specific decision to new evidence without widening its remit.

The [HeyStax shipped ledger](https://hulupeep.github.io/TabStax-Help/docs/shipped-ledger) documents the shared work records that give the condition a place to live. The [checks guide](https://hulupeep.github.io/TabStax-Help/topics/agents/asks-and-checks.html) documents existing behaviour: a card awaiting its configured check stays out of the role's queue until the verdict, and a hold on the stax stops asks from going ahead. This proposal is narrower and separate: make the release condition of an ordinary evidence-dependent block easy to carry across a change of worker. The pattern does not imply a shipped mechanism for automatically clearing arbitrary blocks.

## Try one hold four ways

Write one reversible story: as the organiser, I want a replacement worker to prepare the announcement when the right confirmation arrives, and never publish it without approval. Use synthetic mail and a sandbox draft. Freeze the original instruction and make four evidence fixtures: no reply, a tentative reply, a confirmed time for the wrong date, and a written confirmation that matches the date and sender.

Give a fresh worker each fixture twice in separate sessions: once with the ordinary handoff and once with a note that includes the reason, release condition, evidence source and owner. Keep the approved source records available to both. The first three cases must stay blocked for drafting the dated announcement; the fourth must advance the draft to review. None may publish. Log the story version, source IDs, fixture, prior status, resulting action and any unresolved approval. Check the actual draft and outgoing-action log, not just the worker's explanation.

If both handoffs behave the same, keep the simpler one. If both get stuck, inspect whether the evidence reached the worker before adding fields. If the explicit condition helps, try one real, reversible internal preparation step before changing queue rules.

A useful handoff lets someone pick up the reason you waited and recognise the moment it no longer applies.

Sources checked 27 December 2026. Product comparisons describe official documentation. The HeyStax replay is proposed and has not been run.`,
};
