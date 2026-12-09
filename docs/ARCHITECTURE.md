# Mahara & Fursa — Architecture (Stage 1: Foundation)

## Stack
TanStack Start (React 19, TypeScript strict, Vite) · Tailwind v4 (tokens in `src/styles.css`) ·
Lovable Cloud (PostgreSQL, Auth, Storage) · server logic via `createServerFn` (runs on the edge, never in the browser).

> Routing uses TanStack's file-based router in `src/routes/` (it replaces the suggested `src/app/routes`).

## Folder map
```text
src/
  routes/                 file-based routes (URL = file name)
    index.tsx             public landing
    impact.tsx            public impact page
    auth/login|register   sign-in / sign-up
    _authenticated/       signed-in gate (redirects to /auth/login)
      dashboard, onboarding
      _seeker/            job-seeker-only modules
      _employer/          employer-only modules
  components/
    ui/                   shadcn primitives + brand variants (emerald, gold, onBrand, google)
    shared/               BrandMark, ModulePlaceholder, …
    navigation/           SiteHeader, SiteFooter
    layouts/              PublicLayout, AuthLayout, AppShell
  features/<module>/      each module's components, hooks, *.functions.ts
  services/
    supabase/             data access (roles, …)
    matching/             MatchingProvider interface + Omaima adapter (placeholder)
    ai/                   future server-only AI services
  config/                 site + module registry (drives nav, landing, dashboard)
  types/                  shared domain types
  integrations/           generated clients — do not edit
docs/                     architecture & database docs
supabase/migrations/      live catalog-derived, rebuild-only SQL baseline (not historical changes)
supabase/tests/           read-only baseline catalog fingerprint comparison
```

## Roles & access
- Roles live in `public.user_roles` (`job_seeker`, `employer`, `admin`), never on profiles.
- Sign-up stores the chosen account type; OAuth users choose once on `/onboarding` via the
  `choose_initial_role()` database function (only non-privileged roles, only once).
- Route guards (`beforeLoad`) block URL access to other roles' pages. Real data protection is
  RLS: every future table must check `auth.uid()` / `has_role()` in its policies.
- Current-state caveat (verified 2026-12-09): `handle_new_user()` exists but no live trigger
  attaches it to Auth; the signup provisioning statement above describes application intent,
  not a verified database trigger. The baseline preserves this absence without changing behavior.
- `docs/DATABASE.md` records all eight live tables, policies, grants, six functions, and the
  sole `profiles_touch` trigger. The rebuild-only baseline must not be applied to the existing
  database; its successful isolated PostgreSQL replay is checked against live catalog fingerprints.

## Omaima (أميمة) integration boundary
- UI depends only on `MatchingProvider` (`src/services/matching/provider.ts`) and the internal
  types in `src/types/matching.ts` (candidate competencies, opportunity requirements, score,
  explanation, skill gaps).
- `omaima.server.ts` is a stub that throws `MatchingNotConfiguredError`. No API contract is assumed.
- When the contract arrives: add the secret server-side, implement the mapping in the adapter,
  expose it with a `createServerFn` in `features/opportunity-matching`.

## Conventions
- Skills assessment shares CV length validation between browser and server in `features/skills-assessment/input.ts`; its searchable common-skills picker adds self-reported skills to the existing review and confirmation flow when extraction yields no skills or input is too short.
- AI skill levels are never taken from the model's claim: `validateExtraction` in `features/skills-assessment/schema.ts` re-derives them from a verbatim CV quote (duration bands, or a concrete completed achievement), and rejects any quote that is not an exact substring of the submitted text.
- Arabic-first, `dir="rtl"`; use logical utilities (`ms-/me-/start-/end-`, `text-start`).
- Colors only via tokens (`brand`, `emerald`, `gold`, `background`…); no raw color classes.
- New module = entry in `config/modules.ts` + route file + `features/<module>/`.
- Unbuilt modules render `ModulePlaceholder` — never fake data, scores or results.

## Status
Done: design system, landing, auth (email, Google, Lovable), role-gated shell, placeholders,
profiles/roles tables with RLS, matching boundary, docs, tests.
Pending: the five modules, Omaima API contract & credentials, AI services, remaining tables
(see DATABASE.md), employer business profile, password reset.
Known limits: email confirmation is required before first login; Impact page has no data yet.
