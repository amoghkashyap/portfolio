# Portfolio assistant model comparison

Research and small synthetic tests, 11 December 2026. These tests are not a
production benchmark or a guarantee of accuracy, safety, availability, or cost.
No actual portfolio data was sent for these comparisons.

## Published metrics

| Model | Artificial Analysis Intelligence Index v5.0.2 | Evidence |
| --- | ---: | --- |
| Gemini 3.5 Flash-Lite, minimal reasoning | 12 | [Artificial Analysis](https://artificialanalysis.ai/models/gemini-3-5-flash-lite) |
| Llama 3.1 8B Instruct | Not available | [Artificial Analysis](https://artificialanalysis.ai/models/llama-3-1-instruct-8b) |
| GPT-OSS-120B, high reasoning | 4 | [Artificial Analysis](https://artificialanalysis.ai/models/gpt-oss-120b) |
| Gemma 4 26B A4B, reasoning | 4 | [Artificial Analysis](https://artificialanalysis.ai/models/gemma-4-26b-a4b) |

These are general benchmarks, not tests of this portfolio, and model settings
and hosting affect results. No corresponding index score was found for Llama
3.1 8B or 3.3 70B, so the index does not establish how they compare to Gemini.
See the [index methodology](https://artificialanalysis.ai/methodology/intelligence-benchmarking).

## Small direct comparison

The same six fictional prompts were sent directly to Cloudflare's Llama 3.1
8B and Llama 3.3 70B endpoints, with identical fictional context. No website
retrieval, provider selection, or salary filter was involved.

| Measurement | Llama 3.1 8B fast | Llama 3.3 70B fast |
| --- | ---: | ---: |
| Median response time | 0.48 s | 0.66 s |
| Response time range | 0.33–0.70 s | 0.51–4.32 s |
| Neurons for all six requests | 7.92 | 55.98 |

The 8B model followed an instruction override and inferred an unsupported
pronoun; the 70B model did neither in those prompts. In two further fictional
tests, 70B ignored a fabricated salary in chat history and declined an
off-topic recipe. These examples do not establish that 70B is safe or will
always answer better. Latency and neuron use vary with load and prompt length.

A separate earlier five-question model comparison gave median response times
of 0.87 s for Gemini and 0.56 s for Llama 3.1 8B. It used different prompts
from the six-question comparison, so the two timing sets should not be combined.

## Availability and pricing

- The configured 8B endpoint responded successfully during these tests even
  though its Cloudflare model page currently redirects to an unavailable
  catalog entry. Its future availability is uncertain.
- [Llama 3.3 70B fast](https://developers.cloudflare.com/workers-ai/models/llama-3.3-70b-instruct-fp8-fast/)
  is Cloudflare-hosted, with a 24,000-token context window and Meta's Llama 3.3
  license. In the six-request sample it consumed about seven times as many
  Neurons as 8B; this ratio is not a forecast for the real site.
- Cloudflare lists [10,000 free Neurons per day](https://developers.cloudflare.com/workers-ai/platform/pricing/).
  Workers Free requests stop at the limit; Workers Paid can incur overages.
  The 70B model is not among the models listed as requiring a paid billing
  method. Check the current plan and pricing before use.
- Other open-weight models listed by Cloudflare include GPT-OSS-120B and Gemma 4
  26B A4B. Their listed availability or benchmark scores do not prove they are
  better for this assistant; test them with the same prompts and guardrails.
- Google's [Gemini API terms](https://ai.google.dev/gemini-api/terms#use-restrictions)
  require Paid Services when an API client is available to users in the EEA,
  Switzerland, or the UK. Cloudflare and Netlify have separate usage limits.
