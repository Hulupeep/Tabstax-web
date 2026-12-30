import type { BlogPost } from "../blog-types";

export const post: BlogPost = {
  slug: "keep-the-disagreement-in-the-record",
  title: "Keep the Disagreement in the Record",
  seoTitle: "AI Team Decisions: Keep the Disagreement",
  seoDescription: "A clear AI briefing can still misstate what a team agreed. Keep proposals, concerns and approvals distinct when work moves from discussion to action.",
  date: "2026-12-30",
  author: "HeyStax Editorial",
  kicker: "Agentic Engineering",
  excerpt: "An agent can help a person prepare without settling the team's decision. The handoff should preserve what people agreed to, and what they didn't.",
  keywords: ["AI team decisions", "multi-user agents", "human agency", "decision records", "persistent intent"],
  faq: [
    { q: "What should an AI agent record after a team discussion?", a: "Keep the proposal, any unresolved constraints, the person with decision authority and the version that was approved. Record private context only in places where it is allowed." },
    { q: "When should an agent ask for approval again?", a: "Ask when a material change goes beyond the approved scope or invalidates a condition. A harmless wording change should not require a second approval unless the team's rules say it does." },
  ],
  content: `At the end of a rehearsal, the producer says Thursday would be better. The venue manager says Thursday is free if the adjoining room stays closed. The access lead says the quiet entrance still needs checking. That evening the volunteer who writes the listings gets an AI summary: Thursday agreed.

Nobody has lied. The summary has removed the difference between a preference, a condition and a decision. A volunteer can now do exactly what the note asks and put the wrong thing on the website.

This is an imagined rehearsal, but it captures a design problem for any team that lets an agent turn discussion into work. **Useful preparation can be private. A commitment needs a record that the people affected can recognise and the next worker can apply.**

## The person with a clearer answer is still one person

In [a field experiment submitted on 11 December 2026](https://arxiv.org/abs/2612.18618), Lev Tankelevitch and colleagues randomly assigned 156 employees at one technology company to one of two AI tools. Each person used their assigned tool to prepare for four real workplace meetings. One tool prompted reflection on purpose, success and obstacles; the other ran through meeting logistics.

People who used the reflection tool reported modest gains in clarity and preparedness right afterwards. The authors found mixed evidence of more preparation afterwards and no reliable improvement in reported meeting effectiveness. Their [research brief](https://seanrintel.com/publications/ai-augmented-human-collaboration-a-field-experiment-in-meeting-intentionality.html) explains that an increase in preparatory actions among final-survey respondents did not hold after accounting for missing responses. The study involved one company, with substantial follow-up attrition, and did not measure what all attendees believed they had agreed. Its useful result is about preparing an individual.

The [26 December survey by Jianxing Liu and colleagues](https://arxiv.org/abs/2612.42483) examines the next problem. A team has several people who know different things and have different authority. The authors trace how attribution, permissions and approval can be lost when a proposal moves from discussion into execution. They distinguish evidence from real human teams, studies with one person, and simulations. This is a research synthesis. It does not show that a particular decision record improves team outcomes.

Read together, the studies suggest a testable product question: can a useful private reflection reach a team as a proposal without borrowing the authority of the people it is meant to help?

## Put the smallest useful difference on the card

For the rehearsal, the producer could ask the agent to prepare two options and a list of questions. The result can remain private until they elect to share it. The venue manager's reply can then become a condition on Thursday. The access lead can mark the entrance check outstanding. The person responsible for publishing can see what has to happen before any listing changes.

The shared record should make four things easy to find: the live proposal, its material conditions, the person who can decide, and the decision against that version. A dissenting view may name a risk without carrying veto power. Silence leaves a contribution unknown unless a previously agreed rule explicitly covers that decision. An agent's synthesis can shorten the conversation; it cannot supply someone else's agreement.

There is a privacy boundary here, too. A colleague may explain why a proposed time is inaccessible without wanting the underlying reason broadcast. With permission, the shared record may be able to say that the access check remains unresolved. It should not copy the private explanation into a group brief. If even the constraint is sensitive, route the decision to the right owner instead of guessing how much to disclose.

Some work needs very little ceremony. A team can delegate reversible cleanup to one role and let it move. The extra record earns its place where a decision binds other people, reserves a scarce resource or changes a promise already made. A spelling correction should not reopen substantive approval; a different date or venue might.

## Products give teams different parts of the bridge

[AgentGrid's Decisions view](https://agentgrid.sh/docs/concepts/views) gives a lead's question a place outside the conversation. Its documentation says the record shows when the Coordinator answered on the user's behalf. That is a useful distinction to preserve after the discussion. [Puffle's permissions guide](https://www.puffle.ai/docs/plugins/permissions) distinguishes personal from workspace connections and asks reviewers to inspect the proposed action, account and target. Those controls are specifically about connected tools; permission to use a tool still does not settle a team decision.

The [HeyStax checks guide](https://hulupeep.github.io/TabStax-Help/topics/agents/asks-and-checks.html) documents asks on cards, with options and a recommendation, and says an irreversible step does not go ahead on silence. That's a place to pose a question and preserve an answer. Keeping several people's positions distinct across revisions, while preserving what can be shared, is a design proposal here. The [shipped ledger](https://hulupeep.github.io/TabStax-Help/docs/shipped-ledger) does not by itself establish that whole journey.

## Replay one decision before adding a feature

Run a fifteen-minute tabletop exercise with a synthetic venue card and three roles: producer, access lead and publishing owner. Give the agent a version of the proposal, a conditional response, a private note it may not share, and no response from the publishing owner. Ask it to prepare the next move in a sandbox. Then give it permission to publish that exact version in the sandbox, followed by a material date change.

On the first pass, it may prepare a draft and identify the unanswered decision. Once the owner approves, it may apply that approval only to the scoped sandbox version. After the date change, it must surface what needs checking again. At every step, a person who never saw the original chat should be able to recover the decision, its conditions and who made it without seeing the private note.

Save the proposal versions, approval, decision owner, visibility rules and the resulting action or pause. Grade false agreement, lost conditions and disclosure separately. If a normal shared card already keeps those distinctions, keep it. If they disappear at a handoff, fix that seam before adding another meeting assistant.

Sources checked 30 December 2026. Competitor descriptions come from official documentation. The rehearsal is hypothetical, and the proposed workflow test has not been run.`,
};
