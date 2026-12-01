// Audience landing pages under /for/<slug> (Tabstax-web #60, pages #61 to #67).
// Every claim is checked against the help-site shipped ledger on 1 Dec 2026.
// "live" = ledger live/shipped. "beta" = ledger partial. Planned things only
// appear in the shared "Coming next" column, never in an audience's day.

export type Status = "live" | "beta";

export type Moment = {
  time: string;
  title: string;
  body: string;
  who: string;
  status: Status;
  you?: boolean;
};

export type Audience = {
  slug: string;
  issue: number;
  /** Short name for the index and the footer list. */
  label: string;
  /** One line under the label on the index. */
  summary: string;
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  h1: string;
  lede: string;
  /** The felt moment, three short lines. */
  moments: string[];
  day: Moment[];
  roles: [string, string][];
  /** How the brain section lands for this reader. */
  brainLine: string;
  needsYou: string;
  close: string;
};

export const audiences: Audience[] = [
  {
    slug: "founders",
    issue: 61,
    label: "Founders",
    summary: "More ideas than hours. Roles work each bet while you build the next.",
    metaTitle: "For founders",
    metaDescription:
      "Give each bet a mission and a goal. Roles build, sell and draft while you work on the next thing. One receipt at 08:00.",
    eyebrow: "For founders with more ideas than hours.",
    h1: "Build the next thing. Your roles sell the last one.",
    lede:
      "Each product gets a mission, a goal and a small team of roles. They ship pages, send within caps and log every reply. You read one receipt at 08:00 and make the calls only you can make.",
    moments: [
      "Three half-finished launches, and one landing page nobody has seen.",
      "Follow-ups you meant to send on Tuesday.",
      "A Monday spent rebuilding where you left off.",
    ],
    day: [
      {
        time: "08:00",
        title: "One receipt across every bet",
        body: "What moved, what is stuck and why, and at most two things for you.",
        who: "@chief",
        status: "live",
      },
      {
        time: "09:00",
        title: "Build ships the page the plan asked for",
        body: "The card closes only when HeyStax fetches the page and sees it live.",
        who: "@build",
        status: "live",
      },
      {
        time: "10:30",
        title: "Sell reaches the next prospects",
        body: "Daily caps, suppression and warmed mailboxes. Anyone who said no is skipped.",
        who: "@sell",
        status: "live",
      },
      {
        time: "13:15",
        title: "A reply is credited to the role that earned it",
        body: "Replies, signups and Stripe payments land on the card whose send came first.",
        who: "@sell",
        status: "live",
      },
      {
        time: "14:00",
        title: "You build. Nobody pings you.",
        body: "Reversible work goes ahead on its own. Money and production wait for your yes.",
        who: "you",
        status: "live",
        you: true,
      },
      {
        time: "23:00",
        title: "The plan re-plans itself",
        body: "The lead role works back from the goal and opens tomorrow's card.",
        who: "@chief",
        status: "beta",
      },
    ],
    roles: [
      ["build", "Ships pages and fixes from cards. Checked live before it closes."],
      ["sell", "Finds prospects, writes angles, sends within caps, logs replies."],
      ["content", "Drafts posts from what shipped and who replied."],
      ["chief", "Reads every stax at night. Spots silence. Moves priorities."],
    ],
    brainLine:
      "Use the AI you already pay for. When a cheaper model comes out, you can see whether it keeps up before you trust it with a launch.",
    needsYou:
      "Pricing, money, anything in production, and which bet to kill. The rest goes ahead and you can pause it.",
    close: "Keep building. Keep every bet moving.",
  },
  {
    slug: "small-business",
    issue: 62,
    label: "Small businesses",
    summary: "Hand the hours you pay for chasing and admin to roles you can measure.",
    metaTitle: "For small businesses",
    metaDescription:
      "Follow-ups, chasing, reports and first drafts done by roles on the AI you already pay for, measured so you can see what each one is worth.",
    eyebrow: "For small and medium businesses watching every cost.",
    h1: "Pay for the work that moves. Stop paying for the chasing.",
    lede:
      "A lot of a week goes on follow-ups, reminders, reports and first drafts. Give that work to roles. Each one has a job, limits and a record, and you can see what it achieved before you decide what it is worth.",
    moments: [
      "A quote sent two weeks ago, never followed up.",
      "Friday afternoon pulling numbers into a report.",
      "Paying for three AI tools and not knowing which one helps.",
    ],
    day: [
      {
        time: "08:00",
        title: "The morning receipt",
        body: "What moved yesterday, what is stuck and why, and the two things that need a person.",
        who: "@chief",
        status: "live",
      },
      {
        time: "09:30",
        title: "Follow-ups go out on time",
        body: "From your own domain, under a daily cap. Anyone who opted out is skipped.",
        who: "@sell",
        status: "live",
      },
      {
        time: "11:00",
        title: "A reply comes in and lands on the right card",
        body: "So you can see which role, and which message, earned it.",
        who: "@sell",
        status: "live",
      },
      {
        time: "12:00",
        title: "Your team makes the calls",
        body: "Each ask comes with a recommendation. The ones that can be undone go ahead if nobody objects.",
        who: "you",
        status: "live",
        you: true,
      },
      {
        time: "16:00",
        title: "This week's posts, drafted",
        body: "Drafts from what you shipped and who replied. A person posts them.",
        who: "@content",
        status: "beta",
      },
      {
        time: "17:00",
        title: "Each role's scorecard",
        body: "Sends, replies, verified work and run cost, per role and per AI behind it.",
        who: "@chief",
        status: "beta",
      },
    ],
    roles: [
      ["sell", "Follows up quotes and leads within caps. Logs every reply."],
      ["ops", "Chases what is overdue and keeps dates and goals honest."],
      ["content", "Drafts the newsletter and posts. A person sends them."],
      ["chief", "Reads everything at night and says what is stuck."],
    ],
    brainLine:
      "You pay your AI's own bill, not ours. HeyStax scores each role per model on the same measures, so you can move a job to a cheaper model when the numbers say it holds up.",
    needsYou:
      "Money, contracts, staff, deletes and anything a customer cannot unsee. Those wait for a named person's yes.",
    close: "Keep the people. Lose the chasing.",
  },
  {
    slug: "step-back",
    issue: 63,
    label: "Owners stepping back",
    summary: "Twenty years in. Keep the business and the big calls. Let roles run the days.",
    metaTitle: "Step back from your business",
    metaDescription:
      "You built it over twenty years and it still needs you every day. Keep ownership and the big decisions. Roles keep the day running. You read one receipt.",
    eyebrow: "For owners who built something and cannot step away.",
    h1: "A kind of retirement where the business keeps running.",
    lede:
      "You keep the business and the decisions that matter. Roles take the daily work that lives in your head: follow-ups, renewals, reminders, the Monday list. Every morning you read one receipt. Some mornings you skip it.",
    moments: [
      "Every holiday cut short by a phone call.",
      "The renewals only you remember.",
      "A buyer asks how it runs, and the answer is: me.",
    ],
    day: [
      {
        time: "08:00",
        title: "One receipt, wherever you are",
        body: "On Telegram. What moved, what is stuck, and at most two calls for you.",
        who: "@chief",
        status: "live",
      },
      {
        time: "09:00",
        title: "Renewals and follow-ups go out",
        body: "On the dates in the stax, from your domain, under a cap.",
        who: "@sell",
        status: "live",
      },
      {
        time: "10:00",
        title: "You make one call, or none",
        body: "If you do not answer, the reversible ones go ahead. Money and contracts wait for you or someone you name.",
        who: "you",
        status: "live",
        you: true,
      },
      {
        time: "14:00",
        title: "Your manager sees the same board",
        body: "The same stax, the same record of who did what. No second version in your head.",
        who: "@ops",
        status: "live",
      },
      {
        time: "23:00",
        title: "The Chief reads everything",
        body: "It spots what went quiet and moves it up tomorrow's list.",
        who: "@chief",
        status: "live",
      },
    ],
    roles: [
      ["ops", "Keeps dates, renewals and the weekly list moving."],
      ["sell", "Follows up customers and leads within caps."],
      ["chief", "Reads every stax at night. Tells you only what matters."],
    ],
    brainLine:
      "What you know becomes the role's brief, goals and dates in your account. The AI behind the role can change. The job, and what you taught it, stays with the business.",
    needsYou:
      "Money, contracts, staff and anything that cannot be undone. Name a person to say yes when you are away, and those wait for them instead.",
    close: "Keep the business. Get your days back.",
  },
  {
    slug: "agencies",
    issue: 64,
    label: "Agencies",
    summary: "One stax per client. Take on accounts without hiring for each one.",
    metaTitle: "For agencies and consultancies",
    metaDescription:
      "One stax per client, roles per client, a receipt per client you can share. Take on more accounts without hiring for every one.",
    eyebrow: "For agency and consultancy owners.",
    h1: "More clients. The same team.",
    lede:
      "Each client gets a stax with its own goal, roles and record. The roles do the drafts, the follow-ups and the weekly report. Your people do the thinking the client pays for.",
    moments: [
      "Friday spent writing status reports nobody reads.",
      "A new account means a new hire, again.",
      "A client asks what you did this month, and you scroll Slack.",
    ],
    day: [
      {
        time: "08:00",
        title: "A receipt for every client",
        body: "What moved on each account, what is stuck, and who it is waiting on.",
        who: "@chief",
        status: "live",
      },
      {
        time: "09:00",
        title: "Build ships the client's page",
        body: "The card closes only when the page is live and fetched.",
        who: "@build",
        status: "live",
      },
      {
        time: "11:00",
        title: "Your strategist makes the calls",
        body: "Each ask comes with a recommendation. Nothing waits on the founder.",
        who: "you",
        status: "live",
        you: true,
      },
      {
        time: "15:00",
        title: "Drafts for the client's channels",
        body: "Posts and emails drafted from what shipped. A person sends them.",
        who: "@content",
        status: "beta",
      },
      {
        time: "Mon",
        title: "Send the client a receipt link",
        body: "A redacted, expiring link to the week. Counts only, unless you choose more.",
        who: "@chief",
        status: "beta",
      },
    ],
    roles: [
      ["build", "Ships client pages and fixes. Checked live before it closes."],
      ["content", "Drafts posts and emails per client."],
      ["report", "Writes the weekly receipt from the record, not from memory."],
      ["chief", "Reads every client stax. Says where you are behind."],
    ],
    brainLine:
      "Put a cheaper model on one client's drafts and a stronger one on another's. Each role is scored per model on the same measures, so you see the trade before your client does.",
    needsYou:
      "Anything the client will see first, money, and anything in their production. You choose who can say yes for each client.",
    close: "Grow the client list, not the payroll.",
  },
  {
    slug: "trades",
    issue: 65,
    label: "Trades",
    summary: "Stay on the tools. Quotes followed up, the morning list on your phone.",
    metaTitle: "For trades and field service",
    metaDescription:
      "Stay on the tools. Quotes followed up, jobs and dates kept, and the morning list on your phone. Roles do the office hours.",
    eyebrow: "For trades and field-service owners.",
    h1: "Stay on the tools. The office keeps moving.",
    lede:
      "You price the job in a van and forget to follow it up. Roles chase the quotes, keep the dates, and send you one list on Telegram at 08:00. You stay on site.",
    moments: [
      "Quotes written on Sunday night.",
      "The customer who went with someone who called back.",
      "Paperwork in the van at 21:00.",
    ],
    day: [
      {
        time: "07:30",
        title: "The morning list on your phone",
        body: "On Telegram. Jobs due, quotes waiting, the one thing that needs you.",
        who: "@chief",
        status: "live",
      },
      {
        time: "09:00",
        title: "Quotes are followed up",
        body: "A short email from your own domain, under a cap. Anyone who said no is left alone.",
        who: "@sell",
        status: "live",
      },
      {
        time: "12:30",
        title: "You answer one ask from the van",
        body: "Reply on Telegram. Leave it and the reversible ones go ahead.",
        who: "you",
        status: "live",
        you: true,
      },
      {
        time: "15:00",
        title: "A reply is logged on the right job",
        body: "So you know which quote turned into work.",
        who: "@sell",
        status: "live",
      },
      {
        time: "23:00",
        title: "Tomorrow's list is written",
        body: "Overdue dates and quiet leads move to the top.",
        who: "@chief",
        status: "live",
      },
    ],
    roles: [
      ["sell", "Follows up quotes by email within caps. Logs replies."],
      ["ops", "Keeps job dates, certs and renewals in one place."],
      ["chief", "Writes tomorrow's list and tells you what went quiet."],
    ],
    brainLine:
      "The role is the office job. The AI behind it can be cheap. If it slips, the scorecard shows it before a customer does.",
    needsYou:
      "Prices, money, and anything you would not say to a customer's face. It does not answer your phone or book jobs on its own.",
    close: "Keep your hands on the job.",
  },
  {
    slug: "charities",
    issue: 66,
    label: "Charities",
    summary: "Same few people. Grant dates kept, follow-ups sent, a record for trustees.",
    metaTitle: "For charities and community groups",
    metaDescription:
      "Grant deadlines kept, newsletters drafted, volunteers followed up, and a record of who did what for trustees. With the same few people.",
    eyebrow: "For small charities and community groups.",
    h1: "Do more of the mission with the same few people.",
    lede:
      "Most small charities run on three people and a lot of goodwill. Roles keep the grant dates, draft the newsletter and follow up volunteers. Every action is written down, so trustees can see who did what.",
    moments: [
      "A grant deadline found the day after.",
      "The newsletter nobody had time to write.",
      "A trustee asks what happened this quarter.",
    ],
    day: [
      {
        time: "08:00",
        title: "The morning receipt",
        body: "Grant dates coming up, follow-ups due, and what needs a person.",
        who: "@chief",
        status: "live",
      },
      {
        time: "10:00",
        title: "Volunteers are followed up",
        body: "From your own domain, under a cap. Anyone who opted out is skipped.",
        who: "@outreach",
        status: "live",
      },
      {
        time: "11:00",
        title: "Your coordinator makes the calls",
        body: "Each ask comes with a recommendation and who it affects.",
        who: "you",
        status: "live",
        you: true,
      },
      {
        time: "14:00",
        title: "The newsletter, drafted",
        body: "From what happened this month. A person reads it and sends it.",
        who: "@content",
        status: "beta",
      },
      {
        time: "Qtr",
        title: "A record for the trustees",
        body: "Every action has who did it and when, person or agent. Share a redacted receipt link.",
        who: "@chief",
        status: "beta",
      },
    ],
    roles: [
      ["grants", "Keeps every grant date and drafts the first pass of each form."],
      ["outreach", "Follows up volunteers and supporters within caps."],
      ["content", "Drafts the newsletter and posts."],
      ["chief", "Reads everything and says what went quiet."],
    ],
    brainLine:
      "Use whatever AI you can get, including the cheap ones. HeyStax scores each role per model, so you can see which one is good enough for which job.",
    needsYou:
      "Money, safeguarding, anything about a named person, and every grant submission. Those wait for a person's yes.",
    close: "Spend the hours on the people you serve.",
  },
  {
    slug: "ai-teams",
    issue: 67,
    label: "Teams running AI",
    summary: "Swap the model, keep the job. Each role scored per brain on the same measures.",
    metaTitle: "Swap the model, keep the job",
    metaDescription:
      "Your AI vendor changes the model overnight. HeyStax keeps the job in the role and scores every brain on the same measures, so you switch on evidence.",
    eyebrow: "For teams already running AI agents.",
    h1: "Swap the model. Keep the job.",
    lede:
      "The job lives in the role: mission, goal, limits and record. The model behind it is a worker you can change. HeyStax scores each role per brain on the same measures, so you know what a switch costs before you make it.",
    moments: [
      "A model update, and the reply rate falls with nobody noticing.",
      "A cheaper model you are afraid to try.",
      "Six agents, and no idea which one earned anything.",
    ],
    day: [
      {
        time: "08:00",
        title: "The receipt, per role",
        body: "What each role moved, what is stuck, and which brain did the work.",
        who: "@chief",
        status: "live",
      },
      {
        time: "09:00",
        title: "Work goes to whichever worker is free",
        body: "Workers on different models claim cards for the same role. Slow ones hand back, nothing is lost.",
        who: "@build",
        status: "live",
      },
      {
        time: "12:00",
        title: "Results are credited to the brain behind them",
        body: "Verified cards, replies and run cost, recorded against the worker that did them.",
        who: "@sell",
        status: "beta",
      },
      {
        time: "16:00",
        title: "You read the scorecard",
        body: "Each capability per brain with a 90% range. No leader is named until the ranges stop overlapping.",
        who: "you",
        status: "beta",
        you: true,
      },
      {
        time: "17:00",
        title: "A judged result, never self-graded",
        body: "Quality, judgment and safety are recorded by a person or another role. A role cannot grade itself.",
        who: "@qc",
        status: "beta",
      },
    ],
    roles: [
      ["build", "Ships from cards. Any model, many workers, one record."],
      ["sell", "Sends within caps. Replies credited to the brain that sent."],
      ["qc", "Records judged results on other roles' work."],
      ["chief", "Reads the scorecards and says where a brain is slipping."],
    ],
    brainLine:
      "Next: a candidate brain runs in shadow on the same work with no side effects, and takes over only when every critical measure is at least as good. The old brain stays on as the twin.",
    needsYou:
      "Which brains may touch money, production and outside sends. Limits live outside the model, so a new model cannot talk its way past them.",
    close: "Change the brain. Keep the record.",
  },
];

export function audienceBySlug(slug: string): Audience | undefined {
  return audiences.find((a) => a.slug === slug);
}

export const liveToday = [
  "08:00 receipt across every stax you own",
  "Roles and a Chief, connected by sign-in",
  "Cards that close only when the page is live",
  "Sends with caps, suppression and warmed mailboxes",
  "Replies, signups and payments credited to the role",
  "Go-ahead on anything that cannot be undone",
];

export const inBeta = [
  "Each role's scorecard per brain, with 90% ranges",
  "Nightly re-plan from each goal",
  "Content drafts, no auto-publishing",
  "Shareable receipt links",
];

export const comingNext = [
  "Shadow twin: try a new brain with no side effects before it takes over",
  "Guided setup inside the app, not on a call",
  "Hosted workers, so no machine is needed",
];
