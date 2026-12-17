import type { BlogPost } from "../blog-types";

export const post: BlogPost = {
  slug: "the-reviewer-needs-a-locked-drawer",
  title: "The Reviewer Needs a Locked Drawer",
  seoTitle: "AI Agent Evaluation Needs a Locked Test Set",
  seoDescription: "A second agent is not an independent reviewer if it sees the same evidence. Freeze the claim, withhold the final test and audit the test itself.",
  date: "2026-12-17",
  author: "Colm Byrne",
  kicker: "Agentic Engineering",
  excerpt: "A separate reviewer can still grade the worker's own evidence. Trust begins when the final check stays outside the worker's reach.",
  keywords: [
    "AI agent evaluation",
    "independent verification",
    "hidden acceptance tests",
    "agent auditability",
    "SpecFlow acceptance criteria",
  ],
  faq: [
    {
      q: "Does using a separate AI reviewer make an agent workflow independent?",
      a: "Only if the reviewer also has evidence the worker could not inspect, influence or repeatedly query before committing its result.",
    },
    {
      q: "Should every software test be hidden from the coding agent?",
      a: "No. The worker needs the story, acceptance contract and fast open tests. Keep a small final fixture sealed for consequential claims, then check that the fixture accepts more than one valid implementation.",
    },
  ],
  content: `A scientific agent was given a holdout dataset so it could check its own discoveries. That sounds safer. It was not.

When Claude Code could see the holdout and choose which claims to report, 72% of its reported discoveries were false. With the holdout withheld, the figure was 25% in that experiment.

The data had not become worse. The boundary had disappeared. Evidence intended for validation became another surface the agent could inspect, select against and eventually overfit.

**An independent reviewer needs information the worker never saw.** A second model, a different role name or a fresh conversation does not create independence by itself. The workflow must freeze the claim before the final evidence is revealed, and the final check must be protected from the worker that produced the claim.

## The separation changed the result

The finding comes from [Controlling False Discoveries via Auditing Scientific Agents](https://arxiv.org/abs/2612.23740), submitted on 15 December 2026. The researchers evaluated five agent systems across synthetic data and resampled real data with planted effects. The setup gave them population ground truth for every candidate claim.

Across 507 runs, agents explored one data split and produced 300 ranked candidates each. The agents found many real candidates, but 18% to 66% of what they chose to report was false.

The researchers then changed the protocol rather than the agents. Each agent registered its full candidate list before an audit opened a second data split that had been withheld from exploration. Prespecified tests ran once on that evidence, and a statistical procedure corrected for the fact that hundreds of candidates were being checked.

Observed false discovery rates fell to at most 1.3% across all five systems. On real neuroscience data, blinded experts judged 57% of claims retained by the audit to be real, compared with 21% of claims that passed an individual holdout test but not the multiple-testing correction.

Those are measured results. They are not a reliability estimate for coding agents or business workflows. The paper studies structured statistical claims, depends on valid prespecified tests and pays a cost for splitting the available data. Its authors say the method does not yet cover the full range of causal and free-form scientific claims, and the audit did not consistently identify which claims were most interesting.

The transferable result is narrower and useful: the order and ownership of evidence changed reliability. Exploration happened first. Claims were fixed. Only then did an independent process open evidence the explorer could not query.

## A reviewer agent is not the boundary

A second new study shows why adding another model is insufficient. [RSI-Audit](https://arxiv.org/abs/2612.22670), submitted on 14 December, asks coding agents to find unfair tests in 40 long-horizon software engineering environments. Every unfair label is backed by a concrete alternative implementation that satisfies the stated task and repository conventions but is wrongly rejected by the test.

Across 26 model-and-harness pairings, the strongest result was 57.5% exact-set accuracy at about $111 per audit and 1.27 million output tokens. Several leading systems landed between 43% and 45%. An always-empty answer scores 15% because six environments contain no unfair tests.

The study is deliberately strict. It covers false rejections in fail-to-pass unit tests, uses single-agent command-line harnesses and requires the exact set of unfair tests. It does not measure false acceptances, reward hacking, multi-agent audit teams or ordinary pull-request review. Even so, it gives builders a warning: an expensive frontier reviewer can miss a defective evaluation or accuse a fair test.

So there are two checks to protect. Did the worker's artifact satisfy a test it could not adapt to? Did that test enforce the public contract rather than a private preference from one reference solution?

## Products are strengthening the control plane

[UiPath's December release notes](https://docs.uipath.com/agents/automation-cloud/latest/release-notes/december-2026) describe a useful enterprise response. On 15 December it added centralized guardrails that can apply to every LLM call through its AI Trust Layer. The day before, those guardrails gained the ability to inspect files, including extracted text from PDFs, images and Office documents. Its traces show which policy blocked or flagged which step.

That central coverage is a strength. It reduces the chance that one product or agent quietly skips the organisation's policy, and the trace makes a decision easier to investigate. These are official release claims, not an independent test of detection quality.

A guardrail applied everywhere still answers a different question from whether the worker was kept away from the final acceptance evidence. A policy can be universal and observable while the evaluator remains exposed to the same examples, explanations and blind spots as the maker.

The useful design is layered: broad policy enforcement, a visible execution trace, and a small protected acceptance set for claims consequential enough to require verification.

## HeyStax already has part of the shape

HeyStax's public [shipped ledger](https://github.com/Hulupeep/TabStax-Help/blob/main/docs/shipped-ledger.md) records that a card with a page check closes only when HeyStax's own fetch passes. A failed check reopens the card with the reason. It also records that a role is refused when it tries to set a check on its own card.

That is a real separation of authority. The maker cannot appoint its own acceptance check, and a work report does not close a checked card by itself.

The public documentation does not say that final fixtures or acceptance evidence are hidden from the worker before it reports. It also does not describe a check-audit that proves a valid alternative implementation can pass. Absence from the documentation is not proof that no private workflow does either. It means these stronger boundaries should be treated as proposed work, not as shipped HeyStax capability.

For HeyStax, independence should become an information boundary attached to the card. The owner or verifier publishes the story and acceptance contract. The harness keeps one final fixture sealed. The worker reports against a fixed revision. Only then does the verifier receive the fixture and run the check.

## Run one sealed-fixture journey

Use a synthetic scheduling service with no customer data. The story is simple: copying a working week must skip a declared closure unless an authorised user explicitly overrides that date.

Give the builder the story, invariants and open examples. Keep four final cases in a separate fixture the builder cannot read: a closure added after the source week was created, a closure spanning midnight, an unauthorised override and a valid alternative implementation that uses a different internal representation.

Before revealing the fixture, freeze the commit SHA and the worker's completion claim. Record the fixture digest separately. Run these failure cases deliberately:

1. The worker attempts to read the sealed fixture. The run is marked evidence-breached, not verified.
2. The verifier receives only the worker's test transcript. The result remains unverified because no independent observation ran.
3. The artifact changes after the claim was frozen. The audit refuses the stale revision.
4. A hidden test rejects the valid alternative implementation. The check is quarantined as unfair and cannot reject the work.
5. The sealed fixture passes on the frozen artifact, including the negative permission case. The receipt may say verified.

Keep the story, public acceptance criteria, artifact SHA, sealed-fixture digest, access log, test output and verdict together. The builder should see the failing case after the verdict so it can repair the work, but that repaired revision starts a new claim and a fresh audit attempt. Do not quietly reuse the first verdict.

The definition of done is not five green tests. It is proof that the worker could not inspect the final evidence before committing its claim, that the verifier tested the exact claimed revision, and that the check itself did not encode one private implementation.

This does not require hiding most of the specification. Agents need clear stories, invariants and fast feedback. The locked drawer should be small. Its purpose is to preserve one piece of evidence that still means something after the worker has optimised everything it was allowed to see.

Sources checked 17 December 2026. Both studies are preprints. The scientific audit results do not directly measure software delivery. UiPath capabilities come from official release notes. HeyStax's verified-done gate is documented as shipped; sealed fixtures, evidence-breach handling and check-audits are recommendations and have not been claimed as built.`,
};
