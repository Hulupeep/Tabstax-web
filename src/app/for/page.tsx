import type { Metadata } from "next";
import Link from "next/link";
import { audiences } from "@/data/audiences";

export const metadata: Metadata = {
  title: "Who HeyStax is for",
  description:
    "Roles that run the day-to-day for founders, small businesses, owners stepping back, agencies, trades, charities and teams already running AI.",
  alternates: { canonical: "https://heystax.ai/for" },
};

export default function ForIndexPage() {
  return (
    <div className="hs hs-auto-dark bg-page text-ink">
      <section className="px-4 pb-12 pt-12 sm:px-6 md:pb-20 md:pt-[72px] lg:px-12">
        <div className="mx-auto flex max-w-[1040px] flex-col gap-6">
          <h1 className="max-w-[900px] text-[34px] font-semibold leading-10 tracking-[-0.02em] md:text-[56px] md:leading-[1.12]">
            Same roles. Your kind of business.
          </h1>
          <p className="max-w-[720px] text-base leading-6 text-ink-2 md:text-[19px] md:leading-[30px]">
            HeyStax gives each part of your work a role with a job, limits and a
            record. Pick the page closest to you.
          </p>
          <div className="mt-4 overflow-hidden rounded-[14px] border border-line bg-card">
            {[
              ...audiences.map((a) => ({ href: `/for/${a.slug}`, label: a.label, summary: a.summary })),
              {
                href: "/run-3-businesses",
                label: "Running three businesses",
                summary: "One person, three businesses, two decisions a day.",
              },
            ].map((x) => (
              <Link
                key={x.href}
                href={x.href}
                className="flex min-h-11 flex-col gap-1 border-b border-divider px-4 py-3 last:border-b-0 hover:bg-sunken focus-visible:outline-2 focus-visible:outline-accent sm:flex-row sm:items-baseline sm:gap-6"
              >
                <span className="w-56 flex-none text-[15px] font-semibold text-ink">{x.label}</span>
                <span className="text-sm leading-[21px] text-ink-2">{x.summary}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
