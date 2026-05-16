# TOML Guide

## What Is `stellar.toml`?

`stellar.toml` is the SEP-1 metadata file for Stellar assets and organizations. It helps wallets, explorers, anchors, and users discover who issued an asset, what the asset represents, and where supporting information lives.

Host it at:

```text
https://yourdomain.com/.well-known/stellar.toml
```

For production assets, the issuing account should reference the home domain that serves this file.

## CORS Requirement

Serve the file with `Access-Control-Allow-Origin: *` so wallets and explorers can fetch it from the browser.

Nginx snippet:

```nginx
location = /.well-known/stellar.toml {
    default_type text/plain;
    add_header Access-Control-Allow-Origin "*" always;
    root /var/www/yourdomain;
}
```

## Structure

StellarMint supports these sections.

### `[DOCUMENTATION]`

| Field                  | Description                              |
| ---------------------- | ---------------------------------------- |
| `ORG_NAME`             | Legal or public organization name.       |
| `ORG_DBA`              | Doing-business-as name, if different.    |
| `ORG_URL`              | Public website URL.                      |
| `ORG_LOGO`             | HTTPS URL for an organization logo.      |
| `ORG_DESCRIPTION`      | Short organization description.          |
| `ORG_PHYSICAL_ADDRESS` | Physical address for issuer or operator. |
| `ORG_OFFICIAL_EMAIL`   | Official contact email.                  |

### `[PRINCIPALS]`

Each principal entry describes a person associated with the issuer.

| Field     | Description         |
| --------- | ------------------- |
| `name`    | Principal name.     |
| `email`   | Contact email.      |
| `github`  | GitHub username.    |
| `twitter` | Twitter/X username. |

### `[[CURRENCIES]]`

Each currency entry describes one Stellar asset.

| Field                    | Description                                            |
| ------------------------ | ------------------------------------------------------ |
| `code`                   | Stellar asset code.                                    |
| `issuer`                 | Issuer public key.                                     |
| `display_decimals`       | Number of decimals wallets should display.             |
| `name`                   | Human-readable asset name.                             |
| `desc`                   | Asset description.                                     |
| `conditions`             | Transfer, redemption, compliance, or usage conditions. |
| `image`                  | HTTPS URL for the asset image.                         |
| `fixed_number`           | Fixed total supply when applicable.                    |
| `collateral_addresses`   | Addresses holding reserves or collateral.              |
| `attestation_of_reserve` | URL for reserve or audit attestation.                  |

### `[VALIDATORS]`

This optional section describes Stellar validators associated with the issuer.

| Field          | Description                    |
| -------------- | ------------------------------ |
| `ALIAS`        | Validator alias.               |
| `DISPLAY_NAME` | Human-readable validator name. |
| `PUBLIC_KEY`   | Validator public key.          |
| `HOST`         | Validator host.                |
| `HISTORY`      | History archive URL.           |

## Using The TOML Generator In StellarMint

When the UI is implemented:

1. Navigate to `/toml`.
2. Fill in organization documentation fields.
3. Add principals.
4. Add one or more currencies.
5. Click Generate.
6. Preview the output.
7. Download or copy the generated `stellar.toml`.
8. Host it at `https://yourdomain.com/.well-known/stellar.toml`.

## What Needs To Be Implemented

1. `buildToml()` in `packages/toml-generator/src/index.ts`.
2. `validateToml()` in `packages/toml-generator/src/index.ts`.
3. `TomlService.generate()` and `TomlService.preview()` in `apps/api`.
4. `TomlController.generate()` and `TomlController.preview()` in `apps/api`.
5. The `/toml` page in `apps/web`.

`buildToml()` should map the TypeScript `TomlConfig` shape to valid SEP-1 TOML. `validateToml()` should reject missing required organization fields, invalid issuer public keys, invalid asset codes, and malformed URLs.

## Validating Your TOML

Use Stellar Expert's validator:

```text
https://stellar.expert/stellar.toml-validator
```

You can also use `@stellarmint/toml-generator` and its `validateToml()` function once it is implemented.

## Complete Example

```toml
VERSION = "2.0.0"

[DOCUMENTATION]
ORG_NAME = "Atlantic RWA Issuance Cooperative"
ORG_DBA = "Atlantic RWA"
ORG_URL = "https://example-rwa.issuer"
ORG_LOGO = "https://example-rwa.issuer/logo.png"
ORG_DESCRIPTION = "A fictional issuer demonstrating StellarMint TOML generation for real-world assets."
ORG_PHYSICAL_ADDRESS = "7 Market Street, Freetown, Sierra Leone"
ORG_OFFICIAL_EMAIL = "compliance@example-rwa.issuer"

[[PRINCIPALS]]
name = "Mariam Conteh"
email = "mariam@example-rwa.issuer"
github = "mariam-example"
twitter = "mariam_example"

[[PRINCIPALS]]
name = "Daniel Cole"
email = "daniel@example-rwa.issuer"
github = "daniel-example"
twitter = "daniel_example"

[[CURRENCIES]]
code = "REALT"
issuer = "G...REALTESTATEISSUER"
display_decimals = 0
name = "Atlantic Property Token"
desc = "Fictional real estate token representing fractional participation in a commercial property."
conditions = "Transfers require KYC approval and issuer authorization."
image = "https://example-rwa.issuer/realt.png"
fixed_number = 1000000
collateral_addresses = ["G...PROPERTYRESERVE"]
attestation_of_reserve = "https://example-rwa.issuer/realt-attestation.pdf"

[[CURRENCIES]]
code = "CBND"
issuer = "G...BONDISSUER"
display_decimals = 0
name = "Atlantic Infrastructure Bond"
desc = "Fictional tokenized bond used for StellarMint documentation."
conditions = "Transfers require issuer authorization. Redemption is governed by off-chain bond documents."
image = "https://example-rwa.issuer/cbnd.png"
fixed_number = 10000
collateral_addresses = ["G...BONDRESERVE"]
attestation_of_reserve = "https://example-rwa.issuer/cbnd-memorandum.pdf"
```
