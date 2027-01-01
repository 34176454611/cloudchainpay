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

- [Master project specification](docs/MASTER_PROJECT_SPEC.md) — mandatory principles, product requirements, security and delivery rules.
- [Product architecture](docs/PRODUCT_ARCHITECTURE.md) — product boundaries, trust model and target architecture.
- [Decentralization review](docs/DECENTRALIZATION_REVIEW.md) — independent assessment, risks and acceptance gates.
- [AI development roadmap](docs/AI_DEVELOPMENT_ROADMAP.md) — ordered implementation phases and current audit scope.
- [Project overview](docs/PROJECT_OVERVIEW.md) — website scope, technical baseline, runtime and CI quality gates.
- [V1.0 release baseline](docs/RELEASE_V1.0.md) — delivered website scope and acceptance record.
