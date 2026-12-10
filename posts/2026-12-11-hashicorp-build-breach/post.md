# Decoded #17 · Fri 11 Dec 2026, 10:00 IST · HashiCorp build-pipeline breach (score 24/26)

## 5 hooks (★ best)
1. ★ Researchers say two HashiCorp bot accounts pushed secret-stealing code into 12 repositories. What does a build pipeline hold?
2. Researchers say credentials used to sign Terraform and Vault releases may have left HashiCorp's build system. How do signatures protect updates?
3. HashiCorp has restricted new releases while it checks its build system. Why would a company do that?
4. Your Terraform lock file records a checksum for every provider you install. Here's how it helps.
5. A signature shows which key signed a file. It does not show the key stayed secret.

## Caption
Researchers say two HashiCorp bot accounts pushed secret-stealing code into 12 repositories. What does a build pipeline hold?

From Aikido's 7 December report. HashiCorp says it is investigating and has found no evidence yet that released versions were altered. It has restricted new releases.

Today's concept: code signing, a signature showing which key released a file.

Do you pin dependency versions in your projects? Yes or no.

Sources: Aikido (via The Register, BleepingComputer, Infosecurity Magazine); Orca Security; HashiCorp bulletin HCSEC-2026-64 (via SecNews).

Decoded #17 · Follow for the next story.

#CyberSecurity #DevOps #Students

## Comment (Subhadeep posts this, within 5 minutes; reply to every reply)
One more detail: per SecNews, HashiCorp's bulletin says an audit of signing activity from 4 to 8 December found no unauthorized signatures. Do you pin dependency versions in your projects? Yes or no.

## Concepts taught
1. Code signing (and its limit). 2. Checksum / lock file.

## Brief applied
Serious tone, no analogies; learning ladder; terms defined on first use; unknowns and "who said what" on slide 4 (no filling gaps: how accounts were taken over, link to HCP Terraform); attributed cover, title "HashiCorp breach" (16), top 200 px empty, cover text 38px+; slide 8 one-minute action; caption: line 1 cover hook, line 2 date and attribution, "Today's concept", under 120 words; no India impact implied; short habit question; first comment NOT set in Buffer (free plan): post by hand. Retro/brief: no contradiction found.

## Checklist (post-selection-rules §7)
- [x] Story 4, trend 5
- [x] Hook; slide 2 stake
- [ ] Primary source NOT opened (HashiCorp bulletin, Aikido): attributed via six outlets instead. Flagged in report.
- [x] Explainable 3, Drawable 3
- [x] No analogies; slide 4 documented facts; slides 5-7 real labels
- [x] Slide 6 concept + limit; slide 8 do + defend; slide 9 What you learned
- [x] Worked example labelled illustration; no links, GitHub, demo
- [x] Different topic from #16 (security again, allowed: best of slate 24 vs 20)
- [x] Comment ready, no link
