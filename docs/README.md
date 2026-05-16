# StellarMint

```text
  ____  _       _ _             __  __ _       _
 / ___|| |_ ___| | | __ _ _ __ |  \/  (_)_ __ | |_
 \___ \| __/ _ \ | |/ _` | '__|| |\/| | | '_ \| __|
  ___) | ||  __/ | | (_| | |   | |  | | | | | | |_
 |____/ \__\___|_|_|\__,_|_|   |_|  |_|_|_| |_|\__|
```

_The open-source RWA issuance studio for Stellar._

[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](../LICENSE)
[![CI](https://img.shields.io/badge/CI-GitHub%20Actions-blue.svg)](../.github/workflows/ci.yml)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](docs/CONTRIBUTING.md)
[![Stellar](https://img.shields.io/badge/Stellar-testnet%20%2B%20mainnet-7D00FF.svg)](https://stellar.org)
[![CI](https://github.com/intastellar/stellarmint/actions/workflows/ci.yml/badge.svg)](https://github.com/intastellar/stellarmint/actions/workflows/ci.yml)

## What Is StellarMint?

StellarMint is an open-source, no-code/low-code studio for issuing real-world asset tokens on the Stellar blockchain. It helps teams model an asset, configure compliance controls, generate Stellar metadata, manage holders, and prepare distribution workflows without building every issuer tool from scratch.

RWA infrastructure is still hard to access in many emerging markets, especially across Africa. StellarMint focuses on practical issuance flows for real estate, bonds, commodities, carbon credits, funds, and equity-like instruments where teams need transparent asset records, wallet-based ownership, and compliance-aware transfer controls.

Stellar is a strong fit because it supports native asset issuance at the protocol level. You do not need a smart contract just to create a token, and issuer accounts can enable Authorization Required, Authorization Revocable, and Clawback Enabled flags for regulated holder workflows. When programmable behavior is needed, StellarMint connects to Soroban, Stellar's Rust-based smart contract platform.

## Supported Asset Classes

| Asset Class   | Description                                                                  | Typical use case                                       |
| ------------- | ---------------------------------------------------------------------------- | ------------------------------------------------------ |
| Real Estate   | Fractional ownership or participation units tied to a property or portfolio. | Apartment blocks, commercial buildings, land projects. |
| Bond/Debt     | Fixed income instruments represented as transferable units.                  | Corporate notes, municipal debt, project finance.      |
| Commodity     | Tokens backed by physical or reserved commodities.                           | Gold, agricultural produce, warehouse receipts.        |
| Carbon Credit | Credits tied to verified emissions reduction or removal claims.              | Voluntary carbon markets, retirement workflows.        |
| Fund Share    | Units representing participation in a managed fund.                          | Private funds, investment clubs, treasury pools.       |
| Equity        | Equity-like ownership records subject to jurisdictional rules.               | Private company shares, cooperative membership units.  |

## Features

- 🪙 Native Stellar asset issuance without requiring smart contracts for basic tokens.
- 🛡️ Protocol-level compliance flags for authorization, revocation, and clawback.
- 🧾 SEP-1 `stellar.toml` generation for issuer and asset metadata.
- 👛 Freighter wallet connection for transaction signing.
- 🔎 Horizon and Stellar Expert workflows for testnet verification.
- ✅ Holder allowlist management for KYC-approved trustlines.
- 🧩 Typed Soroban configuration stubs for yield, vesting, and redemption contracts.
- 🏗️ Monorepo structure with shared TypeScript packages for Stellar, compliance, TOML, and Soroban logic.

## Architecture Overview

```text
┌─────────────┐
│   Browser   │
│ Freighter   │
└──────┬──────┘
       │
       v
┌──────────────────────┐
│ Next.js 15 Frontend  │
│ apps/web             │
└──────────┬───────────┘
           │ REST
           v
┌──────────────────────┐
│ Arkstack Express API │
│ apps/api             │
└──────┬───────┬───────┘
       │       │
       │       └─────────────────────┐
       v                             v
┌──────────────────────────────────────────────┐
│ Shared packages                              │
│ stellar-core | toml-generator | compliance   │
│ soroban-templates                            │
└──────┬───────────────────────┬───────────────┘
       │                       │
       v                       v
┌──────────────┐        ┌─────────────────────┐
│ PostgreSQL   │        │ Stellar network      │
│              │        │ Horizon + Soroban    │
└──────────────┘        └─────────────────────┘
```

## Stack

| Layer           | Technology                      |
| --------------- | ------------------------------- |
| Frontend        | Next.js 15 (App Router)         |
| Language        | TypeScript (strict)             |
| UI Components   | shadcn/ui + Radix UI primitives |
| Styling         | Tailwind CSS v4                 |
| State           | Zustand                         |
| Backend         | Arkstack (Express driver)       |
| ORM             | Arkormx (`@arkstack/database`)  |
| Database        | PostgreSQL                      |
| Package manager | pnpm workspaces                 |
| Linting         | ESLint + Prettier               |
| Testing         | Vitest                          |
| CI              | GitHub Actions                  |

## Quick Start

```sh
git clone https://github.com/your-org/stellarmint.git # Clone the repo
cd stellarmint # Enter the monorepo
pnpm install # Install workspace dependencies
cp apps/api/.env.example apps/api/.env # Create API environment file
cp apps/web/.env.example apps/web/.env # Create web environment file
pnpm --filter @stellarmint/api ark migrate # Run API database migrations
pnpm dev # Start API and web dev servers
```

Before running migrations, update `apps/api/.env` with a working `DATABASE_URL` and `JWT_SECRET`.

## Project Structure

```text
stellarmint/
├── apps/
│   ├── api/                  # Arkstack Express backend (@stellarmint/api)
│   │   ├── src/app/          # Controllers, models, resources
│   │   ├── src/database/     # Migrations, factories, seeders
│   │   └── src/routes/       # API and web route declarations
│   └── web/                  # Next.js 15 frontend (@stellarmint/web)
│       ├── src/app/          # App Router pages
│       ├── src/components/   # UI, layout, wallet, wizard components
│       └── src/store/        # Zustand stores
├── packages/
│   ├── stellar-core/         # Stellar SDK wrappers
│   ├── toml-generator/       # SEP-1 stellar.toml builder
│   ├── compliance/           # KYC adapter interfaces
│   └── soroban-templates/    # Soroban contract config interfaces
├── docs/
│   ├── api/                  # OpenAPI spec
│   └── guides/               # Contributor and operator guides
└── docker-compose.yml        # Local production-style services
```

## Contributing

StellarMint is early and contributor-friendly. You can help with Stellar integrations, Soroban contracts, Arkstack services, Next.js UI, docs, tests, and emerging-market RWA workflows. Start with [CONTRIBUTING.md](CONTRIBUTING.md), pick a small issue, and open a draft PR early so the project can grow in public.

## License

StellarMint is released under the [MIT License](../LICENSE).
