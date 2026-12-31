# CloudChainPay Website — Project Overview

> Canonical technical and product documentation for this repository.
> Current baseline: **V1.0 (1.0.0)**. The `main` branch is the source of truth.

## 1. Purpose and repository boundaries

This repository contains the public CloudChainPay website. It is the ecosystem entry point for explaining the project, its products and subprojects, protocol concepts, developer resources, security posture and roadmap.

It is a presentation and documentation layer, not the payment engine. The main repository is the canonical source for the public website and the current product architecture. Historical API, Protocol and Merchant repositories are legacy implementation references only; they are not the technical baseline for future rebuilds. The website must not present their old branches as current product entry points.

## 2. V1.0 information architecture

The public site provides English and Simplified Chinese versions of these sections:

| Section | Responsibility |
|---|---|
| Home | Project positioning, value proposition and ecosystem entry point |
| Products | Catalogue of six product boundaries |
| Protocol | Protocol concepts, architecture and implementation boundaries |
| Developers | Technical entry points and developer resources |
| About | Project background, goals and principles |
| Security | Security posture, verification boundaries and responsible claims |
| Roadmap | Planned development direction and status |

The product catalogue distinguishes strategic core, operated services and public developer entry points. Decentralization descriptions explain trust boundaries; they are not security certifications or guarantees.

## 3. Design system and user experience

- Visual direction: premium fintech combined with clear Web3 / infrastructure language; graphite and warm ivory surfaces with copper accents, reserving green for verified evidence. Do not imitate the palette of paidonchain.dev.
- Responsive layouts for desktop, tablet and mobile.
- English is the default locale at `/`; Simplified Chinese is served at `/zh-CN/`.
- Light theme is the default; a site-wide dark theme is also available.
- Theme preference persists between visits.
- Motion supports hierarchy and interaction while respecting reduced-motion preferences.
- The homepage includes a client-side payment verification playground with exact, partial, excess, duplicate, split, expired, unfinalised, reorg, binding-mismatch and conflicting-source scenarios. It is explicitly illustrative and does not query RPCs or issue real receipts.
- A conceptual architecture diagram distinguishes public chain/RPC sources, Observer/Adapter, Independent Verifier and portable Receipt; official API orchestration is not a trust anchor.
- Navigation includes a keyboard-accessible product mega menu, visible focus, semantic page landmarks and mobile navigation.
- Localized metadata and a bilingual sitemap support search discovery.

## 4. Technology stack

The V1.0 implementation uses:

- Next.js 15 App Router
- React 19 and TypeScript 5
- Tailwind CSS v4
- shadcn/ui primitives (Button, Card, Badge) and Radix UI Slot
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

## 7. Current public product status (website branch)

| Product | Evidence-backed status | Public wording |
|---|---|---|
| Official Website | Implemented in this repository; local Docker acceptance pending for this branch | Current website |
| Protocol | Architecture documented in the draft architecture PR; protocol contracts not frozen | Architecture documented / contract not frozen |
| Independent Verifier | No implementation or release evidence in the main repository | Not started |
| Payment Infrastructure | Target architecture described; no new implementation baseline approved | Not started |
| Merchant & Checkout | Target product boundary described; no new implementation baseline approved | Not started |
| Developer Ecosystem | Introductory developer page only; no released SDK, OpenAPI reference, Quickstart, webhook examples or CLI | Not started |

The playground is a deterministic front-end illustration, not a protocol implementation. Its conservative demo rules are not normative. Receipt fields, canonicalization, hash/signature rules, signature domain separation, key rotation and cross-language vectors remain a protocol-freeze task; the website must not publish invented fields as a formal Receipt schema.

## 8. Product truth and technical boundaries

All website content must preserve these distinctions:

- Implemented, in-development, planned and research-stage work must be clearly differentiated.
- Domain control proof is not equivalent to complete merchant identity verification.
- API verification must not be described as conclusive while required profile, RPC, finality or other verification gates remain unresolved.
- A Registry record stores claims and references; it does not independently prove an external-chain transfer.
- Do not claim production readiness, live payment verification, guaranteed settlement or network coverage unless the relevant deployed implementation has been independently tested.
- Do not imply custody of merchant or customer funds unless the architecture actually changes and is explicitly documented.

## 9. V1.0 governance

- `main` is the canonical source branch for the V1.0 baseline.
- The package version is `1.0.0`.
- The V1.0 baseline is the website release merged by PR #17, originally represented by merge commit `fda2baf0d17f3c04dbd3253e34e886567aaa57df`.
- V1.0 describes the current website product baseline, not a claim that all CloudChainPay ecosystem components are production-ready.
- Future website improvements must be documented as changes after the V1.0 baseline and must not silently redefine what V1.0 contains.
- Keep website, API, protocol and merchant portal implementation repositories separate.

## 10. Key repository files

| Path | Purpose |
|---|---|
| `README.md` | Quick start and runtime overview |
| `docs/PROJECT_OVERVIEW.md` | Full product and technical overview |
| `docs/RELEASE_V1.0.md` | V1.0 release baseline and acceptance record |
| `package.json` | Scripts and direct dependencies |
| `package-lock.json` | Reproducible dependency resolution |
| `Dockerfile`, `docker-compose.yml` | Container image and runtime |
| `.github/workflows/` | Automated CI and quality gates |
| `src/` | Website routes, components, styles and localization |
| `tests/` | Browser and accessibility acceptance tests |
