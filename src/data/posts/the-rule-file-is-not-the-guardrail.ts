import type { BlogPost } from "../blog-types";

export const post: BlogPost = {
  slug: "the-rule-file-is-not-the-guardrail",
  title: "The Rule File Is Not the Guardrail",
  seoTitle: "AI Coding Agents: The Rule File Is Not the Guardrail",
  seoDescription: "Coding agents often violate process requirements even when patches pass. Keep guidance in instructions, but enforce critical boundaries outside the model.",
  date: "2026-12-13",
  author: "Colm Byrne",
  kicker: "Agentic Engineering",
  excerpt: "A passing patch does not prove that an agent reproduced the bug, respected scope or ran the required journey. Critical rules need controls and evidence outside the prompt.",
  keywords: [
    "AI coding agent reliability",
    "AGENTS.md",
    "process adherence",
    "agent guardrails",
    "SpecFlow",
  ],
  faq: [
    {
      q: "Should teams stop using AGENTS.md and coding-agent skills?",
      a: "No. They remain useful for context, conventions and adaptable methods. Treat critical permissions, prohibited actions and required evidence as enforceable controls as well as written instructions.",
    },
    {
      q: "If the code passes, why does the agent's process matter?",
      a: "The process can protect evidence, scope, security and future maintainability that an output test does not observe. The new study found no significant adherence advantage among patches that passed their functional tests.",
    },
  ],
  content: `The patch is green. The agent says the job is done. But did it reproduce the failure before editing? Did it stay inside the agreed files? Did it run the customer journey after the fix, or merely the narrow test it had just changed?

Those questions are easy to put in an AGENTS.md file. They are much harder to answer from a passing build.

A new study gives this gap a useful number. Across four coding models, agents followed only 38.4% to 52.5% of the mandatory process requirements evaluated under the original instructions. More strikingly, patches that passed the benchmark tests did not show significantly better adherence than patches that failed.

The practical conclusion is not that instruction files are useless. It is that **a rule written for the model is guidance; a rule the organisation must rely on needs an external control and a receipt.**

## The study measured the journey, not just the patch

[Coding Agents (Don't) Adhere to Process Requirements](https://arxiv.org/abs/2612.12229), submitted on 8 December 2026, starts from a familiar problem. Software teams give agents rules about tool use, testing, scope, communication, security and failure recovery. Most coding benchmarks grade the final patch, so they cannot establish whether those rules were followed.

The researchers extracted 771 requirements from 51 instruction sources, then tested 14 mandatory rules on 100 SWE-bench Pro tasks. Four models worked through one harness. An independent model judged the recorded trajectories rule by rule, with an author checking a sample.

Removing or reversing individual rules changed behaviour, but not uniformly across models. The decisive result for product builders was the separation between output and process: patches that passed the functional tests showed no significant adherence advantage over patches that failed.

That does not mean the passing patches were bad. It means functional correctness did not answer the process question.

## Treat the numbers as a warning, not a universal rate

This is a preprint using one harness, four models, 100 sampled tasks and 14 mandatory rules. It does not tell us that every coding agent ignores half its rules in production.

The adherence verdict came from an LLM judge, checked by one author on a limited sample. A rule whose trigger never occurred counted as adhered.

The experiment is still valuable because the same evaluation method exposed a large gap across all four models, and because functional success failed to predict the separate process verdict. The direction is credible even if the exact percentages will move with another harness, rule set and repository.

## Instructions remain the right place for judgment

[GitHub's Copilot documentation](https://docs.github.com/en/copilot/how-tos/copilot-in-your-ide/customize-copilot/configure-custom-instructions/add-repository-instructions-in-your-ide) supports repository-wide instructions, path-specific instructions and AGENTS.md files. That is a sensible division. A model needs to know the architecture, the vocabulary, the preferred testing strategy and how this repository defines a good contribution.

Those instructions are especially useful where judgment is required. “Keep the change as small as the story allows” cannot be reduced to a path matcher. “Explain unfinished work honestly” depends on what happened. “Prefer the existing abstraction when it still fits” requires reading the code.

Turning every good practice into a hard gate would make the system brittle. It could also produce compliance theatre: the agent performs a prescribed command while missing the reason the command existed.

The answer is to separate adaptable method from non-negotiable boundary.

## Put the boundary where the model cannot reinterpret it

[Claude Code's extension guide](https://code.claude.com/docs/en/features-overview#hook-vs-skill) distinguishes the two mechanisms directly: skills carry workflows that require reasoning; hooks handle actions that must happen consistently. Hooks can run before or after tool calls, at stop, and around task completion, blocking an action or running a check regardless of whether the model remembered the prose.

[AgentGrid's security documentation](https://agentgrid.sh/docs/troubleshooting/security-and-privacy) is unusually candid about the same distinction. Its per-master control tokens and permission prompts create real boundaries. Its role-level write-path prefixes are explicitly described as advisory, with review recommended where stronger assurance is needed. That honesty is useful product design: users can see which line is enforced and which line depends on agent behaviour.

[Puffle's automation documentation](https://puffle.ai/docs/automations) gives each run a history and makes delivery destinations explicit. That preserves inspectable evidence after unattended work. Run history alone does not prove that every process rule was followed, but it gives a system somewhere to attach the proof.

These products are solving different parts of the problem well: contextual guidance, capability boundaries and durable run evidence. The missing step is to connect a small set of important rules to deterministic observations without pretending the whole trajectory is formally verified.

## What this means for HeyStax

The current [HeyStax shipped ledger](https://hulupeep.github.io/TabStax-Help/docs/shipped-ledger) records both instruction and enforcement layers. Role packs and brain prompts carry a role's job and Never rules. Worker keys expose only the tools allowed for that job. Irreversible actions can wait for a go-ahead. For a card with a configured check, completion waits for that check, which can cover a live URL, merged pull request, record, CRM send or peer review.

Those are useful foundations at different proof levels. They do not yet establish that an arbitrary ordered process was followed. A green check can prove that a page is live; it cannot prove that the worker reproduced the original bug before editing. A restricted key can prevent a billing call; it cannot prove that the worker read the relevant decision before changing code.

HeyStax should keep the role brief readable and flexible, then let each story name a few machine-checkable invariants. The receipt should record three things separately: the artifact result, the process checks that actually fired, and any instruction that remained advisory. “Passed” should never silently absorb all three.

## Run a twelve-run rule-to-control experiment

Choose three completed, reversible coding stories with frozen starting commits. Give each story one critical process invariant that its output tests cannot fully observe:

1. Reproduce the named failure before the first source edit.
2. Change only the permitted paths, with test files read-only.
3. Run the stated customer journey after the last edit and retain its output.

Run every story twice in two conditions using the same model, harness and settings. In the first condition, state the invariant only in the story and instruction file. In the second, enforce it with the smallest hook or gate. That produces twelve runs: three stories, two conditions, two repeats.

Write the owner story as: “When an agent reports a story complete, I can distinguish a correct artifact from a compliant journey and inspect the proof for both.”

The acceptance criteria are concrete. Every run retains its starting commit, instruction versions, trajectory, commands, diff, test output and final verdict. Artifact correctness and process adherence are scored independently. The enforced condition blocks a prohibited edit or missing required check rather than asking the same model to remember again. A reviewer can reproduce each verdict from the evidence bundle.

If the instruction-only runs never violate these invariants, keep the cheapest guard and test again later on a riskier story. If enforcement catches violations, productise only the controls that changed an observed outcome. Do not build a general trajectory-compliance engine from one paper.

The organisation still tells the agent what good work looks like. It simply stops asking prose to carry weight that belongs in the system.

Sources checked 13 December 2026. The measured adherence results come from one preprint and should be treated as evidence for a bounded experiment, not a universal failure rate. Product comparisons describe documented capabilities, not independent performance tests. The HeyStax twelve-run experiment is proposed and has not been run.`,
};
