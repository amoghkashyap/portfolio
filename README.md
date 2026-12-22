# portfolio

[![Netlify Status](https://api.netlify.com/api/v1/badges/1950a083-663c-4223-a7ff-5cfb6dbad306/deploy-status)](https://app.netlify.com/sites/affectionate-jepsen-53cfc0/deploys)

## Development

The site is built with [Eleventy](https://www.11ty.dev/) (Node 20+).

```sh
cd /path/to/portfolio
npm install
npm start
```

Open `http://localhost:8080/` for English or `http://localhost:8080/de/` for
German. This preview supports live reload but does not run the chat function
or process Netlify Forms. Press `Ctrl+C` to stop it.

To preview the site **with the chat function**, configure `.env` as described
below, then run:

```sh
npx netlify-cli dev --command "npm start -- --port=8080" --target-port 8080 --port 8888
```

Open `http://localhost:8888/` or `http://localhost:8888/de/`. This command
requires the Netlify CLI; `npx` may prompt to download it. Chat requests use
the configured provider and may incur usage charges.

For a production build, run `npm run build`; output is written to `_site/`.

All English and German copy lives in `src/_data/site.js`. A value is either a
shared string or an `{ en, de }` pair. `src/index.njk` renders `/` (English)
and `/de/` (German) from that one source. Images in `src/images/` are converted
to responsive AVIF/WebP/JPEG at build time; only images referenced from the
template are published.

Netlify builds with `netlify.toml` (`npm run build`, publish `_site`). The
contact forms use Netlify Forms. After deploying, check that
`portfolio-contact-en` and `portfolio-contact-de` appear in Netlify, then send a
test message from each language. The dev server does not process submissions.

### "Ask about me" assistant

See the [assistant architecture and diagrams](architecture/portfolio-assistant.md)
for the content pipeline and request flow.

The assistant appears directly below the intro on both language pages.
`netlify/functions/ask.mjs` serves `/api/ask`. Suggested questions have
prewritten English and German answers in `src/_data/site.js`. An exact
match (also when typed) returns the answer without calling a model.
For other questions, Gemini remains the default
when `ASK_PROVIDER` is unset or set to `gemini`. It sends the visitor's chat
and the English profile from `src/_data/site.js` to Gemini. It uses
`GEMINI_API_KEY` and defaults to `gemini-3.5-flash-lite` unless `GEMINI_MODEL`
is set. See the [Gemini API terms](https://ai.google.dev/gemini-api/terms#use-restrictions)
for billing requirements for public deployments.

Salary questions receive a fixed refusal before either provider is called.
Salary-related past messages are omitted from later model requests, and
responses mentioning salary are replaced with the refusal. These checks are
best-effort: unusual wording can bypass keyword matching, and model answers
can still be inaccurate. They are not a guarantee against disclosure.

#### Preview Cloudflare with local retrieval

The Cloudflare path searches the existing local `src/_data/site.js` file.
At function startup it builds a small bilingual keyword index, selects up to
three excerpts (5,000 characters total) for each question, and sends those
plus the bounded chat history to Workers AI. No hosted AI Search instance,
vector database, upload, embedding calls, or duplicate Markdown file is needed.
Public content updates are included on the next deployment. Unmatched questions
receive a local no-match answer without calling the model. Keyword retrieval
can miss paraphrases; it is not semantic search.
Publication and DOI search terms include common English and German variants.
General experience questions and consecutive corrections retrieve the profile's
stated experience and employment timeline, rather than deriving total experience
from an individual project or testimonial, while the original question remains
in the bounded chat history. Model answers can still be wrong.
Chat-only citizenship and work-eligibility facts are stored separately in
`netlify/lib/assistant-facts.mjs`; they are not rendered on the website or
included in the manual AI Search export. They can still be disclosed through
the public chat and are visible to anyone with access to the repository.
Project descriptions in `src/_data/site.js` are the shared source for the site
and assistant. Keep important project abbreviations in the project titles so
they can be found by keyword search. Keep experience items in most-recent-first
order; employment questions use that order to provide a short career timeline.

`portfolio-knowledge.json` is a separate export for manual Cloudflare AI Search
upload. Run `node scripts/generate-knowledge.mjs` to regenerate it from
`src/_data/site.js` and `portfolio-cv.md`, review its contents for information
approved for external sharing, then upload it again. The existing chat does not
search this export unless a Cloudflare AI Search integration is added.

In the git-ignored `.env` used by `netlify dev`, set:

```dotenv
ASK_PROVIDER=cloudflare
CLOUDFLARE_ACCOUNT_ID=your-account-id
CLOUDFLARE_AI_TOKEN=your-runtime-token
```

The [Workers AI REST endpoint](https://developers.cloudflare.com/workers-ai/get-started/rest-api/)
requires **Workers AI: Read** and **Workers AI: Edit** on your account.
Keep the token server-side. To switch the Cloudflare model for the whole site,
set `CLOUDFLARE_AI_MODEL` to one of these exact IDs:

| Model | `CLOUDFLARE_AI_MODEL` | Trade-off |
| --- | --- | --- |
| Llama 3.1 8B (default) | `@cf/meta/llama-3.1-8b-instruct-fp8-fast` | Faster and lower usage |
| Llama 3.3 70B | `@cf/meta/llama-3.3-70b-instruct-fp8-fast` | Higher usage; better on the tested experience follow-up |

For production, set `ASK_PROVIDER=cloudflare` and `CLOUDFLARE_AI_MODEL` in
Netlify's Functions environment, then redeploy. For local testing, add the same
settings to `.env` and restart `netlify dev`. Unset `CLOUDFLARE_AI_MODEL` to
return to 8B. This setting does not affect Gemini or the prewritten suggested
answers.

The [model comparison](architecture/model-comparison.md) shows tested trade-offs.
Other [Workers AI models](https://developers.cloudflare.com/workers-ai/models/)
may require different costs or API capabilities. No AI Search permissions are
needed. Each model call allows at most 300 output tokens.

On the **Workers Free** plan, Workers AI includes 10,000 Neurons per day and
rejects requests once the allowance is exhausted. This function never retries
with Gemini or a paid model. On a Workers Paid account, the same endpoint can
incur overage charges: verify your plan in Cloudflare before enabling it.
See [current pricing](https://developers.cloudflare.com/workers-ai/platform/pricing/).
Netlify function hosting has its own separate account limits and costs; this
implementation cannot guarantee that your entire website is free.

To test the local site and function together, run:

```sh
npx netlify-cli dev --command "npm start -- --port=8080" --target-port 8080 --port 8888
```

Open `http://localhost:8888/` and `http://localhost:8888/de/`. Use
`node --test test/ask.test.mjs` for mocked provider checks. Verify answers
against the real index in both languages before setting `ASK_PROVIDER=cloudflare`
for a live deployment. When switching providers, update the site's privacy
disclosure for the new processor. There is no automatic call to the other
provider on failure. Unset `ASK_PROVIDER` to go back to Gemini.

# MIT License

Copyright (c) 2020 Amogh Harishanand Kashyap

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
