# KYC Integration

## Overview

KYC fits into StellarMint's holder approval flow. A holder requests to receive a token, completes KYC, and on a pass result their Stellar trustline is approved on-chain automatically. This matters because Stellar assets can require issuer authorization before a wallet can hold the token.

## Architecture

The `@stellarmint/compliance` package provides a `KycAdapter` interface. Two provider adapters exist as stubs: `SumsubAdapter` and `PersonaAdapter`.

The `WebhooksController` in `apps/api` receives provider webhooks and delegates to `KycService`. `KycService` verifies and parses the webhook through the selected adapter, records the KYC result, and calls `StellarService` to approve the holder trustline when the result passes.

```text
KYC provider
    │ webhook
    v
WebhooksController.kyc()
    │
    v
KycService.handleWebhook()
    │
    ├── KycAdapter.verifySignature()
    ├── KycAdapter.parseWebhook()
    ├── KycCheck record
    └── StellarService.approveHolder()
```

## What Needs To Be Implemented

1. `SumsubAdapter.parseWebhook()` and `SumsubAdapter.verifySignature()`.
2. `PersonaAdapter.parseWebhook()` and `PersonaAdapter.verifySignature()`.
3. `KycService.handleWebhook()`, `processPass()`, and `processFail()`.
4. `WebhooksController.kyc()` method body.

Keep provider-specific parsing inside adapters. Keep approval orchestration inside `KycService`.

## Sumsub Integration

Get credentials from the Sumsub dashboard under API keys.

Required environment variables:

```env
SUMSUB_APP_TOKEN=
SUMSUB_SECRET_KEY=
```

Important webhook fields:

| Field                       | Meaning                                                                                    |
| --------------------------- | ------------------------------------------------------------------------------------------ |
| `type`                      | Event type, such as applicant reviewed.                                                    |
| `reviewResult.reviewAnswer` | Review decision. Treat green/pass values as approved and red/fail values as rejected.      |
| `externalUserId`            | Your holder or user reference. Store the Stellar public key or an internal holder ID here. |

Signature verification should use HMAC-SHA256 over the raw request body with `SUMSUB_SECRET_KEY`. Do not verify against a JSON string that has been parsed and re-serialized, because whitespace changes can break signatures.

## Persona Integration

Get credentials from the Persona dashboard under API keys and webhook settings.

Required environment variables:

```env
PERSONA_API_KEY=
PERSONA_WEBHOOK_SECRET=
```

Important webhook fields:

| Field                          | Meaning                                                                                    |
| ------------------------------ | ------------------------------------------------------------------------------------------ |
| `data.attributes.status`       | Inquiry status, such as approved, declined, completed, or failed.                          |
| `data.attributes.reference-id` | Your holder or user reference. Store the Stellar public key or an internal holder ID here. |

Persona sends a `Persona-Signature` header. Verify it with the provider's SHA256 webhook signing scheme and `PERSONA_WEBHOOK_SECRET`. Use the raw request body.

## Manual KYC

Manual approval is useful for local testing, admin review, or jurisdictions where the issuer handles KYC outside StellarMint.

1. Open the asset dashboard.
2. Go to the Holders tab.
3. Find the holder wallet address.
4. Confirm the holder has completed your off-chain checks.
5. Click approve.
6. Sign the trustline authorization transaction through the issuer wallet flow when prompted.

Manual approval should still create a `HolderEvent` so auditors can see who approved the holder and when.

## Auto-Approve Flow

1. Webhook is received at `/api/webhooks/kyc`.
2. Signature is verified with the selected provider adapter.
3. Provider status is parsed into a normalized pass or fail result.
4. A `KycCheck` record is created.
5. If the result passed, `approveHolder()` is called.
6. A `HolderEvent` is logged with the provider, holder address, status, and transaction hash if available.

If verification fails, return a non-2xx response and do not approve the trustline.

## Testing Locally

Expose the local API with ngrok:

```sh
ngrok http 3000
# then set webhook URL in Sumsub/Persona dashboard to:
# https://<your-ngrok-id>.ngrok.io/api/webhooks/kyc
```

Test both pass and fail events. Confirm the API rejects invalid signatures, creates KYC records for valid events, and only approves trustlines on pass results.
