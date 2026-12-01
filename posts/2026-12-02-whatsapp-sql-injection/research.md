# Decoded #14 research · WhatsApp order-message SQL injection (checked Tue 1 Dec 2026, from 21:08 IST)

Disclosure: written by Claude (made by Anthropic). No Anthropic product is part of this story.

## Documented
- CVE-2026-102769 (primary: CVE record assigned by Meta; opened today via OpenCVE and ThreatInt copies): SQL injection when the recipient tapped a crafted "order details" message from an unofficial client; WhatsApp and WhatsApp Business for Android 2.22.3.7 up to before 2.26.35.74; could delete locally stored WhatsApp files, and, only if the user was online at receipt, leak one bit about the chat database through a timing side channel. "We have not seen evidence of exploitation in the wild." Published 20 Nov 2026. CVSS 3.1 6.8 Medium (Meta). Not in CISA KEV.
- Meta's 2026 advisory page: not opened today (permission request unanswered); the 29 Nov slate run read it and logged the same facts.
- Independent: Inc42 (27 Nov): CERT-In issued a High severity advisory on 26 Nov covering five WhatsApp flaws, including this one. ETV Bharat (28 Nov): same, citing CERT-In's 26 Nov post. CERT-In's own page not opened.
- Conflict: ETV Bharat's CERT-In version ranges for WhatsApp Business differ from the CVE record. We use the CVE record.
- Parameterised queries as the defence: OWASP SQL Injection Prevention Cheat Sheet (found by search).

## Our build
- Slide 6 is the general SQL injection mechanism, not WhatsApp's code (not published).
- D'Souza shop-app example: invented. It shows an ordinary apostrophe breaking a pasted command. D'Souza = 7 characters.
- Plain-word labels on slide 5 ("a message type about a purchase", "organised store of chats").

## Do NOT claim
Accounts hacked or chats read; any message from any user can do this; opening WhatsApp is enough (a tap on the message is needed); iOS or desktop affected by this flaw; all five CERT-In flaws are new or are SQL injection; exploitation; a link to the I4C WhatsApp Web warning or the 30 Nov iOS warning. No attack steps.

## Topic choice (24-hour check)
WhatsApp's 30 Nov warning to older iPhones (Business Today, the420) is newer, but reports conflict on iOS versions and on whether attacks were seen, and the mechanism is not published. Not used. Slate pick kept (22/26: story 5, trend 3, explainable 3, drawable 3). Trend is modest: the CERT-In news is six days old on posting day.

## Sources
- https://app.opencve.io/cve/CVE-2026-102769
- https://cve.threatint.com/CVE/CVE-2026-102769
- https://www.whatsapp.com/security/advisories/2026/
- https://inc42.com/buzz/cert-in-flags-five-cybersecurity-vulnerabilities-in-whatsapp-warns-of-data-exposure/
- https://www.etvbharat.com/en/technology/cert-in-alert-whatsapp-users-cve-2026-102769-cve-2026-44908-cve-2026-23871-whatsapp-app-android-ios-meta-enn26112801531
- https://cheatsheetseries.owasp.org/cheatsheets/SQL_Injection_Prevention_Cheat_Sheet.html
