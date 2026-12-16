# Decoded #20: AI writes a whole internet every 15 days (research)

Built 15 Dec 2026 for Fri 18 Dec, 10:00 IST. Type: mini blog.

## Sources
- Primary, opened 15 Dec: SID Research, "AI is writing the equivalent of the public internet every 15 days", 14 Nov 2026. https://www.sid.ai/research/llm-output-vs-human-text
- Primary for tokens, read 15 Dec as search text: OpenAI Help Center, "Understanding and counting tokens". https://help.openai.com/en/articles/4936856
- Independent reports: The Terminal (https://theterminal.space/ai/sid-ai-llm-output-public-web-every-15-days-china-figure), Chip Dispatch (https://chipdispatch.com/articles/llm-output-may-match-the-public-web-every-15-days). Both repeat and question SID's figures; neither made its own estimate.

## Do NOT claim
That the web is now mostly AI text; that this text was published; that the figure is measured (it is an estimate); that SID's figures are peer reviewed; that hidden reasoning tokens are included (SID doesn't say).

## Claim table
| Claim | Status | Evidence |
|---|---|---|
| About 40 trillion output tokens a day in 2026 | VERIFIED as SID's estimate | 14.65 quadrillion / 365 = 40.1 trillion. SID Table 1 |
| Searchable public web: 602 trillion tokens | VERIFIED as SID's estimate | SID Table 2 |
| 15 days | VERIFIED as SID's estimate | 602 / 40.1 = 15.0 |
| More than 3,500 words a day per person | VERIFIED (our calculation) | 40.1T x 0.75 / 8.3 billion people = about 3,630 |
| One token is about three-quarters of an English word | VERIFIED | OpenAI Help Center |
| 3-word sentence becomes 6 tokens | VERIFIED (test run) | tokenizer-test.js, tokenizer-output.txt |
| 14.65 quadrillion output tokens in 2026 | VERIFIED as SID's estimate | SID Table 1 |
| Tokenizer cuts text into tokens; the model works with tokens | VERIFIED | OpenAI Help Center; test run |
| Generated vs published tree (Figure 4): private chat replies, deleted drafts, unused answers | Our own examples, labelled as ours | Follow from SID's definition: total tokens minus input and cached tokens |
| Most AI output isn't landing on the public web | VERIFIED as SID's inference, not a measurement | SID key findings |
| Pages a search engine can't index are left out | VERIFIED | SID measures the indexed public web |
| SID counts generated output, not published text | VERIFIED | SID defines output as total tokens minus input and cached tokens |
| 62 days if the web is larger (2.5 quadrillion tokens) | VERIFIED | SID sensitivity check; 2.5Q / 40.1T = 62.3 |
| 19 days if China's volume is overstated | VERIFIED | SID sensitivity check |
| China's usage figures are nearly impossible to verify | VERIFIED as SID's own statement | SID limitations; The Terminal |
