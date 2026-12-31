# CloudChainPay Website

The CloudChainPay ecosystem entry point. Built with Next.js 15 App Router, React 19, TypeScript 5, Tailwind CSS v4, project-owned React components, next-intl, next-themes and Lucide.

## Docker-first local testing and production runtime

Docker Compose is the canonical runtime for local development, integration testing, staging and future production deployment. Dependency resolution is committed in `package-lock.json`; CI and Docker builds use `npm ci`.

```bash
docker compose up --build -d
docker compose ps
docker compose logs -f website
```

Open http://localhost:3002. The container exposes port 3000 internally and publishes port 3002 on the host. Its health check probes the application. Stop the stack with:

```bash
docker compose down
```

For production, run the same Docker image/Compose service on the chosen Linux host and place a TLS reverse proxy in front of the container. Cloudflare may provide DNS, proxy, CDN and edge protection for that host; the application runtime remains Docker Compose, not a Cloudflare Worker. Host provisioning, TLS termination and production secrets must be configured for the selected deployment environment.

The default `npm run deploy` command builds and starts the Docker Compose service. Cloudflare Worker commands are explicitly namespaced as optional compatibility tooling: `preview:cloudflare`, `deploy:cloudflare` and `upload:cloudflare`. They are not the default release path and are not run by CI.

## Locales and themes

English is the default locale (/); Simplified Chinese uses /zh-CN/. Light mode is the default and the site supports a persistent light/dark theme preference.

## Quality gates

The GitHub Actions workflow runs `npm ci`, a zero-vulnerability dependency audit, zero-warning ESLint, strict TypeScript, the optional OpenNext compatibility build, Docker image build and health checks, Playwright browser acceptance for all public routes in both locales, persistent theme and mobile navigation checks, reduced-motion checks, axe WCAG checks in light and dark themes, two-sample averaged Lighthouse performance/SEO/best-practices budgets, localized HTTP smoke tests and bilingual sitemap verification. CI validates the Docker production runtime; it does not deploy production.

The app includes Home, Products, Docs, the end-to-end payment evidence flow, Protocol, Developers, About, Security and Roadmap pages in English and Simplified Chinese. The canonical project plan defines 12 ecosystem components across four architectural layers. The public Products page is a presentation surface and must remain aligned with `docs/PRODUCT_ARCHITECTURE.md`; products and developer tooling are distinct categories. A generated bilingual sitemap is available at /sitemap.xml.

## Product and protocol claims

This site is an ecosystem entry point. It must distinguish implemented repositories, development work, planned capabilities and research. Do not claim live payment verification, production readiness, or network coverage unless the relevant deployed API/protocol capability has been verified. Registry records claims and references; they do not independently prove external-chain transfers.

## Project documentation

The website uses a CloudChainPay-owned React component system. Shared controls are implemented with project-owned primitives; payment evidence diagrams and the scroll-driven five-stage pipeline are purpose-built React, SVG and CSS compositions. No shadcn/ui or Radix UI runtime is used.

- [Project overview](docs/PROJECT_OVERVIEW.md) — product scope, architecture, design system, motion principles, runtime, CI quality gates and content boundaries.
- [Website UI system](docs/WEBSITE_UI_SYSTEM.md) — project-owned component primitives, design tokens, scroll-driven pipeline and accessibility rules.
- [Docs center](/docs) — bilingual documentation index and end-to-end payment evidence flow.\n- [12-part product architecture](docs/PRODUCT_ARCHITECTURE.md) — canonical component register, four-layer architecture, implementation stages, repository mapping, dependencies, trust boundaries and Payment History Portability requirements.
- [V1.0 release baseline](docs/RELEASE_V1.0.md) — delivered scope, route map, local acceptance record and versioning policy.


## Public navigation

The primary website navigation is Products, Docs, Developers, Protocol & Ecosystem, Security and Roadmap. The About route remains available as a supporting introduction. Docs is the bilingual technical knowledge center; Developers is the integration resource catalogue.
