# Self-Hosting

## Overview

This guide is for operators who want to run StellarMint in production or a production-like staging environment. If you are contributing code locally, start with [getting-started.md](getting-started.md) instead.

## System Requirements

| Component  | Minimum   | Recommended             |
| ---------- | --------- | ----------------------- |
| CPU        | 1 vCPU    | 2+ vCPU                 |
| RAM        | 1 GB      | 2-4 GB                  |
| Disk       | 10 GB SSD | 25+ GB SSD with backups |
| PostgreSQL | 16        | 16 managed database     |
| Node.js    | 20        | 20 LTS                  |

## Environment Variables Reference

| Variable                           | Required | Default                                                 | Description                                                       |
| ---------------------------------- | -------- | ------------------------------------------------------- | ----------------------------------------------------------------- |
| `STELLAR_NETWORK`                  | Yes      | `testnet`                                               | Stellar network name: `testnet` or `mainnet`.                     |
| `STELLAR_HORIZON_URL`              | Yes      | `https://horizon-testnet.stellar.org`                   | Horizon REST API URL for account, asset, and transaction queries. |
| `STELLAR_RPC_URL`                  | No       | `https://soroban-testnet.stellar.org`                   | Soroban RPC endpoint for contract invocation work.                |
| `SOROBAN_CONTRACT_YIELD_SCHEDULER` | No       | Empty                                                   | Yield Scheduler contract address after deployment.                |
| `SOROBAN_CONTRACT_VESTING`         | No       | Empty                                                   | Vesting contract address after deployment.                        |
| `SOROBAN_CONTRACT_REDEMPTION`      | No       | Empty                                                   | Redemption contract address after deployment.                     |
| `DATABASE_URL`                     | Yes      | `postgresql://user:password@localhost:5432/stellarmint` | PostgreSQL connection string for the API.                         |
| `JWT_SECRET`                       | Yes      | Empty                                                   | Long random secret for signing API JWTs.                          |
| `JWT_EXPIRY`                       | No       | `7d`                                                    | JWT lifetime.                                                     |
| `SUMSUB_SECRET_KEY`                | No       | Empty                                                   | Sumsub webhook HMAC secret.                                       |
| `SUMSUB_APP_TOKEN`                 | No       | Empty                                                   | Sumsub API app token.                                             |
| `PERSONA_API_KEY`                  | No       | Empty                                                   | Persona API key.                                                  |
| `PERSONA_WEBHOOK_SECRET`           | No       | Empty                                                   | Persona webhook signing secret.                                   |
| `PORT`                             | No       | `3000`                                                  | API port.                                                         |
| `NEXT_PUBLIC_API_URL`              | Yes      | `http://localhost:3000`                                 | Public API base URL used by the web app.                          |
| `NEXT_PUBLIC_STELLAR_NETWORK`      | Yes      | `testnet`                                               | Network label used by the frontend wallet flow.                   |

## Database Setup

Create a production database and user:

```sh
createdb stellarmint
```

Set `DATABASE_URL` in `apps/api/.env`, then run migrations:

```sh
pnpm --filter @stellarmint/api ark migrate
```

Back up PostgreSQL regularly. At minimum, schedule daily `pg_dump` backups and test restore procedures before you accept production users.

## Build For Production

Install dependencies and build all workspaces:

```sh
pnpm install
pnpm --recursive run build
```

## Running The API

Start the API from `apps/api`:

```sh
pnpm --filter @stellarmint/api start
```

If a `start` script is not present in your checkout yet, run the built Arkstack server with the command documented by the API package after `ark build`. This production start script is a good first operator-facing contribution.

Use a process manager such as PM2 or systemd. Example systemd unit:

```ini
[Unit]
Description=StellarMint API
After=network.target

[Service]
WorkingDirectory=/srv/stellarmint
ExecStart=/usr/bin/pnpm --filter @stellarmint/api start
Restart=always
Environment=NODE_ENV=production

[Install]
WantedBy=multi-user.target
```

## Running The Web App

Start the Next.js app from `apps/web`:

```sh
pnpm --filter @stellarmint/web start
```

The web app is designed to run as a Next.js server. A static export may be possible for some screens later, but wallet and API-backed flows should be tested carefully before serving it as static-only output.

## Nginx Reverse Proxy

Use Nginx to terminate SSL and proxy both apps:

```nginx
server {
    listen 80;
    server_name stellarmint.example.com;

    # Certbot will manage SSL directives after certificate issuance.

    location /api/ {
        proxy_pass http://127.0.0.1:3000/api/;
        proxy_http_version 1.1;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }

    location / {
        proxy_pass http://127.0.0.1:3001/;
        proxy_http_version 1.1;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```

## Docker Compose

The repository includes:

```yaml
services:
  db:
    image: postgres:16-alpine
    environment:
      POSTGRES_USER: stellarmint
      POSTGRES_PASSWORD: stellarmint
      POSTGRES_DB: stellarmint
    ports:
      - '5432:5432'
    volumes:
      - postgres_data:/var/lib/postgresql/data

  api:
    build:
      context: ./apps/api
    ports:
      - '3000:3000'
    env_file:
      - ./apps/api/.env
    depends_on:
      - db

  web:
    build:
      context: ./apps/web
    ports:
      - '3001:3000'
    env_file:
      - ./apps/web/.env
    depends_on:
      - api

volumes:
  postgres_data:
```

Services:

- `db`: PostgreSQL 16 with a persistent `postgres_data` volume.
- `api`: Arkstack API built from `apps/api`.
- `web`: Next.js app built from `apps/web`, exposed locally on port `3001`.

Override database credentials, `JWT_SECRET`, public URLs, and Stellar network values before production use. Bring the stack up with:

```sh
docker compose up -d
```

## SSL/TLS

1. Install Certbot and request a certificate:

```sh
certbot --nginx -d stellarmint.example.com
```

2. Confirm renewal:

```sh
certbot renew --dry-run
```

## Health Checks

Dedicated health check endpoints are a contributor task. Track or open the issue at `https://github.com/your-org/stellarmint/issues/new?title=Add%20health%20check%20endpoints`. Until then, monitor the API root route, process status, database connectivity, and Nginx responses.

## Upgrading

```sh
git pull
pnpm install
pnpm --filter @stellarmint/api ark migrate
pnpm --recursive run build
```

Restart the API and web processes after the build completes. Read [CHANGELOG.md](../CHANGELOG.md) before upgrading across tagged releases.
