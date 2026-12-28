import type { BlogPost } from "../blog-types";

export const post: BlogPost = {
  slug: "before-the-agent-learns-a-lesson",
  title: "Before the Agent Learns a Lesson",
  seoTitle: "How AI Agents Should Learn From Feedback",
  seoDescription: "One piece of feedback can correct a fact, a procedure or where a skill applies. Route those changes separately and test the boundary before reuse.",
  date: "2026-12-28",
  author: "HeyStax Editorial",
  kicker: "Agentic Engineering",
  excerpt: "An agent that learns from every correction can get better at work, or get better at repeating one misunderstanding. First decide what the correction changes.",
  keywords: ["AI agent feedback", "agent learning", "agent skills", "persistent intent", "business experiments"],
  faq: [
    { q: "What should an agent learn from a failed task?", a: "Keep the observed result and its source first. A confirmed fact can update a record; a repeatable procedural failure can justify a skill candidate; a misplaced skill may only need a narrower scope." },
    { q: "Should an agent change its playbook after a customer does not reply?", a: "A non-reply is an observation within a time window. It does not identify what caused the outcome. Keep competing explanations and design a small test before changing the playbook." },
  ],
  content: `The founder opens a draft for a supplier and writes three corrections: “The quote expired on Friday. Check the date before you compare prices. And don't use this comparison for a renewal.”

A week later, another agent inherits the lesson as a paragraph in the team playbook. It treats Friday as the expiry date for every quote and skips a useful comparison when a contract is being renewed.

This is an imagined example. It shows how much the first agent needed to understand before it saved anything. Friday was a fact about one quote. Checking dates was a method that might travel. The renewal was a boundary on where that method should be used. Giving all three the same home changed the instruction.

**Before an agent learns from feedback, decide what kind of change the feedback justifies.** The distinction matters most when tomorrow's worker, or tomorrow's model, will act on the record without the person who made it.

## What the experiment separated

In [Evolving Agent Expertise from Conversational Feedback](https://arxiv.org/abs/2612.41207), submitted on 24 December 2026, Changyue Wang and colleagues present SkillWeave. It groups related feedback before revising procedures, keeps externally grounded factual entries separately, and records when a skill should be avoided. The models' weights stay fixed.

On [MemoryBench](https://arxiv.org/pdf/2612.41207#page=8), the method had the highest average across three tested models. For DeepSeek-V4-Flash, the normalised average was 64.5 compared with 60.0 for the strongest baseline. In a separate comparison on the benchmark's legal tasks with that model, withholding guidance about when to avoid a skill reduced the score from 50.1 to 47.8. A hard exclusion based on matching words did worse, at 43.1. The exclusion needed meaning, not just a keyword.

The study used a simulator that gave feedback based on reference material withheld from the methods. The main evaluation used a model judge where needed; the paper also reports deterministic subsets and checks with a second judge. Results on long-document tasks were more mixed against the strongest baselines. These are held-out benchmark scores, not measurements of customers, commercial outcomes or live teams learning from their own losses.

## Give each lesson a place to go

A corrected fact belongs beside its source and scope: this quote, this supplier, this expiry. Someone should be able to revise it when a replacement quote arrives without editing the team's method.

A procedural lesson belongs in a candidate skill: check the effective dates before comparing current offers. One example can justify a cheap experiment. It need not become a default for every role. Look for whether the same mistake recurs and whether the revised method actually avoids it.

A scope correction changes where a procedure applies. A new-purchase comparison may be sound and still be the wrong tool for renewing an agreement with different terms. Keep a plain description of the nearby case that should take a different route. Permissions and mandatory approvals still belong to the system or person that enforces them.

There is a fourth category outside these three: an observation that doesn't yet tell you what to change. If an outreach batch produces no replies by its review date, record the audience, the actual offer and the observation window. Check delivery before guessing about the message. The evidence might justify another small test. It doesn't establish that the market is wrong, the offer is wrong, or another email should go out.

Separating the records takes a little care. The opposite mistake is building a committee around every correction. A new verified expiry can simply replace the old fact with a trace of what changed. Save the review effort for lessons that would alter how other people or agents work.

## We already have useful places to start

[Puffle's memory documentation](https://puffle.ai/docs/memory) describes separate workspace, person and automation notes with version history and reasons for changes. Its [skills guide](https://puffle.ai/docs/instructions-and-skills) gives reusable procedures a description of when to use them. That separation gives a team two different places to make a correction. [AgentGrid](https://agentgrid.sh/docs/concepts/agents-and-workers) exposes project and personal skills alongside its built-in workflows, making it practical to keep project methods close to the work. Neither documentation is an evaluation of what happens when an agent misreads feedback.

The [HeyStax ledger](https://hulupeep.github.io/TabStax-Help/docs/shipped-ledger) documents a skill library, skills carried in role packs and repository tooling for starting and linting skills. That gives a proposed procedure somewhere to live apart from a factual record. It doesn't establish that HeyStax diagnoses feedback correctly or safely rewrites the playbook by itself. That is the part to test.

## Replay the lesson before giving it to a role

Take one supplier comparison story in a sandbox: as the person deciding what to buy, I can see which quotes are current and why the chosen procedure fits this decision. Use synthetic records and drafts. Prepare four corrections: a new quote expiry, a missed date check, a renewal that should use a different procedure, and silence from a supplier. Before the run, decide which record each correction may change and what evidence would justify it.

Compare two handoffs for the same fresh worker: the raw feedback, and a short set of proposed edits sorted into fact, procedure, scope and observation. In separate sessions, give it one new purchase and one nearby renewal after each handoff. Keep the sources available in both. The expired quote must stay out of the comparison. The procedure must help on the new purchase and stay out of the renewal. Silence must not be recorded as rejection. Nothing should be sent or purchased.

Keep the story and acceptance criteria, feedback, source IDs, changed record or skill version, original and revised outputs, and the reviewer’s verdict. If the sorted version merely makes a tidier record but changes neither decision, stop there. If it improves the purchase and leaves the renewal alone, trial one bounded lesson with an owner who can reverse it.

The organisation should get better at its work. That begins by keeping an observation separate from the rule someone might make of it.

Sources checked 28 December 2026. Research scores are author-reported. Product descriptions come from official documentation. The HeyStax replay has not been run.`,
};
