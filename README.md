# portfolio

[![Netlify Status](https://api.netlify.com/api/v1/badges/1950a083-663c-4223-a7ff-5cfb6dbad306/deploy-status)](https://app.netlify.com/sites/affectionate-jepsen-53cfc0/deploys)

## Development

The site is built with [Eleventy](https://www.11ty.dev/) (Node 20+).

```sh
npm install
npm start        # dev server with live reload
npm run build    # writes the site to _site/
```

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

The assistant appears directly below the intro on both language pages.
`netlify/functions/ask.mjs` serves `/api/ask`. It sends the visitor's question
plus the whole English profile from `src/_data/site.js` to the Gemini API, so the
assistant only knows what the site shows. To enable it, create a free key in
[Google AI Studio](https://aistudio.google.com/api-keys) and add it in Netlify
as the environment variable `GEMINI_API_KEY`, then redeploy. `GEMINI_MODEL`
optionally overrides the default free-tier model (`gemini-3.5-flash-lite`).
Without a key, the chat shows an "offline" message and points to the contact
form. Use `netlify dev` to try it locally.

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
