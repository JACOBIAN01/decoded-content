// Decoded #17: HashiCorp CI breach (researchers' report, 7 Dec 2026). Rendered by tools/render.js.
// Colour rule: blue = normal path, orange = the change, red = the risk/unknown, green = protection.
module.exports = {
  "decoded-17": {
    num: "17",
    slides: [
      { type: "hook", pill: "Researchers' report, 7 December",
        title: "Researchers say two HashiCorp bot accounts pushed secret-stealing code into 12 repositories.",
        sub: "What does a build pipeline hold?" },
      { type: "big", label: "Why you should care",
        big: "Terraform and Vault are tools many cloud projects install and update.",
        body: "Updates come from a build pipeline: automated steps that compile, sign and publish software. If its credentials leak, trust in new releases is at stake." },
      { type: "timeline", tight: true, label: "What happened", items: [
        ["5 December", "Two HashiCorp bot accounts (automated accounts) push branches to 12 repositories, per security firm Aikido.", "red"],
        ["7 December", "Aikido publishes. HashiCorp's bulletin says it is investigating possible access to build and signing credentials.", "orange"],
        ["Since then", "HashiCorp restricts new releases while it investigates.", "blue"]],
        badge: "Documented", src: "Aikido via The Register; HashiCorp bulletin via SecNews" },
      { type: "list", label: "Who said what", items: [
        "Researchers (Aikido): credentials left the pipelines of at least six repositories. Items may include signing keys.",
        "HashiCorp: investigating. No evidence yet that released versions were altered.",
        "Reported 9 Dec: HCP Terraform suspended. A link to 5 Dec is not confirmed.",
        "Unknown: how the accounts were taken over, or by whom."],
        badge: "Documented", src: "Aikido via BleepingComputer, Orca; HashiCorp bulletin via SecNews (bulletin not opened)" },
      { type: "flow", tight: true, label: "The real system",
        steps: [["Repository", "stores code and workflow files", "blue"], ["CI runner", "a server that runs a workflow, an automated list of steps", "blue"], ["Secrets", "tokens and keys the workflow can read", "orange"], ["Release", "software built, signed and published", "green"]],
        note: "CI/CD means continuous integration and delivery: building and shipping software automatically. Code that runs in a workflow can read what the workflow can read.",
        badge: "Our build", src: "Simplified pipeline" },
      { type: "flow", tight: true, label: "Why a signature is not enough",
        steps: [["Signing key", "held by the build pipeline", "blue"], ["Researchers' claim", "keys may have left the pipeline", "red"], ["HashiCorp", "no evidence yet of altered releases; credentials being rotated", "green"]],
        concept: ["code signing", "a signature made with a secret key to show who released a file."],
        note: "Limit: a signature shows which key signed a file. It does not show the file is safe or that the key stayed secret.",
        badge: "Documented", src: "Aikido via Infosecurity Magazine; HashiCorp via SecNews" },
      { type: "timeline", tight: true, label: "Worked example (illustration)", items: [
        ["Day 1", "You install provider v1.2.0. Your lock file (.terraform.lock.hcl) records its checksum: a fingerprint of the file, here a41f.", "blue"],
        ["Later", "A file also named v1.2.0 is offered. Its checksum is 9c0e.", "orange"],
        ["Check", "a41f and 9c0e differ, so the install is rejected.", "green"],
        ["Limit", "A brand-new version has no recorded checksum. Verify it through HashiCorp's normal channels.", "red"]],
        badge: "Our build", src: "Invented checksums, not HashiCorp's files" },
      { type: "big", label: "Try this (one minute)",
        big: "Using Terraform? Check that .terraform.lock.hcl is committed to your project.",
        body: "How engineers defend: pin exact versions, keep checksums, and pause automatic upgrades until the vendor confirms its credentials are rotated." },
      { type: "card", tight: true, big: "A pipeline holds the keys that decide which software people trust.",
        chain: [["Repository", "blue"], ["Pipeline", "orange"], ["Secrets", "red"], ["Release", "green"]],
        learned: [["Code signing", "a signature showing which key released a file."], ["Checksum", "a fingerprint of a file; any change alters it."]],
        question: "Do you pin dependency versions in your projects? Yes or no.",
        next: "Next · A new story, decoded" },
    ],
  },
};
