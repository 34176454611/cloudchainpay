# CloudChainPay Website 2.0

Astro + React + TypeScript + Tailwind CSS v4 + shadcn/ui.

## Run locally with Docker

Requirements: Docker Desktop with Docker Compose.

```bash
docker compose up --build
```

Open:

- English: http://localhost:4321/
- Chinese: http://localhost:4321/zh/

The development container mounts the source tree and keeps `node_modules` in a named volume, so source changes are picked up by Astro without rebuilding the image. Stop it with `docker compose down`.

## Run the production image locally

```bash
docker compose -f docker-compose.prod.yml up --build -d
```

Open http://localhost:8080/. This builds the static Astro site and serves `dist/` with Nginx. Stop it with:

```bash
docker compose -f docker-compose.prod.yml down
```

## Run without Docker

Node.js 22.23.4+:

```bash
npm install
npm run dev
npm run build
```

## Cloudflare Pages

Build command: `npm run build`; output directory: `dist`. Docker is for reproducible local development and container deployment; it does not replace Cloudflare Pages.

## Product integrity

This website does not connect to the CloudChainPay API or perform live payment verification. Product status labels must reflect deployed implementation, not roadmap aspirations.
