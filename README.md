# CloudChainPay Website

Next.js App Router, TypeScript, Tailwind CSS v4, shadcn/ui primitives, next-intl, next-themes, and Lucide.

## Development
```bash
npm install
npm run dev
npm run build
```

English is the default locale (/); Simplified Chinese uses /zh-CN/. Light mode is the default.

## Cloudflare deployment
This application uses the OpenNext Cloudflare adapter and is intended to run as a Cloudflare Worker, not as a static Cloudflare Pages export. Configure the Worker build/deploy using:
```bash
npm install
npm run preview
npm run deploy
```
The Worker name is `cloudchainpay-website` in `wrangler.jsonc`. Connect the custom domain after validating the Worker deployment. Do not point the production domain at this Worker until the deployment and smoke tests pass.

This site is an ecosystem entry point and must not claim live payment verification unless the relevant deployed API/protocol capability is integrated.
