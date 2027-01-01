import type { BlogPost } from "../blog-types";

export const post: BlogPost = {
  slug: "which-things-should-change-together",
  title: "Which Things Should Change Together?",
  seoTitle: "AI Workflows: Which Things Should Change Together?",
  seoDescription: "A live checklist, a signed record and a draft serve different purposes. Decide what an agent should update when the source changes, and what it should preserve.",
  date: "2027-01-01",
  author: "HeyStax Editorial",
  kicker: "Agentic Engineering",
  excerpt: "When you change a source, an agent can find the copies. The harder question is which ones it should touch.",
  keywords: ["AI workflow design", "shared context", "provenance", "operational records", "human agency"],
  faq: [
    { q: "What should an AI agent update when a source changes?", a: "Refresh views explicitly defined as live. Preserve issued records and flag material changes to commitments. Check whether a derived rule still works before treating it as current." },
    { q: "How do you distinguish a stale record from a deliberate snapshot?", a: "Label the snapshot with the source version, when it was issued and what it records. Keep current instructions discoverable separately." },
  ],
  content: `On Thursday a small venue changes its rule for closing up: two people must now check the side door. The steward’s checklist should show the new rule before the next shift. But last Saturday’s signed sheet says one person checked the door, which was the rule at the time. A training deck for a different venue has its own procedure. An agent asked to update everything that mentions the side door could make all three look current and make two of them wrong.

This is an imagined example. It exposes a real choice in shared AI work: **when a source changes, decide what should follow it, what should remain as issued and what needs someone to decide.** Finding related material is useful. Treating every relationship as a request to synchronise can damage the record of what people did.

## The same goals can have different relationships

In [a preprint posted on 30 December 2026](https://arxiv.org/abs/2612.48754), Siân Lindley and colleagues describe the Assembly, a repository-based work environment a ten-person research team built and used over nine months. People and agents worked with shared goals, specifications and documents. Individuals also made tools that put those materials to different uses.

At one September snapshot, two members’ tools represented some of the same goals differently. One tool stored four of six overlapping goal pairs as parent and child and two as peers. The other tool called four of those pairs related and did not store a direct link for the remaining two. The tools served different purposes and saved changes differently. Sharing the files did not settle what a connection meant or what an edit ought to change.

The [full paper](https://arxiv.org/pdf/2612.48754) distinguishes a broken technical dependency from a useful difference in interpretation or a commitment that needs to be discussed again. The authors were also the people building and using the system. Their records and reflections show how those problems arose in one team. The study does not show how often this happens elsewhere or whether a particular interface makes teams faster. Some attempts to maintain connections with agents remained experiments.

## Give different uses different update rules

A current shift checklist is a **live view**. If the owner changes the approved procedure, bringing the view up to date is the point. Keep the approved source available from the view, especially if a short summary leaves out exceptions. If staying current is meant to be automatic, test that the change reaches the people about to use it.

The signed Saturday sheet is **evidence**. Keep the original and the rule in force at the time. If the sheet contains an error, append a correction that says what changed and why. A live policy link can help someone find today’s instructions; it cannot tell them what the steward saw last Saturday.

The training deck is **an adaptation**. A new source rule might expose an overlooked dependency, but the reason for the difference could still be valid. Ask the person responsible whether it applies. The same applies to a quotation sent to a client: your internal assumptions can change without rewriting what you offered. Flag the consequence and let someone decide whether to issue a fresh quote.

The counterargument is practical: versioning every copy becomes another job nobody wants. Start where the wrong update has a cost. A typo in live help can follow the source. A signed check, a published instruction or a customer commitment deserves a more deliberate rule. If nobody relies on an extra copy, retire it rather than inventing a mechanism to maintain it.

[Notion’s synced blocks](https://www.notion.com/help/synced-blocks) are a useful answer when several pages should show the same wording. One edit flows through, and an individual instance can be unsynced. That is a clear choice between sharing a block and making an independent copy. In data engineering, [dbt exposures](https://docs.getdbt.com/docs/build/exposures) document downstream uses such as a dashboard and who owns them. That helps someone see what a change could affect. A declared connection gives an agent a place to look; the team still decides what a new policy means for an issued report or an external commitment.

## Try changing one source before adding a feature

HeyStax supports staxes with goals and next actions, with typed records available alongside them. That gives a team somewhere to write down the rule, the evidence and who decides what follows. It does not imply that HeyStax detects every dependent document or updates external tools when an instruction changes. Test the distinction with ordinary links and labels before asking for automation.

Choose one real workflow with an approved instruction, a live checklist, and a previous result that someone could ask to inspect. Take a safe copy and change one condition. Give an agent a single acceptance story: when the instruction changes, the checklist should reflect the new condition, the previous result should retain its original source version, and any material change to something already agreed should go to its owner. Keep external writes off for this first pass. The agent can show what it would update and explain why.

Save the before and after instruction, the affected items and the decision about each. Ask someone who did not see the original conversation which rule applies now and which applied when the earlier result was recorded. If they can answer both, the written rule may be enough. If they cannot, improve the labels and links before adding another synchronisation job.

Sources checked 1 January 2027. The venue is hypothetical, and the proposed workflow test has not been run.`,
};
