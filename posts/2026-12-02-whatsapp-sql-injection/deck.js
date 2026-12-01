// Decoded #14: WhatsApp order-message SQL injection (CVE-2026-102769). Rendered by tools/render.js.
// Colour rule: blue = normal path, orange = outside input, red = the failure, green = protection.
module.exports = {
  "decoded-14": {
    num: "14",
    slides: [
      { type: "hook", pill: "WhatsApp's owner Meta says",
        title: "A crafted WhatsApp order message could delete its files on older Android app versions.",
        sub: "How can a message do that?" },
      { type: "big", label: "Why you should care",
        big: "Your chats, photos and class files may sit in WhatsApp on your phone.",
        body: "On Android, versions from 2.22.3.7 up to before 2.26.35.74 have this flaw (a mistake in the software). Updating the app fixes it." },
      { type: "timeline", label: "What happened", items: [
        ["20 Nov 2026", "Meta publishes the flaw's public record and names the fixed version.", "blue"],
        ["26 Nov 2026", "CERT-In, India's cyber security agency, issues a High severity warning on several WhatsApp flaws.", "orange"],
        ["The key detail", "Meta says it has not seen evidence of this flaw being used in real attacks.", "green"]],
        badge: "Documented", src: "CVE-2026-102769; CERT-In as reported by Inc42, ETV Bharat" },
      { type: "timeline", tight: true, label: "The documented facts", items: [
        ["Who is affected", "WhatsApp and WhatsApp Business for Android, 2.22.3.7 up to before 2.26.35.74.", "blue"],
        ["What it needs", "A crafted message from an unofficial client (an app WhatsApp didn't make), and a tap by you.", "orange"],
        ["What could happen", "WhatsApp's files on the phone deleted. If you're online, one yes/no fact about the chat database could leak.", "red"]],
        badge: "Documented", src: "Meta's record, CVE-2026-102769" },
      { type: "flow", tight: true, label: "The real system",
        steps: [["Unofficial client", "sends the crafted message", "orange"], ["“Order details” message", "a message type about a purchase", "orange"], ["WhatsApp for Android", "you tap; the app processes it", "blue"], ["Chat database", "the app's organised store of chats", "blue"]],
        note: "Apps ask databases to find or change data using commands written in SQL, a database language.",
        badge: "Documented", src: "Path: CVE-2026-102769. Plain-word labels are ours" },
      { type: "flow", tight: true, label: "How this kind of bug works",
        steps: [["Outside text arrives", "written by someone else", "orange"], ["App pastes it into an SQL command", "command and text get mixed", "red"], ["Database reads text as command", "it can do what the app never meant", "red"]],
        concept: ["SQL injection", "outside text gets treated as part of a database command."],
        note: "Limit: Meta hasn't published the faulty code. This shows the bug type, not WhatsApp's exact steps.",
        badge: "Our build", src: "General mechanism: OWASP" },
      { type: "timeline", tight: true, label: "Worked example (illustration)", items: [
        ["A made-up shop app", "A customer types the name D'Souza. The app must search for it.", "blue"],
        ["Pasted into the command", "name = 'D'Souza'", "orange"],
        ["What the database reads", "The text ends after D. “Souza” is read as command. The search breaks.", "red"],
        ["Sent separately", "Command: name = ?   Value: D'Souza. All 7 characters stay text.", "green"]],
        badge: "Our build", src: "Invented app. Not WhatsApp's code" },
      { type: "big", label: "Do this today",
        big: "Open the Play Store and update WhatsApp (and WhatsApp Business).",
        body: "Check for 2.26.35.74 or later. How engineers defend: parameterised queries, where the command and outside text are sent to the database separately." },
      { type: "card", tight: true, big: "A message should stay data. It should never become a command.",
        chain: [["Message", "orange"], ["App", "blue"], ["SQL", "red"], ["Database", "blue"]],
        learned: [["SQL injection", "outside text treated as part of a database command."], ["Parameterised query", "command and text sent separately."]],
        question: "Do your apps update automatically? Yes, no, or not sure.",
        next: "Next · A new story, decoded" },
    ],
  },
};
