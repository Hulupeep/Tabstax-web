import type { BlogPost } from "../blog-types";

// Evidence for every feature claim is listed in the PR that added this post.
// Sources, read 30 Nov 2026: Hulupeep/pastor issues 136 (E19), 137 (E20),
// 141 (T72), 142 (E21) and 144 (T74); Hulupeep/tabstax issue 932 (closed 9 Oct 2026);
// HeyStax card 5c65249d (memory_capture proven with Claude, ChatGPT not yet).
// The pond memory is an illustrative example, not Colm's own memory.
export const post: BlogPost = {
  slug: "enrich-layer-ai-writing-tools-lack",
  title: "The Enrich Layer: What Every AI Writing Tool Is Missing",
  seoTitle: "The Enrich Layer: Your Lived Detail in Any AI Writing Tool",
  seoDescription:
    "AI writing tools are fluent but have never been anywhere you have. An enrich layer offers your writing real, dated moments from your own life, and you confirm each one.",
  date: "2026-11-30",
  author: "Colm Byrne",
  kicker: "Enrich",
  excerpt:
    "Every AI writing tool has the same gap: none of them have your lived detail. An enrich layer offers anything you write real, dated moments from your own life. Here is what works today and what does not yet.",
  keywords: [
    "enrich layer",
    "ai writing tools",
    "lived detail",
    "personal archive",
    "memory capture",
    "pastor",
    "heystax",
  ],
  faq: [
    {
      q: "What is an enrich layer?",
      a: "A layer other writing tools plug into. When you write, the tool asks what from your own life touches the topic. It gets back at most three candidates, each one a line or a quote with the date its source states and how sure it is. You confirm before anything is used.",
    },
    {
      q: "Is enrich built?",
      a: "No. Enrich is the direction. It is written up as Pastor issue 141, and its first test is one manual query against one archive. What works today is capture: HeyStax memory_capture saves a memory you mention in a chat, in your own words.",
    },
    {
      q: "Does a writing tool get to read my email?",
      a: "No. The design returns a one-line claim or a short quote and an opaque reference, never message bodies, addresses, attachments or other people's details, and nothing you have not released. In the design, every request and answer is logged.",
    },
    {
      q: "Which assistants can capture a memory today?",
      a: "Capture was proven with Claude on 30 Nov 2026, with two real memories caught mid-conversation. ChatGPT has not been proven yet. Assistants capture when you ask them to; noticing a memory on their own is not built.",
    },
  ],
  content: [
    "Ask any AI writing tool for a post and it will write you one. It will be fluent. It will be on topic. It will not have been to a single place you have been.",
    "That is the gap, and every AI writing tool has it. None of them have your lived detail: the day, the place, the person, the thing that actually happened.",
    "This post is about one idea: an enrich layer. Anything you write, from a note to a friend to a post, gets offered real, dated moments from your own life. You decide whether to use them.",
    "## Fluent is not the same as true",
    "A writing tool has read almost everything except you. So when it needs a detail, it does one of two things. It makes one up, or it goes vague. \"I remember a time when...\" with nothing real after it.",
    "You can fix that by hand. You go looking for the old email, the photo, the receipt. It takes twenty minutes, so most of the time you don't. The post goes out without the one thing only you could have put in it.",
    "## Memories turn up at the wrong time",
    "Here is how memory actually arrives. Say you are chatting with your agent, building an invoice-to-PDF feature. Out of nowhere you get a flashback: swimming in a pond on New Year's Eve, years ago. (That one is an example, not a real memory of mine.)",
    "It has nothing to do with the invoice. By tomorrow it is gone.",
    "A memory like that should be caught where it turns up, in the chat you are already in, in your own words. Then, months later, when you write about doing hard things in winter, it can come back to you with its date and where it came from.",
    "## Four jobs, one output",
    "Pastor is the part that holds a life record. It has four jobs. Enrich is the output. The other three feed it.",
    "**Capture.** Bring in what a life leaves behind: mail, letters, photos, receipts, your own recollections. Each one keeps its provenance, meaning where it came from and the date it states.",
    "**Link.** Pastor proposes connections. This receipt, this trip, the photo taken ten minutes later, the person you paid for. Each link shows its source and how sure it is. You confirm or reject it. A rejected link is kept as rejected, so the same wrong guess does not come back.",
    "**Keep current.** Your life keeps happening. A memory you mention in any chat should land in the record in your words, without you opening another app.",
    "**Enrich.** When you write, your writing tool asks one question: what from my own life touches this topic? It gets back at most three candidates. Each is a one-line claim or a short quote, with the date as the source states it and a confidence: stated, inferred or recollection. Never the raw email. Never other people's details. You confirm before anything is published.",
    "## Why enrich is the one to lead with",
    "\"Keep a record of your whole life\" is a hard thing to want on a Tuesday. Most people never wake up needing an archive.",
    "But most people who write wish it sounded more like them. Enrich is the part you would actually use. The life record is what keeps it honest.",
    "It also does not ask you to change tools. An enrich layer plugs into the writing tool you already use. A life archive on its own does not give you that way in. Enrich does.",
    "## The rules it is designed around",
    "Evidence before story. Pastor links and cites. It writes narrative only when asked, and narrative never becomes evidence.",
    "Proposals, not facts. Every link and every enrich candidate waits for you to confirm it.",
    "Nothing leaves unless you release it. Every query is logged: who asked, what came back, what you let out.",
    "## What works today",
    "Capturing a memory in chat works. HeyStax has a tool called `memory_capture`. An assistant connected to HeyStax saves your words exactly as said, as a private recollection, with the people, places and period in your words, plus anything worth following up.",
    "It was proven on 30 Nov 2026 with two real memories, caught mid-conversation, in Claude. ChatGPT has not been proven yet.",
    "The memory is never rewritten. Anything the assistant inferred is stored apart and marked provisional. The record says what HeyStax really received: text only. HeyStax holds no audio. The memory is private to you, and a collaborator sees it only if you choose.",
    "## What is not built yet",
    "Assistants capture when you tell them to. Noticing a memory on their own is not built.",
    "The linker that proposes connections each night is a written spec, not code.",
    "Bringing in mail, letters, photos and receipts with their provenance is Pastor's archive work. It is being proved on one archive first, and you cannot use it yet.",
    "Enrich is a written spec too. Its first test is small on purpose: one manual query against one real archive, for one topic and one decade. If it turns up a real, dated detail the owner had forgotten, it is worth building. If it does not, we stop.",
    "And nobody has paid for any of this. The plan is to find someone who will before we build more.",
    "## How to start",
    "You can do the first part tonight. If you use Claude with HeyStax connected, and a memory turns up mid-chat, say \"capture that\". It goes into your record, private, in your words.",
    "Do that for a month. You will have something no writing tool has: moments that are yours, written down before they went.",
    "Persisted intent.",
    "HeyStax. The platform for hope.",
  ].join("\n\n"),
};
