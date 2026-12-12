# Security hardening SQL (pending — apply manually after review)

These files are **not** in `supabase/migrations/`, so nothing runs automatically.
Apply them to the live Lovable Cloud database one at a time, in order, through Lovable's
managed SQL migration workflow (paste the file into Lovable and approve the migration).

| Order | File | What it does | Users affected? | Rollback |
|---|---|---|---|---|
| 1 | `01_tighten_table_grants.sql` | Removes all table privileges from signed-out visitors (`anon`) and TRUNCATE/REFERENCES/TRIGGER/MAINTAIN from signed-in users on the six app tables | No: the app never reads these tables signed-out, and signed-in users keep SELECT/INSERT/UPDATE/DELETE under RLS | `01_…rollback.sql` |
| 2 | `02_text_length_limits.sql` | Database-side length checks matching the app's own limits (`NOT VALID`: existing rows untouched) | No: same or looser than the app's validation | `02_…rollback.sql` |
| 3 | `03_ai_usage_quota.sql` | `ai_usage` table + `consume_ai_quota()`: 10 AI skill extractions per user per UTC day | Only past 10/day; manual skill entry stays unlimited | `03_…rollback.sql` |

The app code is safe to deploy before or after the SQL: until file 3 is applied, the quota
check is skipped (`src/services/ai/quota.ts`).

## Verified before review

The rebuild baseline was replayed in an isolated PostgreSQL database with minimal Auth
stubs, then files 1–3 were applied, their rollbacks run, and the files re-applied
(35/35 checks passed), including:

- signed-out access is refused on all seven tables and on `consume_ai_quota`;
- the real user journey still works: choose role, `has_role`, save assessment (20,000-char CV),
  `replace_my_skills`, add/update skills, create/delete learning tasks;
- another user still sees none of the first user's rows;
- TRUNCATE and oversized text are refused; quota allows 10 calls, refuses the 11th, per user;
- every rollback restores the previous state.

## After applying each file, re-check on the live site

1. Register a new account, confirm the e-mail, choose a role, run the CV analysis, confirm skills,
   open opportunities and the learning path.
2. Signed-out check (publishable key only): `GET /rest/v1/candidate_skills?select=id&limit=0`
   must now return `401`/`permission denied` instead of `200`.

If anything misbehaves, run the matching rollback file the same way.
