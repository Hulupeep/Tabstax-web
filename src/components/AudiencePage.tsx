import Link from "next/link";
import { dashBetaUrl } from "@/lib/routes";
import {
  audiences,
  comingNext,
  inBeta,
  liveToday,
  type Audience,
  type Status,
} from "@/data/audiences";

// Shared template for /for/<slug> (Tabstax-web #60). One primary action per
// view: "Apply for the beta", attributed to the page through ?source=<slug>.

const mono = "font-geist-mono tnum";
const section = "border-t border-line px-4 py-12 sm:px-6 md:py-20 lg:px-12";
const h2 =
  "text-[26px] font-semibold leading-8 tracking-[-0.01em] md:text-[32px] md:leading-10";

function StatusChip({ status }: { status: Status }) {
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

function ApplyButton({ slug }: { slug: string }) {
  return (
    <a
      href={dashBetaUrl(slug)}
      data-testid="audience-apply"
      className="inline-flex h-11 items-center justify-center rounded-[10px] bg-ink px-5 text-[15px] font-semibold text-page transition-opacity duration-[120ms] hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
    >
      Apply for the beta
    </a>
  );
}

function Dot({ tone }: { tone: string }) {
  return (
    <span
      aria-hidden="true"
      className={`mt-[7px] block h-[7px] w-[7px] flex-none rounded-full ${tone}`}
    />
  );
}

export default function AudiencePage({ a }: { a: Audience }) {
  const others = audiences.filter((o) => o.slug !== a.slug);
  return (
    <div className="hs hs-auto-dark bg-page text-ink" data-testid={`audience-${a.slug}`}>
      {/* Hero */}
      <section className="px-4 pb-12 pt-12 sm:px-6 md:pb-20 md:pt-[72px] lg:px-12">
        <div className="mx-auto flex max-w-[1040px] flex-col gap-6">
          <p className="text-[15px] leading-[22px] text-muted md:text-[17px] md:leading-[26px]">
            {a.eyebrow}
          </p>
          <h1 className="max-w-[900px] text-[34px] font-semibold leading-10 tracking-[-0.02em] text-ink md:text-[56px] md:leading-[1.12]">
            {a.h1}
          </h1>
          <p className="max-w-[720px] text-base leading-6 text-ink-2 md:text-[19px] md:leading-[30px]">
            {a.lede}
          </p>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-5">
            <ApplyButton slug={a.slug} />
            <p className="text-sm leading-5 text-muted">
              Small beta. We set it up with you.
            </p>
          </div>
          <ul className="mt-4 flex max-w-[720px] flex-col gap-2">
            {a.moments.map((m) => (
              <li key={m} className="flex gap-3 text-[15px] leading-[22px] text-ink-2">
                <Dot tone="bg-late" />
                {m}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* The day */}
      <section className={`${section} bg-card`}>
        <div className="mx-auto max-w-[1040px]">
          <div className="flex max-w-2xl flex-col gap-3">
            <h2 className={h2}>What a day looks like</h2>
            <p className="text-base leading-6 text-ink-2 md:text-[17px] md:leading-[26px]">
              The roles do the hours. You do the judgement.
            </p>
          </div>
          <ol className="relative mt-10 flex flex-col">
            {a.day.map((m, i) => (
              <li key={`${m.time}-${m.title}`} className="relative flex gap-4 pb-8 last:pb-0 md:gap-6">
                <div className="flex w-12 flex-none flex-col items-end md:w-20">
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
                  {i < a.day.length - 1 ? (
                    <span aria-hidden="true" className="mt-1 block w-px flex-1 bg-line" />
                  ) : null}
                </div>
                <div
                  className={`min-w-0 flex-1 rounded-[14px] border p-4 ${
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

      {/* Roles and the brain */}
      <section className={section}>
        <div className="mx-auto max-w-[1040px]">
          <div className="flex max-w-2xl flex-col gap-3">
            <h2 className={h2}>The roles stay. The brain can change.</h2>
            <p className="text-base leading-6 text-ink-2 md:text-[17px] md:leading-[26px]">
              A role is a job: a mission, a goal, limits and a record. The AI
              behind it is a worker. You bring it, and you can swap it.
            </p>
          </div>
          <div className="mt-8 overflow-hidden rounded-[14px] border border-line bg-card">
            {a.roles.map(([name, body]) => (
              <div
                key={name}
                className="flex flex-col gap-1 border-b border-divider px-4 py-3 last:border-b-0 sm:flex-row sm:items-baseline sm:gap-6"
              >
                <span className={`${mono} w-28 flex-none text-[13px] text-accent`}>
                  @{name}
                </span>
                <span className="text-sm leading-[21px] text-ink-2">{body}</span>
              </div>
            ))}
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-2">
            <div className="rounded-[14px] border border-line bg-card p-4 md:p-6">
              <div className="flex items-center gap-2">
                <span
                  aria-hidden="true"
                  className="block h-3 w-3 flex-none rotate-45 rounded-[3px] bg-accent"
                />
                <h3 className="text-[15px] font-semibold leading-[22px]">
                  Every brain is measured
                </h3>
              </div>
              <p className="mt-2 text-sm leading-[21px] text-ink-2">{a.brainLine}</p>
              <p className={`${mono} mt-3 text-xs leading-4 text-subtle`}>
                sends · replies · verified cards · run cost · 90% range
              </p>
            </div>
            <div className="rounded-[14px] border border-line bg-card p-4 md:p-6">
              <h3 className="text-[15px] font-semibold leading-[22px]">
                What still needs you
              </h3>
              <p className="mt-2 text-sm leading-[21px] text-ink-2">{a.needsYou}</p>
              <p className="mt-2 text-sm leading-[21px] text-ink-2">
                Everything else goes ahead, and you can pause it.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Honest status */}
      <section className={`${section} bg-card`}>
        <div className="mx-auto max-w-[1040px]">
          <div className="flex max-w-2xl flex-col gap-3">
            <h2 className={h2}>What works today, and what is next</h2>
            <p className="text-base leading-6 text-ink-2 md:text-[17px] md:leading-[26px]">
              It is a beta. Here is where it stands on{" "}
              <span className={mono}>1 Dec 2026</span>.
            </p>
          </div>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {[
              { label: "Live today", items: liveToday, tone: "bg-success-soft text-success-ink" },
              { label: "In beta", items: inBeta, tone: "bg-warn-soft text-warn-ink" },
              { label: "Coming next", items: comingNext, tone: "bg-neutral-soft text-ink-3" },
            ].map((col) => (
              <div key={col.label} className="rounded-[14px] border border-line bg-page p-4">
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
          <p className="mt-6 text-sm leading-[21px] text-muted">
            You bring your own AI (Claude, ChatGPT, Codex, Grok Bot or a local
            model) and pay its bill.{" "}
            <Link href="/pricing" className="text-accent underline underline-offset-4">
              See pricing
            </Link>
            .
          </p>
        </div>
      </section>

      {/* Close */}
      <section className={section}>
        <div className="mx-auto flex max-w-[1040px] flex-col gap-5">
          <h2 className={`${h2} max-w-2xl`}>{a.close}</h2>
          <div>
            <ApplyButton slug={a.slug} />
          </div>
          <div className="mt-6">
            <p className="text-sm font-semibold text-ink">Also built for</p>
            <ul className="mt-2 flex flex-wrap gap-x-5 gap-y-2">
              {others.map((o) => (
                <li key={o.slug}>
                  <Link
                    href={`/for/${o.slug}`}
                    className="text-sm text-accent underline underline-offset-4 hover:text-accent-strong"
                  >
                    {o.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/run-3-businesses"
                  className="text-sm text-accent underline underline-offset-4 hover:text-accent-strong"
                >
                  Running three businesses
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
