# CloudChainPay Website

Next.js App Router, TypeScript, Tailwind CSS v4, shadcn/ui primitives, next-intl, next-themes, and Lucide.

## Local Docker
```bash
docker compose up --build -d
docker compose ps
```
Open http://localhost:3000. Follow logs with `docker compose logs -f website`; stop with `docker compose down`.

## Local development without Docker
```bash
npm install
npm run dev
```

English is the default locale (/); Simplified Chinese uses /zh-CN/. Light mode is the default.

## Cloudflare deployment
The production target uses the OpenNext Cloudflare adapter and runs as a Cloudflare Worker. It is separate from the local Docker image:
```bash
npm install
npm run preview
npm run deploy
```
The Worker name is `cloudchainpay-website` in `wrangler.jsonc`. Connect the custom domain only after validating the Worker deployment. Do not point the production domain at this Worker until deployment and smoke tests pass.

This site is an ecosystem entry point and must not claim live payment verification unless the relevant deployed API/protocol capability is integrated.
