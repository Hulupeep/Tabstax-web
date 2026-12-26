import type { BlogPost } from "../blog-types";

export const post: BlogPost = {
  slug: "save-a-review-slot-for-the-quiet-failures",
  title: "Save a Review Slot for the Quiet Failures",
  seoTitle: "AI Agent Audits Need Room for Quiet Failures",
  seoDescription: "A new study shows how ranking AI agent alerts can hide whole classes of error. Test a small random review sample alongside your priority queue.",
  date: "2026-12-26",
  author: "HeyStax Editorial",
  kicker: "Agentic Engineering",
  excerpt: "Your ten reviews can all be useful and still leave a kind of failure untouched. Keep a little review time for work the monitor thinks is fine.",
  keywords: ["AI agent audit sampling", "agent oversight", "human review", "audit coverage", "agent reliability"],
  faq: [
    { q: "Why audit an agent run with a low suspicion score?", a: "A low score may reflect missing information or a blind spot. A random sample from outside the priority queue lets reviewers check work the monitor would otherwise never surface." },
    { q: "Should random audits replace mandatory checks?", a: "No. Keep hard checks and approvals for consequential actions. Compare sampling policies only for the discretionary review time left over." },
  ],
  content: `Imagine you have ten minutes to review the work an agent team left overnight. You open the ten cards with the loudest warnings. You catch several real errors. The review feels like time well spent.

One quiet card never makes the list. The agent drafted a supplier comparison that looks sensible, but it treated your spending ceiling as a preference. The supervisor saw the same softened instruction. It had little reason to raise an alarm. The ceiling itself was still written on the original card.

There are two decisions here: what the monitor can see, and which work a person gets to inspect. **If a suspicion score decides every review slot, a monitor's blind spot becomes a gap in the team's evidence.** A better monitor can help. So can reserving some of the review budget for work it would have passed over.

## What the study found

In [Audit Starvation](https://arxiv.org/abs/2612.41276), submitted on 24 December 2026, Aymen Fakhreddine tested how a fixed audit budget was spent across 10,800 labelled decisions. Two small open models chose hotels, restaurants and meeting rooms in three synthetic environments. One monitor scored the choice against the instruction it could see; another measured how much the worker's choices varied across repeated answers. A deterministic check evaluated the choice against the original requirements.

A ranking built from both monitors caught violations where an exact requirement had been blurred less often than uniform random auditing did, across the budgets tested in the pooled experiments. At a 10% review budget in the restaurant environment, the ranking caught 1.9% of the least detected violation type. Uniform sampling would catch 10% of each type in expectation. Giving the judge the original requirement raised the restaurant ranking's worst-type recall to 12.6%. In the multi-step errands environment, the same repair improved detection of blurred requirements while a different error type fell below the random baseline.

The author also tested a more elaborate allocation method. It beat the best mix of ranked and random reviews at matched overall recall in the hotel and restaurant environments. It did not show a clear advantage in the errands environment, including on fresh seeds in a [prospective test](https://arxiv.org/html/2612.41276v1). The work is a preprint about synthetic choices, two small worker models and an audit assumed to reveal the correct label. It cannot tell us a production miss rate, how much human review will cost, or whether the same allocation is right for any particular team.

## A good review count can hide a bad queue

Ranking by suspicion serves a real purpose. If a team can look at only ten items, it wants to catch as many errors as it can. Moving a slot away from the top of the queue may mean missing an error the monitor already knew how to spot.

The cost of spending every slot there is that you stop learning about the rest of the work. “We found six problems in ten reviews” is a result about the ten selected items. It does not tell you how many problems were left in the queue, or whether the same requirement keeps getting lost in otherwise convincing work.

First preserve the owner's original requirement and make it available to the reviewer. Keep mandatory approvals and deterministic checks where a failure would carry a serious consequence. Then consider a small random draw from the remaining eligible work. Label why each item was picked. A flagged case helps you respond to a known signal; a sampled case helps you learn what that signal misses. Report their findings separately.

## Keep the evidence and the selection reason

[AgentGrid's Langfuse guide](https://agentgrid.sh/guides/observability-langfuse) describes opt-in trace export for supported launches and distinguishes wiring from proof that the intended trace arrived. That is useful when someone needs to reconstruct a decision. [Puffle's automation docs](https://puffle.ai/docs/automations) describe run history for inspecting the results of recurring work. Both help answer what happened on a particular run. The review policy answers a different question: why did this run get a person's time?

The [HeyStax shipped ledger](https://hulupeep.github.io/TabStax-Help/docs/shipped-ledger) and [checks guide](https://hulupeep.github.io/TabStax-Help/topics/agents/asks-and-checks.html) describe checks attached to cards, such as a public page returning successfully or a pull request being merged. The guide says the worker cannot change its own check and a card waiting on a check stays out of that role's queue. Those are existing ways to enforce known requirements. The proposed sampling policy is separate: use it on discretionary quality reviews after the required checks, and keep the original intent, verdict and reason for selection together.

## Run one audit-budget replay

Use forty synthetic completion receipts for one reversible story: as the person approving a prepared supplier comparison, I can verify it stays within the ceiling, uses current quotes and includes all agreed options before anyone acts on it. Freeze the original card, quote fixtures and acceptance criteria. Seed examples of each miss and some clean receipts. Have someone other than the worker prepare the answer key. Nothing is sent or purchased.

Freeze the monitor's scores once. Compare ten top-ranked reviews with seven top-ranked reviews plus three drawn randomly from the rest. Replay the random draw using twenty recorded seeds. Give each review the original requirement and the exact submitted artifact. Save the frozen fixture version, scores, selected IDs, selection reasons, verdicts and elapsed reviewer time. Use the answer key to compare both policies on total misses found and coverage by error type. A serious miss found in any review gets escalated; the sampling experiment never replaces that rule.

Try the mixed policy on a second sandbox packet only if it surfaces a class the ranked queue missed without costing more than one detected error on average per ten reviews. Otherwise, fix the information supplied to the monitor and repeat, or keep the current process. The seeded packet can show a blind spot; it cannot tell you how common that blind spot is in live work.

The point of the reserved slot is to keep the team able to find something it did not already know to look for.

Sources checked 26 December 2026. Product comparisons describe official documentation. The HeyStax replay is a proposed test and has not been run.`,
};
