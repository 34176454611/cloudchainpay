# CloudChainPay Website — Project Overview

> Canonical technical and product documentation for this repository.
> Current baseline: **V1.0 (1.0.0)**. The `main` branch is the source of truth.

## 1. Purpose and repository boundaries

This repository contains the public CloudChainPay website. It is the ecosystem entry point for explaining the project, its products and subprojects, protocol concepts, developer resources, security posture and roadmap.

It is a presentation and documentation layer, not the payment engine. The main repository is the canonical source for the public website and the current product architecture. Historical API, Protocol and Merchant repositories are legacy implementation references only; they are not the technical baseline for future rebuilds. The website must not present their old branches as current product entry points.

## 2. Twelve ecosystem components and four-layer architecture

CloudChainPay has 12 numbered ecosystem components, organized into four architectural layers. The 12 components are stable product/capability boundaries; the four layers are an organizational view; repositories and deployable services are implementation units. These must not be treated as interchangeable. Twelve components do not imply twelve repositories or microservices.

| Layer | Components | Nature |
|---|---|---|
| Products | 01 P2P Payment; 02 Merchant Payments; 11 Payment Explorer | User-facing products for individuals, merchants and public discovery |
| Developer | 10 Developer Platform | Developer-facing product and integration toolchain |
| Protocol & Verification | 03 Payment Protocol; 05 Verification Engine; 06 Payment Proof; 09 Identity | Open contracts, deterministic verification, portable evidence and identity claims |
| Network & Infrastructure | 04 Wallet Adapters; 07 Verification Network; 08 Relay Network; 12 Infrastructure | Wallet/client compatibility, independent operators, discovery/relay and self-hosted runtime |

### 2.1 Product and developer boundaries

Products are products: P2P Payment, Merchant Payments and Payment Explorer have distinct users, workflows and product acceptance criteria. They may share the Payment Intent model, protocol, chain adapters, Verification Engine and Payment Proof.

Developer is developer: Developer Platform serves integrators and builders through API/OpenAPI references, SDKs, CLI, examples, webhook tooling, sandbox/test vectors and compatibility suites. It is not a sub-feature of Merchant Payments and is not the Merchant Portal.

Protocol, Verification Engine, Payment Proof and Identity are foundational technical capabilities shared across products. Wallet adapters and runtime infrastructure are shared network/infrastructure capabilities. Components can share code without losing their independent responsibility boundaries.

### 2.2 Current implementation status (as of 2026-12-31)

These are evidence-based stages, not marketing labels. A repository, page, README or architecture draft does not prove product completion or production readiness.

| No. | Component | Current stage | Repository / implementation mapping |
|---|---|---|---|
| 01 | P2P Payment | Planned | No separately accepted P2P product. Reuse shared protocol, verification and proof capabilities. |
| 02 | Merchant Payments | Repository exists; partial implementation | `cloudchainpay-merchant` and `cloudchainpay-api`; merchant and payment workflows still require acceptance. |
| 03 | Payment Protocol | Repository exists; specification/reference work in progress | `cloudchainpay-protocol`; schema and reference work exist, but protocol freeze and Registry production deployment are not established. |
| 04 | Wallet Adapters | Planned | No accepted standalone adapter product; build reusable client/library modules first. |
| 05 | Verification Engine | Partial API implementation | Primarily `cloudchainpay-api`; must be independently testable and reproducible. Production verification gates remain unresolved. |
| 06 | Payment Proof | Partial protocol implementation | `cloudchainpay-protocol` formats/rules plus API issuance/export integration; independent verification and cross-language contract freeze remain acceptance work. |
| 07 | Verification Network | Research | No production multi-operator network. |
| 08 | Relay Network | Research | No deployed peer discovery/relay network. |
| 09 | Identity | Planned | Domain-control challenge work exists in Core API, but complete merchant/operator identity and portable claim model are not accepted. Domain control is not KYC. |
| 10 | Developer Platform | GitHub documentation and entry points exist; platform incomplete | Website Developers entry and GitHub docs exist; no complete released SDK suite, CLI, developer console or full API reference is evidenced. |
| 11 | Payment Explorer | Planned | No accepted public explorer. Discovery/indexed data must be distinguished from independently verified facts. |
| 12 | Infrastructure | Partial implementation | Dockerized API/runtime and early chain-observation work exist; production-grade adapters, resilient multi-provider operation and complete self-hosting docs remain unaccepted. |

