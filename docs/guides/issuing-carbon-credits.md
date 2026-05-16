# Issuing Carbon Credits

## Overview

Tokenized carbon credits represent verified emissions reductions or removals as on-chain units. Traditional carbon markets can suffer from fragmented registries, opaque ownership transfers, and double-spending risk. On-chain issuance gives issuers and buyers a clearer ownership trail, especially when retirement events are recorded consistently.

StellarMint provides the technical rails for issuance, holder management, and retirement-style recovery workflows. It does not verify whether a credit is real, valid, additional, or accepted by a standard.

## Standards Context

Verra VCS, Gold Standard, and similar registries define carbon credit methodologies and verification processes. StellarMint does not verify carbon standards. Issuers are responsible for proving credit origin, registry status, vintage, methodology, and retirement rules.

## Recommended Configuration

| Setting                 | Recommendation                                   | Why                                                               |
| ----------------------- | ------------------------------------------------ | ----------------------------------------------------------------- |
| Asset code              | `CCRDT` or another short code                    | Clear, readable asset code for wallets and explorers.             |
| Supply                  | Fixed and equal to total verified tonnes of CO2e | One token unit can map to one verified tonne or fractional tonne. |
| Decimals                | `2`                                              | Allows tonne precision such as `0.25`.                            |
| Authorization Required  | Recommended on                                   | Helps prevent unverified resale or restricted transfers.          |
| Authorization Revocable | Optional                                         | Use when the issuer needs freeze or revocation controls.          |
| Clawback Enabled        | Recommended on                                   | Lets the issuer retire credits on behalf of a buyer.              |

## Retirement Workflow

Retirement means a credit can no longer be traded or used again. In StellarMint, retirement can be modeled with clawback:

1. Buyer holds carbon credit tokens.
2. Buyer requests retirement through the issuer's off-chain process or dashboard.
3. Issuer verifies the request and amount.
4. Issuer claws back the tokens from the buyer wallet.
5. Issuer records the retirement off-chain and issues a retirement certificate.
6. Issuer stores the certificate URL or reference in the asset's holder event history.

This avoids leaving retired credits transferable in a holder wallet.

## Example `stellar.toml`

```toml
VERSION = "2.0.0"

[DOCUMENTATION]
ORG_NAME = "Sahel Reforestation Credits Ltd"
ORG_DBA = "Sahel Reforestation Credits"
ORG_URL = "https://example-carbon.issuer"
ORG_LOGO = "https://example-carbon.issuer/logo.png"
ORG_DESCRIPTION = "A fictional issuer for tokenized carbon credits used in StellarMint documentation."
ORG_PHYSICAL_ADDRESS = "14 Green Belt Avenue, Dakar, Senegal"
ORG_OFFICIAL_EMAIL = "registry@example-carbon.issuer"

[[PRINCIPALS]]
name = "Fatou Diop"
email = "fatou@example-carbon.issuer"
github = "fatou-example"
twitter = "fatou_example"

[[CURRENCIES]]
code = "CCRDT"
issuer = "G...ISSUER"
display_decimals = 2
name = "Sahel Reforestation Carbon Credit"
desc = "Fictional carbon credit token representing verified tonnes of CO2e from a reforestation project."
conditions = "Credits may be transferred only to approved holders. Retirement is processed by issuer clawback and off-chain certificate issuance."
image = "https://example-carbon.issuer/ccrdt.png"
fixed_number = 50000
attestation_of_reserve = "https://example-carbon.issuer/verification-report.pdf"
```

## Testing On Testnet

1. Connect Freighter on testnet.
2. Issue `CCRDT` with fixed supply, `2` display decimals, Authorization Required, and Clawback Enabled.
3. Create a holder trustline and approve it.
4. Send credits to the holder.
5. Simulate retirement by clawing back a small amount from the holder.
6. Record the simulated retirement certificate URL in your test notes.
7. Verify the transfer and clawback transaction on Stellar Expert testnet.
