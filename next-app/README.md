# PromptPenny

Next.js (App Router + TypeScript) app styled with Tailwind CSS and `shadcn/ui`.

## Prerequisites

- Node.js 22+ (or 24 LTS) with `npm`
- Git

## Setup

1. Install dependencies:

```bash
npm install
```

2. Create your local environment file from `.env.example`:

```bash
cp .env.example .env.local
```

Fill in:
- `DATABASE_URL`
- `GEMINI_API_KEY`
- `RESEND_API_KEY`
- `UPSTASH_REDIS_REST_URL`
- `UPSTASH_REDIS_REST_TOKEN`

3. Push the Drizzle schema to PostgreSQL:

```bash
npx drizzle-kit push
```

4. Start the development server:

```bash
npm run dev
```

## Scripts

- `npm run dev` — Start local dev server
- `npm run build` — Production build
- `npm run lint` — Run ESLint
- `npm run typecheck` — Run TypeScript type checking
- `npm test` — Run Vitest
- `npm run db:push` — Push Drizzle schema changes

## Adding `shadcn/ui` components

```bash
npx shadcn@latest add button
```

Use components by importing from `@/components/ui/...`:

```tsx
import { Button } from "@/components/ui/button";
```
