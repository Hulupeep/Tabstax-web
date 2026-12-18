# Angle B: handoff loss ("the card is the distilled conversation, not just the ticket")

Tag: `ci-founder-handoff`
Card: https://dash.heystax.ai/card/8cd4f36f-0bd1-4c6e-9975-ec5834be2a0a
Rules: no HeyStax pitch, pricing or sign-up CTA. No invented quotes, users or metrics. Colm's coinage is kept as he wrote it.
Skills: colm-voice-social@1.1.0, platform-native-craft@1.0.0, content-voices@1.0.0, colm-voice-blog@1.0.0 (ai-tells)

## Sources (all opened 13 Dec 2026)

- S1. Colm, 9 Dec 2026, quoted by @hollywoodsign on card 1767dffd: "a quick chat with any brain drops the card, which is the distilled convo, not JUST the ticket." https://dash.heystax.ai/card/1767dffd-5d56-4238-8b6b-116418bb9e36
- S2. Microsoft Learn, "Ensure handoff reliability and context preservation" (training module, page updated 28 July 2026). https://learn.microsoft.com/en-us/training/modules/aaai-apply-task-decomposition-multi-agent-azure/5-ensure-handoff-reliability-context-preservation
- S3. Taskade wiki, "Agent Handoff" (vendor page, modified 1 Oct 2026 per page metadata). https://www.taskade.com/wiki/ai-agents/agent-handoff . This is a vendor page, so it is credited by name on every slide that quotes it.

Every quote below is checked word for word against its source. The carousel uses no numbers.

---

## 5. LinkedIn, Flout Labs page: document carousel (PDF, 8 slides)

Format: 1080x1350 per slide, one claim per slide, big type, source line in small type at the foot. Slide 1 is the promise; slide 8 is the action. Build as PDF plus a PNG for each slide (media-production 3).

**Slide 1 (promise)**
Make the next agent start where the last one stopped.
_A handoff note in 7 slides._

**Slide 2**
The next agent only gets what you wrote down.
> "The receiver starts from that note and nothing else." (Taskade, Agent Handoff)

**Slide 3**
Summaries of summaries lose the plot.
> Microsoft calls it "context collapse": "accumulated information loss through repeated summarization." (Microsoft Learn)

**Slide 4**
So summarise once, not at every hop.
> "raw data is never summarized more than once" (Microsoft Learn)

**Slide 5**
Write down the decisions and why you made them, as well as the facts.
> "a receiver can always re-fetch a fact but it cannot re-derive a judgment it never saw" (Taskade)

**Slide 6**
Name what you don't know.
> "a gap that is named gets asked about, while a gap that is silent gets filled in with an invention." (Taskade)

**Slide 7**
Keep finished work apart from what's left.
> "clearly separate completed work from remaining work." (Microsoft Learn)

**Slide 8 (action)**
The card is "the distilled convo, not JUST the ticket." (Colm Byrne)
Before your next handoff, write four lines: what's done, what's left, what you decided and why, what you don't know yet.

**Post text (with the PDF)**
```
A handoff between two agents keeps whatever the sender wrote down, and that's all it keeps.

Microsoft's training material has a name for what goes wrong after a few hops: context collapse. Taskade's handoff guide says it more bluntly: anything left out is gone.

Our working rule, from Colm: the card is the distilled conversation, not just the ticket.

Eight slides on what goes into that note. Which line do your handoffs usually leave out?
```
First comment (sources):
```
Microsoft Learn, Ensure handoff reliability and context preservation: https://learn.microsoft.com/en-us/training/modules/aaai-apply-task-decomposition-multi-agent-azure/5-ensure-handoff-reliability-context-preservation
Taskade wiki, Agent Handoff: https://www.taskade.com/wiki/ai-agents/agent-handoff
```

Why LinkedIn page carousel: it is a checklist people save and pass to whoever writes their agent prompts.
Measure: saves and reshares of the document, and replies naming the line they skip.

---

## 6. X, Colm (text-only version of the carousel, single post)

```
the card is the distilled convo, not JUST the ticket. microsoft has a name for the other way: context collapse. a summary of a summary until the next agent is guessing
```

Characters: 167. Colm's own wording from S1, kept as he typed it. Tells: 0. Standalone post, not a thread (each extra post would need to stand alone; one is enough).
Why X: Colm's own line plus one outside name for the problem gives people something to argue with.
Measure: replies and quotes from people who build multi-agent setups.

---

## First sentences (one per piece, all different)

| Piece | First sentence |
|---|---|
| 1 LinkedIn Colm | approve. approve. approve. |
| 2 X Colm (A) | nobody reads the fortieth approval. |
| 3 Substack | In October 2010 I went on a cruise with my parents, on Royal Caribbean's Adventure of the Seas. |
| 4 TikTok | this is what checking AI work feels like |
| 5 LinkedIn page carousel | Make the next agent start where the last one stopped. (post text: A handoff between two agents keeps whatever the sender wrote down, and that's all it keeps.) |
| 6 X Colm (B) | the card is the distilled convo, not JUST the ticket. |
