import type { Metadata } from "next";
import { dashBetaUrl } from "@/lib/routes";

// Beta offer page: $249/mo to run three businesses with roles on HeyStax.
// Test card: HeyStax stax 77bfd546 ("Test $249/mo offer"). Every claim here is
// checked against the help-site shipped ledger. Keep "Live today" honest.
const APPLY_URL = dashBetaUrl("run-3-businesses");
const QUESTION_URL =
  "mailto:hello@heystax.ai?subject=Run%203%20businesses%20beta";

export const metadata: Metadata = {
  title: "Run three businesses",
  description:
    "One person, three businesses, roles doing the work. $249 a month in beta, guided setup included. Here is what your day looks like.",
  openGraph: {
    title: "Run three businesses. Make two decisions a day.",
    description:
      "Roles build, sell and draft for three businesses. You get a receipt at 08:00 and the calls only you can make.",
    url: "https://heystax.ai/run-3-businesses",
  },
};

const mono = "font-geist-mono tnum";

type Moment = {
  time: string;
  title: string;
  body: string;
  who: string;
  status: "live" | "beta";
  you?: boolean;
};

const day: Moment[] = [
  {
    time: "08:00",
    title: "One receipt for all three",
    body: "What moved overnight, what is stuck and why, and at most two things that need you. On Telegram, and on top of HQ.",
    who: "@chief",
    status: "live",
  },
  {
    time: "08:10",
    title: "You make the two calls",
    body: "Each ask arrives with a recommendation. Leave it and the reversible ones go ahead on their own. Money, deletes and production wait for your yes.",
    who: "you",
    status: "live",
    you: true,
  },
  {
    time: "09:00",
    title: "Build ships what the plan asked for",
    body: "A landing page for a new angle, a fix a prospect hit. The card closes only when HeyStax fetches the page and sees it live.",
    who: "@build",
    status: "live",
  },
  {
    time: "10:30",
    title: "Sell reaches the next prospects",
    body: "Sends go out from warmed mailboxes on their own domains, under a daily cap. Anyone who said no is skipped. Bounces over 3% pause the mailbox.",
    who: "@sell",
    status: "live",
  },
  {
    time: "13:15",
    title: "A reply lands, and it is counted",
    body: "The reply is credited to the role and the card whose send came before it. Signups and Stripe payments are credited the same way once connected.",
    who: "@sell",
    status: "live",
  },
  {
    time: "15:00",
    title: "Content drafts the week's posts",
    body: "Drafts tied to what shipped and who replied. You post them, or leave them.",
    who: "@content",
    status: "beta",
  },
  {
    time: "17:30",
    title: "You look at what went out",
    body: "Launch review: every page a role shipped today, the brief behind it and who it went to. Pause a campaign in one tap.",
    who: "you",
    status: "live",
    you: true,
  },
  {
    time: "23:00",
    title: "The plan re-plans itself",
    body: "For each business, the lead role works back from the goal, names the stage that holds it back, and opens the card that moves it. Tomorrow starts there.",
    who: "@chief",
    status: "beta",
  },
];

const roles = [
  ["Build", "Ships pages and fixes from cards. Checked live before it closes."],
  ["Sell", "Finds prospects, writes angles, sends within caps, logs replies."],
  ["Content", "Drafts posts from what shipped and who replied."],
  ["Chief", "Reads all three every night. Spots silence. Moves priorities."],
];

const included = [
  "Three businesses, each with Build, Sell and Content roles and one Chief across all three",
  "CRM with angles, campaigns, suppression and a warmed sender pool",
  "Morning receipt, HQ, goal board and launch review",
  "Replies, signups and payments credited to the role that earned them",
  "Guided setup: we connect your bots, builders, sending domains and Stripe with you",
];

const bring = [
  "Your AI: Claude Code, Codex, ChatGPT or Grok Bot. You pay its model bill.",
  "A machine for builders, or your bots' own runtime",
  "A sending domain per business. New ones warm up over a few weeks.",
];

const live = [
  "08:00 receipt across every stax you own",
  "Roles and a Chief, connected by sign-in",
  "Cards that close only when the page is live",
  "CRM sends with caps, suppression and a warmed pool",
  "Launch review with pause and resume",
  "Replies, signups and money credited to the role",
  "Go-ahead on anything that cannot be undone",
];

const beta = [
  "Nightly re-plan from each goal",
  "One command to connect every builder on a machine",
  "CRM and dashboards are early",
  "Content drafts, no auto-publishing",
];

const next = [
  "One scoreboard across your three: visits, sends, replies, signups, paid",
  "Guided setup inside the app, not on a call",
  "Hosted workers, so no machine is needed",
];

function Diamond() {
  return (
    <span
      aria-hidden="true"
      className="block h-3 w-3 flex-none rotate-45 rounded-[3px] bg-accent"
    />
  );
}

