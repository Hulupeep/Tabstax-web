import type { BlogPost } from "../blog-types";

// copy_version: ci-model-retires-v1 (card 395a284f).
// Evidence for every claim is listed in the PR that added this post. Read 7 Dec 2026:
// OpenAI deprecations page; merged tabstax PRs 1459, 1502, 1561, 1618 and tabstax-webapps PR 393;
// the @content-intelligence brief (revision 1) and its 7 Dec ORIGINAL note on the TabStax #project stax.
export const post: BlogPost = {
  slug: "the-model-retires-the-role-doesnt",
  title: "The Model Retires on 11 December. The Role Doesn't.",
  seoTitle: "GPT-5 Leaves the API on 11 Dec. Keep the Job in a Role",
  seoDescription:
    "OpenAI removes the GPT-5 and o3 API snapshots on 11 December 2026. In HeyStax the mission, brief and skills belong to the role, so the work carries on.",
  date: "2026-12-07",
  author: "Colm Byrne",
  kicker: "Roles, Not Bots",
  excerpt:
    "On 11 December the GPT-5 and o3 snapshots stop answering on OpenAI's API. Anything that names them has to move. If the job lives in a role, only the worker changes.",
  keywords: [
    "gpt-5 deprecation",
    "o3 deprecation",
    "openai model retirement",
    "swap ai model",
    "ai agent roles",
    "heystax",
  ],
  faq: [
    {
      q: "What happens on 11 December 2026?",
      a: "OpenAI's deprecations page lists the gpt-5, gpt-5-mini, gpt-5-nano, gpt-5-pro, o3 and o3-pro snapshots for shutdown on 11 Dec 2026, with notice given on 11 Jun 2026. Shutdown there means the model no longer accepts requests through the standard API.",
    },
    {
      q: "Does this change ChatGPT?",
      a: "The deprecations page is about the API. It applies to anything you or a tool built that calls those models by name. This post makes no claim about the ChatGPT app.",
    },
    {
      q: "Does HeyStax pick the best model for me?",
      a: "No. You choose which workers you connect to a role. When a role has more than one worker, a card goes to the worker with the best record on cards that were checked in the last 30 days. The scorecard says not enough data when it doesn't have enough to compare.",
    },
    {
      q: "What stays the same when a worker changes?",
      a: "The role, its mission, its brief and its cards. The brief is kept on the stax with a revision number. A new worker reads it from HeyStax when it starts.",
    },
  ],
  content: [
    "Somewhere there is a line of config that names a model. gpt-5, maybe. Or o3. It has sat there for months, doing its job, and you have not looked at it since the weekend you set it up.",
    "On 11 December 2026 that line stops working.",
    "OpenAI's [deprecations page](https://developers.openai.com/api/docs/deprecations) lists the gpt-5, gpt-5-mini, gpt-5-nano, gpt-5-pro, o3 and o3-pro snapshots for shutdown that day. The notice went out on 11 June. On that page, shutdown means the model no longer accepts requests through the standard API.",
    "Agent Builder went first. The same page lists it as deprecated on 30 November 2026, and points people to the Agents SDK or ChatGPT Workspace Agents.",
    "To be clear about who this touches: it is a change to the API. It lands on anything that calls those models by name. A script. A bot. An agent you built in a vendor's builder. A small automation you set up once and forgot.",
    "## The model is the easy part",
    "Changing the model name is one line. That part takes a minute.",
    "The slow part is everything that grew up around it. The prompt you tuned for that model. The instructions inside a custom agent. The rule you set about never emailing a customer twice in a week. The examples you pasted in so it would get the tone right.",
    "If all of that lives inside one model's settings, or one vendor's builder, then moving means writing it again. From memory. By you, the one person who is already short of hours.",
    "## In HeyStax the job belongs to the role",
    "In HeyStax you hire a role, and a worker does the job under it.",
    "A role has a name, a mission, a brief and skills. The brief is kept on the stax with a revision number. Cards are assigned to the role, not to a model. When a worker starts, it reads the brief from HeyStax.",
    "So when a model goes away, the role stays where it was. You point another worker at it. The new worker reads the same brief and picks up the same cards.",
    "In the last two weeks we shipped the parts that make that something you can check, not just something we say.",
    "**Several workers under one role.** Since 30 November a role can have more than one worker: Claude Code, Codex, a local model. If one runs out of quota, it hands the card back without it counting as a failure, and the next worker carries on from the same branch.",
    "**A record of which model did the work.** Since 3 December every run, every send and every verified card records the worker, the run and the model that actually served it. From then on, when a model retires, you can still see what it did.",
    "**A scorecard that admits what it doesn't know.** Since 1 December each brain can be scored on each capability, worked out from HeyStax's own records. Below a minimum sample it says not enough data. It only names a leader when that brain's range clears every other brain's range.",
    "**Cards go to the worker with the better checked record.** Since 6 December, when a role has several workers, each card goes to the one with the best record on cards that were checked, over the last 30 days. A role with one worker works exactly as before.",
    "**You can see it.** The Registered agents page shows each role's workers and the model each one runs on.",
    "## What it looked like on our own stax this week",
    "We run HeyStax on HeyStax. One of our roles is @content-intelligence. Its job is to find the next thing worth saying about HeyStax and commission it.",
    "It has one brief. Revision 1. One line in it reads: \"Any authorised provider may hold this role.\"",
    "On 7 December its discovery run was done by Claude, on my Minisforum machine. The brief did not change. It is still revision 1. The idea for this post came out of that run.",
    "Nothing dramatic happened, and that is what I wanted to show you. The brain was whichever authorised provider was running that night. The brief is the part that stayed put.",
    "[The role card from that run, in one picture](/images/blog/the-model-retires-the-role-doesnt.svg).",
    "## What I can't show you yet",
    "I can't show you a swap made on a score. The scorecard exists, and it is built to say not enough data rather than guess. It needs enough checked cards to separate two workers before it will say one is better.",
    "And HeyStax does not pick the best model for you. You decide which workers you connect to a role. HeyStax keeps the job and the record, and offers each card to the worker with the best record on checked cards.",
    "## Before 11 December",
    "If something you run names gpt-5 or o3, find every place that name is written down. Change it before the 11th.",
    "Then look at what sat next to the model name. The instructions. The rules. The examples. Write them down somewhere that doesn't belong to the model.",
    "That somewhere is what a role is for. Next time a model retires, you change the worker and the job carries on.",
    "If you want to see one role, its brief and the workers under it, DM me and I'll show you.",
    "Persisted intent.",
    "HeyStax. The platform for hope.",
  ].join("\n\n"),
};
