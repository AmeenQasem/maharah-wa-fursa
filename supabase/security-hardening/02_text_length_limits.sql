-- 02 · Database-side length limits (audit item 12)
-- Users can write to their own rows directly through the Data API, bypassing the app's
-- Zod validation. These CHECKs mirror (or are looser than) the limits the app already
-- enforces, so no legitimate request is affected.
-- NOT VALID: existing rows are NOT checked, so applying this can never fail on old data;
-- only new INSERT/UPDATE statements are checked.
-- Rollback: 02_text_length_limits.rollback.sql
BEGIN;

ALTER TABLE public.learning_tasks
  ADD CONSTRAINT learning_tasks_skill_len CHECK (char_length(skill) BETWEEN 1 AND 100) NOT VALID,
  ADD CONSTRAINT learning_tasks_canonical_skill_len CHECK (char_length(canonical_skill) BETWEEN 1 AND 100) NOT VALID,
  ADD CONSTRAINT learning_tasks_reason_len CHECK (char_length(reason) <= 2000) NOT VALID,
  ADD CONSTRAINT learning_tasks_objective_len CHECK (char_length(objective) <= 2000) NOT VALID,
  ADD CONSTRAINT learning_tasks_task_len CHECK (char_length(task) <= 2000) NOT VALID;

ALTER TABLE public.profiles
  ADD CONSTRAINT profiles_full_name_len CHECK (full_name IS NULL OR char_length(full_name) <= 200) NOT VALID,
  ADD CONSTRAINT profiles_avatar_url_len CHECK (avatar_url IS NULL OR char_length(avatar_url) <= 2048) NOT VALID,
  ADD CONSTRAINT profiles_locale_len CHECK (char_length(locale) <= 16) NOT VALID;

ALTER TABLE public.matching_runs
  ADD CONSTRAINT matching_runs_provider_len CHECK (char_length(provider) <= 100) NOT VALID,
  ADD CONSTRAINT matching_runs_method_len CHECK (char_length(method) <= 100) NOT VALID,
  ADD CONSTRAINT matching_runs_results_array CHECK (jsonb_typeof(results) = 'array') NOT VALID,
  ADD CONSTRAINT matching_runs_skills_snapshot_array CHECK (jsonb_typeof(skills_snapshot) = 'array') NOT VALID;

ALTER TABLE public.skill_assessments
  ADD CONSTRAINT skill_assessments_extraction_model_len CHECK (extraction_model IS NULL OR char_length(extraction_model) <= 100) NOT VALID;

ALTER TABLE public.opportunities
  ADD CONSTRAINT opportunities_title_len CHECK (char_length(title) BETWEEN 1 AND 250) NOT VALID,
  ADD CONSTRAINT opportunities_description_len CHECK (char_length(description) BETWEEN 1 AND 10000) NOT VALID,
  ADD CONSTRAINT opportunities_experience_len CHECK (char_length(experience_requirements) <= 2000) NOT VALID,
  ADD CONSTRAINT opportunities_sector_len CHECK (char_length(sector) <= 200) NOT VALID,
  ADD CONSTRAINT opportunities_employment_type_len CHECK (char_length(employment_type) <= 100) NOT VALID;

COMMIT;
