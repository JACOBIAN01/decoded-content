# Decoded #19: How LinkedIn picks the posts in your feed (research)

Built Tue 15 Dec 2026 for Wed 16 Dec, 10:00 IST. Archive post A1 (Tue carousel), stand-alone, no demo.

**Why archive, not Vite (slate #3, 20):** the Vite advisory (GHSA-p4f5-76q4-ffq7), The Hacker News, NVD and CISA pages could not be opened in this run (WebFetch permission unanswered). Only Security Affairs was read, and CSA Singapore's page names a different Vite CVE (CVE-2026-39364). No primary source = not run. Vite stays unverified.

## Documented
- LinkedIn paper, "Large Scale Retrieval for the LinkedIn Feed using Causal Language Models" (arXiv 2510.14223, 16 Oct 2025, LinkedIn authors; read via fetch, partly summarised): fine-tunes Meta's LLaMA 3 "as a dual encoder to generate high quality embeddings for both users (members) and content (items)"; "2000 candidates are retrieved from a pool of hundreds of millions candidate"; cosine similarity; member history uses positive engagement only; goal is to "replace our existing retrieval pipelines". Abstract reports offline and online A/B tests with "substantial improvements in member engagement". (A body summary said top 1000; the abstract says 2000: slides use "about 2,000", abstract only.)
- LinkedIn engineering post "Engineering the next generation of LinkedIn's Feed", 12 Mar 2026, as reported by VentureBeat (16 Mar 2026) and PPC Land (15 Mar 2026): feed reaches 1.3 billion+ members; separate retrieval sources replaced by one LLM-based retrieval system; a "Generative Recommender" ranks using more than a thousand of your past interactions (VentureBeat quote of LinkedIn); PPC Land lists click, skip, long-dwell, like, comment, share as predicted signals.
- LinkedIn's own engineering page was NOT opened; its claims are attributed "via VentureBeat and PPC Land".

## Our build
- Slide 6 limit ("closeness predicts interest; it does not judge truth") is our explanation.
- Slide 7 worked example: invented 2-number vectors. Member (0.8, 0.6); Post A (0.9, 0.4): dot 0.96 / (1 x 0.98489) = 0.9747 -> 0.97; Post B (0.1, 0.99): dot 0.674 / (1 x 0.995) = 0.677 -> 0.68. Labelled illustration.

## Do NOT claim
Any rule or tip that raises your reach; that this is how every post is shown at all times; the 360Brew model is in production; how a particular post (ours included) scored; anything about the engagement lift beyond "substantial improvements" (abstract); that the feed is unfair or biased.

## Sources
- https://arxiv.org/abs/2510.14223 (html v1 read)
- https://venturebeat.com/orchestration/how-linkedin-replaced-five-feed-retrieval-systems-with-one-llm-model-at-1-3
- https://ppc.land/linkedin-rebuilds-its-feed-from-scratch-with-llms-and-gpu-powered-ranking/
- https://www.linkedin.com/blog/engineering/feed/engineering-the-next-generation-of-linkedins-feed (cited by both, not opened)
