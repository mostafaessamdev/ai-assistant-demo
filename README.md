# Site assistant demo

A working demo of the thing this studio sells: a chat assistant on a small business's site that answers visitor questions **from that business's own content** — services, prices, hours, what's included, insurance, how to book — and says plainly when it does not know instead of inventing an answer.

**Demo only.** Northline Home Services is fictional. There are no real jobs, no real phone number and no real company.

Live: https://mostafaessamdev.github.io/ai-assistant-demo/

## What it does

- Answers questions about the ten jobs on the page, their fixed prices, what each visit includes and how long it takes.
- Handles paraphrases ("how much is an AC service", "what does a gas refill cost", "my AC is not cooling, how much to fix it") through a synonym layer, not a list of canned replies.
- Handles follow-ups: after "how much is an AC service?", "and is there a callout fee?" and "and a blocked drain?" resolve against the previous turn.
- Answers two-part questions ("how much are braces and implants" → "how much for a leak and a drain").
- Refuses honestly: topics the page does not cover (washing machines, CCTV, pest control, roofing, generators) get "that is not on this page" plus the WhatsApp handoff, never a made-up price.
- Labels every answer with where it came from on the page.

## How it works

No API key, no model server, no cost per message, nothing sent anywhere.

| File | Role |
| --- | --- |
| `data.js` | The business's content. The page renders from it and the assistant answers from it, so there is one source of truth. |
| `assistant.js` | The answering engine: normalisation, synonyms, intent and subject matching, follow-up context, honest fallback. |
| `app.js` | Renders the page from `data.js` and runs the chat UI. |
| `styles.css` | Mobile-first design, 390px up. |

Swap `data.js` for a real business's content and the same assistant answers for them. For a business with a lot more content (a full product catalogue, dozens of policies), the same matcher works on a chunked knowledge base, or the retrieval step can be pointed at a real model API — the UI and the grounding rules do not change.

## Run it locally

Open `index.html`, or `python3 -m http.server` in this folder.

<!-- rebuild trigger -->
