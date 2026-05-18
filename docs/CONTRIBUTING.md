# Contributing

## Welcome

StellarMint is an open-source RWA issuance studio for Stellar, built for developers, designers, operators, compliance-minded builders, and contributors who care about practical tokenization infrastructure in emerging markets. You do not need to be a Stellar expert to help. If you can improve docs, tests, UI, backend workflows, KYC integrations, or Soroban contracts, you have a place here.

## Code Of Conduct

Please treat every contributor with respect and assume good intent. The project follows the spirit of the Contributor Covenant and keeps a local placeholder at [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md). If you see behavior that makes the project less welcoming or less safe, raise it with the maintainers.

## Ways To Contribute

**Bug reports:** Open an issue with enough detail for another contributor to reproduce the problem. Include your environment, the exact steps you took, expected behavior, actual behavior, and logs or screenshots when helpful.

**Feature proposals:** Open an issue or GitHub Discussion before starting large work. Explain the use case, the user journey, and how it fits StellarMint's focus on compliant RWA issuance on Stellar.

**Documentation:** Improve guides, diagrams, examples, or glossary entries. Docs should stay friendly, technical, concise, and written in second person.

**Code:** Pick an issue, comment before starting, and keep PRs focused. Small, reviewable patches are easier to merge than broad rewrites.

## Reporting Bugs

Include this information in a bug report:

- Your operating system, Node.js version, pnpm version, PostgreSQL version, and browser.
- Whether you are using Stellar testnet or mainnet.
- Steps to reproduce from a fresh checkout where possible.
- Expected behavior and actual behavior.
- Relevant logs from `pnpm dev`, browser DevTools, Arkstack, PostgreSQL, Horizon, or Freighter.
- Screenshots or transaction hashes when the issue touches wallet signing or Stellar network state.

## Proposing Features

For small features, open an issue and describe the change. For large work, start with a discussion so contributors can align on scope, UX, data model, and security implications before code lands. This is especially important for Soroban contracts, compliance flows, KYC provider integrations, and asset lifecycle changes.

## Development Setup

1. Install prerequisites:
   - Node.js 20+
   - pnpm 9+
   - PostgreSQL 16
   - Freighter browser extension
   - A Stellar testnet account funded through Friendbot

2. Clone the repository:

```sh
git clone https://github.com/your-org/stellarmint.git
cd stellarmint
```

3. Install dependencies:

```sh
pnpm install
```

4. Copy environment files:

```sh
cp apps/api/.env.example apps/api/.env
cp apps/web/.env.example apps/web/.env
```

5. Fill in required values in `apps/api/.env`:

```env
DATABASE_URL=postgresql://user:password@localhost:5432/stellarmint
JWT_SECRET=replace-with-a-long-random-string
```

Keep `STELLAR_NETWORK=testnet` and `STELLAR_HORIZON_URL=https://horizon-testnet.stellar.org` for local development unless you are intentionally testing another network.

6. Run migrations:

```sh
pnpm --filter @stellarmint/api ark migrate
```

7. Start the monorepo dev servers:

```sh
pnpm dev
```

The API runs on port `3000` and the web app runs on port `3001` by default.

## Branch Naming

Use short, descriptive branch names:

| Prefix   | Use for                    | Example                         |
| -------- | -------------------------- | ------------------------------- |
| `feat/`  | New user-facing features   | `feat/asset-wizard-review-step` |
| `fix/`   | Bug fixes                  | `fix/freighter-network-check`   |
| `docs/`  | Documentation-only changes | `docs/kyc-webhook-guide`        |
| `chore/` | Maintenance work           | `chore/update-ci-cache`         |

## Commit Format

Use Conventional Commits:

```text
type(scope): short summary
```

| Type       | Use for                 | Example                                       |
| ---------- | ----------------------- | --------------------------------------------- |
| `feat`     | New behavior            | `feat(web): add holder approval action`       |
| `fix`      | Bug fixes               | `fix(api): validate asset code before lookup` |
| `docs`     | Documentation           | `docs: expand self-hosting guide`             |
| `test`     | Tests                   | `test(api): cover toml preview validation`    |
| `refactor` | Internal restructuring  | `refactor(web): split wizard store selectors` |
| `chore`    | Tooling and maintenance | `chore: update pnpm workspace config`         |

## Pull Request Checklist

Copy this checklist into your PR description:

- [ ] I kept the PR focused on one concern.
- [ ] I linked the related issue or discussion.
- [ ] I ran `pnpm --recursive run test` where applicable.
- [ ] I ran `pnpm --recursive run lint` where applicable.
- [ ] I updated docs for user-facing or contributor-facing changes.
- [ ] I avoided `any` types and kept TypeScript strict.
- [ ] I tested wallet, Horizon, or Stellar Expert flows on testnet when relevant.
- [ ] I noted any remaining implementation gaps clearly.

## Testing

Run the full test suite from the monorepo root:

```sh
pnpm --recursive run test
```

Vitest currently covers basic package and API behavior. The suite is sparse at project launch, so test contributions are welcome. Prioritize tests for asset validation, TOML generation, KYC webhook parsing, Stellar transaction construction, and any Soroban invocation wrapper before mainnet-facing behavior is enabled.

## Code Style

Use ESLint and Prettier, and turn on auto-format on save in your editor. TypeScript runs in strict mode across the workspace. Do not use `any` in component props, service interfaces, adapters, or API payloads unless you have a narrow, documented reason.

Relevant config files:

<!-- - [apps/api/eslint.config.js](../apps/api/eslint.config.js)
- [apps/web/eslint.config.mjs](../apps/web/eslint.config.mjs)
- [.prettierrc](../.prettierrc) -->

## Working On The Backend

The API uses Arkstack with the Express driver and Arkormx through `@arkstack/database`.

- Use `pnpm ark make:*` generators before hand-writing new Arkstack files.
- Run `pnpm ark route:list` after touching route declarations.
- Run `pnpm ark models:sync` after editing models.
- Keep controllers thin. Put business logic in services.
- Never run `ark migrate:fresh` without confirming with the team because it can destroy local data.

## Working On The Frontend

The web app uses Next.js 15 App Router, TypeScript, Tailwind CSS v4, shadcn/ui, Radix UI primitives, and Zustand.

- Use the App Router only. Do not add a Pages Router.
- Use shadcn/ui components before writing custom primitives.
- Use Zustand for global state and React state for local UI state.
- Keep component props typed and avoid `any`.
- Keep wallet-specific logic near the wallet hooks and shared Stellar helpers.

## Working On Shared Packages

The workspace packages define reusable contracts between the web app, API, and Stellar network:

- `packages/stellar-core`: Stellar SDK wrappers for accounts, assets, trustlines, authorization, clawback, and Horizon queries.
- `packages/toml-generator`: SEP-1 `stellar.toml` builder and validator.
- `packages/compliance`: KYC adapter interfaces and provider-specific webhook parsing.
- `packages/soroban-templates`: Typed configuration interfaces and invocation wrappers for future Soroban contracts.

Changes in shared packages should include focused tests because they affect both apps.

## Getting Help

Use GitHub Discussions for design questions, architecture proposals, and “how should this work?” threads. Use Issues for reproducible bugs, scoped feature requests, and contributor tasks. When in doubt, open a draft PR early and describe what you are still deciding.
