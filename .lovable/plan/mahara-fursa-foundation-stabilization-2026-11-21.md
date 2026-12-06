# Mahara & Fursa — Foundation Stabilization

## Scope and verified baseline

Preserve the existing stack, Arabic/RTL interface, branding, URLs, module registry, and all five business-module placeholders. No business tables, AI analysis, matching integration, database reset, or dependency upgrades are planned.

The managed migration-history inspection reports **no findings**. The existing foundation migration matches the deployed history. The blank `drizzle/schema.ts` and empty custom-migration snapshot are intentional: managed migrations are plain SQL, not generated from ORM models. The previous audit's implication that these must be populated is withdrawn. Current generated public table types match the inspected columns and role enum; confirm RPC signatures and nullability in the final comparison.

Live RLS is enabled on profiles and roles, but table-level grants are broader than the foundation SQL explicitly requests. Authentication has confirmed missing exception-safe cleanup, incomplete destination preservation, unchecked returned errors, and no password recovery.

## Ordered implementation

### 1. Establish and document the database contract
- Document that all schema changes use Lovable's managed SQL migration tool, which owns migration files, history, snapshots, application, and type refresh.
- Preserve the blank Drizzle schema and managed metadata; do not add ORM definitions or manually run generation/migration commands.
- Compare deployed tables, enum, RPC signatures, policies, triggers, and generated client types. Refresh generated types only through the managed tool if a discrepancy is found.
- Record this workflow in the existing architecture/database documentation and the project architecture rules.

**Verification:** clean managed migration-history inspection, existing SQL/history hash agreement, and explicit deployed-schema/type comparison. No migration solely to restate the existing model.

### 2. Stabilize authentication and recovery
- Introduce small app-owned, testable authentication helpers for input validation and exception-safe request handling; ensure every loading state resets on returned errors and thrown failures.
- Preserve the sanitized same-origin destination through password login, registration, email return URLs, OAuth return, and role-selection onboarding. Reject malformed/external destinations and authentication redirect loops.
- Keep managed OAuth calls and public same-origin callbacks. Confirm an established session before treating social login as successful, without editing generated integrations.
- Add forgot-password and public reset-password pages using existing layouts and controls; handle recovery sessions, invalid/expired links, password validation, and update failures.
- Make the public account affordance reflect session state. Keep one root identity listener, clear protected query state on sign-out/account changes, and report logout failures without presenting fake success.
- Inspect provider/confirmation settings using available read-only diagnostics; preserve email confirmation and current providers. Do not silently enable auto-confirm or weaken signup settings.

**Verification:** returned-error and rejected-promise tests, input/redirect tests, callback/recovery tests, and browser checks for login failure and loading reset. Test real login/persistence/logout with a safe account when available. Record external OAuth and email-link checks separately from mocks.

### 3. Consolidate and verify role restrictions
- Keep roles only in `public.user_roles`; retain `job_seeker`, `employer`, and existing administrator behavior.
- Derive app-owned cross-role access decisions from the module registry through shared typed helpers rather than maintaining conflicting lists. Remove unsafe module lookups in existing placeholder routes without implementing their features.
- Preserve the existing client-only authenticated parent gate and generated bearer middleware. Carry onboarding destinations through the existing architecture rather than adding competing auth gates/listeners.
- Keep initial role selection limited to the two public roles and reject administrator assignment from public registration.
- Test authenticated server middleware requirements and document role checks for future server operations; do not introduce unrelated private endpoints merely to test them.

**Verification:** direct URL guard tests, no-session and no-role behavior, seeker/employer/admin access matrices, refresh, role-fetch failure, and initial-role validation. Use real signed-in browser sessions for each role when safely available; retain unit tests for the shared logic.

### 4. Correct least-privilege drift and verify isolation
- Recheck live grants and function privileges immediately before any change.
- Apply only a managed migration justified by the observed mismatch: remove unnecessary anonymous table access and excess authenticated privileges, retaining owner profile select/insert/update, own-role select, and necessary privileged service access.
- Preserve existing RLS policies and the role assignment/provisioning mechanisms. Review callable function access without breaking authenticated role checks; change only confirmed unnecessary privileges.
- Verify initial-role assignment and existing triggers, including rejection of public administrator assignment and repeat assignment.
- Exercise database access as anonymous, owner, and a different authenticated user using safe isolated fixtures or rollback-only database tests. Never edit existing users' roles or data to construct tests.
- Summarize existing security scan results. No deep-scan result is currently available: request a scan from the Security tab and treat it as a separate verification gate.

**Verification:** post-migration grants/policy/function inspection; concrete owner/non-owner read and write assertions for both tables; role assignment assertions; clean migration history. Tests must leave no persistent fixture users or rows.

### 5. Validate the foundation incrementally
- Run the existing unit suite and new focused tests after each step; repair the test configuration only if required for its normal execution.
- Use the platform's automatic production build/type-check results and compiler diagnostics; do not manually run a competing app build/typecheck. Verify results correspond to the changed version, not an earlier commit.
- Check import resolution and route integrity without dependency upgrades. Complete page-specific metadata where required on existing and recovery content routes.
- Drive desktop/mobile browser checks for public navigation, login failure, recovery states, authenticated redirects, role-restricted URLs, session refresh, and logout. Confirm protected state does not reappear through browser history.

**Verification:** actual test counts/results, current automatic production build and TypeScript results, and browser-observed outcomes. If a check is unavailable or an external callback cannot be completed, mark it unverified rather than complete.

### 6. Finish documentation and implementation report
- Update `docs/ARCHITECTURE.md`, `docs/DATABASE.md`, and project rules with the approved migration, auth, permissions, server-boundary, test, and future-module conventions.
- Keep `roadmap.md` current and commit the scoped changes.
- Report modified files, applied migrations and security changes, exact executed checks and results, remaining blockers, and unverified integrations.

**Verification:** documentation matches implemented behavior and live configuration; every acceptance criterion is linked to evidence or a named blocker.

## External verification limits

- Successful Google/Lovable OAuth requires a genuine provider callback; enabled buttons, provider configuration, and mocked tests are not sufficient.
- Confirmation and recovery email delivery require an accessible mailbox/link. Safe session minting verifies signed-in application behavior, not signup email delivery or OAuth.
- Safe test-account creation may require approval. Use managed ephemeral test users or rollback-only database fixtures, not arbitrary existing accounts.
- If provider settings cannot be read, report them unverified; do not infer them from source code or documentation.
- Deep security scanning is separate from source fixes and owner-isolation tests; no claim that the app is secure will be made without suitable evidence.

## Technical boundaries

Use TanStack Start, existing generated clients, authenticated server middleware, and RLS. No new business module, no duplicated public/protected routes, no manual generated-file edits, no schema reset, no secret values in code or logs, and no invented assessment or matching data.