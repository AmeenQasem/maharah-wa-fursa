# Data model

## Implemented (with RLS)
| Table | Purpose | Access |
|---|---|---|
| `profiles` (id = auth user) | name, avatar, locale | owner read/update |
| `user_roles` (user_id, role) | account type / privileges | owner read; writes only via trigger or `choose_initial_role()` |

Functions: `has_role(user, role)` (security definer, use in policies), `choose_initial_role(role)`,
`handle_new_user()` trigger.

## Proposed (later stages — not created yet)
```text
skills(id, slug, name_ar, name_en, category, sector)
assessments(id, user_id, status, source[cv|self|test], created_at)
assessment_results(id, assessment_id, skill_id, level 0-5, confidence)
learning_paths(id, user_id, assessment_id, status)
learning_tasks(id, path_id, skill_id, title, type, status, due_at)
competency_evidence(id, user_id, skill_id, kind[project|task|certificate], url, storage_path, verified_by, verified_at)
employer_profiles(id, owner_id, name, sector, size, city)
opportunities(id, employer_id → employer_profiles, title, type[job|freelance|internship], work_mode, status)
opportunity_skills(opportunity_id, skill_id, min_level, weight)   -- "required skills"
matching_results(id, user_id, opportunity_id, provider, score, explanation jsonb, gaps jsonb, created_at)
applications(id, user_id, opportunity_id, status, created_at)
```
Rules: user ids are plain UUIDs (only profiles/user_roles reference auth.users); seekers own their
assessment/learning/evidence rows; employers own their opportunities; employers read candidate
data only through an explicit sharing/application relation; `matching_results` are written
server-side only (provider output, never computed in the browser).

## MVP journey tables (migration 0002)
`skill_assessments`, `candidate_skills`, `matching_runs`, `learning_tasks` — owner-only via RLS.
`opportunity_datasets`, `opportunities` — readable by signed-in users, insertable only by admins through `import_opportunity_dataset()`.
Local matching method `skill-coverage-80-20-v1`: required coverage 80%, preferred 20% (full weight to the only non-empty set); present-but-unknown levels count as present.
