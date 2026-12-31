# CloudChainPay Website — Project Overview

> Canonical technical and product documentation for this repository.
> Current baseline: **V1.0 (1.0.0)**. The `main` branch is the source of truth.

## 1. Purpose and repository boundaries

This repository contains the public CloudChainPay website and is currently the only active audit, planning and architecture-governance entry point. It explains the project, product boundaries, protocol concepts, developer resources, security posture and roadmap.

The website is a presentation and documentation layer, not the payment engine. The intended ecosystem includes separate products for Protocol, Verifier, Payment Infrastructure, Merchant & Checkout and Developer Ecosystem. These product boundaries do not mandate a one-repository-per-product structure.

Historical repositories such as cloudchainpay-api, cloudchainpay-protocol and cloudchainpay-merchant are reference material only under the current project boundary. Their existing code, frameworks, database models and implementation choices are not assumed to be retained. Unless the project owner explicitly changes the scope, do not audit or modify those repositories. Future rebuilds must follow contracts and architecture decisions approved in this main repository.

A website page, repository link or roadmap item is not evidence that a capability is deployed or operational. Always distinguish implemented, tested, released, planned and research-stage capabilities.

## 2. V1.0 information architecture

The public site provides English and Simplified Chinese versions of these sections:

| Section | Responsibility |
|---|---|
| Home | Project positioning, value proposition and ecosystem entry point |
| Products | Catalogue of 12 ecosystem products / subprojects |
| Protocol | Protocol concepts, architecture and implementation boundaries |
| Developers | Technical entry points and developer resources |
| About | Project background, goals and principles |
| Security | Security posture, verification boundaries and responsible claims |
| Roadmap | Planned development direction and status |

The ecosystem catalogue distinguishes implementation status and decentralization posture. D/P/C labels are explanatory classifications, not security certifications or guarantees.

## 3. Design system and user experience

- Visual direction: premium fintech combined with clear Web3 / infrastructure language.
- Responsive layouts for desktop, tablet and mobile.
- English is the default locale at `/`; Simplified Chinese is served at `/zh-CN/`.
- Light theme is the default; a site-wide dark theme is also available.
- Theme preference persists between visits.
- Motion supports hierarchy and interaction while respecting reduced-motion preferences.
- Navigation, visible keyboard focus, semantic page landmarks and mobile navigation are included in the acceptance scope.
- Localized metadata and a bilingual sitemap support search discovery.

## 4. Technology stack

The V1.0 implementation uses:

- Next.js 15 App Router
- React 19 and TypeScript 5
- Tailwind CSS v4
- shadcn/ui-style primitives and Radix UI Slot
- next-intl for locale routing and translation
- next-themes for theme persistence
- Lucide React for icons
- Playwright for browser acceptance tests
- axe-core Playwright integration for automated accessibility checks
- OpenNext Cloudflare compatibility tooling as optional tooling only

Dependency resolution is committed in `package-lock.json`; CI and Docker builds use `npm ci`.

## 5. Runtime and deployment

Docker / Docker Compose is the canonical runtime for local development, integration testing, staging and future production deployment.

The Compose service builds the website image, exposes port `3000` inside the container and publishes host port `3001`. The container has an application health check.

Start locally:

```bash
docker compose up --build -d
docker compose ps
docker compose logs -f website
```

Open `http://localhost:3001`. Stop the website Compose project:

```bash
docker compose down
```

The default `npm run deploy` command starts the Docker Compose service. Cloudflare Worker commands are explicitly namespaced as optional compatibility tooling (`preview:cloudflare`, `deploy:cloudflare`, `upload:cloudflare`); they are not the canonical release path.

Production deployment is separate from this V1.0 acceptance. A production host, TLS reverse proxy, DNS, secrets and monitoring must be configured for the selected environment. CI validates the Docker runtime; it does not deploy production.

## 6. CI and quality gates

The automated workflow validates the website through the following gates:

1. Reproducible dependency installation and dependency vulnerability audit.
2. ESLint with zero warnings.
3. Strict TypeScript type checking.
4. OpenNext compatibility build.
5. Docker image build and container health check.
6. Playwright browser acceptance across public routes and both locales.
7. Locale switching, persistent theme behavior and mobile navigation.
8. Reduced-motion behavior.
9. axe accessibility checks across light and dark themes.
10. Two-sample averaged Lighthouse budgets for performance, SEO and best practices.
11. Localized HTTP smoke tests and bilingual sitemap verification.

Passing CI means the tested revision passed those automated gates. It is not a security audit and does not prove that external payment networks or related services are operational.

## 7. Product truth and technical boundaries

All website content must preserve these distinctions:

- Implemented, in-development, planned and research-stage work must be clearly differentiated.
- Domain control proof is not equivalent to complete merchant identity verification.
- API verification must not be described as conclusive while required profile, RPC, finality or other verification gates remain unresolved.
- A Registry record stores claims and references; it does not independently prove an external-chain transfer.
- Do not claim production readiness, live payment verification, guaranteed settlement or network coverage unless the relevant deployed implementation has been independently tested.
- Do not imply custody of merchant or customer funds unless the architecture actually changes and is explicitly documented.

## 8. V1.0 governance

- `main` is the canonical source branch for the V1.0 baseline.
- The package version is `1.0.0`.
- The V1.0 baseline is the website release merged by PR #17, originally represented by merge commit `fda2baf0d17f3c04dbd3253e34e886567aaa57df`.
- V1.0 describes the current website product baseline, not a claim that all CloudChainPay ecosystem components are production-ready.
- Future website improvements must be documented as changes after the V1.0 baseline and must not silently redefine what V1.0 contains.
- Keep website, API, protocol and merchant portal implementation repositories separate.

## 9. Product and architecture governance

The following documents are the canonical project-level planning baseline:

- `MASTER_PROJECT_SPEC.md` — non-negotiable principles, product requirements, security and delivery rules.
- `PRODUCT_ARCHITECTURE.md` — product boundaries, trust model, product consolidation and target architecture.
- `DECENTRALIZATION_REVIEW.md` — independent assessment, risks and decentralization acceptance gates.
- `AI_DEVELOPMENT_ROADMAP.md` — ordered implementation phases and current execution boundaries.

The master specification defines the mandatory principles; the product architecture defines responsibilities and trust boundaries; the roadmap defines sequencing. Actual implementation status must be evidenced by source code, tests, CI and reproducible acceptance.

## 10. Key repository files

| Path | Purpose |
|---|---|
| `README.md` | Quick start and runtime overview |
| `docs/PROJECT_OVERVIEW.md` | Full product and technical overview |
| `docs/RELEASE_V1.0.md` | V1.0 release baseline and acceptance record |
| `docs/PRODUCT_ARCHITECTURE.md` | Target product system and trust architecture |
| `docs/DECENTRALIZATION_REVIEW.md` | Independent decentralization assessment |
| `docs/AI_DEVELOPMENT_ROADMAP.md` | AI execution roadmap and phase gates |
| `package.json` | Scripts and direct dependencies |
| `package-lock.json` | Reproducible dependency resolution |
| `Dockerfile`, `docker-compose.yml` | Container image and runtime |
| `.github/workflows/` | Automated CI and quality gates |
| `src/` | Website routes, components, styles and localization |
| `tests/` | Browser and accessibility acceptance tests |
