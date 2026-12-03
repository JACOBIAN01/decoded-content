// Decoded #15: India's SIM-binding rule. Rendered by tools/render.js.
// Colour rule: blue = normal path, orange = the rule/change, red = the gap, green = protection.
module.exports = {
  "decoded-15": {
    num: "15",
    slides: [
      { type: "hook", pill: "India's telecom department",
        title: "It wants WhatsApp to stop working without its SIM in your phone.",
        sub: "What changes for you?" },
      { type: "big", label: "Why you should care",
        big: "The number you chat with may need its SIM to stay in your device.",
        body: "A SIM is the small card (or built-in eSIM) that connects your phone number to a mobile network." },
      { type: "timeline", label: "What happened", items: [
        ["28 Nov 2025", "India's Department of Telecommunications (DoT) orders messaging apps to link to the SIM.", "blue"],
        ["Dec 2026 reports", "A government panel rejects WhatsApp's offer to cover only high-risk users, about 3–4%.", "orange"],
        ["31 Dec 2026", "Reported deadline to comply. The rules are set to take effect from 1 January 2027.", "red"]],
        badge: "Documented", src: "Akashvani News; ThePrint, BusinessToday, 2026" },
      { type: "timeline", tight: true, label: "What the order says", items: [
        ["Which apps", "WhatsApp, Telegram, Signal, Snapchat, Arattai, ShareChat, Josh, JioChat.", "blue"],
        ["The SIM", "The service must stay “continuously linked” to the SIM card installed in the device.", "orange"],
        ["Web logins", "Computer logins are ended periodically; you rejoin by QR (square scan) code.", "orange"],
        ["Why", "To close a gap cyber criminals exploit.", "green"]],
        badge: "Documented", src: "Akashvani News, 1 Dec 2025" },
      { type: "flow", tight: true, label: "The real system",
        steps: [["SIM card", "holds your mobile subscription", "blue"], ["Verification code", "sent to your number when you register", "blue"], ["Messaging app", "your account is set up on the phone", "blue"], ["Web session", "a login on a computer that stays active", "orange"]],
        note: "A one-time code checks the number at sign-up. The government's concern: the account can run on without the SIM.",
        badge: "Our build", src: "Simplified parts. Not WhatsApp's internal design" },
      { type: "flow", tight: true, label: "The gap the rule targets",
        steps: [["Account set up once", "with an Indian number", "blue"], ["SIM removed or switched off", "the account can keep running", "red"], ["Misuse from far away", "reports cite fraudsters abroad", "red"]],
        concept: ["SIM binding", "the app works only while its registered SIM is linked to your device."],
        note: "Limit: it checks for the SIM. It does not prove who holds the phone or whether they are honest.",
        badge: "Our build", src: "Reason: Fonearena citing Reuters. Limit: our analysis" },
      { type: "timeline", tight: true, label: "Worked example (illustration)", items: [
        ["Day 1", "Asha registers with SIM A in her phone. The code arrives and her account opens.", "blue"],
        ["Day 20, today's gap", "She removes SIM A. The account can still keep running.", "red"],
        ["Day 20, with SIM binding", "The linked SIM is missing, so the app should stop working for that account.", "orange"],
        ["Her laptop", "The web login is ended from time to time. She scans a QR code to link again.", "green"]],
        badge: "Our build", src: "Invented user. App check methods not covered" },
      { type: "big", label: "Do this today",
        big: "In WhatsApp, open Linked devices and log out any you don't use.",
        body: "Also check that your account's SIM is in your phone. How engineers defend: bind the account to the SIM and make web sessions expire." },
      { type: "card", tight: true, big: "A code checks your number once. SIM binding keeps checking the link.",
        chain: [["SIM", "blue"], ["Phone app", "blue"], ["Account", "blue"], ["Web session", "orange"]],
        learned: [["SIM binding", "app works only while its registered SIM is linked."], ["Session", "a login that stays active until it ends."]],
        question: "Is your WhatsApp number's SIM in the phone you chat on? Yes or no.",
        next: "Next · A new story, decoded" },
    ],
  },
};
