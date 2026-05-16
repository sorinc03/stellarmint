# Getting Started

## Overview

This guide gets you from a fresh checkout to a running StellarMint development environment. It is for contributors who want to work on the Next.js frontend, Arkstack API, shared TypeScript packages, Stellar testnet flows, or documentation.

## Prerequisites

| Tool       | Version       | Purpose                                                 | Install link                           |
| ---------- | ------------- | ------------------------------------------------------- | -------------------------------------- |
| Node.js    | 20+           | Runs the web app, API tooling, and TypeScript packages. | <https://nodejs.org>                   |
| pnpm       | 9+            | Installs and runs workspace packages.                   | <https://pnpm.io/installation>         |
| PostgreSQL | 16+           | Stores issuers, assets, holder events, and KYC records. | <https://www.postgresql.org/download/> |
| Git        | Latest stable | Clones the repository and manages branches.             | <https://git-scm.com/downloads>        |
| Freighter  | Latest stable | Signs Stellar transactions in the browser.              | <https://freighter.app>                |

## Get A Stellar Testnet Account

1. Install Freighter from <https://freighter.app>.
2. Create a wallet, switch it to Stellar testnet, and copy your public key.
3. Fund the account with Friendbot by opening:

```text
https://friendbot.stellar.org?addr=YOUR_PUBLIC_KEY
```

4. Verify the account on Stellar Expert testnet:

```text
https://stellar.expert/explorer/testnet/account/YOUR_PUBLIC_KEY
```

Use testnet for local work. Never test new issuance or clawback flows with real funds.

## Clone And Install

```sh
git clone https://github.com/your-org/stellarmint.git
cd stellarmint
pnpm install
```

## Environment Setup

Copy both app environment files:

```sh
cp apps/api/.env.example apps/api/.env
cp apps/web/.env.example apps/web/.env
```

Set these required variables before starting the apps:

| Variable                      | File            | Required | Description                                                                                        |
| ----------------------------- | --------------- | -------- | -------------------------------------------------------------------------------------------------- |
| `DATABASE_URL`                | `apps/api/.env` | Yes      | PostgreSQL connection string, for example `postgresql://user:password@localhost:5432/stellarmint`. |
| `JWT_SECRET`                  | `apps/api/.env` | Yes      | Long random string used to sign API auth tokens.                                                   |
| `STELLAR_NETWORK`             | `apps/api/.env` | Yes      | Use `testnet` for local development.                                                               |
| `STELLAR_HORIZON_URL`         | `apps/api/.env` | Yes      | Use `https://horizon-testnet.stellar.org` for testnet.                                             |
| `NEXT_PUBLIC_API_URL`         | `apps/web/.env` | Yes      | API base URL, usually `http://localhost:3000`.                                                     |
| `NEXT_PUBLIC_STELLAR_NETWORK` | `apps/web/.env` | Yes      | Wallet network label, usually `testnet`.                                                           |

Optional variables:

| Variable                           | File            | Description                                   |
| ---------------------------------- | --------------- | --------------------------------------------- |
| `STELLAR_RPC_URL`                  | `apps/api/.env` | Soroban RPC URL for contract invocation work. |
| `SOROBAN_CONTRACT_YIELD_SCHEDULER` | `apps/api/.env` | Deployed Yield Scheduler contract address.    |
| `SOROBAN_CONTRACT_VESTING`         | `apps/api/.env` | Deployed Vesting contract address.            |
| `SOROBAN_CONTRACT_REDEMPTION`      | `apps/api/.env` | Deployed Redemption contract address.         |
| `SUMSUB_SECRET_KEY`                | `apps/api/.env` | Sumsub webhook signature secret.              |
| `SUMSUB_APP_TOKEN`                 | `apps/api/.env` | Sumsub API token.                             |
| `PERSONA_API_KEY`                  | `apps/api/.env` | Persona API key.                              |
| `PERSONA_WEBHOOK_SECRET`           | `apps/api/.env` | Persona webhook signing secret.               |
| `PORT`                             | `apps/api/.env` | API port. Defaults to `3000`.                 |

## Database Setup

Create a local PostgreSQL database named `stellarmint`:

```sh
createdb stellarmint
```

Then run migrations:

```sh
pnpm --filter @stellarmint/api ark migrate
```

## Start Dev Servers

```sh
pnpm dev
```

This runs `apps/api` and `apps/web` in parallel from the monorepo root. The API runs on port `3000`, and the web app runs on port `3001` by default.

## Verify Everything Works

Check these items:

- The API starts without database or environment errors.
- The API health endpoint or root route responds in your browser or API client.
- The web app loads at `http://localhost:3001`.
- Freighter connects while set to testnet.
- Your funded testnet account appears on Stellar Expert.

Health check endpoints are still a contributor task, so use the available API root route until a dedicated endpoint lands.

## Your First Contribution

Look for issues labelled `good first issue`, then read the guide for the area you want to work on. Open a draft PR early with your plan, even if the implementation is still small. You will get better feedback before the change grows teeth.
