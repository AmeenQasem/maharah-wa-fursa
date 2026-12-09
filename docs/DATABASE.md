# Live database schema — Mahara & Fursa

## Versioned baseline and scope

Captured from **live PostgreSQL catalogs on 2026-12-09 (UTC)**, not inferred from generated client types or an earlier plan.

- Rebuild baseline: [`../supabase/migrations/20261209233300_live_schema_baseline.sql`](../supabase/migrations/20261209233300_live_schema_baseline.sql).
- Read-only comparison: [`../supabase/tests/schema_baseline_inventory.sql`](../supabase/tests/schema_baseline_inventory.sql).
- Includes all **8 public tables, 61 columns with defaults/nullability, 32 constraints, 15 indexes** (12 constraint-backed and 3 standalone), **1 enum, 6 functions, 22 policies, 1 trigger**, and current table/function privileges.
- All tables and functions are owned by `postgres`. All tables have RLS enabled and `FORCE ROW LEVEL SECURITY` disabled. All policies are permissive and apply only to `authenticated`.
- No public sequences, views, materialized views, foreign/partitioned tables, domains/range types, or column-level grants were found.
- This is **documentation only**: no SQL was applied to the existing Lovable Cloud database and no application behavior, data, privileges, or policies were changed. The file is a current-state baseline, not recovered historical migrations.
- Managed Auth/storage/platform schemas, roles, extensions, configuration, users, secrets, and application rows are not a database export and are not recreated by this baseline. Application-owned triggers invoking public functions were checked across schemas, including Auth.

## Rebuilding safely

1. Use an **empty application schema in a disposable Lovable Cloud-compatible PostgreSQL 17+ database**; never run this baseline against the current database or blindly include it in a pending-migration deployment there. Its objects already exist there, and plain `CREATE` statements intentionally fail on duplicates.
2. The target must already provide `auth.users(id uuid)`, `auth.uid()`, `auth.role()`, and the roles `postgres`, `anon`, `authenticated`, `service_role`, and `sandbox_exec`, with the usual platform schema access and service-role RLS bypass. `sandbox_exec` is a live infrastructure role whose existing SELECT/INSERT grants are preserved, not an application account type. Run as `postgres` with permission to create the captured objects. PostgreSQL 17 is required for the captured `MAINTAIN` grants; UUID defaults use built-in `gen_random_uuid()`. The empty target must not have default privileges that add grants beyond the baseline, particularly anon access or authenticated write/TRUNCATE grants on `profiles` or `user_roles`; the inventory check detects such differences. Provision a compatible disposable target rather than altering defaults in the existing database.
3. Apply the baseline through Lovable's managed plain-SQL migration workflow **only on that empty target**. It is transactional, sets its local search path, creates tables with grants and RLS, then keys/checks, foreign keys, standalone indexes, functions and execution privileges, policies, and the existing trigger. Function definitions and policy predicates are copied from live catalogs without optimization or rewriting.
4. Run `supabase/tests/schema_baseline_inventory.sql` as a privileged read-only catalog check; every `matches_live` result must be true. Use the same PostgreSQL major version and ordinary public-schema search path for comparable catalog formatting. The `tables` count is the number of columns; `enums` counts labels. This validates object definitions and ACLs, not identity-provider configuration or real user flows.
5. Do not import real user data as part of this schema task. Auth/email/provider configuration and any separately authorized data transfer are independent steps.

Verification: the baseline was replayed successfully in an isolated local PostgreSQL 17 database using minimal Auth prerequisites, and **all nine catalog fingerprint groups matched the live database** (columns/RLS/ownership, constraints, indexes, function definitions/ownership, policies, table grants, function grants, trigger definition/enabled state, enum labels). This is not a claim that the complete managed Auth platform was recreated.

## Table access under RLS

“Owner” means `auth.uid() = user_id`, except profiles use `auth.uid() = id`. “Denied” means no policy for that command; SQL grants alone do not grant row access. Admins have **no implicit override** on owner-only tables. Table owners and the service role can bypass RLS; see the privilege caveat below.

