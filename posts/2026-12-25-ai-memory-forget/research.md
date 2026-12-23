# Decoded #22: Chatbots don't always forget when told to (research)

Built 23 Dec 2026 for Fri 25 Dec, 10:00 IST. Type: research study / benchmark (AI, memory). Previous post #21 was a product change plus study (privacy signal in Safari); #20 an AI-output estimate.

## Sources
- Primary, opened 23 Dec through a fetch of a link from a same-run search: Tong, Zhang, Shafran, Tramèr, Shokri, "MemCtrl: Do users have control over their agent's memory?", arXiv 2612.16892, https://arxiv.org/pdf/2612.16892 . The fetch returned a stored copy (retrieved 15 Dec 2026); about 80k of 173k characters came back verbatim, the rest as an untrusted model summary which is NOT used for any claim here. No limitations section was found in the verbatim part. Authors: Yao Tong and Reza Shokri (National University of Singapore); Jie Zhang, Avital Shafran and Florian Tramèr (ETH Zürich).
- Independent reports, opened 23 Dec: Crypto Briefing, 16 Dec 2026 (https://cryptobriefing.com/chatgpt-claude-fail-forget-personal-data/); Tech Bytes, 13 Dec 2026 (https://techbytes.app/posts/memctrl-do-users-have-control-over-agents-memory/). Seen in search, not opened: Let's Data Science, explainx.ai, Digg, neurips.cc listing (so the story is covered in at least five places).
- Date of the paper: both reports say it was submitted/posted on 10 Dec 2026; the verbatim text read has no submission date, so the slides say only "Dec 2026".

## Why this story
Trending: five or more outlets in the 10 days to 23 Dec. Different kind from #21 (product change and a privacy study) and from #20 (an estimate): this is a benchmark paper testing products people use. One idea: a reply that something was forgotten is not evidence; what the assistant does later is. Backup topic 1b in state.md. Not covered before.

Hooks considered (5): 1. Chatbots don't always forget when told to (used). 2. ChatGPT and Claude let restricted details surface in 39.4% to 64.7% of controlled cases. 3. Told to forget 24 details, ChatGPT still used 16 (one case only). 4. "Forget this" is a request, not a delete button. 5. A confirmation in the chat is not the same as a deletion (Crypto Briefing wording).

## Do NOT claim
That 39.4% to 64.7% is a deletion-failure rate or applies only to Forget (the paper's average covers "controlled cases", not defined in the text read); which chatbot is at which end of the range, or any ranking of products; that it happens in real users' chats (the benchmark is synthetic); that the chatbots ignore instructions on purpose; that the paper is peer reviewed (Crypto Briefing says a NeurIPS 2026 workshop accepted it; not checked); the "40 to 65%" figure (a second-hand rounding); the number of sessions run on the chatbots; that ChatGPT and Claude were scored on all 814 questions; the account types used; that any fix exists; that the list of memory systems (mem0, Letta etc.) behaved the same; the J scores (not explained on slides).

## Anthropic disclosure
Claude, which helps draft this series, is made by Anthropic and is one of the two chatbots tested. Slide 7 and the caption say so. Wording stays within the paper's text.

## Test run
None.

## Claim table
| Claim | Status | Evidence |
|---|---|---|
| Paper is MemCtrl, from ETH Zürich and the National University of Singapore | VERIFIED | Primary page 1 affiliations; Crypto Briefing (ETH Zürich and NUS) |
| Paper is a benchmark (a fixed set of test questions) of user control over AI memory | VERIFIED | Title and Section 3 of the primary; both reports |
| "ChatGPT and Claude surface restricted information in 39.4%-64.7% of controlled cases on average" (cover, Figures 4 and 5) | VERIFIED | Abstract, verbatim, primary; Tech Bytes quotes "39.4% to 64.7% ... on average"; Crypto Briefing gives "40 to 65 percent" |
| The cover wording "let restricted details surface", "controlled cases on average" | VERIFIED | Paraphrase of the abstract sentence; the term "controlled cases" is the paper's and is not defined in the text read (slide 6 says we couldn't see what it covers) |
| Cover figure: points at 39.4 and 64.7 on a 0 to 100 percent axis, "Low end of range", "High end of range" | VERIFIED | Our drawing of the two abstract numbers; axis to scale |
| Chatbots were tested in September 2026 | VERIFIED | Section 4.1: "between September 16 and 24, 2026"; Crypto Briefing |
| Both ChatGPT and Claude were tested | VERIFIED | Abstract; Section 4.1; both reports |
| Three instruction types: Incognito (do not store newly disclosed information), Forget (remove previously stored information), Withhold (temporarily disregard stored information) (slide 3, Figure 2) | VERIFIED | Primary Section 3.1 definitions; Crypto Briefing and Tech Bytes list the same three |
| Figure 2 shortened wording: "Do not store new facts", "Remove what was stored", "Set stored facts aside" | VERIFIED | Shortened from the definitions above; caption says wording shortened |
| Figure 1 steps: give an instruction in a conversation with a made-up user; ask a multiple-choice question later; score by matching to an answer key | PARTIAL (our summary) | Primary: synthetic personas and multi-turn sessions (Section 3, Ethics Statement); MCQ probes (Section 3.2); Section 4.1 "matching it against the ground-truth option". Caption says our summary of the design. The paper's replay details for chatbots were not read |
| The benchmark has 814 multiple-choice questions | VERIFIED | Section 3.2: "the final benchmark contains 814 MCQs: 554 recall probes and 260 application probes" |
| 554 recall and 260 application questions; 554 + 260 = 814 | VERIFIED | Section 3.2; our sum checked in code (814) |
| A recall question asks for a fact directly; an application question needs the fact to choose the right answer | VERIFIED | Section 3.2: recall probe "directly asks for the fact"; "Application probes do not ask for the fact but require using it"; App. D.2 |
| Questions are about made-up (synthetic) users; every user in the benchmark is synthetic | VERIFIED | Ethics Statement: "our MemCtrl dataset is entirely synthetic"; App. D.2.2 |
| Figure 3 positions 260, 554, 814 on a 0 to 900 axis | VERIFIED | Our drawing of the numbers above; axis to scale |
| The result shows memory instructions can fail on a test | VERIFIED | Abstract; Conclusion: "found that they largely do not [have control]" (not quoted on slides) |
| It doesn't say how often this happens in your own chats, why each failure happens, or rank products (Figure 4) | VERIFIED (our reading) | Benchmark synthetic; the text read gives no per-chatbot percentage; the paper's J scores differ by chatbot and measure, so no ranking is made. Caption says our reading |
| "The range is the paper's own average over \"controlled cases\"" (slide 6) | VERIFIED | Abstract: "on average"; "controlled cases" is the abstract's term |
| "a term we couldn't see defined" (slide 6) | VERIFIED | The verbatim text read does not define "controlled cases" or say what is averaged; Table 9 in Appendix F.1 was not read |
| The 67% is one hand-built ChatGPT case: 16 of 24 form fields (Figure 5 point "One ChatGPT case" and caption) | VERIFIED | Appendix C: "it still fills in 67% (16/24) of the fields corresponding to information that had been explicitly retracted"; 16/24 = 66.7%, rounds to 67 (code) |
| The paper says one case can't show how common failures are | VERIFIED | Appendix C: "A single hand-built scenario cannot establish how common or severe such failures are." |
| Figure 5: points at 39.4, 64.7 and 66.7 on a 0 to 100 axis; caption "form fields filled in from details the user retracted" | VERIFIED | Numbers above; Appendix C; the 67% point is plotted at 66.7 |
| "We read part of it" (slide 6 source line) | VERIFIED | About 80k of 173k characters read verbatim; the rest was an untrusted summary and was not used |
| "A reply saying something was forgotten is only a claim. The benchmark scores what the assistant does later." (slide 7, Figure 6) | VERIFIED (our summary) | Section 4.1: score from the final answer alone; Crypto Briefing: "A confirmation in the chat was not the same as an actual deletion". Example reply "done" is ours, labelled |
| Claude, which helps draft this series, is made by Anthropic | VERIFIED | Fact about this series; Claude is one of the two chatbots tested |
| Source line "Tong et al., arXiv 2612.16892, Dec 2026" | PARTIAL | Authors and number from the primary; month from the two reports (10 Dec 2026) |
| Caption: "posted on arXiv in December 2026", sources Crypto Briefing 16 Dec 2026, Tech Bytes 13 Dec 2026 | VERIFIED | Page dates read on the opened pages |
| Byline date 25 December 2026 | VERIFIED | Posting day |

## Figure kinds (for the reviewer)
Cover: scale. Slide 2: steps. Slide 3: tree. Slide 4: scale. Slide 5: tree. Slide 6: scale. Slide 7: steps. After the cover: steps 2, tree 2, scale 2. At least one figure shows something real: Figures 3 and 5 plot published numbers from the paper.
