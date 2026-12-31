# CloudChainPay Website

The CloudChainPay ecosystem entry point. Built with Next.js App Router, TypeScript, Tailwind CSS v4, shadcn/ui primitives, next-intl, next-themes and Lucide.

## Local testing and operation (Docker-first)

Docker Compose is the supported default for local development, integration testing and repeatable runtime checks.

```bash
docker compose up --build -d
docker compose ps
docker compose logs -f website
```

Open http://localhost:3001. The container exposes port 3000 internally and publishes port 3001 on the host. Its health check probes the application. Stop the stack with:

```bash
docker compose down
```

The GitHub Actions workflow builds the application, starts the Compose stack, waits for the container health check, and smoke-tests both English (/en) and Simplified Chinese (/zh-CN) routes.

## Locales and themes

English is the default locale (/); Simplified Chinese uses /zh-CN/. Light mode is the default and the site supports a persistent light/dark theme preference.

## Cloudflare deployment

The production target uses the OpenNext Cloudflare adapter and runs as a Cloudflare Worker. This is a separate deployment target from the Docker image. Validate the Worker preview and smoke tests before connecting a production domain. Production deployment is intentionally not part of the GitHub merge workflow.

## Product and protocol claims

This site is an ecosystem entry point. It must distinguish implemented repositories, development work, planned capabilities and research. Do not claim live payment verification, production readiness, or network coverage unless the relevant deployed API/protocol capability has been verified. Registry records claims and references; they do not independently prove external-chain transfers.