| Public table | Purpose | RLS | SELECT | INSERT | UPDATE | DELETE |
|---|---|---|---|---|---|---|---|
| `profiles` | Name, avatar URL, locale | Enabled | Owner | Owner | Owner; new row must remain owned | Denied |
| `user_roles` | `job_seeker`, `employer`, `admin` assignments | Enabled | Owner | Denied to clients; privileged functions can write | Denied | Denied |
| `skill_assessments` | CV text and extraction model | Enabled | Owner | Owner | Denied | Owner |
| `candidate_skills` | Current skills and evidence | Enabled | Owner | Owner | Owner; new row must remain owned | Owner |
| `matching_runs` | Matching snapshots/results and provider/method history | Enabled | Owner | Owner | Denied | Denied |
| `learning_tasks` | Skill task, priority, progress | Enabled | Owner | Owner | Owner; new row must remain owned | Owner |
| `opportunity_datasets` | Dataset source, demonstration flag, active state | Enabled | Admin: all; job seeker/employer: active only | Admin, with `created_by = auth.uid()` | Admin; both old/new rows require admin | Denied |
| `opportunities` | Dataset opportunities and required/preferred skills | Enabled | Admin: all; job seeker/employer: rows in active datasets only | Admin | Denied | Denied |

### Exact policy inventory

Policy names and predicates below correspond to the baseline. All policies use `TO authenticated`, `AS PERMISSIVE`.

| Table | Policy name | Command | USING | WITH CHECK |
|---|---|---|---|---|
| `profiles` | `Own profile select` | SELECT | `auth.uid() = id` | — |
| `profiles` | `Own profile insert` | INSERT | — | `auth.uid() = id` |
| `profiles` | `Own profile update` | UPDATE | `auth.uid() = id` | `auth.uid() = id` |
| `user_roles` | `Own roles select` | SELECT | `auth.uid() = user_id` | — |
| `skill_assessments` | `Own assessments select` | SELECT | `auth.uid() = user_id` | — |
| `skill_assessments` | `Own assessments insert` | INSERT | — | `auth.uid() = user_id` |
| `skill_assessments` | `Own assessments delete` | DELETE | `auth.uid() = user_id` | — |
| `candidate_skills` | `Own skills select` | SELECT | `auth.uid() = user_id` | — |
| `candidate_skills` | `Own skills insert` | INSERT | — | `auth.uid() = user_id` |
| `candidate_skills` | `Own skills update` | UPDATE | `auth.uid() = user_id` | `auth.uid() = user_id` |
| `candidate_skills` | `Own skills delete` | DELETE | `auth.uid() = user_id` | — |
| `matching_runs` | `Own runs select` | SELECT | `auth.uid() = user_id` | — |
| `matching_runs` | `Own runs insert` | INSERT | — | `auth.uid() = user_id` |
| `learning_tasks` | `Own tasks select` | SELECT | `auth.uid() = user_id` | — |
| `learning_tasks` | `Own tasks insert` | INSERT | — | `auth.uid() = user_id` |
| `learning_tasks` | `Own tasks update` | UPDATE | `auth.uid() = user_id` | `auth.uid() = user_id` |
| `learning_tasks` | `Own tasks delete` | DELETE | `auth.uid() = user_id` | — |
| `opportunity_datasets` | `Read active datasets or admin` | SELECT | Admin OR (active AND job seeker/employer) | — |
| `opportunity_datasets` | `Admins insert datasets` | INSERT | — | Admin AND `created_by = auth.uid()` |
| `opportunity_datasets` | `Admins update datasets` | UPDATE | Admin | Admin |
| `opportunities` | `Read active opportunities or admin` | SELECT | Admin OR (job seeker/employer AND an active dataset exists for this row) | — |
| `opportunities` | `Admins insert opportunities` | INSERT | — | Admin |

In the final five rows, Admin/job seeker/employer mean the literal `has_role(auth.uid(), '<role>'::app_role)` checks; the baseline contains the full exact expressions and subquery, including parentheses. No policy applies to `anon` or PUBLIC.

## Functions and security-definer entry points

All six functions set `search_path = public`, are owned by `postgres`, and have PUBLIC/anon execution revoked. Owner execution is retained. Explicit grants are recorded in the baseline.

| Public function signature | Security mode | Other EXECUTE grantees | Live behavior |
|---|---|---|---|
| `has_role(_user_id uuid, _role app_role) → boolean` | **SECURITY DEFINER**, STABLE SQL | `authenticated`, `service_role` | Returns whether the supplied user holds the role, only when the caller is that user or the service role. Reads protected role rows without recursive RLS. |
| `choose_initial_role(_role app_role) → void` | **SECURITY DEFINER**, PL/pgSQL | `authenticated`, `service_role` | Requires an authenticated identity; permits only job seeker/employer; serializes by caller UUID with an advisory transaction lock; rejects any existing role; inserts the caller's initial role. |
| `handle_new_user() → trigger` | **SECURITY DEFINER**, PL/pgSQL | `service_role` | Inserts a profile using signup name metadata and a non-admin role only when account metadata is job seeker/employer. **No live trigger currently attaches this function to Auth or any other table.** |
| `replace_my_skills(_assessment_id uuid, _skills jsonb) → void` | SECURITY INVOKER, PL/pgSQL | `authenticated`, `service_role` | Requires an authenticated identity and nonempty skills array; deletes/replaces the caller's skills. RLS remains applicable. |
| `import_opportunity_dataset(_name text, _source text, _demo boolean, _rows jsonb) → uuid` | SECURITY INVOKER, PL/pgSQL | `authenticated`, `service_role` | Requires `has_role(auth.uid(), 'admin')`; deactivates existing active datasets, inserts the new dataset and supplied opportunities; returns dataset UUID. RLS remains applicable. |
| `touch_updated_at() → trigger` | SECURITY INVOKER, PL/pgSQL | `service_role` | Sets `NEW.updated_at = now()`. |

