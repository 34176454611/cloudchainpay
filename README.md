# CloudChainPay Website

The CloudChainPay ecosystem entry point. Built with Next.js App Router, TypeScript, Tailwind CSS v4, shadcn/ui primitives, next-intl, next-themes and Lucide.

## Docker-first local testing and production runtime

Docker Compose is the canonical runtime for local development, integration testing, staging and future production deployment. Dependency resolution is committed in `package-lock.json`; CI and Docker builds use `npm ci`.

```bash
docker compose up --build -d
docker compose ps
docker compose logs -f website
```

Open http://localhost:3001. The container exposes port 3000 internally and publishes port 3001 on the host. Its health check probes the application. Stop the stack with:

```bash
docker compose down
```

For production, run the same Docker image/Compose service on the chosen Linux host and place a TLS reverse proxy in front of the container. Cloudflare may provide DNS, proxy, CDN and edge protection for that host; the application runtime remains Docker Compose, not a Cloudflare Worker. Host provisioning, TLS termination and production secrets must be configured for the selected deployment environment.

The default `npm run deploy` command builds and starts the Docker Compose service. Cloudflare Worker commands are explicitly namespaced as optional compatibility tooling: `preview:cloudflare`, `deploy:cloudflare` and `upload:cloudflare`. They are not the default release path and are not run by CI.

## Locales and themes

English is the default locale (/); Simplified Chinese uses /zh-CN/. Light mode is the default and the site supports a persistent light/dark theme preference.

## Quality gates

The GitHub Actions workflow runs `npm ci`, a zero-vulnerability dependency audit, zero-warning ESLint, strict TypeScript, the optional OpenNext compatibility build, Docker image build and health checks, Playwright browser acceptance for all public routes in both locales, persistent theme and mobile navigation checks, reduced-motion checks, axe WCAG checks in light and dark themes, two-sample averaged Lighthouse performance/SEO/best-practices budgets, localized HTTP smoke tests and bilingual sitemap verification. CI validates the Docker production runtime; it does not deploy production.

The app includes Home, Products, Protocol, Developers, About, Security and Roadmap pages in English and Simplified Chinese. A generated bilingual sitemap is available at /sitemap.xml.

## Product and protocol claims

This site is an ecosystem entry point. It must distinguish implemented repositories, development work, planned capabilities and research. Do not claim live payment verification, production readiness, or network coverage unless the relevant deployed API/protocol capability has been verified. Registry records claims and references; they do not independently prove external-chain transfers.

## Project documentation

- [Project overview](docs/PROJECT_OVERVIEW.md) — this website's product scope, design system, runtime, CI quality gates and content boundaries.
- [Product architecture and decentralization principles](docs/PRODUCT_ARCHITECTURE_AND_DECENTRALIZATION.md) — ecosystem-wide product positioning, trust boundaries and protocol architecture.
- [AI development roadmap](docs/AI_DEVELOPMENT_ROADMAP.md) — cross-repository implementation phases, dependencies and acceptance gates.
- [Master project specification](docs/MASTER_PROJECT_SPEC.md) — canonical feature requirements and AI execution rules.
- [V1.0 release baseline](docs/RELEASE_V1.0.md) — delivered scope, route map, local acceptance record and versioning policy.

## Unified project specification

The canonical cross-repository requirements and AI execution instructions are maintained in [docs/MASTER_PROJECT_SPEC.md](docs/MASTER_PROJECT_SPEC.md). This document is the source of truth for product boundaries, architecture, security requirements, repository responsibilities, delivery phases, and acceptance criteria.

### Ecosystem repositories

- [Website and ecosystem entry point](https://github.com/34176454611/cloudchainpay)
- [Core API](https://github.com/34176454611/cloudchainpay-api) — merchant-facing REST API and payment orchestration.
- [Protocol](https://github.com/34176454611/cloudchainpay-protocol) — open specifications, schemas, cryptographic rules, Registry design, and independent-verification requirements.
- [Merchant Portal](https://github.com/34176454611/cloudchainpay-merchant) — merchant operations interface backed by the Core API.

Each repository owns its implementation. Shared behavior must remain compatible with the canonical master specification and published API/schema contracts. Do not infer that a planned feature is implemented or released merely because it appears in the specification.
