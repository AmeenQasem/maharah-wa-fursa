# Mahara & Fursa — Connected Hackathon MVP

## Outcome and preserved foundation

Deliver one persistent, authenticated job-seeker journey: **CV/manual skills → reviewed skills → ranked opportunities → skill gaps → learning tasks → acquired skills → recalculated matches and progress history**.

Keep TanStack Start, React, strict TypeScript, Lovable Cloud, Arabic RTL/Cairo, the current brand tokens, authentication, role boundaries, navigation registry, existing URLs, and migration history. Extend existing modules rather than creating duplicate pages. Employer and Impact features outside this journey retain their existing placeholders; no fabricated users, jobs, scores, or verified-learning claims.

## Inspected baseline and blockers

- Actual skills assessment, opportunities, learning, competency profile, and employer screens are placeholders. The dashboard has navigation tiles but no persistent journey data.
- The live database contains only `profiles` and `user_roles`, with owner policies. No business tables exist yet. Two managed SQL migrations preserve foundation/access hardening.
- Existing authentication includes exception-safe actions, public callbacks, recovery screens, role onboarding, a single root identity listener, and protected-cache teardown. Documentation still describes parts of recovery as missing. Previous successful password-update verification was blocked by HTTP 500; investigate without weakening confirmation/security settings.
- Baseline suite: **56 tests passed**; the opt-in live isolation suite is skipped without disposable-account fixtures. These tests do not establish MVP functionality.
- `MatchingProvider`, internal matching types, and the server-only Omaima stub already exist. No actual Omaima documentation, matching credentials, or relevant workspace connection was found.
- No uploaded or repository job dataset was found. The team’s 30–50 real opportunities are an external dependency, not data to invent.
- Managed AI access exists; the Gateway SDK is not installed. Model availability and successful inference must be verified during implementation.

Questions requesting the team dataset and Omaima documentation are open. Build independent stages while awaiting them. Without the dataset, show an honest empty-data/import state, not made-up job recommendations. Small clearly fictional fixtures may be used in automated tests only. A fully verified demonstration with actual opportunities remains blocked until data is supplied.

## Controlled stages

### 1. Foundation and contracts
- Resolve outstanding documentation and rerun relevant authentication tests. Recheck hosted confirmation/provider settings and investigate password-update errors using current signals.
- Define shared validated domain contracts for skill category, proficiency, evidence, candidate experience/preferences, opportunities, matching runs, and learning progress.
- Preserve the current provider boundary; extend internal types for required/preferred skills and score explanations. Do not interpret the proposed response example as Omaima’s real API.
- Define canonical skill identifiers, normalized exact matching, and explicit curated aliases; never automatically equate unrelated skills or use fuzzy guesses.

**Gate:** contracts and existing role behavior covered by focused tests; architecture map updated.

### 2. Owner-isolated persistence
- Add only the missing structures for assessments, confirmed user skills, imported opportunities/requirements, immutable matching runs/results, learning paths/tasks, and progress events.
- Store assessment evidence/source and confirmation state; keep raw CV text only when needed for the chosen persistence design, with owner-only access and no unnecessary log copies.
- Use managed additive SQL migrations, explicit grants, RLS, constraints, owner-compatible relationships, and generated client types. Never reset tables or hand-edit generated migrations/types.
- Enforce job-seeker/admin capabilities server-side. Shared dataset imports are admin-only; members never acquire admin through onboarding. Provide an admin-gated import surface integrated into existing navigation, not a public upload endpoint.
- Save skill confirmation and matching snapshots atomically where required. Store method version, provider, dataset version, input snapshot, and time with every run; browser-supplied scores cannot become authoritative results.

**Gate:** migrations/types inspected; anonymous, owner, non-owner, and cross-role access tests pass.

### 3. Skills input and configured AI extraction
- Replace `/assessment` placeholder with CV paste, manual entry, extraction, an editable review list, evidence/category/level fields, remove controls, and explicit confirmation.
- Use the managed AI Gateway SDK server-side, discover the workspace-supported default model, generate its types, and validate structured output before showing it.
- Require extraction evidence to quote the CV. Unsupported proficiency becomes **Unspecified**; absent skills/evidence are rejected rather than fabricated. Display estimates as estimates; this is not a certified assessment.
- Preserve manual input when AI fails. Show clear Arabic errors for empty input, invalid output, unavailable AI, and database failures; provide user-triggered retry without blind inference replay.
- Manual/acquired skills remain explicitly self-reported, with supporting text and no verification badge.

**Gate:** real configured extraction succeeds on a factual test CV; invalid/evidence-free outputs are rejected; editing and confirmation persist.

