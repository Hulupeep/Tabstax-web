import type { Metadata } from "next";
import Link from "next/link";
import { dashBetaUrl } from "@/lib/routes";

// The December 2027 vision (Tabstax-web #69). It is a vision page: each part says whether it works today, is in
// beta, or is the 2027 part, checked against the help-site ledger on 1 Dec 2026.
const APPLY_URL = dashBetaUrl("vision");

export const metadata: Metadata = {
  title: "The organisation that outlives its intelligence",
  description:
    "HeyStax in December 2027: your organisation holds its mission, memory, roles and evidence. The intelligence running it can be replaced. What it learns stays.",
  alternates: { canonical: "https://heystax.ai/vision" },
  openGraph: {
    title: "Replaceable intelligence. Persistent organisation. Compounding capability.",
    description:
      "The organisation exists independently of whichever intelligence happens to be operating it.",
    url: "https://heystax.ai/vision",
  },
};

const mono = "font-geist-mono tnum";
const section = "border-t border-line px-4 py-12 sm:px-6 md:py-20 lg:px-12";
const h2 =
  "text-[26px] font-semibold leading-8 tracking-[-0.01em] md:text-[32px] md:leading-10";

type State = "today" | "beta" | "2027";

const holds: { name: string; body: string; state: State }[] = [
  {
    name: "Mission and goals",
    body: "Why each business exists and the result it is working toward. Set once. Worked every night.",
    state: "today",
  },
  {
    name: "Decisions and memory",
    body: "What was decided, by whom and why. It does not live in one chat or one head.",
    state: "today",
  },
  {
    name: "Roles and authority",
    body: "The jobs, who holds them, and what each may do without asking. Money and production wait for a yes.",
    state: "today",
  },
  {
    name: "Commercial evidence",
    body: "Sends, replies, signups and payments, credited to the role and the work that earned them.",
    state: "beta",
  },
  {
    name: "Capability ledger",
    body: "What each role can do, what it achieves, and how that is measured. Scored for every brain that runs it.",
    state: "beta",
  },
  {
    name: "Independent evaluation and trust",
    body: "No role grades itself. Quality, judgment and safety are recorded by someone else, against a test the role cannot change.",
    state: "beta",
  },
  {
    name: "Organisational learning",
    body: "What worked is written into the organisation, so the next intelligence starts with it. Across your businesses, it compounds.",
    state: "2027",
  },
];

const brains = ["Grok Bot", "Dots", "Hermes", "Claude", "Codex", "Future agents"];

const not = ["A multi-agent platform", "A task manager", "Another AI assistant"];

function StateChip({ state }: { state: State }) {
  const tone =
    state === "today"
      ? "bg-success-soft text-success-ink"
      : state === "beta"
        ? "bg-warn-soft text-warn-ink"
        : "bg-neutral-soft text-ink-3";
  const word = state === "today" ? "Works today" : state === "beta" ? "In beta" : "By 2027";
  return (
    <span
      className={`inline-flex h-[22px] flex-none items-center self-start rounded-full px-2 text-xs font-semibold ${tone}`}
    >
      {word}
    </span>
  );
}

function ApplyButton() {
  return (
    <a
      href={APPLY_URL}
      data-testid="vision-apply"
      className="inline-flex h-11 items-center justify-center rounded-[10px] bg-ink px-5 text-[15px] font-semibold text-page transition-opacity duration-[120ms] hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
    >
      Apply for the beta
    </a>
  );
}

function Connector() {
  return <span aria-hidden="true" className="mx-auto block h-8 w-px bg-line-control" />;
}

