# CloudChainPay Website

Next.js App Router, TypeScript, Tailwind CSS v4, shadcn/ui conventions, next-intl, next-themes, and Lucide.

## Development
```bash
npm install
npm run dev
npm run build
```

English is the default locale (/); Simplified Chinese uses /zh-CN/. Light mode is the default. The current deployment target is Cloudflare Pages using Next.js static export (output directory: out/). If server-side Next.js features are introduced, migrate to Cloudflare Workers with OpenNext.

This site is an ecosystem entry point and must not claim live payment verification unless the relevant deployed API/protocol capability is integrated.