### 4. Dataset import and matching providers
- Validate the team CSV/JSON fields: unique identifier, title, description, required/preferred skills, experience requirements, sector, and employment type. Report invalid rows and duplicates before committing an import; maintain source/version provenance.
- Preserve actual supplied content. Missing requirement levels remain unspecified, not inferred. Demonstration datasets, if the team supplies them, must carry explicit demonstration provenance on results.
- Implement a server-side local provider behind `MatchingProvider`, independently testable and clearly labeled **local provider** in the interface.
- Prepare Omaima input/output validation, timeout handling, and internal mapping boundaries. Configure transport only after its actual endpoint, method, auth scheme, schemas, score scale, and error contract arrive; never call an invented endpoint.
- Return up to the top three eligible opportunities, ordered by score with stable identifier tie-breaking. If fewer than three valid opportunities exist, show the real count and explanation rather than padding results.

#### Explicit local scoring method, version 1
- Required skill coverage supplies **80%** and preferred skill coverage **20%** when both sets exist; redistribute the full weight to the available set when one is empty. Reject rows with neither set.
- Within each set, every distinct canonical skill has equal weight. Score = 100 × weighted coverage, rounded consistently. Skills repeated across sets count as required only.
- Initial MVP score measures declared skill presence, not verified job readiness. Present skills with unspecified levels count as present and show **level unknown**, never as missing; unmet explicit proficiency levels are displayed separately for verification/improvement.
- Experience, sector, and preferences appear as context/eligibility notes, not invented numerical weights. No artificial score boost follows task completion.
- New skill confirmation runs the same method against the same dataset version for a fair initial/current comparison; dataset or method changes are explicitly distinguished.

**Gate:** concrete coverage/ranking/gap tests pass; supplied dataset imports successfully; real or team-demonstration results trace back to imported rows.

### 5. Connected results, learning, and progress
- Replace `/opportunities` with ranked results, score/provider/method provenance, matched skills, missing required skills, preferred improvements, unknown levels, and per-opportunity explanations.
- Replace `/learning-path` with a prioritized, independent recommendation service using actual gaps: skill, reason, objective, practical task, and task progress. Recommendations are suggested practice, not verified courses; omit unsupported duration and external links.
- Use `/competency-profile` for the same confirmed/self-reported skills and evidence, not a duplicate skill store or fabricated certification.
- Extend `/dashboard` with initial/current score comparisons per opportunity, added skills, run history, and links into the connected journey; preserve existing employer behavior.
- Marking a task complete does not automatically grant proficiency. Explicitly add/review a learned skill, confirm it, recalculate, save the new run, and retain the original snapshot.
- Reopening or refreshing screens retrieves the same user’s persisted records; pending/error/empty states keep clear next actions.

**Gate:** actual added-skill recalculation changes only mathematically justified scores and survives reload.

### 6. Acceptance and demonstration readiness
- Expand automated tests for evidence handling, skill validation, dataset validation, scoring arithmetic, top-three ordering, required/preferred separation, unknown levels, learning priorities, progress, protected handlers, and historical snapshots.
- Run opt-in live isolation tests with two disposable authenticated accounts; no existing users/roles are edited for fixtures.
- Drive the full signed-in journey on desktop and 424px mobile: input, real extraction, review, confirmation, matching, gaps, tasks, acquired skill, recalculation, logout/relogin, and read-back.
- Check browser errors, layout overflow, route metadata, imports, dependency compatibility, and the platform’s automatic production-build/TypeScript results for the changed version. Do not substitute an old successful build or mock flow for acceptance.
- Prepare a repeatable demonstration using the supplied dataset and a factual CV. If live AI is temporarily unavailable, reuse explicitly labeled saved extraction from a successful configured run or manual input; never present fallback input as fresh AI output. Local matching remains available offline from Omaima once actual jobs are imported.
- Update architecture/database/security/testing docs and deliver the requested report: features, reused foundation, changed files, migrations, integration classification, method, dataset source, observed tests, blockers, and production prerequisites.

**Final gate:** do not declare an integrated MVP until every applicable acceptance criterion is observed. External Omaima may be “implemented but awaiting credentials”; local matching can satisfy the MVP only with an authentic supplied dataset. Missing dataset, unsuccessful AI inference, unresolved authentication failures, or unverified persistence/isolation remain explicit blockers.

## Technical implementation conventions

- Use feature-local `*.functions.ts` for typed RPC, `*.server.ts` for server-only adapters, and shared browser-safe schemas/types; do not import server adapters into screens.
- Private RPCs use `requireSupabaseAuth` and its scoped client with verified role checks; preserve bearer middleware and CSRF protection in `src/start.ts`.
- Initial screen reads use route loaders plus TanStack Query; mutations invalidate the relevant user-scoped queries.
- Use existing layout/Button/form controls and global semantic tokens. Keep module registration in `src/config/modules.ts`, distinct content route metadata, and the existing RTL presentation.
- Document structural decisions in `AGENTS.md`; commit each coherent, validated stage. No dependency upgrades except adding the required Gateway SDK and any narrowly justified parser dependency.