Status vocabulary: Planned, Research, GitHub/Documentation, Repository exists, Partial implementation, In development, Tested and Production verified. Every status change must record its date, evidence, tested revision/environment and remaining gaps.

The detailed responsibilities, trust boundaries, dependencies, repository map and acceptance criteria are maintained in [PRODUCT_ARCHITECTURE.md](PRODUCT_ARCHITECTURE.md).

## 3. Public information architecture\n\nThe primary navigation is Products, Docs, Developers, Protocol & Ecosystem, Security and Roadmap. About remains a supporting project-introduction route rather than a primary navigation item. Docs is the technical knowledge index; Developers is the integration/resource catalogue. They are separate entry points and must not duplicate or fabricate unpublished API/SDK references.\n\nThe bilingual Docs routes include `/docs` and `/docs/payment-evidence-flow`. The latter documents Payment Intent, on-chain transfer, Evidence Binding, deterministic verification, portable Receipt and independent verification. Registry is shown as an optional claim-anchoring layer, not as a prerequisite for Receipt creation or chain-truth verification. The Docs index search filters the published topic catalogue; it is not represented as full-text search across all Markdown files.\n\n## 4. Design system and user experience

- Visual direction: premium fintech combined with clear Web3/infrastructure language; graphite and warm ivory surfaces with copper accents, reserving green for verified evidence. Do not imitate the palette of paidonchain.dev.
- Overall experience: visually concise and uncluttered, but not static or sterile. Use rich, carefully art-directed motion to create depth, continuity, responsiveness and a premium sense of craft.
- Motion is a positive design requirement, not something to minimize by default. Use purposeful page/section transitions, scroll reveals, restrained layered parallax/depth, ambient gradient/light movement, animated payment/verification diagrams, micro-interactions, hover/focus feedback, loading/progress states and natural easing/spring behavior where they improve comprehension or feedback.
- Motion must remain intentional: no gratuitous looping, excessive bounce, flashing, competing animations or movement that obscures content. Visual simplicity comes from clear hierarchy and composition, not from removing all movement.
- Prefer compositor-friendly transform/opacity animation; avoid layout thrashing, content jumps and expensive main-thread effects. Aim for fluid motion near 60fps on target devices and validate with browser performance testing.
- Implement a complete `prefers-reduced-motion` alternative: disable nonessential parallax, auto-loops and large spatial movement while preserving essential state communication, focus feedback and task completion. Reduced-motion support must not make the default experience static or visually underdeveloped.
- Responsive layouts for desktop, tablet and mobile.
- English is the default locale at `/`; Simplified Chinese is served at `/zh-CN/`.
- Light theme is the default; a site-wide dark theme is also available and persists between visits.
- The homepage includes a client-side payment verification playground with exact, partial, excess, duplicate, split, expired, unfinalised, reorg, binding-mismatch and conflicting-source scenarios. It is explicitly illustrative and does not query RPCs or issue real receipts.
- A conceptual architecture diagram distinguishes public chain/RPC sources, Observer/Adapter, Independent Verifier and portable Receipt; official API orchestration is not a trust anchor.
- Navigation includes keyboard-accessible product navigation, visible focus, semantic page landmarks and mobile navigation.
- Localized metadata and a bilingual sitemap support search discovery.

## 5. Technology stack

The V1.0 implementation uses:

- Next.js 15 App Router
- React 19 and TypeScript 5
- Tailwind CSS v4
- Official shadcn/ui source components using the Radix primitive base and the new-york style; shared controls are maintained in `src/components/ui/`
- next-intl for locale routing and translation
- next-themes for theme persistence
- Lucide React for icons
- Playwright for browser acceptance tests
- axe-core Playwright integration for automated accessibility checks
- OpenNext Cloudflare compatibility tooling as optional tooling only

Dependency resolution is committed in `package-lock.json`; CI and Docker builds use `npm ci`.

## 6. Runtime and deployment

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

