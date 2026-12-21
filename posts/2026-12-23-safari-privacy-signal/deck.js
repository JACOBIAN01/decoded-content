// Decoded #21. Theme journal, one figure a page.
const SRC_STUDY = "TechRepublic, 16 Dec 2026";
module.exports = { "decoded-21": { num: "21", theme: "journal", slides: [
  { type: "hook", title: "Safari can now tell sites: don’t sell my data", sub: "One research team found 39% of California-covered sites claiming to honour the signal showed no drop in ad-tracking cookies.",
    fig: { kind: "steps", boxes: [["Your Safari", "asks: do not sell or share my data"], ["Each website", "decides how to respond"]], links: ["sent to every site you visit"], solid: 0 }, byline: "By Subhadeep Ghorai, 23 December 2026" },
  { type: "read", head: "What Apple added", paras: ["Safari 27.3, released on 14 December 2026, adds Global Privacy Control (GPC). It is a browser setting, off by default, under Advanced in Safari’s settings. Once on, Safari asks every site not to sell or share your personal information."],
    fig: { kind: "tree", root: "Opting out of data selling", rootNote: "two ways to ask", branches: [["Site by site", ["Find each opt-out form", "Repeat on every site"]], ["With GPC", ["Turn it on once", "Safari asks every site"]]], cap: "Figure 1. Apple: turn GPC on once, not on each site separately." },
    src: "Apple Support, 14 Dec 2026" },
  { type: "read", head: "Whether a site has to listen", paras: ["A site receives the signal but decides how to respond. Some laws make a response compulsory: California’s privacy law, the CCPA, requires the businesses it covers to treat GPC as an opt-out, a request to stop selling your data."],
    fig: { kind: "steps", boxes: [["Safari sends the signal", "GPC is switched on"], ["The website receives it", "Apple: each site decides how to respond"], ["The law may require action", "California: treat it as an opt-out"]], links: ["arrives at", "where a law applies"], solid: 1, cap: "Figure 2. Simplified from Apple’s support page and TechRepublic." },
    src: "Apple; TechRepublic, 14–16 Dec 2026" },
  { type: "read", head: "What one study found", paras: ["UC Santa Cruz researchers evaluated 998 websites. A targeting cookie is a small file a site stores to track you for ads. Of the covered sites that claim to honour GPC, 39% showed no drop in them with the signal on."],
    fig: { kind: "scale", max: 60, step: 10, unit: "Percent of covered sites claiming to honour GPC", points: [[39, "39%", ["Showed no drop in targeting", "cookies with GPC on"], "left"]], cap: "Figure 3. Study of 998 sites, tool PrivAudit. Site counts behind the 39% weren’t in the reports." },
    src: SRC_STUDY },
  { type: "read", head: "What a cookie test can show", paras: ["Reports say researchers check whether a site’s targeting cookies drop when the signal is on. No drop on a site claiming to honour GPC is a contradiction, but isn’t proof of a violation."],
    fig: { kind: "steps", boxes: [["Signal off", "count a site’s targeting cookies"], ["Signal on", "count them again"], ["Compare", "fewer cookies, or no drop"]], links: ["then", "compare"], solid: 2, cap: "Figure 4. Examples are ours: a simplified comparison. The exact method wasn’t in the reports." },
    src: SRC_STUDY },
  { type: "read", head: "How certain is it?", paras: ["These are press reports of one study. They don’t say how many sites sit behind the percentage, or how the test ran. Cookies alone don’t show a violation."],
    fig: { kind: "tree", root: "The 39% finding", rootNote: "as reported, not read in the paper", branches: [["Reported", ["The 39% result", "998 sites tested", "CCPA-covered sites"]], ["Not reported", ["Site counts per %", "Exact test method", "Any law broken"]]], cap: "Figure 5. We read two press reports, not the paper." },
    src: SRC_STUDY },
  { type: "read", head: "What to take from it", paras: ["A privacy setting is a request. Whether it works depends on the three things below."],
    fig: { kind: "pieces", input: "Will GPC stop data selling?", inputNote: "depends on", process: "Three things", parts: ["Setting on", "Law applies", "Site complies"], cap: "Figure 6. Our summary." },
    ask: "Which phone privacy setting have you changed, and why?", src: "Our summary of the sources" },
] } };
