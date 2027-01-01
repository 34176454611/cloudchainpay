# CloudChainPay Website V1.0 — Release Baseline

## Release identity

| Field | Value |
|---|---|
| Product | CloudChainPay public website |
| Version | 1.0.0 |
| Canonical branch | `main` |
| Baseline PR | [#17](https://github.com/34176454611/cloudchainpay/pull/17) |
| Original baseline commit | `fda2baf0d17f3c04dbd3253e34e886567aaa57df` |
| Runtime | Docker Compose |
| Local host port | `3001` |
| Local acceptance | Confirmed by project owner on 2026-12-31 |
| Production deployment | Not performed as part of this acceptance |

## 1. Delivered scope

V1.0 establishes the public website as a bilingual, responsive CloudChainPay ecosystem entry point. It includes Home, Products, Protocol, Developers, About, Security and Roadmap sections in English and Simplified Chinese.

The Products section presents 12 ecosystem products / subprojects and distinguishes their implementation status and decentralization posture. The website communicates CloudChainPay's Web3 and non-custodial direction while separating implemented capabilities from development, planned and research-stage work.

The visual and interaction baseline includes a premium fintech / Web3 design language, light default theme, site-wide dark theme, persistent theme preference, responsive navigation, purposeful motion, keyboard focus treatment and reduced-motion support.

## 2. Technical implementation

- Next.js App Router, React and TypeScript.
- Tailwind CSS v4 and CloudChainPay-owned React component primitives.
- next-intl for English and Simplified Chinese locale routing.
- next-themes for persistent light / dark theme handling.
- Lucide React icon system.
- Playwright browser acceptance tests.
- axe-core accessibility checks integrated with Playwright.
- Lighthouse performance, SEO and best-practices budgets.
- Dockerfile and Docker Compose as the canonical runtime.
- GitHub Actions for automated build, test and quality validation.

Exact dependency versions and available commands are defined in `package.json` and `package-lock.json`.

## 3. Routes and localization

The public page groups are:

- `/` and `/zh-CN/` — Home
- `/products` and `/zh-CN/products` — Products / ecosystem
- `/protocol` and `/zh-CN/protocol` — Protocol
- `/developers` and `/zh-CN/developers` — Developers
- `/about` and `/zh-CN/about` — About
- `/security` and `/zh-CN/security` — Security
- `/roadmap` and `/zh-CN/roadmap` — Roadmap

A bilingual sitemap is generated at `/sitemap.xml`.

## 4. Local runtime

Docker Compose is the supported local runtime:

```bash
docker compose up --build -d
docker compose ps
docker compose logs -f website
```

Visit `http://localhost:3001`. The container listens on port `3000` internally. Stop it with:

```bash
docker compose down
```

## 5. Acceptance record

The V1.0 implementation was merged through PR #17. Its required CI checks covered dependency audit, zero-warning lint, TypeScript, compatibility build, Docker build and health, browser acceptance, accessibility, Lighthouse and localized HTTP / sitemap checks.

On 2026-12-31, the project owner confirmed the rebuilt local Docker website was healthy and that browser visual and interaction checks were all normal. The observed container health status was `healthy`; the Chinese route returned HTTP 200, and the English locale route performed locale negotiation via redirect.

This is a record of the stated local acceptance. It does not claim a production deployment or certify external payment functionality.

## 6. Explicit non-goals

V1.0 is the website baseline only. It does not itself deliver or certify:

- A production payment processor or custody service.
- Conclusive verification of every external-chain payment.
- Production readiness of every ecosystem subproject.
- A guarantee of settlement, chain finality or universal network support.
- A production deployment of the website.

## 7. Versioning policy

V1.0 remains the historical website baseline. Subsequent work should be tracked as changes after V1.0 and assigned a new version only when the project owner approves a release. Do not overwrite the meaning of V1.0 by retroactively claiming future work was part of the original baseline.