function StatusChip({ status }: { status: "live" | "beta" }) {
  return status === "live" ? (
    <span className="inline-flex h-[22px] items-center rounded-full bg-success-soft px-2 text-xs font-semibold text-success-ink">
      Live
    </span>
  ) : (
    <span className="inline-flex h-[22px] items-center rounded-full bg-warn-soft px-2 text-xs font-semibold text-warn-ink">
      Beta
    </span>
  );
}

function ApplyButton() {
  return (
    <a
      href={APPLY_URL}
      className="inline-flex h-11 items-center justify-center rounded-[10px] bg-ink px-5 text-[15px] font-semibold text-page transition-opacity duration-[120ms] hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
    >
      Apply for the beta
    </a>
  );
}

export default function RunThreeBusinessesPage() {
  return (
    <div className="hs hs-auto-dark bg-page text-ink">
      {/* Hero */}
      <section className="px-4 pb-12 pt-12 sm:px-6 md:pb-20 md:pt-[72px] lg:px-12">
        <div className="mx-auto flex max-w-[1040px] flex-col gap-6">
          <p className="text-[15px] leading-[22px] text-muted md:text-[17px] md:leading-[26px]">
            For founders with more businesses than hours.
          </p>
          <h1 className="max-w-[900px] text-[34px] font-semibold leading-10 tracking-[-0.02em] text-ink md:text-[56px] md:leading-[1.12]">
            Run three businesses. Make two decisions a day.
          </h1>
          <p className="max-w-[720px] text-base leading-6 text-ink-2 md:text-[19px] md:leading-[30px]">
            Give each business a mission and a goal. Roles build, sell and draft
            for all three while you sleep. At 08:00 you get one receipt and the
            calls only you can make.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-5">
            <ApplyButton />
            <p className="text-sm leading-5 text-muted">
              <span className={`${mono} text-ink`}>$249</span> a month in beta.
              Three businesses. Guided setup included.
            </p>
          </div>
        </div>
      </section>

      {/* The day */}
      <section
        id="your-day"
        className="border-t border-line bg-card px-4 py-12 sm:px-6 md:py-20 lg:px-12"
      >
        <div className="mx-auto max-w-[1040px]">
          <div className="flex max-w-2xl flex-col gap-3">
            <h2 className="text-[26px] font-semibold leading-8 tracking-[-0.01em] md:text-[32px] md:leading-10">
              What your day looks like
            </h2>
            <p className="text-base leading-6 text-ink-2 md:text-[17px] md:leading-[26px]">
              Same day for one business or three. The roles do the hours. You do
              the judgement.
            </p>
          </div>

          <ol className="relative mt-10 flex flex-col">
            {day.map((m, i) => (
              <li key={m.time} className="relative flex gap-4 pb-8 last:pb-0 md:gap-6">
                {/* time rail */}
                <div className="flex w-14 flex-none flex-col items-end md:w-20">
                  <span className={`${mono} text-[13px] leading-[22px] text-ink-3`}>
                    {m.time}
                  </span>
                </div>
                <div className="relative flex flex-none flex-col items-center">
                  <span
                    aria-hidden="true"
                    className={`mt-[6px] block h-[10px] w-[10px] rounded-full ${
                      m.you ? "bg-accent" : "bg-ink-3"
                    }`}
                  />
                  {i < day.length - 1 ? (
                    <span aria-hidden="true" className="mt-1 block w-px flex-1 bg-line" />
                  ) : null}
                </div>
                <div
                  className={`flex-1 rounded-[14px] border p-4 ${
                    m.you ? "border-accent bg-accent-soft" : "border-line bg-page"
                  }`}
                >
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-[15px] font-semibold leading-[22px] text-ink">
                      {m.title}
                    </h3>
                    <StatusChip status={m.status} />
                  </div>
                  <p className="mt-1 text-sm leading-[21px] text-ink-2">{m.body}</p>
                  <p className={`${mono} mt-2 text-xs leading-4 text-subtle`}>
                    {m.you ? "you" : `${m.who} · on its own`}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Three businesses */}
      <section className="border-t border-line px-4 py-12 sm:px-6 md:py-20 lg:px-12">
        <div className="mx-auto max-w-[1040px]">
          <div className="flex max-w-2xl flex-col gap-3">
            <h2 className="text-[26px] font-semibold leading-8 tracking-[-0.01em] md:text-[32px] md:leading-10">
              Each business gets the same team
            </h2>
            <p className="text-base leading-6 text-ink-2 md:text-[17px] md:leading-[26px]">
              Roles stay. The bots behind them swap. Use the AI you already pay
              for, and change it without losing the work.
            </p>
          </div>
          <div className="mt-8 overflow-hidden rounded-[14px] border border-line bg-card">
            {roles.map(([name, body]) => (
              <div
                key={name}
                className="flex flex-col gap-1 border-b border-divider px-4 py-3 last:border-b-0 sm:flex-row sm:items-baseline sm:gap-6"
              >
                <span className={`${mono} w-28 flex-none text-[13px] text-accent`}>
                  @{name.toLowerCase()}
                </span>
                <span className="text-sm leading-[21px] text-ink-2">{body}</span>
              </div>
            ))}
          </div>

          <div className="mt-8 rounded-[14px] border border-line bg-card p-4 md:p-6">
            <div className="flex items-center gap-2">
              <Diamond />
              <h3 className="text-[15px] font-semibold leading-[22px]">
                We run our own three on it
              </h3>
            </div>
            <p className="mt-2 max-w-2xl text-sm leading-[21px] text-ink-2">
              Hubduck, Timebreez and HeyStax each have Build and Sell roles and
              one Chief. By 25 November, Hubduck&apos;s Sell role had sent{" "}
              <span className={mono}>208</span> emails for{" "}
              <span className={mono}>5</span> replies and{" "}
              <span className={mono}>0</span> paid. The roles did the hours.
              The numbers told us what to fix next: we measure every step now,
              not just the sends.
            </p>
          </div>
        </div>
      </section>

      {/* Price */}
      <section
        id="price"
        className="border-t border-line bg-card px-4 py-12 sm:px-6 md:py-20 lg:px-12"
      >
        <div className="mx-auto grid max-w-[1040px] gap-8 md:grid-cols-2">
          <div className="flex flex-col gap-4">
            <h2 className="text-[26px] font-semibold leading-8 tracking-[-0.01em] md:text-[32px] md:leading-10">
              <span className={mono}>$249</span> a month, three businesses
            </h2>
            <p className="text-base leading-6 text-ink-2">
              Beta price. We set it up with you, because connecting builders,
              mailboxes and money is a lot of clicks the first time.
            </p>
            <ul className="flex flex-col gap-2">
              {included.map((x) => (
                <li key={x} className="flex gap-3 text-sm leading-[21px] text-ink-2">
                  <span aria-hidden="true" className="mt-[7px] block h-[7px] w-[7px] flex-none rounded-full bg-success" />
                  {x}
                </li>
              ))}
            </ul>
            <div>
              <ApplyButton />
            </div>
          </div>
          <div className="flex flex-col gap-4">
            <h3 className="text-[15px] font-semibold leading-[22px]">What you bring</h3>
            <ul className="flex flex-col gap-2">
              {bring.map((x) => (
                <li key={x} className="flex gap-3 text-sm leading-[21px] text-ink-2">
                  <span aria-hidden="true" className="mt-[7px] block h-[7px] w-[7px] flex-none rounded-full bg-ink-3" />
                  {x}
                </li>
              ))}
            </ul>
            <h3 className="mt-2 text-[15px] font-semibold leading-[22px]">
              What still needs you
            </h3>
            <p className="text-sm leading-[21px] text-ink-2">
              Anything that cannot be undone: money, deletes, production. It waits
              for your yes, or your Chief&apos;s if you give it that right.
              Everything else goes ahead and you can pause it.
            </p>
          </div>
        </div>
      </section>

      {/* Honest status */}
      <section className="border-t border-line px-4 py-12 sm:px-6 md:py-20 lg:px-12">
        <div className="mx-auto max-w-[1040px]">
          <div className="flex max-w-2xl flex-col gap-3">
            <h2 className="text-[26px] font-semibold leading-8 tracking-[-0.01em] md:text-[32px] md:leading-10">
              What works today, and what is next
            </h2>
            <p className="text-base leading-6 text-ink-2 md:text-[17px] md:leading-[26px]">
              It is a beta. Here is exactly where it stands on{" "}
              <span className={mono}>1 Dec 2026</span>.
            </p>
          </div>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {[
              { label: "Live today", items: live, tone: "bg-success-soft text-success-ink" },
              { label: "In beta", items: beta, tone: "bg-warn-soft text-warn-ink" },
              { label: "Coming next", items: next, tone: "bg-neutral-soft text-ink-3" },
            ].map((col) => (
              <div key={col.label} className="rounded-[14px] border border-line bg-card p-4">
                <span
                  className={`inline-flex h-[22px] items-center rounded-full px-2 text-xs font-semibold ${col.tone}`}
                >
                  {col.label}
                </span>
                <ul className="mt-3 flex flex-col gap-2">
                  {col.items.map((x) => (
                    <li key={x} className="text-sm leading-[21px] text-ink-2">
                      {x}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Close */}
      <section className="border-t border-line bg-card px-4 py-12 sm:px-6 md:py-20 lg:px-12">
        <div className="mx-auto flex max-w-[1040px] flex-col gap-5">
          <h2 className="max-w-2xl text-[26px] font-semibold leading-8 tracking-[-0.01em] md:text-[32px] md:leading-10">
            Keep your mornings. Keep all three moving.
          </h2>
          <p className="max-w-2xl text-base leading-6 text-ink-2">
            Small beta. We set up each business with you, then the roles take
            the hours.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-5">
            <ApplyButton />
            <a
              href={QUESTION_URL}
              className="text-sm text-accent underline underline-offset-4 hover:text-accent-strong"
            >
              Ask a question first
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
