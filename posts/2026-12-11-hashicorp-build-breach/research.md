# Research · Decoded #17 · HashiCorp CI/CD breach (built Thu 10 Dec 2026 for Fri 11 Dec)

**Verification status (be honest):** HashiCorp's own bulletin HCSEC-2026-64 and Aikido's original post could NOT be opened in this run (fetch refused: provenance permission unanswered). Facts are taken from outlets that read them: The Register (Carly Page, 7 Dec), BleepingComputer (7 Dec), Infosecurity Magazine, Orca Security (7 Dec), CybersecurityNews (8 Dec), SecNews (7 Dec, updated 10 Dec; quotes the bulletin). Every slide attributes accordingly ("Aikido via ...", "bulletin via SecNews"). Recheck the two primaries when reachable.

## Documented (researchers' account, via outlets)
- 5 Dec 2026: two HashiCorp bot accounts pushed branches with GitHub Actions workflows to at least 12 HashiCorp repositories (Register, Orca, BleepingComputer, citing Aikido).
- Aikido: credentials left the CI/CD pipelines of at least six repositories (Vault, Packer, developer portal, AWS/Google/Azure Terraform providers); HCP provider "highly likely"/suspected affected. Items may include release signing keys, signing-service credentials, registry and artifact tokens, GitHub tokens, cloud credentials, a Vercel token (Infosecurity, Orca, SecNews: "appeared to include", "possible").
- Aikido found no malicious code on default branches, in releases or the live developer site at the time of writing. Aikido did not say how the accounts were taken over (Register: unclear).

## Documented (HashiCorp, via SecNews / CybersecurityNews quoting bulletin HCSEC-2026-64, 7 Dec; updated 9 Dec 16:13 UTC)
- Detected potentially malicious activity in its CI systems on 5 Dec; investigating whether credentials used to build, sign and distribute software were accessed; rotating affected credentials.
- No evidence yet that released versions were compromised; new releases temporarily restricted; customers advised to pause automated upgrades, pin provider versions, use official channels.
- Per SecNews: Signore key investigation found no evidence of compromise; audit of signing activity 4-8 Dec found no unauthorized signatures; self-managed Vault, Terraform, Packer, Boundary, Consul, Nomad not affected.
- Per SecNews (9 Dec update): HashiCorp suspended HCP Terraform after unauthorized access to the service environment; has not confirmed a link to the 5 Dec CI activity. Only SecNews reports this; The Register and Orca pages predate it.

## Our build (illustration)
- Slide 5 simplified pipeline; slide 7 invented checksums (a41f, 9c0e) showing a lock-file check. `.terraform.lock.hcl` is the real Terraform lock-file name; Aikido and HashiCorp advise committing it and pinning versions.

## Do NOT claim
- That a malicious release was published (none seen); that signing keys were definitely stolen or are valid now; that HCP Terraform access is connected to the 5 Dec activity; who did it or how the bot accounts were taken over; that AI was involved; Indian users or companies affected; any workflow or payload detail; that Terraform/Vault versions already installed are unsafe.

## Sources
- The Register, 7 Dec 2026: https://www.theregister.com/security/2026/12/07/hashicorps-keys-to-the-kingdom-allegedly-nicked-in-github-raid/5314969
- BleepingComputer, 7 Dec 2026: https://www.bleepingcomputer.com/news/security/hashicorp-github-breach-exposes-keys-used-to-publish-software/
- Infosecurity Magazine: https://www.infosecurity-magazine.com/news/hashicorp-ci-breach-signing-keys/
- Orca Security, 7 Dec 2026 (link in slate)
- CybersecurityNews, 8 Dec 2026: https://cybersecuritynews.com/hashicorp-restricts-terraform/
- SecNews, updated 10 Dec 2026: https://www.secnews.gr/en/756703/hashicorp-kleidia-ypografis-terraform-vault/
- Not opened: HashiCorp bulletin HCSEC-2026-64; Aikido, "Stolen HashiCorp release keys" (7 Dec).
