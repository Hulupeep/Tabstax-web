import type { BlogPost } from "../blog-types";

// copy_version: ci-model-retires-v2 (card a5a29c8f, 13 Dec 2026).
// Provenance: v1 was ci-model-retires-v1 (card 395a284f, commit d4f24a2, 7 Dec 2026), written
// before OpenAI's 11 Dec 2026 API shutdown date. v2 drops the pre-deadline advice and leads with
// the 7 Dec (Claude) to 13 Dec (Codex) handoff under the same role brief, revision 1.
// Evidence for every claim is listed in the PR that carries this post. Read 13 Dec 2026:
// OpenAI deprecations page; idea card d10fb6a1 notes (7 Dec ORIGINAL, 7 Dec COMMISSIONED, 13 Dec run);
// the role brief (revision 1) on the TabStax #project stax; merged tabstax PRs 1459, 1502, 1561, 1618
// and tabstax-webapps PR 393.
export const post: BlogPost = {
  slug: "the-model-retires-the-role-doesnt",
  title: "The Model Retired. The Role Didn't.",
  seoTitle: "When an AI Model Retires, the Role Keeps the Job",
  seoDescription:
    "Claude ran one of our HeyStax roles on 7 Dec. Codex ran it on 13 Dec and found the idea, sources and open draft without a new brief. Here is what carried over.",
  date: "2026-12-13",
  author: "Colm Byrne",
  kicker: "Roles, Not Bots",
  excerpt:
    "On 7 December Claude ran one of our roles. On 13 December Codex ran it. The second worker found the idea, its sources and the open draft without anyone briefing it again.",
  keywords: [
    "ai agent handoff",
    "switch ai model",
    "openai model retirement",
    "gpt-5 deprecation",
    "ai agent roles",
    "heystax",
  ],
  faq: [
    {
      q: "What did OpenAI announce for 11 December 2026?",
      a: "OpenAI's deprecations page lists 11 Dec 2026 as the shutdown date for the gpt-5, gpt-5-mini, gpt-5-nano, gpt-5-pro, o3 and o3-pro snapshots, with notice given on 11 Jun 2026. On that page, shutdown means the model no longer accepts requests through the standard API. The schedule is OpenAI's. This post makes no claim about the ChatGPT app.",
    },
    {
      q: "What did the second worker get without a new brief?",
      a: "The role's brief at the same revision, the first run's note with its sources and its split of fact from guess, the commission note naming the writing card, and the open pull request with the article, picture and social drafts. All of it was on HeyStax. Nobody had to explain it again.",
    },
    {
      q: "Was the switch from Claude to Codex chosen by a score?",
      a: "No. Neither run shows a choice made on a score. HeyStax has a scorecard that says not enough data until it can separate two workers, and this post does not claim it picked either one.",
    },
    {
      q: "Does HeyStax pick the best model for me?",
      a: "No. You choose which workers you connect to a role. When a role has more than one worker, a card goes to the worker with the best record on cards that were checked in the last 30 days.",
    },
  ],
  content: [
    "On 7 December one of our roles had an idea. On 13 December a different AI worker picked it up. Nobody briefed it again.",
    "That is the story. The rest is what the second worker could find, and what I can't claim.",
    "## What the second worker could find",
    "The role's job is to find the next thing worth saying about HeyStax and commission it. I'll leave its name out here. Its brief is at revision 1. One line in it reads: \"Any authorised provider may hold this role.\"",
    "On 7 December Claude ran it, on my Minisforum machine. The run note says so in its first line, next to the role and the date. That run left an idea with its sources, a split of fact from guess, a decision, and dates to review it. It commissioned one blog post and two social drafts from our writing role. The writing role opened a pull request.",
    "On 13 December Codex ran the same role. Same brief. Still revision 1.",
    "Here is what it could read from HeyStax without asking me anything.",
    "**The brief,** at the same revision.",
    "**The 7 December note:** the idea, the sources, what was fact and what was a guess.",
    "**The commission note,** naming the writing card.",
    "**The pull request,** with the article, the picture and the LinkedIn and X drafts.",
    "It checked the six model names in the draft against OpenAI's notice. It found that the post's public link returned a 404. It found the draft still spoke about 11 December as if it hadn't happened yet. It decided to adapt the post, not drop it, and handed the rewrite back to the writing role.",
    "You are reading that rewrite.",
    "I didn't re-explain the idea. I didn't paste the sources into a new chat. The second worker didn't need my memory of what the first one meant.",
    "[The two runs on one role, in one picture](/images/blog/the-model-retires-the-role-doesnt.svg).",
    "## Why there was a date at all",
    "The idea came from a date. OpenAI's [deprecations page](https://developers.openai.com/api/docs/deprecations) lists 11 December 2026 as the shutdown date for the gpt-5, gpt-5-mini, gpt-5-nano, gpt-5-pro, o3 and o3-pro snapshots on its API. It says notice went out on 11 June. On that page, shutdown means the model no longer accepts requests through the standard API. That is OpenAI's schedule, and it is about the API. I make no claim about the ChatGPT app.",
    "The same page lists 30 November 2026 for Agent Builder, and points people to the Agents SDK or ChatGPT Workspace Agents.",
    "When a model goes, changing its name is one line. The slow part is everything that grew up around it. The prompt you tuned. The instructions inside a custom agent. The rule about never emailing a customer twice in a week. The examples you pasted in so it would get the tone right.",
    "If all of that lives inside one model's settings, or one vendor's builder, moving means writing it again from memory. By you, the one person already short of hours.",
    "## In HeyStax the job belongs to the role",
    "In HeyStax you hire a role, and a worker does the job under it.",
    "A role has a name, a mission, a brief and skills. The brief is kept with a revision number. Cards are assigned to the role, not to a model. When a worker starts, it reads the brief and the card's notes from HeyStax. So when the worker changes, the job is still where it was.",
    "This is the shipped work behind that:",
    "**Several workers under one role.** Since 30 November a role can have more than one worker: Claude Code, Codex, a local model. If one runs out of quota, it hands the card back without it counting as a failure, and the next worker carries on from the same branch.",
    "**A record of which model did the work.** Since 3 December every run, every send and every verified card records the worker, the run and the model that actually served it.",
    "**A scorecard that admits what it doesn't know.** Since 1 December each brain can be scored on each capability, worked out from HeyStax's own records. Below a minimum sample it says not enough data. It only names a leader when that brain's range clears every other brain's range.",
    "**Cards go to the worker with the better checked record.** Since 6 December, when a role has several workers, each card goes to the one with the best record on cards that were checked, over the last 30 days. A role with one worker works as before.",
    "**You can see it.** The Registered agents page shows each role's workers and the model each one runs on.",
    "## What I can't claim",
    "The handoff on 13 December was not picked by the scorecard. Neither run shows a choice made on a score. I can't show you a swap made on a score yet. The scorecard is built to say not enough data rather than guess.",
    "HeyStax does not pick the best model for you. You decide which workers you connect to a role. HeyStax keeps the job and the record.",
    "And this post was first drafted on 7 December, to go out ahead of OpenAI's date. It didn't. The second worker is the one that noticed.",
    "## The question worth asking",
    "Look at what sits next to the model name in whatever you run. The instructions. The rules. The examples. The notes on what you decided and why.",
    "Could a different worker find all of that tomorrow, without you in the room? If the answer is no, that is the part to move. A role is a place to keep it.",
    "If you want to see one role, its brief and the workers under it, DM me and I'll show you.",
    "Persisted intent.",
    "HeyStax. The platform for hope.",
  ].join("\n\n"),
};
