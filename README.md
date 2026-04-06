# Hextech CRM

Private founder operating system for a solo agency or automation company, built with Next.js App Router, TypeScript, Tailwind CSS, shadcn-style UI primitives, Supabase, and a secure DeepSeek copilot layer.

## What is included

- Founder-first dashboard with a calm, desktop-oriented workspace shell
- CRM, clients, projects, tasks, content planning, automation archive, SaaS idea capture, analytics, knowledge, and AI copilot modules
- Supabase-ready architecture with centralized browser/server/admin clients
- SQL migrations for auth bootstrapping, workspace multi-tenancy, RLS, storage buckets, triggers, and search helpers
- DeepSeek server orchestration with a tool-based internal company search
- Environment-safe setup with future placeholders for Stripe, WhatsApp, and n8n webhook security

## Stack

- Next.js `16.2.2`
- React `19.2.4`
- TypeScript
- Tailwind CSS `v4`
- Framer Motion
- TanStack Query
- React Hook Form + Zod
- Zustand
- Supabase SSR + Supabase JS
- Lucide icons
- Recharts

## Quick start

1. Install dependencies:

```bash
npm install
```

2. Copy the environment template and fill it in:

```bash
cp .env.example .env.local
```

3. Start the app:

```bash
npm run dev
```

4. Run checks:

```bash
npm run lint
npm run typecheck
```

## Environment variables

Required for live integrations:

- `NEXT_PUBLIC_APP_URL`
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`
- `SUPABASE_SECRET_KEY`

Legacy key names are still supported as fallback:

- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `SUPABASE_SERVICE_ROLE_KEY`
- `DEEPSEEK_API_KEY`
- `DEEPSEEK_BASE_URL`
- `DEEPSEEK_MODEL`

Prepared for future integrations:

- `STRIPE_SECRET_KEY`
- `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`
- `N8N_WEBHOOK_SECRET`
- `WHATSAPP_API_KEY`

## App structure

```text
src/
  app/
    (auth)/           Auth pages and server actions
    (platform)/       Founder OS routes
    api/              Route handlers for dashboard and AI
  components/
    common/           Reusable display pieces
    copilot/          AI console
    dashboard/        Live query-backed widgets
    forms/            RHF + Zod forms
    layout/           Sidebar, topbar, shell, command palette
    ui/               shadcn-style design primitives
  lib/
    ai/               DeepSeek orchestration and tools
    data/             Mock preview data and repository helpers
    supabase/         Typed clients and database types
    env.ts            Environment parsing and feature readiness
  providers/          Query client and global UI providers
  store/              Lightweight Zustand UI state
supabase/
  migrations/         SQL schema, policies, triggers, storage
  functions/          Edge-function-ready copilot example
  seed.sql            Optional starter data
```

## Supabase workflow

This repository is structured to work cleanly with Supabase MCP or the Supabase CLI:

1. Add your keys to `.env.local`
2. Create a Supabase project
3. Apply [`supabase/migrations/20260406170500_initial_company_os.sql`](./supabase/migrations/20260406170500_initial_company_os.sql)
4. Optionally apply [`supabase/seed.sql`](./supabase/seed.sql)
5. Deploy [`supabase/functions/copilot/index.ts`](./supabase/functions/copilot/index.ts) if you want the copilot to run as an Edge Function instead of the bundled Next.js route

### Storage path convention

All private uploads should be stored with the workspace UUID as the first folder segment:

```text
client-files/<workspace_id>/...
post-assets/<workspace_id>/...
template-screenshots/<workspace_id>/...
knowledge-assets/<workspace_id>/...
```

That convention is already reflected in the storage policies.

## AI architecture

The app ships with a secure copilot route at [`src/app/api/ai/copilot/route.ts`](./src/app/api/ai/copilot/route.ts).

- `DEEPSEEK_API_KEY` stays server-side
- the route uses [`src/lib/ai/orchestrator.ts`](./src/lib/ai/orchestrator.ts)
- tool calls are defined in [`src/lib/ai/tools.ts`](./src/lib/ai/tools.ts)
- when DeepSeek is not configured, the app falls back to a local company-memory preview response instead of leaking keys or breaking the UI

## Notes

- The UI uses preview data today so the workspace is immediately usable before Supabase is connected.
- The data model, auth, policies, and route structure are already prepared for real Supabase-backed records.
- If you want the next step, the natural move is replacing the mock repository helpers with live Supabase queries per module.
