# Soroban Contracts

## What Is Soroban?

Soroban is Stellar's smart contract platform. Contracts are written in Rust, deployed to Stellar testnet or mainnet, and invoked through Soroban RPC. StellarMint uses Soroban only for programmable workflows that need more than native Stellar asset issuance.

## StellarMint's Approach

StellarMint defines typed TypeScript config interfaces in `packages/soroban-templates`: `YieldSchedulerConfig`, `VestingConfig`, and `RedemptionConfig`. The actual Rust contracts are not yet written.

This is intentional. The TypeScript interfaces define expected behavior so frontend and backend contributors can build forms, validation, and API contracts before the Rust contracts exist.

## What Needs To Be Implemented

1. **Yield Scheduler contract (Rust):** takes `YieldSchedulerConfig` and distributes yield to all holders at the configured frequency.
2. **Vesting contract (Rust):** locks tokens for a holder and releases them according to cliff and vesting schedule.
3. **Redemption contract (Rust):** holds bond tokens until maturity, then allows redemption at the configured price.
4. **`invokeYieldScheduler()`** in `packages/soroban-templates/src/index.ts`.
5. **`invokeVesting()`** in `packages/soroban-templates/src/index.ts`.
6. **`invokeRedemption()`** in `packages/soroban-templates/src/index.ts`.
7. **Soroban step in the wizard:** connect `StepSoroban.tsx` to the invocation functions.

## Contract Address Management

Deployed contract addresses are injected through API environment variables:

```env
SOROBAN_CONTRACT_YIELD_SCHEDULER=
SOROBAN_CONTRACT_VESTING=
SOROBAN_CONTRACT_REDEMPTION=
```

Add these values to `apps/api/.env` after deploying contracts. Keep testnet and mainnet addresses separate.

## Yield Scheduler Spec

The contract must accept:

- Token code.
- Issuer public key.
- Yield rate as a percentage.
- Payment frequency: monthly, quarterly, or annual.
- Start date.

On each payment date, the workflow should:

1. Query all holders from Horizon.
2. Calculate each holder's yield share proportional to their balance.
3. Distribute payment from the issuer's distribution account.
4. Emit a contract event per payment.

Use `https://horizon-testnet.stellar.org` for testnet holder and balance queries during development.

## Vesting Spec

The contract must accept:

- Holder address.
- Total amount.
- Cliff duration in months.
- Vesting duration in months.
- Cliff percentage.

Expected behavior:

1. Lock tokens in escrow at issuance.
2. Release the cliff percentage after the cliff period.
3. Release remaining tokens linearly over the vesting period.
4. Reject unauthorized release attempts.

## Redemption Spec

The contract must accept:

- Token code.
- Maturity date.
- Redemption price.
- Redemption currency.

Expected behavior:

1. Reject redemption calls before maturity.
2. At or after maturity, accept token burn or recovery from the holder.
3. Send the redemption price in the configured currency to the holder.
4. Emit an event for each redemption.

## Development Environment For Rust/Soroban

Install:

- Rust toolchain.
- `soroban-cli`.
- A funded Stellar testnet account.

Start with the official Stellar docs:

```text
https://developers.stellar.org/docs/smart-contracts
```

## Testing Contracts On Testnet

Build, deploy, and invoke contracts with Soroban CLI:

```sh
soroban contract deploy --wasm target/wasm32-unknown-unknown/release/contract.wasm --network testnet --source YOUR_SOURCE_ACCOUNT
soroban contract invoke --id CONTRACT_ID --network testnet --source YOUR_SOURCE_ACCOUNT -- method_name --arg value
```

After deployment, add the contract ID to `apps/api/.env` and test invocation from the API or wizard.

## Security Checklist

Before any contract goes to mainnet, verify:

- Only authorized issuer accounts can configure yield, vesting, or redemption.
- Token and payment amounts use safe integer math and avoid precision loss.
- Date and frequency calculations cannot skip or duplicate payments.
- Escrow and redemption flows cannot release more than the locked amount.
- Re-entrancy is not a typical Soroban risk in the same way as EVM, but still review cross-contract calls and state update ordering.
- Events include enough detail for off-chain audit trails.
- Contracts receive an independent security review before handling real assets.
