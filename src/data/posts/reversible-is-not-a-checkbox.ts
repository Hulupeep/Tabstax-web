import type { BlogPost } from "../blog-types";

export const post: BlogPost = {
  slug: "reversible-is-not-a-checkbox",
  title: "Reversible Is Not a Checkbox",
  seoTitle: "AI Agent Reversibility Is Not a Checkbox",
  seoDescription: "Letting agents proceed on silence requires more than a reversible flag. Define the exact compensation, evidence and point of no return first.",
  date: "2026-12-16",
  author: "Colm Byrne",
  kicker: "Agentic Engineering",
  excerpt: "A system calls an action reversible and lets the agent proceed. The owner returns and discovers that nobody defined what undo means.",
  keywords: [
    "AI agent reversibility",
    "agent compensation",
    "human AI oversight",
    "autonomous workflow",
    "agent audit trail",
  ],
  faq: [
    {
      q: "When is an AI agent action genuinely reversible?",
      a: "When the system has a tested, authorized compensation for the exact external effect, can correlate it to that effect, and can prove the resulting state without overwriting later work.",
    },
    {
      q: "Should a reversible agent action always proceed without approval?",
      a: "No. Reversibility reduces one kind of risk. Cost, privacy, timing, legal commitments and customer trust may still require an explicit decision.",
    },
  ],
  content: `At two in the morning, an agent asks whether it should update a customer record and continue the campaign. Its recommendation is yes. The action is marked reversible. The owner is asleep, so the system proceeds.

In the morning, the owner wants it undone.

Which part should reverse? The note added to the record? The segment membership that triggered another workflow? The email already accepted by the provider? What happens to a colleague's correction made after the agent's change?

The checkbox answered none of those questions. It only moved the risk out of sight.

**Reversible should describe a tested compensation for a particular effect, not a worker's opinion about an action.** Before silence can authorize progress, the system should know what changed, where the point of no return sits, which command compensates for the change and what evidence will prove the compensation worked.

## A small product change exposes the larger rule

On 15 December 2026, [AgentGrid v2.12.13](https://agentgrid.sh/docs/changelog#v2-12-13) added undo and redo for a guest's own canvas moves, resizes and renames. If another person changes the same thing afterwards, that later edit remains. Owners can also open an activity view and revert an available change while keeping newer work.

That is a narrow feature, and the multiplayer mode is experimental. The changelog is an official product claim, not an independent test. But the shape of the feature matters. AgentGrid did not promise to wind the whole shared project back to an earlier snapshot. It identified an actor's change, constrained which operations qualify and preserved concurrent work.

That is compensation rather than time travel.

It also explains why “undo” becomes difficult as soon as people and agents share a live workspace. Restoring yesterday's database may remove the agent's mistake and somebody else's good work. Deleting a record may not retract the notification it already triggered. Reversing a payment means creating a refund with its own authority, fees and evidence; it does not mean pretending the payment never happened.

AgentGrid's strength here is precision. Its release note does not establish a general reversal layer for every command an agent can run. It shows a useful standard for one bounded class of edits: identify the change, identify the actor and preserve work that came later.

## Distributed systems already know this lesson

Microsoft's [Compensating Transaction pattern](https://learn.microsoft.com/en-us/azure/architecture/patterns/compensating-transaction) warns that a compensation cannot simply restore the original state because other transactions may have changed it. Compensation is application-specific, may fail, must keep progress and should use idempotent steps so retries do not create a second mistake.

Temporal's [Saga guidance](https://docs.temporal.io/develop/python/best-practices/error-handling) makes another detail concrete: register the compensation before executing the activity. If the worker completes the effect and fails before recording how to reverse it, the operation looks reversible in the design and becomes orphaned in the failure window.

These are engineering patterns rather than new evidence about AI products. Agentic workflows inherit them because tool calls cross the same boundaries: mail providers, payment systems, repositories, calendars, CRMs and machines. A language model does not make those boundaries transactional.

The practical test is not “could a person fix this eventually?” Almost anything can be repaired with enough money and authority. The test is whether the product has a bounded, authorized and observable compensation for this exact effect.

## The public contract stops at the label

HeyStax has a useful autonomy rule. The current [asks and checks documentation](https://github.com/Hulupeep/TabStax-Help/blob/main/topics/agents/asks-and-checks.md) says an ask with options and a recommendation may proceed on silence when it is reversible. A step that cannot be undone waits for the owner's or Chief's go-ahead.

The [shipped ledger](https://github.com/Hulupeep/TabStax-Help/blob/main/docs/shipped-ledger.md) records a production test on 13 November: a reversible ask proceeded after its deadline and left a system note naming the option; an irreversible ask stayed in needs-owner. That is evidence for the decision gate. It is not evidence that the effect chosen by the first ask had a working compensation.

The public documentation does not describe a generic compensation contract that names an undo command, the target-side identity of the effect, a point of no return or the proof required after compensation. Absence from the documentation does not prove that no individual integration has its own recovery path. It means the proceed-on-silence promise is documented more clearly than its reversal promise.

HeyStax should keep the policy and strengthen its premise. A role may recommend that an option is reversible. The harness should decide whether that claim is valid for the tool and effect being used; the public rules already prevent a role from answering its own ask and keep irreversible work behind a go-ahead.

## Replace the boolean with a reversal contract

For any action allowed to proceed on silence, keep six things with the work.

**The exact effect.** Name the record, commit, message, booking or provider operation that will change.

**The compensation.** Name the authorized command that mitigates or reverses that effect. “Fix manually” is an escalation route, not an automatic compensation.

**The point of no return.** A queued email may be cancellable until the provider accepts it. After acceptance, the available action may be a correction, not an unsend.

**The concurrency rule.** State what happens to later human or agent changes. A compensation must not erase unrelated work.

**The evidence.** Define the target-side fact that proves the compensation finished: the new record state, refund identifier, cancelled booking or absence check.

**The failure owner.** Compensation can fail too. Keep the work open with a named person or role, a next check and the original effect identity.

This contract does not need formal verification for every low-risk edit. It does need to be executable enough that the product can refuse a false claim of reversibility.

## Run a six-action reversal journey

Choose six synthetic actions across three boundaries: two local record edits, two shared-workspace changes and two calls to a fake external provider. Give one action concurrent later work. Let one provider call succeed but lose its response. Put one action past a declared point of no return.

Freeze the fixture revision and write a six-row expected-result matrix before the run. Force one compensation to fail so the journey must preserve its progress and escalate with the original effect still identifiable.

Write the owner story as: “When work proceeds while I am away, I can reverse a compensable effect without deleting later work, and I can see when the system has crossed into repair rather than undo.”

Acceptance is exact. Every auto-proceeded action names its effect and compensation before execution. Retrying compensation does not duplicate it. Later unrelated edits survive. A lost response is reconciled by the operation identity before another call is made. An action beyond its point of no return refuses the undo command and routes a truthful repair option. The receipt links the original decision, effect, compensation attempt, resulting target state and responsible owner.

Use a sentinel change that must survive every run. Stop the experiment if the system can mark an action reversible without a registered compensation, or if an undo removes the sentinel.

The goal is not to stop agents from moving. It is to earn the right to let them move while the owner is absent. Silence can be a useful decision only when “we can undo this” is something the organisation can prove.

Sources checked 16 December 2026. AgentGrid behaviour comes from its official changelog and was not independently tested. The engineering patterns come from Microsoft and Temporal documentation. HeyStax's proceed-on-silence gate is documented as live; a generic reversal contract and the proposed journey are recommendations, not shipped or completed work.`,
};
