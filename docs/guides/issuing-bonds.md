# Issuing Bonds

## Overview

Tokenized bonds represent fixed income instruments as Stellar assets. Each token can map to a face value unit, while off-chain legal documents define the issuer, coupon, maturity, covenants, and investor rights.

Stellar's native assets make the issuance layer simple, and protocol-level authorization and clawback controls help issuers manage regulated debt instruments. Soroban can add programmable coupon and redemption behavior once the contracts are implemented.

## Recommended Configuration

| Setting                 | Recommendation                                                          | Why                                                                     |
| ----------------------- | ----------------------------------------------------------------------- | ----------------------------------------------------------------------- |
| Asset code              | `BOND1`, `CBND`, or another short code                                  | Short codes are easier to inspect in wallets and Stellar Expert.        |
| Supply                  | Fixed, for example `10,000` units at $100 face value for a $1M issuance | Supply maps to face value and offering size.                            |
| Decimals                | `0`                                                                     | Whole bond units simplify coupon and redemption math.                   |
| Authorization Required  | On                                                                      | Only approved investors can hold the bond token.                        |
| Authorization Revocable | On                                                                      | Issuer can freeze or revoke trustline authorization for compliance.     |
| Clawback Enabled        | On                                                                      | Supports regulatory recall, correction, or forced redemption workflows. |

## Coupon Payments

The Yield Scheduler Soroban config models coupon distribution:

```ts
{
  tokenCode: "CBND",
  issuerPublicKey: "G...ISSUER",
  yieldRate: 12,
  frequency: "quarterly",
  startDate: "2026-09-30"
}
```

This config can represent quarterly coupon payments proportional to holder balances. The Rust contract that performs the distribution is still a contributor task.

## Maturity And Redemption

The Redemption Soroban config models maturity and repayment:

```ts
{
  tokenCode: "CBND",
  issuerPublicKey: "G...ISSUER",
  maturityDate: "2029-06-30",
  redemptionPrice: "100.00",
  redemptionCurrency: "USDC"
}
```

The contract should reject redemption before maturity and allow holders to redeem at or after maturity. The contract itself is not written yet; see [soroban-contracts.md](soroban-contracts.md).

## Using Clawback For Recall

If a regulator requires the issuer to recall outstanding bonds, the issuer can combine clawback and revocation:

1. Identify affected holder addresses and balances.
2. Revoke authorization or freeze trustlines where transfers must stop.
3. Use clawback to recover the outstanding bond tokens from affected holders.
4. Record the reason, legal reference, and transaction hash in holder events.
5. Process off-chain repayment or replacement according to the bond documents.

Clawback is powerful and sensitive. Use it only when the legal instrument and jurisdiction allow it.

## Example `stellar.toml`

```toml
VERSION = "2.0.0"

[DOCUMENTATION]
ORG_NAME = "Coastal Infrastructure Finance Ltd"
ORG_DBA = "Coastal Infrastructure Finance"
ORG_URL = "https://example-bond.issuer"
ORG_LOGO = "https://example-bond.issuer/logo.png"
ORG_DESCRIPTION = "A fictional issuer for a tokenized project finance bond used in StellarMint documentation."
ORG_PHYSICAL_ADDRESS = "22 Harbour Road, Accra, Ghana"
ORG_OFFICIAL_EMAIL = "compliance@example-bond.issuer"

[[PRINCIPALS]]
name = "Kwame Mensah"
email = "kwame@example-bond.issuer"
github = "kwame-example"
twitter = "kwame_example"

[[CURRENCIES]]
code = "CBND"
issuer = "G...ISSUER"
display_decimals = 0
name = "Coastal Infrastructure Bond"
desc = "Fictional fixed income token representing units of a project finance bond."
conditions = "Transfers require issuer authorization. Coupon and redemption rights are governed by off-chain bond documents."
image = "https://example-bond.issuer/cbnd.png"
fixed_number = 10000
attestation_of_reserve = "https://example-bond.issuer/cbnd-offering-memorandum.pdf"
```

## Testing On Testnet

1. Connect Freighter on testnet.
2. Issue the bond token through the StellarMint wizard using the recommended compliance flags.
3. Add a holder trustline and approve it.
4. Send a small number of bond units to the holder.
5. Simulate a coupon manually by sending testnet payment tokens from the issuer distribution account to the holder.
6. Verify the bond asset, holder balance, and payment transaction on Stellar Expert testnet.

Manual coupon simulation is temporary until Soroban contracts are live.
