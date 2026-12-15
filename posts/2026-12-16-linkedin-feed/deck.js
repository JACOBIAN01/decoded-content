// Decoded #19: How LinkedIn picks the posts in your feed (LinkedIn engineering post 12 Mar 2026; LinkedIn paper Oct 2025).
// Stand-alone evergreen post (archive A1). Colour rule: blue = normal path, orange = the model step, red = limit, green = protection/your action.
module.exports = {
  "decoded-19": {
    num: "19",
    slides: [
      { type: "hook", pill: "LinkedIn says: one AI model",
        title: "An AI model picks the posts you may see on LinkedIn.",
        sub: "How does it choose from millions?" },
      { type: "big", label: "Why you should care",
        big: "What you see on LinkedIn is chosen by software, not only by who you follow.",
        body: "A feed is the list of posts shown to you. Knowing how it is built helps you read it, and write for it." },
      { type: "timeline", tight: true, label: "What LinkedIn says it changed", items: [
        ["Before", "The feed took posts from several separate sources, each built and tuned on its own.", "blue"],
        ["12 Mar 2026", "LinkedIn's engineering post: one LLM-based system for retrieval, and a new model for ranking.", "orange"],
        ["Scale", "More than 1.3 billion members, as reported.", "blue"]],
        badge: "Documented", src: "LinkedIn engineering post (12 Mar 2026), via VentureBeat and PPC Land" },
      { type: "timeline", tight: true, label: "What is documented, and what is not", items: [
        ["Documented", "A LinkedIn paper (Oct 2025) describes Meta's LLaMA 3 model turned into embeddings for members and posts.", "blue"],
        ["Documented", "It retrieves about 2,000 candidate posts from hundreds of millions.", "blue"],
        ["Not published here", "How any one post is scored, or any rule to gain reach.", "red"]],
        badge: "Documented", src: "arXiv 2510.14223 (LinkedIn authors), abstract" },
      { type: "flow", tight: true, label: "The real system: two stages",
        steps: [["Retrieval", "narrows hundreds of millions of posts to a few thousand candidates", "orange"], ["Ranking", "orders those candidates for you, using your past activity", "orange"], ["Your feed", "the posts you see, in that order", "blue"]],
        note: "An embedding is a list of numbers that stands for a post or a member. Posts whose numbers are close are treated as similar.",
        badge: "Documented", src: "LinkedIn paper (retrieval); LinkedIn post via PPC Land (ranking)" },
      { type: "flow", tight: true, label: "How the match is made",
        steps: [["Member embedding", "built from profile and posts you engaged with", "blue"], ["Post embedding", "built from the post's text and details", "blue"], ["Cosine similarity", "a score for how close the two lists of numbers point", "orange"]],
        concept: ["Embedding retrieval", "finding items whose number lists are close to the member's number list."],
        note: "Limit: closeness is a prediction of interest. It does not judge whether a post is true or good.",
        badge: "Documented", src: "LinkedIn paper; limit is our explanation" },
      { type: "list", tight: true, label: "Worked example (illustration, invented numbers)", items: [
        "A member's embedding: (0.8, 0.6). Real ones have thousands of numbers.",
        "Post A, about coding: (0.9, 0.4). Cosine similarity: 0.97.",
        "Post B, about cooking: (0.1, 0.99). Cosine similarity: 0.68.",
        "Post A is a closer match, so it is more likely to reach the ranking stage."],
        badge: "Our build", src: "Invented numbers to show the arithmetic" },
      { type: "big", label: "Do this today (one minute)",
        big: "Open your feed. Name two posts it showed you and one action that may explain why.",
        body: "How the engineers check a change: LinkedIn's paper reports offline tests and online A/B tests, which compare the new system with the existing one." },
      { type: "card", tight: true, big: "Retrieval finds candidates. Ranking orders them.",
        chain: [["Posts", "blue"], ["Retrieval", "orange"], ["Ranking", "orange"], ["Your feed", "blue"]],
        learned: [["Embedding", "a list of numbers that stands for a post or a member."], ["Retrieval vs ranking", "first find candidates, then order them."]],
        question: "Which post did you act on today that your feed may now show more of?",
        next: "Next · A new story, decoded" },
    ],
  },
};