## 7. CI and quality gates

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

## 8. Current public product status (website branch)

The public architecture register contains 12 ecosystem components. The detailed status register is in [PRODUCT_ARCHITECTURE.md](PRODUCT_ARCHITECTURE.md); the website must render the same component numbering and status vocabulary when its product catalogue is updated.

Current evidence-backed summary:

- 01 P2P Payment — Planned.
- 02 Merchant Payments — repositories exist; partial implementation.
- 03 Payment Protocol — repository exists; specification/reference work in progress.
- 04 Wallet Adapters — Planned.
- 05 Verification Engine — partial API implementation.
- 06 Payment Proof — partial protocol implementation.
- 07 Verification Network — Research.
- 08 Relay Network — Research.
- 09 Identity — Planned; domain-control challenge work is not a complete identity system.
- 10 Developer Platform — GitHub documentation/entry points exist; platform incomplete.
- 11 Payment Explorer — Planned.
- 12 Infrastructure — partial implementation; production-grade adapters and complete self-hosting acceptance remain open.

The website's presentation layer is not evidence that a backend product is implemented. A playground is a deterministic front-end illustration, not a protocol implementation. Receipt fields, canonicalization, hash/signature rules, signature domain separation, key rotation and cross-language vectors remain protocol-freeze requirements unless the protocol repository proves otherwise.

## 9. Product truth and technical boundaries

All website content must preserve these distinctions:

- Implemented, in-development, planned and research-stage work must be clearly differentiated.
- Domain control proof is not equivalent to complete merchant identity verification.
- API verification must not be described as conclusive while required profile, RPC, finality or other verification gates remain unresolved.
- A Registry record stores claims and references; it does not independently prove an external-chain transfer.
- Do not claim production readiness, live payment verification, guaranteed settlement or network coverage unless the relevant deployed implementation has been independently tested.
- Do not imply custody of merchant or customer funds unless the architecture actually changes and is explicitly documented.

## 10. V1.0 governance

- `main` is the canonical source branch for the V1.0 baseline.
- The package version is `1.0.0`.
- The V1.0 baseline is the website release merged by PR #17, originally represented by merge commit `fda2baf0d17f3c04dbd3253e34e886567aaa57df`.
- V1.0 describes the current website product baseline, not a claim that all CloudChainPay ecosystem components are production-ready.
- Future website improvements must be documented as changes after the V1.0 baseline and must not silently redefine what V1.0 contains.
- Keep website, API, protocol and merchant portal implementation repositories separate.

## 11. Key repository files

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


## 12. V1.0 UI system and payment-history requirements

### Official shadcn/ui adoption

This website adopts the official shadcn/ui source-component model as its canonical shared UI system. The project uses the new-york style with the Radix primitive base. Common navigation, menus, sheets, tooltips, buttons, cards, badges, inputs, labels, selects, tabs, progress, alerts, accordions and notifications must use the corresponding components under `src/components/ui/`.

A component may receive CloudChainPay-specific styling, but its keyboard behavior, focus management and accessibility contract must remain intact. Web3-specific diagrams, blockchain network topology and the animated evidence visualization may remain custom compositions. See [WEBSITE_UI_SYSTEM.md](WEBSITE_UI_SYSTEM.md) for the component inventory, usage map and maintenance rules.

### Payment History Portability

Payment History Portability is a V1.0 core capability and a dedicated homepage section. The public website must explain export, import, backup/restore, offline Receipt integrity checks, independent chain lookup and self-hosted history. It must also state the boundary: public chain data can be queried independently, saved Receipts can be checked using retained public verification material, but private order/business metadata is recoverable only when the payer or merchant retained it.

The website's five-stage interactive pipeline is an illustrative client-side explanation: Payment Intent → On-chain Transfer → Evidence Collection → Independent Verification → Portable Receipt. It must be labeled as a concept demonstration unless connected to an explicitly identified live data source. Receipt signature integrity and independent verification of chain facts must remain separate concepts.

The V1.0 project acceptance includes a Platform Shutdown Test. The website documents the test and its limits; actual export/import, offline verifier and independent lookup implementations must be accepted in their owning API, Protocol and Developer Platform workstreams before being labeled released.
