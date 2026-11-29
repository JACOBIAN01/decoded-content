// Decoded #13: Character.AI chat auction (Nov 2026). Rendered by tools/render.js.
// Colour rule: blue = normal use, orange = the change of hands, red = the risk, green = protection.
module.exports = {
  "decoded-13": {
    num: "13",
    slides: [
      { type: "hook", pill: "State officials say",
        title: "Chats from 21 million US Character.AI accounts are set for auction, state officials say.",
        sub: "Who owns what you tell an AI?" },
      { type: "big", label: "Why you should care",
        big: "What you type into an AI app is kept on a company's computers.",
        body: "This case is about US accounts. The question reaches any app you use: what happens to your chats if the company goes bankrupt (can't pay its debts)?" },
      { type: "timeline", label: "Character.AI, a chat app, is in bankruptcy", items: [
        ["13 Nov 2026", "A new company is set up. States say it was picked as first bidder a day later.", "blue"],
        ["By 24 Nov", "State attorneys general (top state lawyers) ask the court to stop it or remove chats.", "orange"],
        ["1 Dec, then 7–8 Dec", "Auction first. The judge's sale hearing comes after.", "red"]],
        badge: "Documented", src: "California AG, 24 Nov; hearing dates: PPC Land" },
      { type: "timeline", label: "What's at stake, states say", items: [
        ["The privacy policy said", "“We do not sell personal information for monetary consideration” (for money).", "blue"],
        ["Proposed sale terms", "The buyer would not have to follow that policy.", "orange"],
        ["Your requests", "It would not have to honour opt-out or deletion requests.", "red"]],
        badge: "Documented", src: "California AG, 24 Nov" },
      { type: "flow", label: "The real system",
        steps: [["Your app", "you type a message", "blue"], ["Company's servers", "computers that run the app and write replies", "blue"], ["Chat database", "stored chats + metadata, linked to your profile", "purple"]],
        note: "Metadata: data about your activity, such as your IP address (your internet connection's number).",
        badge: "Documented", src: "Data types: California AG, 24 Nov" },
      { type: "flow", tight: true, label: "Where it can go wrong",
        steps: [["Chats shared to use the app", "", "blue"], ["Offered in a bankruptcy sale", "", "orange"], ["New owner, new uses?", "uses you never agreed to when you typed", "red"]],
        concept: ["Purpose limitation", "data given for one reason shouldn't be used for another without asking you again."],
        note: "This is a principle. In this case, the court decides the sale's terms.",
        badge: "Documented", src: "Sale: California AG. Concept: general privacy principle" },
      { type: "timeline", label: "Worked example (illustration)", items: [
        ["Day 1", "Riya, 19, joins a made-up chat app. Purpose: chatting.", "blue"],
        ["300 days × 20 messages", "6,000 messages, each with metadata, linked to her profile.", "purple"],
        ["The company is sold", "The new owner wants those 6,000 for ads.", "orange"],
        ["With purpose limitation", "It must ask Riya first. No yes, no ads.", "green"]],
        badge: "Our build", src: "Invented person, app and numbers" },
      { type: "big", label: "Do this today",
        big: "Open one AI app's privacy policy. Search for “sale” or “bankruptcy”.",
        body: "How engineers defend: data minimisation (collect only what's needed) and retention limits (delete old data on a schedule)." },
      { type: "card", tight: true, big: "Your chat is stored. If the company is sold, it may move too.",
        chain: [["Chat", "blue"], ["Database", "purple"], ["Sale", "orange"], ["New owner?", "red"]],
        learned: [["Metadata", "data about your activity, like an IP address."], ["Purpose limitation", "one reason given, no new use without asking."]],
        question: "Do you read an app's privacy policy before chatting? Yes or no.",
        next: "Next · A new story, decoded" },
    ],
  },
};
