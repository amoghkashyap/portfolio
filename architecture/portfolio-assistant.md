# Portfolio assistant architecture

The Cloudflare path uses retrieval-augmented generation (RAG): Netlify searches
the portfolio locally, and a model on Cloudflare Workers AI writes the answer.
Gemini remains a separate provider behind the same `/api/ask` endpoint.

## Content and deployment

```text
Git: src/_data/site.js (bilingual portfolio content)
  |
  +-- Eleventy build ----------> Static portfolio: / and /de/
  |
  +-- Netlify function bundle -> In-memory keyword index at module startup
```

The [portfolio data file](../src/_data/site.js) is the source for both the site
and the search index. Edit that file and redeploy to update both. There is no
GitHub lookup at request time, hosted search index, vector database, or second
copy of the content to maintain.

## Request flow

```text
Browser chat
  | POST /api/ask (page language and up to 10 recent messages)
  v
Netlify function: request validation
  |
  +-- Salary question -> Fixed refusal; no model call
  |
  +-- Exact suggested question -> Prewritten answer; no model call
  |
  v
Per-instance rate limit and provider selection
  |
  +-- Gemini (default)
  |     Full English profile and recent messages -> Gemini API -> answer
  |
  +-- Cloudflare (ASK_PROVIDER=cloudflare)
        Search the bundled portfolio using the latest question
        |
        +-- No match -> Local reply; no model call
        |
        +-- Match -> Up to 3 excerpts (5,000 characters total)
                       + instructions + recent messages
                         |
                         v
                     Workers AI: configured model -> answer

Salary-related history is removed before model requests. Answers containing
salary terms are replaced with the fixed refusal. The function returns
{ "answer": "..." }; the browser displays it as text. Keyword-based guards
are best-effort, and generated answers can still be inaccurate.
```

For example, "Welche Zertifizierungen hat Amogh?" can match the credentials
section through German search terms. The model receives the selected English
excerpts and instructions to answer in German. Short follow-ups can use the
previous user's question to recover the topic; previous model answers are not
used to select excerpts.

## Limits and rollout

- **Local search, hosted inference.** Cloudflare receives the selected public
  excerpts and recent chat messages, not the entire profile. The API token
  stays server-side.
- **Retrieval is keyword-based.** It can miss paraphrases or return loosely
  related passages. Prompt instructions encourage answers supported by the
  excerpts, but do not guarantee accuracy.
- **Quota and fallback.** Workers Free has a daily allocation; Netlify limits
  apply separately. The in-memory rate limiter is not a spending cap. If
  Cloudflare fails, the function does not retry with Gemini.
- **Opt-in.** Set `ASK_PROVIDER=cloudflare` to test the Cloudflare path. Unset
  it to use Gemini. See the [README](../README.md#preview-cloudflare-with-local-retrieval)
  for credentials, model selection, local preview, and rollout steps.

## Code map

| File | Responsibility |
| --- | --- |
| [site.js](../src/assets/site.js) | Browser chat, recent messages, and text rendering |
| [ask.mjs](../netlify/functions/ask.mjs) | Request handling and provider selection |
| [portfolio-search.mjs](../netlify/lib/portfolio-search.mjs) | Local indexing and excerpt ranking |
| [ask-cloudflare.mjs](../netlify/lib/ask-cloudflare.mjs) | Cloudflare prompt, model call, and response handling |
| [ask.test.mjs](../test/ask.test.mjs) | Provider and retrieval tests |
