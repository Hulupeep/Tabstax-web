import type { BlogPost } from "../blog-types";

export const post: BlogPost = {
  slug: "cancelled-is-not-cleaned-up",
  title: "Cancelled Is Not Cleaned Up",
  seoTitle: "AI Agent Cancellation Needs Cleanup Proof",
  seoDescription: "A new controlled study found cancelled agent sandbox creates left containers alive. Treat cancellation and verified cleanup as separate states.",
  date: "2026-12-06",
  author: "Colm Byrne",
  kicker: "Agentic Engineering",
  excerpt: "The agent has stopped. Its remote container may still exist. Reliable systems keep cleanup ownership visible until the outside world confirms the resource is gone.",
  keywords: [
    "AI agent cancellation",
    "agent cleanup",
    "software agent reliability",
    "agent audit trail",
    "human AI teams",
  ],
  faq: [
    {
      q: "Does a cancelled agent operation mean its remote resources are gone?",
      a: "No. Cancellation can describe what happened to the caller while a remotely created container, process or job remains. Verify the resource at the system that owns it.",
    },
    {
      q: "What should an agent work record show after cancellation?",
      a: "Show the caller state, the remote resource state, who owns cleanup, the next check and the evidence required before calling cleanup complete.",
    },
  ],
  content: `The test run has gone wrong, so the founder presses stop. The agent reports that it was cancelled. The dashboard goes quiet. Somewhere else, the container it created is still alive.

That is not a dramatic robot escape. It is an ordinary distributed-systems failure: the caller stopped waiting after the remote service accepted the request, but before the new resource's identity came back. Without that identity, the usual delete path had nothing to delete.

The useful design rule is simple: **cancelled describes the caller; cleaned up describes the outside world.** A trustworthy agent product should keep those states separate and leave cleanup with a named owner until the remote system provides evidence.

## The six failures that matter

You Liu and Quanchao Lu's [Cancellation Is Not Reclamation](https://arxiv.org/abs/2612.04803), submitted on 3 December 2026, compares 15 execution components and eight measurement cases. Its controlled study focuses on OpenSandbox creating Docker containers.

There were 18 main trials. In all 12 normal-destroy and known-identifier controls, the SDK issued a delete and the container was absent at the first check after the call returned. In all six trials cancelled after the backend accepted the create but before it delivered the identifier, the container remained present for more than 30 seconds. Finite-lifetime containers were later reclaimed by expiry. Manual-lifetime containers were removed administratively after observation. A separate default-lifetime check found reclamation at about 600 seconds.

This is measured behaviour in one implementation, on one host, under a deliberately placed cancellation. Six retained-resource trials are enough to expose the failure window, not to estimate its rate in production. The manual cases are right-censored because the researchers removed them; configured capacity is not the same as actual utilisation or a cloud bill. The paper's create-intent reconciliation is a design recommendation rather than an evaluated fix.

The authors provide a [versioned artifact](https://github.com/LIUYOU2015/execution-contract-artifact) with code and data. That improves inspectability, but this remains a workshop paper and a narrow systems experiment. Its value is the distinction it proves, not a universal claim about every sandbox or agent framework.

## Give cleanup its own promise

An agent harness often has a neat terminal state for the turn: done, failed or stopped. That state helps a person understand whether the worker will say anything else. It does not answer whether a browser session, container, scheduled job, lock or external process still exists.

The second promise needs its own record. What operation was attempted? Which system owns the resource? Did ownership transfer before the caller lost the response? What acknowledgement came back? Which failure window occurred? What fact will count as cleanup complete?

These questions are adapted from the paper's operation-level contract. They turn “we cancelled it” into a claim someone can check. If the identifier is known, the owner can issue a targeted delete and verify absence. If it is not known, the system needs another recovery route: a create-intent key that the provider can look up, a bounded lifetime, or a reconciliation process that finds resources created for that intention.

Expiry is a backstop, not immediate cleanup. A ten-minute lifetime may be acceptable for an isolated test container and unacceptable for a browser holding customer data or a job continuing to call a paid API. The policy belongs to the risk of that resource, not to the reassuring wording of the stop button.

## Different products solve different parts

[AgentGrid's changelog](https://agentgrid.sh/docs/changelog) documents stopping a CLI worker's whole process tree and keeping a stopped Codex lead busy until Codex has fully exited. It also documents Mac startup cleanup of stray background jobs. Its 3 December board lets a coordinator filter work that is running or waiting. Those are useful controls and visible lifecycle states. The notes do not establish reclamation for every remote resource a worker may have created.

[Puffle's chat documentation](https://puffle.ai/docs/chat) says its stop control ends ongoing work and explicitly warns that stopping does not undo an action that has already completed. Its automation documentation keeps results in run history. That is an honest boundary: the local control and the external effect are different facts.

Neither comparison is an independent product test. They show useful ways to expose a worker's state and avoid claiming reversal. The new paper adds a sharper question for any product demo: after stopping during resource creation, where is the proof that the specific outside resource is absent?

## What this means for HeyStax

The [HeyStax shipped ledger](https://hulupeep.github.io/TabStax-Help/docs/shipped-ledger) documents typed records with grants and an audit log, plus next-action fields for state, who or what it is waiting on, when to check again and how to tell it is done. Those are live foundations for carrying a cleanup obligation after a worker stops.

They do not automatically discover an orphaned container. The product implication is smaller and more useful: do not let a worker's cancelled turn close the card that owns the external effect. Move it to cleanup pending, preserve the original operation identity, name the system or person responsible, set the next check and attach target-side evidence before marking it done.

That also applies outside software. A construction agent may stop while an equipment booking is being created. A research agent may stop after an instrument service accepts a run. A community organiser may cancel a workflow while a mailing provider is preparing a send. The external systems and acceptable lifetimes differ. The need to preserve ownership does not.

## Run one small failure-window test

Use a disposable local service that creates a named resource. Write the story first: “As the person who stops a worker, I can see whether its external resource still exists and who owns cleanup until absence is verified.”

Run an uninterrupted control, then inject cancellation after the service accepts the create but before it returns the identifier. The acceptance criteria are concrete. The caller must show cancelled without claiming cleaned up. The work record must remain open with cleanup pending. A stable create-intent reference, resource identifier or reconciliation result must connect the attempt to the target. Completion requires a target-side absence check. A bounded lifetime must be recorded and observed if direct deletion cannot happen.

Keep the starting revision, exact cancellation point, service log, work-state transitions, delete request, absence check and final timestamp together. Include a sentinel resource that should remain, so a broad “delete everything” cleanup cannot earn a pass. Run the same case after a worker replacement to see whether cleanup ownership survives the handoff.

One fixture will not establish a production failure rate. It will tell you whether your system can distinguish a quiet agent from a quiet outside world. That is the proof a stop button owes the person who pressed it.

Sources checked 6 December 2026. Research measurements come from the 3 December preprint and its public artifact. Product comparisons come from official documentation. The HeyStax workflow and experiment are recommendations, not claims of automatic orphan detection.`,
};
