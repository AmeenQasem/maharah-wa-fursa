-- Rollback for 02: drops only the constraints added by 02.
BEGIN;
ALTER TABLE public.learning_tasks
  DROP CONSTRAINT IF EXISTS learning_tasks_skill_len, DROP CONSTRAINT IF EXISTS learning_tasks_canonical_skill_len,
  DROP CONSTRAINT IF EXISTS learning_tasks_reason_len, DROP CONSTRAINT IF EXISTS learning_tasks_objective_len,
  DROP CONSTRAINT IF EXISTS learning_tasks_task_len;
ALTER TABLE public.profiles
  DROP CONSTRAINT IF EXISTS profiles_full_name_len, DROP CONSTRAINT IF EXISTS profiles_avatar_url_len,
  DROP CONSTRAINT IF EXISTS profiles_locale_len;
ALTER TABLE public.matching_runs
  DROP CONSTRAINT IF EXISTS matching_runs_provider_len, DROP CONSTRAINT IF EXISTS matching_runs_method_len,
  DROP CONSTRAINT IF EXISTS matching_runs_results_array, DROP CONSTRAINT IF EXISTS matching_runs_skills_snapshot_array;
ALTER TABLE public.skill_assessments DROP CONSTRAINT IF EXISTS skill_assessments_extraction_model_len;
ALTER TABLE public.opportunities
  DROP CONSTRAINT IF EXISTS opportunities_title_len, DROP CONSTRAINT IF EXISTS opportunities_description_len,
  DROP CONSTRAINT IF EXISTS opportunities_experience_len, DROP CONSTRAINT IF EXISTS opportunities_sector_len,
  DROP CONSTRAINT IF EXISTS opportunities_employment_type_len;
COMMIT;
