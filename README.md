# CloudChainPay — Official Ecosystem Website

The official CloudChainPay website and ecosystem entry point.

**Positioning:** Open, non-custodial Web3 payment infrastructure.

CloudChainPay is designed to connect personal payments, merchant checkout, open payment standards, and independently verifiable on-chain payment evidence. The website distinguishes architectural goals from capabilities that have been implemented and verified.

## Website scope

- English homepage: `/`
- Chinese homepage: `/zh/`
- Public network monitor: homepage section `#network-status`
- Payment analytics: `/analytics/` and `/zh/analytics/`
- Product ecosystem directory: homepage section `#ecosystem`
- About, protocol, architecture, security, research, and roadmap pages
- Links to public GitHub repositories and developer entry points

## Technology

- Astro 7
- TypeScript-compatible Astro components
- Static site output
- Designed for deployment through Cloudflare Pages

## Local development

Requirements: Node.js `>=22.23.4`.

```bash
npm install
npm run dev
```

Build and preview:

```bash
npm run build
npm run preview
```

The production build is generated in `dist/`.

## Product status and decentralization labels

The website uses the following decentralization levels:

- **D** — independently operable and verifiable by third parties.
- **P** — partially decentralized and still dependent on some official services.
- **C** — centrally operated.

A target level is an architectural direction, not a statement of current deployment. Product cards explicitly identify repositories or capabilities that still require implementation audits.

## Core principles

- No custody of user funds.
- No requirement for a proprietary CloudChainPay wallet.
- No CloudChainPay-issued platform token.
- Payment status must be grounded in on-chain evidence, not merely a database flag.
- Product capabilities must not be presented as live until verified.

## Related repositories

- [Payment Protocol](https://github.com/34176454611/cloudchainpay-protocol)
- [Core API](https://github.com/34176454611/cloudchainpay-api)
- [Merchant](https://github.com/34176454611/cloudchainpay-merchant)
- [All repositories](https://github.com/34176454611)

## Deployment

The site is built as a static Astro website. For Cloudflare Pages, use the repository's configured production branch, build command `npm run build`, and output directory `dist`. Confirm the Pages project settings before changing deployment configuration.


## Public analytics data source

The analytics pages read aggregate counters from the CloudChainPay API. Configure the Cloudflare Pages production environment variable `PUBLIC_API_BASE_URL` with the API's HTTPS origin (for example, `https://api.example.com`, without a trailing slash) after the API has been deployed and its public stats endpoint is reachable. The website requests `/api/v1/public/stats` and requires the API CORS allowlist to include `https://cloudchainpay.com`. Until this variable is configured, the pages intentionally show an awaiting-configuration state rather than fabricated metrics.
