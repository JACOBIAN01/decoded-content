# Decoded #21: Safari can now tell sites "don't sell my data" (research)

Built 21 Dec 2026 for Wed 23 Dec, 10:00 IST. Type: product change plus a study (privacy).

## Sources
- Primary, opened 21 Dec through a fetch of a link from a same-run search: Apple Support, "Use Global Privacy Control in Safari", published 14 Dec 2026. https://support.apple.com/en-ie/149195 (the fetch returned a stored copy retrieved 17 Dec 2026; the page text was read).
- Independent reports, opened 21 Dec: 9to5Mac, 17 Dec 2026 (https://9to5mac.com/2026/12/17/ios-27-3-has-hidden-new-privacy-feature-heres-how-to-enable-it/); TechRepublic, 16 Dec 2026 (https://www.techrepublic.com/article/news-safari-global-privacy-control/); MacDailyNews, 15 Dec 2026.
- Study reports, opened 21 Dec: TechRepublic (above) and All About Cookies, 15 Dec 2026 (https://allaboutcookies.org/global-privacy-control-website-tracking). The UC Santa Cruz release and the paper were NOT opened (not in search results), so the study numbers are attributed to these two reports.
- Context, not used on slides: Hausladen et al., USENIX Security 2025 (earlier, different study).

## Why this story
Trending: covered by 9to5Mac, TechRepublic, MacDailyNews, MacObserver, iThinkDiff and others within a week. Product change plus a measurement study, different from #20 (AI research estimate). One idea: a privacy setting is a request, and what happens depends on the law and the site. Fallback not needed.

Hooks considered: 1. Safari can now tell sites: don't sell my data (used). 2. 39% of sites that say they honour your privacy signal showed no change. 3. A new iPhone setting is off by default and legally binding only in some places. 4. Safari can ask every site to stop selling your data. Do sites listen? 5. Your browser can send a legal opt-out. Most people never turn it on.

## Do NOT claim
That 39% of all websites ignore GPC; that sites broke the law (the researchers say contradictions are not proof); that cookies show data was sold; that GPC blocks tracking; that GPC is on by default; that the paper was read; counts of sites behind each percentage; Colorado or EU rules (single or weak source); that the study is peer reviewed (not checked); the 51% finding (reports word it differently: dropped from the deck).

## Claim table
| Claim | Status | Evidence |
|---|---|---|
| Safari 27.3 released 14 Dec 2026 | VERIFIED | Apple page "Published Date: December 14, 2026"; TechRepublic: Dec 14 alongside iOS 27.3; MacDailyNews |
| Adds Global Privacy Control (GPC) | VERIFIED | Apple Support page opened; 9to5Mac; TechRepublic |
| Off by default | VERIFIED | Apple: "Global Privacy Control is off by default."; 9to5Mac; TechRepublic |
| Under Advanced in Safari's settings | VERIFIED | Apple steps (Settings > Apps > Safari > Advanced; Mac Safari > Settings > Advanced) |
| Once on, Safari asks every site not to sell or share your personal information | VERIFIED | Apple page (paraphrased); 9to5Mac quoting Apple |
| You turn it on once instead of opting out on each website separately (Figure 1) | VERIFIED | Apple support page as quoted by 9to5Mac |
| Each website decides how to respond (Figure 2, cover) | VERIFIED | Apple: "Each website is responsible for how it responds" (9to5Mac); MacDailyNews |
| California's CCPA requires covered businesses to treat GPC as an opt-out | VERIFIED | TechRepublic and MacDailyNews (two independent reports); Apple says laws in some places require it |
| UC Santa Cruz researchers, tool PrivAudit, 998 websites | PARTIAL (two reports) | All About Cookies (names team, 998); TechRepublic (names PrivAudit, UC Santa Cruz, 998) |
| 39% of CCPA-covered sites that claim to honour GPC showed no drop in targeting cookies when the signal was on | PARTIAL (two reports) | TechRepublic and All About Cookies give the same figure and definition; attributed in text as the study's finding via reports |
| Researchers say contradictions aren't proof of a violation on their own | PARTIAL | All About Cookies; TechRepublic: "Cookie activity alone does not establish..." |
| A targeting cookie is a small file a site stores to track you for ads | PARTIAL | Standard definition (not taken from one report); the reports use the term the same way |
| Researchers check whether targeting cookies drop when the signal is on; no drop on a site claiming to honour GPC is a contradiction (slide 5 text) | PARTIAL | All About Cookies: "no drop at all in targeting cookies when the signal was switched on"; TechRepublic same figure |
| Signal off / signal on / compare boxes, "fewer cookies, or no drop" (Figure 4) | ILLUSTRATION | Examples are ours, a simplified comparison; caption says the exact method wasn't in the reports |
| Reports don't give site counts per percentage, exact test method | VERIFIED (of the reports read) | Both reports checked; neither gives them |
| Three conditions: setting on, law applies, site complies (Figure 6) | ILLUSTRATION (our summary) | Apple: off by default; laws in some places; each site responsible |
| Our figure labels: "Site by site / With GPC" (Figure 1), "Reported / Not reported" (Figure 5) | VERIFIED / our own | Apple wording; checks above |
| Percent axis 0 to 60; one point at 39 (Figure 3) | PARTIAL | drawn from the 39% figure above; axis to scale |
| "Ad-tracking cookies" on the cover = targeting cookies | PARTIAL | plain-word paraphrase, defined on slide 4 |
| "Reported" box on slide 6: the 39% result, 998 sites, CCPA-covered sites; "Not reported": site counts, exact method, any law broken | VERIFIED (of the reports read) | TechRepublic and All About Cookies give none of the three |
| Slide 4 "covered sites" = covered by California's CCPA | VERIFIED | TechRepublic, All About Cookies |
| "Apple; TechRepublic, 14-16 Dec 2026", "TechRepublic, 16 Dec 2026" source lines | VERIFIED | page dates: Apple 14 Dec, TechRepublic 16 Dec |
| Caption source dates: 9to5Mac 17 Dec 2026; All About Cookies 15 Dec 2026 | VERIFIED | page dates on the opened pages (9to5Mac URL and page date Dec 17; All About Cookies page metadata Dec 15) |
| "Cookies alone don't show a violation" (slide 6) | PARTIAL | TechRepublic: "Cookie activity alone does not establish whether companies unlawfully sold or shared personal data"; researchers say contradictions aren't proof of CCPA violations on their own (All About Cookies) |
| "Covered sites" / "businesses it covers" = covered by the CCPA | VERIFIED | TechRepublic, All About Cookies |
| An opt-out is a request to stop the sale of your data | VERIFIED | Apple: GPC asks sites not to sell or share personal information |

## Figure kinds (for the reviewer)
Cover: steps. Slide 2: tree. Slide 3: steps. Slide 4: scale. Slide 5: steps. Slide 6: tree. Slide 7: pieces (one question split into three parts). After the cover: steps 2, tree 2, scale 1, pieces 1.
