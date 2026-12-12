-- Rollback for 01: restores exactly the privileges recorded in the 2026-12-09 baseline.
BEGIN;

GRANT SELECT, INSERT, UPDATE, DELETE, TRUNCATE, REFERENCES, TRIGGER, MAINTAIN ON TABLE
  public.candidate_skills, public.learning_tasks, public.matching_runs,
  public.opportunities, public.opportunity_datasets, public.skill_assessments
TO anon, authenticated;

ALTER DEFAULT PRIVILEGES FOR ROLE postgres IN SCHEMA public GRANT ALL ON TABLES TO anon;

COMMIT;
