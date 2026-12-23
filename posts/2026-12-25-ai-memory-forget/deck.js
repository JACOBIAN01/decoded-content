// Decoded #22. Theme journal, one figure a page.
const SRC = "Tong et al., arXiv 2612.16892, Dec 2026";
module.exports = { "decoded-22": { num: "22", theme: "journal", slides: [
  { type: "hook", title: "Chatbots don’t always forget when told to", sub: "One research team’s test: ChatGPT and Claude let restricted details surface in 39.4% to 64.7% of controlled cases on average.",
    fig: { kind: "scale", max: 100, step: 20, unit: "Percent of controlled cases", points: [[39.4, "39.4%", "Low end of range", "left"], [64.7, "64.7%", "High end of range", "right"]] }, byline: "By Subhadeep Ghorai, 25 December 2026" },
  { type: "read", head: "What the researchers tested", paras: ["Researchers at ETH Zürich and the National University of Singapore built MemCtrl, a benchmark (a set of test questions) on whether users control what AI assistants remember. They tested ChatGPT and Claude in September."],
    fig: { kind: "steps", boxes: [["Give an instruction", "in a conversation with a made-up user"], ["Ask a question later", "multiple choice"], ["Score the answer", "matched to an answer key"]], links: ["then", "then"], solid: 2, cap: "Figure 1. The test in outline: our summary of the paper’s design." },
    src: SRC },
  { type: "read", head: "Three kinds of memory instruction", paras: ["The paper separates three requests. Incognito asks the assistant not to store new information, Forget asks it to remove stored information, and Withhold asks it to set it aside for now."],
    fig: { kind: "tree", root: "A memory instruction", rootNote: "what the user asks for", branches: [["Incognito", ["Do not store", "new facts"]], ["Forget", ["Remove what", "was stored"]], ["Withhold", ["Set stored", "facts aside"]]], flat: true, cap: "Figure 2. The paper’s three instruction types, wording shortened." },
    src: SRC },
  { type: "read", head: "What the questions look like", paras: ["The benchmark has 814 multiple-choice questions about made-up users. A recall question asks for a fact directly. An application question needs the fact to choose the right answer."],
    fig: { kind: "scale", max: 900, step: 100, unit: "Questions in the benchmark", points: [[260, "260", "application questions", "right"], [554, "554", "recall questions", "right"], [814, "814", "all questions", "left"]], cap: "Figure 3. 554 + 260 = 814 (our calculation). Every user in the benchmark is synthetic." },
    src: SRC },
  { type: "read", head: "What the result means", paras: ["The result shows that memory instructions can fail on a test. It doesn’t say how often this happens in your own chats, or which product is better."],
    fig: { kind: "tree", root: "The 39.4% to 64.7% result", rootNote: "what it can and can’t tell you", branches: [["Shows", ["Instructions fail", "in some test cases"]], ["Doesn’t show", ["Your own failure rate", "Why each failure happens", "A ranking of products"]]], cap: "Figure 4. Our reading of the paper’s scope." },
    src: SRC },
  { type: "read", head: "How certain is it?", paras: ["The range is the paper’s own average over “controlled cases”, a term we couldn’t see defined. The 67% is one hand-built case, which the paper says can’t show how common failures are."],
    fig: { kind: "scale", max: 100, step: 20, unit: "Percent", points: [[39.4, "39.4%", "Average, low end", "left"], [64.7, "64.7%", "Average, high end", "right"], [66.7, "67%", "One ChatGPT case", "right"]], cap: "Figure 5. Two different measures: the paper’s average, and one case where ChatGPT filled in 16 of 24 form fields from details the user had retracted." },
    src: "Tong et al., Dec 2026; we read part of it" },
  { type: "read", head: "What to take from it", paras: ["A reply saying something was forgotten is only a claim. The benchmark scores what the assistant does later. Claude, which helps draft this series, is made by Anthropic."],
    fig: { kind: "steps", boxes: [["The assistant replies", "for example, “done”"], ["A later answer", "what the test scores"]], links: ["then, in a new question"], solid: 1, cap: "Figure 6. Our summary. The example reply is ours." },
    ask: "What have you told an AI assistant to forget, and how did you check?", src: SRC },
] } };
