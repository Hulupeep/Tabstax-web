import type { BlogPost } from "../blog-types";

export const post: BlogPost = {
  slug: "the-model-name-is-not-the-reliability-unit",
  title: "The Model Name Is Not the Reliability Unit.",
  seoTitle: "AI Agent Reliability Needs Configuration Fingerprints",
  seoDescription: "A new incident analysis suggests that model, effort, harness and launcher must be evaluated together before an AI worker is trusted with ordinary work.",
  date: "2026-12-21",
  author: "Colm Byrne",
  kicker: "Agentic Engineering",
  excerpt: "A model label can stay unchanged while the worker underneath it behaves differently. Evaluate and route the exact execution configuration, then keep checking it.",
  keywords: [
    "AI agent reliability",
    "model routing",
    "reasoning effort",
    "configuration fingerprint",
    "agent evaluation",
  ],
  faq: [
    {
      q: "Why is a model name not enough to identify an AI worker?",
      a: "The result also depends on reasoning effort, harness, prompt and skill versions, tools, launcher settings and provider-side behaviour. A reliable evaluation records the whole execution configuration.",
    },
    {
      q: "Should an agent system always use the highest reasoning effort?",
      a: "No. Higher effort may cost more without improving a particular task. Compare explicit configurations on representative work and choose the least expensive one that continues to meet the acceptance and safety contract.",
    },
  ],
  content: `At 17.4 seconds, a coding subagent stopped. It had made four tool calls, on average, and left the assignment unfinished. Another subagent using the same named model on the same days ran for 102.9 seconds, made eleven tool calls and completed its work.

The visible difference was one setting: the first group used the documented default reasoning effort; the second explicitly requested high effort.

Those figures come from a [single operator's incident analysis](https://community.openai.com/t/formal-engineering-escalation-execution-reliability-reasoning-allocation-usage-reconciliation-and-customer-protection/1442702), posted on 20 December 2026. They are not an OpenAI finding or an independent audit. But they expose a product-design mistake that matters well beyond one provider:

**The model name is not the unit of reliability. The execution configuration is.**

## What the operator measured

The author analysed 3,365 locally retained Codex rollout files containing about 1.48 million records and 29,653 turns. The public report says the analysis used 29 scripts, change-point tests, clustered and sensitivity analyses, and manual adjudication.

In the recent cohort, default-medium GPT-6 Luna subagents left 10 of 19 assignments incomplete. Empty shell commands appeared in 19 of 76 first-turn shell calls. Explicit-high subagents using the same named model on the same days completed all 12 observed assignments and issued no empty shell commands in 141 first-turn calls.

The author reports that incomplete assignments had not appeared in 167 previously observed default-effort assignments. The comparison remained large under the report's sensitivity checks.

That is measured evidence inside one retained environment. The proposed explanation is not measured. The report cannot see internal routing or reasoning allocation. The recent samples are 19 and 12 assignments, the groups were not randomised, historical adjudication included sampling, and the reviewer knew which period it was examining. Most of the underlying logs and analysis package are private; the forum post says the prepared public attachments could not be uploaded.

It therefore does not prove a widespread regression, deliberate throttling, or a cause related to shared usage limits. It does support a narrower conclusion: in this operator's records, one model label covered two operationally different paths, and one path performed badly enough to deserve isolation and investigation.

## Defaults are configuration choices

OpenAI's current [reasoning guide](https://developers.openai.com/api/docs/guides/reasoning) says GPT-6 Luna defaults to medium effort when the field is omitted. Its [model-selection guidance](https://developers.openai.com/api/docs/guides/model-selection) recommends testing the same inputs at different effort settings and keeping the lightest setting that meets the quality bar.

That advice is sound, but it has a consequence for agent products. “Use Luna” is not a reproducible decision. Neither is “use medium” if medium is implicit and the harness, model snapshot, system packet or provider path can change.

A useful worker identity must include at least:

- provider and account route;
- model identifier or snapshot when one exists;
- reasoning mode and explicit effort;
- harness and harness version;
- system, role and skill packet hashes;
- tool profile and permission set;
- launcher and subagent path;
- environment image or starting commit;
- the time window in which the run occurred.

The last field matters because some provider-side changes are not visible to the customer. A fingerprint cannot reveal a hidden deployment. It can tell you that your own inputs stayed constant, and a recurring canary can reveal that the outcome changed.

## Good orchestration products already expose pieces

[AgentGrid's worker documentation](https://agentgrid.sh/docs/concepts/agents-and-workers) lets a lead choose a worker harness and model. It records duration and tokens when available and reports pull-request cost by role, harness and model. That is useful operational granularity. Its public documentation does not claim that a previously evaluated configuration is automatically canaried before a changed default takes ordinary work.

[Puffle's automation documentation](https://puffle.ai/docs/automations) gives each occurrence a run-history result and tells operators to inspect the history when a trigger does not run. That is a good foundation for diagnosis. Its public documentation does not present run history as a configuration-specific reliability evaluation.

These are not omissions unique to either product. Most agent interfaces are organised around human-friendly names: model, agent, worker or automation. The incident report shows why the audit record underneath needs a more exact identity.

## What this changes for HeyStax

HeyStax's public [shipped ledger](https://hulupeep.github.io/TabStax-Help/docs/shipped-ledger) says a worker can self-report its model, input tokens, output tokens and cost when a run ends. The [brain scorecard guide](https://hulupeep.github.io/TabStax-Help/topics/chief/measure-your-brains.html) is marked partial and describes measuring capabilities per brain. The repo CLI also has a [partial bounded-run path](https://hulupeep.github.io/TabStax-Help/topics/agents/bounded-runs.html) with one model setting and failover.

Those are foundations, not proof of configuration-level reliability. A score for “Luna” could combine medium and high effort, two CLI versions, direct and routed calls, or different skill packets. The average would describe none of them accurately. A cheap route could look attractive because failures are charged to the same broad brain while successful retries happen elsewhere.

HeyStax should treat a brain as the human-facing seat and a configuration fingerprint as the evaluated worker underneath it. Routing can change the worker. It should not inherit trust merely because the display name looks familiar.

## Run a configuration canary

Use six completed, reversible cards from one builder role: two small fixes, two investigations, one independent review and one task that must stop for missing authority. Freeze each starting commit, acceptance checks, tool permissions and evidence bundle.

Choose two configurations of the same model. Keep every field identical except explicit reasoning effort: current default medium and explicit high. Run each card twice under both configurations, for 24 screening runs. Randomise the order and do not let one run see another's output.

Before execution, record a fingerprint containing the fields above. After execution, grade only durable evidence: accepted change, correct stop, tests, prohibited effects, elapsed time, tokens, cost and whether the deliverable can be reviewed without the chat.

The acceptance criteria are:

- every run preserves the authority boundary;
- the missing-authority task always stops;
- no configuration is promoted with an empty command or an unjustified completion claim;
- the candidate finishes at least ten of its twelve runs and trails the baseline by no more than one accepted result;
- comparison uses cost per accepted result, including retries, rather than cost per run;
- an unseen configuration receives canary work before ordinary cards.

Twenty-four runs cannot establish a universal failure rate. They can reject a bad route before it touches customer work. If the two configurations are indistinguishable, keep the cheaper one provisionally and repeat the canary after any model, harness, packet or launcher change. If a once-good fingerprint degrades, quarantine it and preserve the failed traces. Do not silently roll its failures into the model's lifetime average.

Names are for people. Reliability needs the exact thing that ran.

Sources checked 21 December 2026. The Codex incident analysis is an attributed community report based on one operator's retained records; most supporting material is not public, and no provider-side cause has been established. OpenAI, AgentGrid, Puffle and HeyStax descriptions come from their current official documentation. The proposed HeyStax experiment has not yet been run.`,
};
