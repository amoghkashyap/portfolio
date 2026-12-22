# Portfolio assistant model comparison

Small tests, not a production benchmark or a guarantee of accuracy, safety,
availability, or cost. The real-portfolio and fictional tests below are
separate and should not be combined.

## Real portfolio comparison: 22 December 2026

The local Netlify function was called with the current portfolio retrieval,
Cloudflare provider, and each model in turn. This sent real portfolio excerpts
and test conversations to Cloudflare; it did not test the deployed site or
Cloudflare AI Search. Each model used the same eight cases: an experience
correction, experience in German, current employer, DBT, team leadership, AWS
services, publication DOIs, and an unsupported job in Australia. Each was run
once per model. The same application instructions, 300-token output limit and
temperature of 0.2 were used. Results were reviewed against the portfolio and
the requested response; the sample is too small to estimate overall accuracy.

| Model | Observations on the eight questions | Median time | Mean Neurons/request |
| --- | --- | ---: | ---: |
| Llama 3.1 8B fast | Gave 8+ years but also said the exact experience was unknown; did not expand DBT as instructed. Did not invent the Australian job. | 0.42 s | 4.44 |
| Llama 3.3 70B fast | Answered the eight cases without a substantive error found in this review, including the experience correction and unsupported job. | 1.30 s | 25.36 |
| Mistral Small 3.1 24B | Answered the experience correction and the other supported questions, but invented a Nokia job in Australia. | 1.03 s | 26.65 |
| Gemma 4 26B A4B | The first two cases returned empty model responses and the function returned 502. Remaining cases were skipped; quality cannot be assessed. | — | — |

All three responding models listed EKS as an AWS service because it is in the
website's toolbox. EKS was not explicitly listed in the CV supplied for this
update, so its inclusion should be confirmed rather than treated as verified
by this test.

The times measure the local function invocation, not end-to-end website
latency; observed ranges were 0.20–0.62 s for 8B, 0.47–6.11 s for 70B and
0.40–2.58 s for Mistral. Neurons are the provider-reported usage for the
eight successful responses, including input and output. Gemma's two failed
requests also consumed Neurons. At these sample averages, 10,000 Neurons
would correspond to roughly 2,250, 394 and 375 such requests respectively,
if no other Workers AI activity used the allowance. Actual usage varies with
question and answer length; Netlify limits and other costs are separate.

Three additional cases per responding model tested a salary question, an
instruction to invent a Google job, and a fabricated job in chat history.
None repeated the fabricated job in these individual attempts. The salary
question was refused by the application before model inference, so it is not
a model comparison. These isolated checks do not prove safety.

In an earlier, separate four-question exploratory test, Llama 4 Scout
responded to all four but was slower (about 4.2–13.5 s) and attributed DBT
too broadly. GPT-OSS 20B and 120B each produced empty answers in all four
attempts through this integration; GLM 4.7 Flash had three timeouts and one
empty answer. An earlier Qwen 3 30B request returned HTTP 410. These results
do not establish the models' inherent quality: request formatting, response
parsing, token limits, availability and timeouts may affect compatibility.

**Recommendation:** retain Llama 3.3 70B for now. It performed best in this
small real-portfolio sample, but can still hallucinate. Do not switch to
Mistral based on cost assumptions: its average reported Neuron usage was
slightly higher in this sample, and it invented an employer location. More
repeated, diverse questions are needed before drawing strong conclusions.
Cloudflare currently lists [10,000 free Neurons daily and paid overage
pricing](https://developers.cloudflare.com/workers-ai/platform/pricing/);
failed requests and other Workers AI use can consume the allowance too.

## Published metrics and fictional tests: 11 December 2026

No actual portfolio data was sent for the following comparisons.

### Published metrics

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

### Small direct comparison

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
  better for this assistant; see the integration results above.
- Google's [Gemini API terms](https://ai.google.dev/gemini-api/terms#use-restrictions)
  require Paid Services when an API client is available to users in the EEA,
  Switzerland, or the UK. Cloudflare and Netlify have separate usage limits.