export default function VisionPage() {
  return (
    <div className="hs hs-auto-dark bg-page text-ink">
      {/* Hero */}
      <section className="px-4 pb-12 pt-12 sm:px-6 md:pb-20 md:pt-[72px] lg:px-12">
        <div className="mx-auto flex max-w-[1040px] flex-col gap-6">
          <p className="text-[15px] leading-[22px] text-muted md:text-[17px] md:leading-[26px]">
            Where HeyStax is going. <span className={mono}>December 2027</span>.
          </p>
          <h1 className="max-w-[900px] text-[34px] font-semibold leading-10 tracking-[-0.02em] md:text-[56px] md:leading-[1.12]">
            The organisation that outlives its intelligence.
          </h1>
          <p className="max-w-[720px] text-base leading-6 text-ink-2 md:text-[19px] md:leading-[30px]">
            Models change every few months. Your business should not start again
            each time. HeyStax holds the organisation: its mission, its memory,
            its roles and what it has learned. The intelligence running it can be
            replaced. The organisation stays, and gets better.
          </p>
          <p className="max-w-[720px] text-[17px] font-semibold leading-[26px] text-ink md:text-[21px] md:leading-8">
            Replaceable intelligence. Persistent organisation. Compounding
            capability.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-5">
            <ApplyButton />
            <p className="text-sm leading-5 text-muted">
              This page is a vision. Each part says what works today.
            </p>
          </div>
        </div>
      </section>

      {/* The three layers */}
      <section className={`${section} bg-card`}>
        <div className="mx-auto max-w-[1040px]">
          <div className="flex max-w-2xl flex-col gap-3">
            <h2 className={h2}>Three layers. Only one of them is replaceable.</h2>
            <p className="text-base leading-6 text-ink-2 md:text-[17px] md:leading-[26px]">
              You set the direction. HeyStax holds the organisation. Intelligence
              does the work, and a challenger is always trying to do it better.
            </p>
          </div>

          <div className="mt-10 flex flex-col">
            {/* Owner */}
            <div className="rounded-[14px] border border-accent bg-accent-soft p-4 md:p-6">
              <p className={`${mono} text-xs uppercase tracking-[0.06em] text-accent-strong`}>
                The owner
              </p>
              <p className="mt-2 text-[17px] font-semibold leading-[26px] text-ink">
                Intent · values · capital · mission
              </p>
              <p className="mt-1 text-sm leading-[21px] text-ink-2">
                The part that is yours and stays yours. You give direction and say
                yes to what cannot be undone.
              </p>
            </div>
            <Connector />

            {/* HeyStax */}
            <div className="rounded-[14px] border border-line-control bg-page p-4 md:p-6">
              <p className={`${mono} text-xs uppercase tracking-[0.06em] text-ink-3`}>
                HeyStax
              </p>
              <p className="mt-2 text-[17px] font-semibold leading-[26px] text-ink">
                The persistent organisation
              </p>
              <p className="mt-1 text-sm leading-[21px] text-ink-2">
                Seven things it holds, in your account, whoever is doing the work.
              </p>
              <ul className="mt-4 overflow-hidden rounded-[14px] border border-line bg-card">
                {holds.map((x) => (
                  <li
                    key={x.name}
                    className="flex flex-col gap-1 border-b border-divider px-4 py-3 last:border-b-0 md:flex-row md:items-baseline md:gap-6"
                  >
                    <span className="flex items-center gap-2 md:w-72 md:flex-none">
                      <span
                        aria-hidden="true"
                        className="block h-[9px] w-[9px] flex-none rounded-[2px] bg-ink-3"
                      />
                      <span className="text-[15px] font-semibold leading-[22px] text-ink">
                        {x.name}
                      </span>
                    </span>
                    <span className="flex-1 text-sm leading-[21px] text-ink-2">{x.body}</span>
                    <StateChip state={x.state} />
                  </li>
                ))}
              </ul>
            </div>
            <Connector />

            {/* Intelligence */}
            <div className="grid gap-4 md:grid-cols-2">
              <div className="rounded-[14px] border border-line bg-page p-4 md:p-6">
                <div className="flex flex-wrap items-center gap-2">
                  <p className="text-[17px] font-semibold leading-[26px] text-ink">
                    Live intelligence
                  </p>
                  <StateChip state="today" />
                </div>
                <p className="mt-1 text-sm leading-[21px] text-ink-2">
                  Executes the missions. It builds, sells and drafts under the
                  roles, inside their limits, and every action is recorded.
                </p>
              </div>
              <div className="rounded-[14px] border border-dashed border-line-empty bg-sunken p-4 md:p-6">
                <div className="flex flex-wrap items-center gap-2">
                  <p className="text-[17px] font-semibold leading-[26px] text-ink">
                    Challenger intelligence
                  </p>
                  <StateChip state="2027" />
                </div>
                <p className="mt-1 text-sm leading-[21px] text-ink-2">
                  Tests better strategies. It works the same goals in shadow,
                  with nothing sent, and takes over only when the evidence says
                  it is at least as good.
                </p>
              </div>
            </div>
            <ul className="mt-4 flex flex-wrap gap-2">
              {brains.map((b) => (
                <li
                  key={b}
                  className={`${mono} inline-flex h-8 items-center rounded-full border border-line bg-page px-3 text-[13px] text-ink-2`}
                >
                  {b}
                </li>
              ))}
            </ul>
            <p className="mt-3 text-sm leading-[21px] text-muted">
              Any of these can hold a role today. You bring them and pay their
              bill. None of them holds your organisation.
            </p>
          </div>
        </div>
      </section>

      {/* What it is not */}
      <section className={section}>
        <div className="mx-auto grid max-w-[1040px] gap-8 md:grid-cols-2">
          <div className="flex flex-col gap-3">
            <h2 className={h2}>A self-improving organisation with interchangeable intelligence.</h2>
            <p className="text-base leading-6 text-ink-2 md:text-[17px] md:leading-[26px]">
              The organisation exists independently of whichever intelligence
              happens to be operating it. Swap the model and the mission, the
              record and the lessons are still there on Monday.
            </p>
          </div>
          <div>
            <p className="text-[15px] font-semibold leading-[22px] text-ink">What it is not</p>
            <ul className="mt-3 overflow-hidden rounded-[14px] border border-line bg-card">
              {not.map((x) => (
                <li
                  key={x}
                  className="border-b border-divider px-4 py-3 text-sm leading-[21px] text-ink-2 last:border-b-0"
                >
                  <span className="text-muted line-through decoration-line-control">{x}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Honest status */}
      <section className={`${section} bg-card`}>
        <div className="mx-auto max-w-[1040px]">
          <div className="flex max-w-2xl flex-col gap-3">
            <h2 className={h2}>How far along it is</h2>
            <p className="text-base leading-6 text-ink-2 md:text-[17px] md:leading-[26px]">
              On <span className={mono}>1 Dec 2026</span>: missions, roles, limits
              and the record work today. Evidence and scoring are in beta. On
              the numbers we see now, a scorecard shows what each brain did. It
              does not yet prove a new one sells as well. The challenger and
              the learning that compounds are what we build next.
            </p>
          </div>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-5">
            <ApplyButton />
            <Link
              href="/for"
              className="text-sm text-accent underline underline-offset-4 hover:text-accent-strong"
            >
              See it for your kind of business
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
