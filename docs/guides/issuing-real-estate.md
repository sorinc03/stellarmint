# Issuing Real Estate

## Overview

Tokenized real estate represents property-linked ownership, participation, or economic rights as digital units. For emerging markets, this can make property investment more accessible, improve record transparency, and reduce the operational burden of managing many small holders.

Stellar is useful for this asset class because token issuance is native. You can issue a real estate token without writing a smart contract, then use protocol-level compliance flags to control who can hold it and how regulated recovery actions work.

## Regulatory Context

Fractional real estate tokens are regulated differently by jurisdiction. They may be treated as securities, collective investment products, property interests, or another regulated instrument. StellarMint provides technical rails for issuance and holder management; it does not provide legal compliance. Issuers need local legal advice before launching any real-world offering.

## Recommended Configuration

| Setting                 | Recommendation                                                            | Why                                                                       |
| ----------------------- | ------------------------------------------------------------------------- | ------------------------------------------------------------------------- |
| Asset code              | 4-5 characters, for example `REALT`                                       | Short Stellar asset codes are easier to read in wallets and explorers.    |
| Supply                  | Fixed, for example `1,000,000` units for a $1M property where 1 unit = $1 | Fixed supply maps cleanly to fractional ownership or participation units. |
| Decimals                | `0`                                                                       | Whole units simplify cap tables and investor statements.                  |
| Authorization Required  | On                                                                        | Investors must be KYC-approved before receiving tokens.                   |
| Authorization Revocable | On                                                                        | Issuer can freeze or revoke trustline authorization for compliance.       |
| Clawback Enabled        | On                                                                        | Issuer can recover tokens when legally required.                          |

## KYC/AML Considerations

Use the allowlist manager to track each investor's wallet address, KYC status, jurisdiction, accreditation status where relevant, and any transfer restrictions. When a holder passes KYC, StellarMint should approve their trustline on-chain so they can receive the asset.

Provider integrations belong in the compliance flow described in [kyc-integration.md](kyc-integration.md). Until adapters are implemented, you can manually approve holders from the Holders tab.

## Rental Income Distribution

Rental income distribution is modeled through the Soroban Yield Scheduler config:

```ts
{
  tokenCode: "REALT",
  issuerPublicKey: "G...ISSUER",
  yieldRate: 8.5,
  frequency: "monthly",
  startDate: "2026-07-01"
}
```

The TypeScript config interface exists in `packages/soroban-templates`, but the Rust contract is still a contributor task. See [soroban-contracts.md](soroban-contracts.md) for the expected contract behavior.

## Example `stellar.toml`

```toml
VERSION = "2.0.0"

[DOCUMENTATION]
ORG_NAME = "Lagos Community Properties Ltd"
ORG_DBA = "Lagos Community Properties"
ORG_URL = "https://example-real-estate.issuer"
ORG_LOGO = "https://example-real-estate.issuer/logo.png"
ORG_DESCRIPTION = "A fictional issuer for a tokenized apartment building used in StellarMint documentation."
ORG_PHYSICAL_ADDRESS = "1 Marina Road, Lagos, Nigeria"
ORG_OFFICIAL_EMAIL = "compliance@example-real-estate.issuer"

[[PRINCIPALS]]
name = "Amina Okonkwo"
email = "amina@example-real-estate.issuer"
github = "amina-example"
twitter = "amina_example"

[[CURRENCIES]]
code = "REALT"
issuer = "G...ISSUER"
display_decimals = 0
name = "Lagos Apartment Real Estate Token"
desc = "Fictional fractional real estate token representing economic participation in a Lagos apartment property."
conditions = "Transfers require issuer authorization. Holders must complete KYC and comply with local transfer restrictions."
image = "https://example-real-estate.issuer/realt.png"
fixed_number = 1000000
attestation_of_reserve = "https://example-real-estate.issuer/realt-attestation.pdf"
```

## Testing On Testnet

1. Connect Freighter on testnet.
2. Create or fund an issuer testnet account through Friendbot.
3. Open the StellarMint issuance wizard and choose `Real Estate`.
4. Enter the asset code, supply, issuer public key, and compliance flags above.
5. Submit the issuance transaction through Freighter.
6. Open Stellar Expert testnet and search for the issuer account or asset code.
7. Confirm the asset exists, the issuer account flags are set, and holder trustlines require authorization.
