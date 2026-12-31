# CloudChainPay Website

The CloudChainPay ecosystem entry point. Built with Next.js App Router, TypeScript, Tailwind CSS v4, shadcn/ui primitives, next-intl, next-themes and Lucide.

## Local testing and operation (Docker-first)

Docker Compose is the supported default for local development, integration testing and repeatable runtime checks. Dependency resolution is committed in package-lock.json and both CI and Docker builds use npm ci.

```bash
docker compose up --build -d
docker compose ps
docker compose logs -f website
```

Open http://localhost:3001. The container exposes port 3000 internally and publishes port 3001 on the host. Its health check probes the application. Stop the stack with:

```bash
docker compose down
```

The GitHub Actions workflow audits dependencies, runs ESLint and TypeScript checks, builds the OpenNext target, builds and starts the Docker Compose image, waits for the container health check, installs Chromium, runs Playwright browser tests (all public routes in both locales, mobile navigation, theme switching, reduced motion and axe accessibility checks), and smoke-tests localized HTTP routes. The app includes Home, Products, Protocol, Developers, About, Security and Roadmap pages in English and Simplified Chinese. A generated bilingual sitemap is available at /sitemap.xml.

## Locales and themes

English is the default locale (/); Simplified Chinese uses /zh-CN/. Light mode is the default and the site supports a persistent light/dark theme preference.

## Quality gates

The CI workflow is the release gate. A merge is blocked until dependency audit, lint, TypeScript, OpenNext build, Docker health checks, browser acceptance, accessibility checks and localized route smoke tests all pass. The CI suite is intended to validate the production container, not to deploy it.

## Cloudflare deployment

The production target uses the OpenNext Cloudflare adapter and runs as a Cloudflare Worker. This is a separate deployment target from the Docker image. Validate the Worker preview and smoke tests before connecting a production domain. Production deployment is intentionally not part of the GitHub merge workflow.

## Product and protocol claims

This site is an ecosystem entry point. It must distinguish implemented repositories, development work, planned capabilities and research. Do not claim live payment verification, production readiness, or network coverage unless the relevant deployed API/protocol capability has been verified. Registry records claims and references; they do not independently prove external-chain transfers.
