# Security

## Supported Versions

StellarMint is pre-1.0. Only the current `main` branch is supported for security fixes. Older commits, forks, and experimental branches are not covered by this policy.

## Reporting A Vulnerability

Do not open a public GitHub issue for a security vulnerability. Email `security@stellarmint.dev` with enough detail for maintainers to verify and triage the report.

Include:

- A clear description of the vulnerability.
- Steps to reproduce, including requests, payloads, wallet actions, or transaction hashes when relevant.
- The potential impact on issuers, holders, funds, metadata, KYC data, or deployed Stellar transactions.
- A suggested fix or mitigation if you have one.
- Whether you have shared the report with anyone else.

## Response Timeline

Maintainers aim to acknowledge reports within 48 hours and complete an initial triage within 7 days. Patch timing depends on severity, exploitability, and whether the issue affects only the monorepo, deployed infrastructure, Stellar transactions, or future Soroban smart contract logic.

## Scope

In scope:

- Code in this monorepo.
- API, frontend, shared packages, and Docker configuration maintained by StellarMint.
- Stellar transaction construction and submission flows implemented by StellarMint.
- Soroban smart contract logic written for StellarMint.
- KYC webhook handling and adapter code maintained in `packages/compliance`.

Out of scope:

- Third-party KYC provider platforms.
- The Stellar network, Horizon, Soroban RPC, or Stellar protocol itself.
- The Freighter wallet extension.
- Vulnerabilities caused by a self-hoster's custom infrastructure, keys, DNS, or reverse proxy configuration.

## Safe Harbour

Good-faith security research is welcome. If you avoid privacy violations, data destruction, service disruption, fund movement, and public disclosure before maintainers have had time to respond, StellarMint will not pursue legal action against you for the report.
