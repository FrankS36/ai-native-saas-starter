# TypeScript Next.js + Supabase SaaS Starter

AI-native starter that bakes in the conventions from `docs/ai-setup.md`, so every SaaS project begins with the same proven foundation.

## Stack
- Next.js 14 App Router (Server Components + Server Actions)
- TypeScript (strict)
- Prisma + Postgres (point `DATABASE_URL` to Supabase)
- Tailwind CSS
- Zod for validation
- Vitest for unit tests

## Getting Started
```bash
npm install
cp .env.example .env.local # fill in Supabase + Postgres details
npx prisma migrate dev --name init
npm run dev
```
Visit http://localhost:3000 for the marketing site and http://localhost:3000/dashboard for the demo dashboard.

## What You Get
- Opinionated routing setup: `app/(marketing)`, `app/(dashboard)`, `app/api/*`
- Services layer in `src/lib/services` that centralizes Prisma access
- Env validation (`src/config/env.ts`), domain types, and Zod schemas
- Sample Projects flow (list + create) showcasing server actions + `useFormState`
- Vitest configured with tsconfig path aliases and example service tests
- AI playbooks: `docs/ai-setup.md`, `docs/feature-brief-template.md`, `.cursorrules`

## Workflow
1. Use this repo as a GitHub template.
2. Replace `src/lib/auth.ts` with Supabase Auth/NextAuth/Clerk before production.
3. Capture new work in `docs/feature-brief-template.md`.
4. Feed the brief + `docs/ai-setup.md` to Cursor/Claude/etc. so AI follows your house style.
5. Keep all DB access inside services, validation inside `src/lib/validation`, and domain types inside `src/types`.

## Scripts
- `npm run dev` – Next.js dev server
- `npm run lint` – ESLint via Next.js
- `npm run test` – Vitest
- `npm run prisma:generate` – Generate Prisma client
- `npm run prisma:migrate` – `prisma migrate dev`

## Deploy
1. Create a Supabase project and grab the Postgres connection string + keys.
2. Add env vars from `.env.example` to Vercel.
3. Push to GitHub and import the repo into Vercel.

## Next Steps
- Wire `src/lib/auth.ts` to a real auth provider.
- Expand the starter with any feature patterns you reuse.
- Keep cloning this template to ensure every new build stays consistent.
