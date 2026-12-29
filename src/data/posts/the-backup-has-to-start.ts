import type { BlogPost } from "../blog-types";

export const post: BlogPost = {
  slug: "the-backup-has-to-start",
  title: "The Backup Has to Start",
  seoTitle: "AI Agent Failover: Test the Backup Runner",
  seoDescription: "A second model only helps if the unattended runner can start it. Test the fallback in the real execution environment and record why each route stopped.",
  date: "2026-12-29",
  author: "HeyStax Editorial",
  kicker: "Agentic Engineering",
  excerpt: "An agent runner can mistake a missing local dependency for a provider quota problem. Prove the backup can start, and keep each failure attached to its cause.",
  keywords: ["AI agent failover", "scheduled agents", "agent reliability", "model fallback", "runtime checks"],
  faq: [
    { q: "Is a second model enough to make an agent routine reliable?", a: "It is a candidate route. Test that the unattended runner can start it, access the approved inputs and complete a small checked task when the primary route is unavailable." },
    { q: "What should happen if the backup cannot start?", a: "Record the failure against the affected runner or route. Leave shared provider quota unchanged unless there is evidence that the provider actually refused the account for quota." },
  ],
  content: `Imagine a shop owner waiting for a morning stock exceptions report. The main agent reaches its usage limit before it starts. A second model is configured. The scheduled job switches to it, then ends before the replacement reads a line of stock data.

Later, the owner runs the same command in a terminal and it works. The terminal loads a dependency the unattended job cannot find. By then the job has reported that the provider is out of quota. Another worker on a healthy machine can see that report and park work that it could have done.

Two things went wrong in this example. The backup could not start where it was needed. Then a fault on one machine was reported as a limit on a shared account. **A backup route needs proof that it can start under the actual runner, and a failure needs to stay attached to what failed.**

## What changed this week

[AgentGrid's 25 December release notes](https://agentgrid.sh/docs/changelog) say Auto-switch can now move a scheduled run off an account that is out of usage. Its [Auto-switch guide](https://agentgrid.sh/docs/concepts/auto-switch) describes separate controls for moving between accounts and changing models. It also documents an important limit: for OpenCode credit errors, if it cannot identify the exhausted provider from an error or current usage reading, it does not replay the prompt based on a guess.

That makes the choices legible: try an eligible alternative, wait when appropriate, or report what the system could determine. This is documented product behaviour, with no measured recovery rate attached to it.

[Puffle's automation guide](https://puffle.ai/docs/automations) describes a different piece of the job. A routine has standing instructions, a trigger and the connections it needs. The guide tells users to confirm the account, resource and permissions before saving and points them to run history for results. That is useful even with one model: an engine that answers a test prompt still cannot prepare the right report if it cannot read the intended source.

Switching, access and completion are separate checks. The most useful status describes which one was actually observed.

## A local failure should stay local

A provider response saying an account has exhausted its allowance can justify pausing routes that use that allowance. A runtime missing from one machine's search path says something about that machine. An expired login has a different remedy again. If the cause is unknown, the record should say what was observed and what remains unknown.

The categories affect who has to act. A local startup failure goes to the person or system that owns the runner. A confirmed allowance limit goes to the router, with the affected account or model and its reset where known. A stale login needs someone with authority to reconnect it. One broad “unavailable” flag can hide every one of those distinctions.

There is a good argument for keeping a small route list. In [Avoiding fallback in distributed systems](https://aws.amazon.com/builders-library/avoiding-fallback-in-distributed-systems/), published in December 2019, AWS engineer Jacob Gabrielson explains why alternate mechanisms that are rarely exercised can introduce hard-to-test failure paths and change the load on dependencies. That is operational experience and design guidance. It does not measure agent reliability, but the question travels: if the backup is only used on a bad day, when will you find out that it never worked?

A single, reliable route with a clear hand-back can be better than three rarely used backups. Where a backup earns its place, run it occasionally on a tiny task through the same scheduler, service account, working directory and authorised connection profile. A version check proves the process can start. A small end-to-end check can also show that it can read the expected input and leave a usable result. Neither says it is qualified for every kind of work.

## What this means for HeyStax

The [HeyStax bounded runs guide](https://hulupeep.github.io/TabStax-Help/topics/agents/bounded-runs.html) documents a repo CLI path for a compatible worker that checks and wraps a model route, with fallback across configured options. The page marks the broader capability partial and distinguishes repo CLI availability from npm. It does not establish that every scheduled role has a working replacement on every host.

For HeyStax, the useful addition to a route record is a small receipt: which runner tried which route, when it last started successfully, what it could verify, and how widely any failure applies. Keep this with the role or routine so a person can see why work moved. A change of engine should still leave the original task, its approvals and its acceptance check intact.

## Run one cold-switch drill

Take a sandbox version of the stock report. The story: as the owner, I receive one checked draft when the main route is unavailable, or I can see exactly why the routine could not finish. Give the worker a synthetic stock file, a fixed list of expected exceptions and no permission to send a message.

Use the actual unattended runner with a test configuration. Run a healthy control; then simulate a confirmed limit on the primary route with a usable backup, a confirmed limit with a backup that cannot start, and a local-only startup failure with no provider quota response. Keep a second healthy runner sharing the test allowance. The local-only failure must leave that runner eligible. The mixed case must retain the real limit and the separate startup error. The successful switch must produce one correct draft, with the same acceptance check as the control.

Save the story version, runner and route, launch result, refusal category, allowance state before and after, artifact and verification receipt. Compare the time to a usable result and the time it took a person to understand a failed run. If the second route cannot repeatedly pass that small drill, keep it out of the rotation and fix the launch path before counting it as capacity.

The point of a backup is to let people step away. Test it where it will actually have to work while they are gone.

Sources checked 29 December 2026. Competitor descriptions come from official documentation. The story is hypothetical, and the proposed HeyStax drill has not been run.`,
};
