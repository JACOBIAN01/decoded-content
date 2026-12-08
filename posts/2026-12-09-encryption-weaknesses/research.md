# Decoded #16 research (built Tue 8 Dec 2026)

## Documented
- OpenAI and Anthropic joint statement, 5 Dec 2026 (primary, OpenAI copy opened): researchers, testing unreleased models, separately found "weaknesses in some of the cryptography that protects the internet"; "in the underlying mathematics and have always existed"; "aren't an immediate threat to the public"; do not affect NIST's post-quantum standards; methods and timelines not published; no algorithm named.
- Google Chrome Security Team, 3 Dec 2026 (primary): from 15 March 2027 Chrome intends to stop trusting CA keys using ECDSA P-256; sites chaining to one get a full-page warning. The post does not mention AI.
- SecurityWeek, 7 Dec (independent): Google estimate, as of 2 Dec, roughly a quarter of unexpired Chrome-trusted TLS certificates relied on affected CAs; more than 99% of those expire before the March deadline.
- Help Net Security, 7 Dec (independent): same statement; no algorithm named.
- Not opened: Anthropic's own copy (fetch blocked), The Register, The Hacker News.

## Our build
Simplified certificate chain (slide 5); invented college.example (slide 7). Certificate-viewer steps (slide 8) are general Chrome desktop knowledge, not from the sources above; menu wording may differ by version.

## Do NOT claim
P-256 is broken; the two announcements are linked; HTTPS, UPI, banking or WhatsApp are at risk now; RSA broken; anything about quantum computers breaking it; Indian impact; any attack method.

## Sources
- https://openai.com/index/joint-statement-recent-advances-cryptography/
- https://blog.google/security/keeping-https-connections-safe-in-chrome/
- https://www.securityweek.com/openai-anthropic-confirm-cryptographic-flaws-as-browsers-move-away-from-p-256/
- https://www.helpnetsecurity.com/2026/12/07/openai-anthropic-ai-models-cryptography-flaws/