### Triggers and enum

- The **only existing application trigger** is `profiles_touch`: `BEFORE UPDATE ON public.profiles FOR EACH ROW EXECUTE FUNCTION public.touch_updated_at()`. Enabled in normal/origin mode (`O`).
- There is **no signup trigger** invoking `handle_new_user()` in the current live catalogs. Its definition is preserved, but no missing trigger has been invented or added. Signup provisioning is therefore not guaranteed by this schema snapshot; investigating or restoring it would be a separate behavior-changing task.
- Enum `public.app_role`, in live order: `job_seeker`, `employer`, `admin`.

## Security observations — unchanged

1. **No application table has RLS disabled.** All eight are enabled; none forces RLS for the owner.
2. **Two SELECT policies deliberately allow access beyond owner/admin:** `Read active datasets or admin` and `Read active opportunities or admin` allow authenticated job seekers and employers to read active shared opportunity data. They do not expose other users' assessments, skills, matching runs, tasks, profiles, or roles.
3. **Existing SQL grants are broader than the RLS policies.** The six tables other than `profiles` and `user_roles` grant `anon` and `authenticated` SELECT, INSERT, UPDATE, DELETE, TRUNCATE, REFERENCES, TRIGGER, and MAINTAIN. `profiles` grants authenticated SELECT/INSERT/UPDATE only; `user_roles` grants authenticated SELECT only; neither has anon grants. All tables grant the full set to `postgres` and `service_role`, plus SELECT/INSERT to `sandbox_exec`. These live grants are preserved exactly in meaning; they were not tightened for this documentation task.
4. **RLS does not protect TRUNCATE or REFERENCES.** In particular the existing TRUNCATE grants on those six tables are broader than owner/admin row access at the SQL privilege level; foreign-key restrictions and the hosted API's exposed operations affect practical reachability. This review does not claim that anonymous callers can invoke TRUNCATE through the application's API, but a direct SQL path with those role privileges must not be assumed owner-isolated. A future least-privilege change would require separate approval/scope.
5. **Server-side-only matching is an application convention, not the exact database policy.** `Own runs insert` permits authenticated callers to insert their own matching rows; it does not require server-computed scores. Runs are append-only for ordinary authenticated DML (no UPDATE/DELETE policy), subject to the privileged/TRUNCATE caveats above.
6. The three security-definer functions are explicitly listed above; the two mutating ordinary RPC functions are invoker-mode, not security-definer. No client role-table write grant was added.

## Relationships and existing validation

Only `profiles.id` and `user_roles.user_id` reference `auth.users(id)`, both with `ON DELETE CASCADE`. Other user identifiers are plain UUIDs.

- Skills → assessment: `ON DELETE SET NULL`; learning task → matching run: `ON DELETE SET NULL`.
- Matching run → dataset: default NO ACTION; opportunity → dataset: `ON DELETE CASCADE`.
- Unique keys preserve one skill per `(user_id, canonical_name)`, one task per `(user_id, canonical_skill)`, one opportunity per `(dataset_id, external_id)`, and one row per `(user_id, role)`.
- Partial unique index `opportunity_datasets_one_active` permits only one active dataset.
- Existing length, category, level, source, priority, status, and JSON-array CHECK constraints are preserved exactly in SQL; no new validation was introduced.
- Application matching method `skill-coverage-80-20-v1`: required coverage 80%, preferred 20% (full weight to the only non-empty set); present-but-unknown levels count as present. This is application logic, not a database constraint.

## Future concepts — not live tables

The earlier proposal for a skills catalog, richer assessments/results, learning paths, competency evidence, employer profiles, employer-owned opportunities, and applications is **not** the live schema. Current opportunity rows belong to imported datasets, not employer profiles. Do not apply those earlier sketches when rebuilding this baseline.
