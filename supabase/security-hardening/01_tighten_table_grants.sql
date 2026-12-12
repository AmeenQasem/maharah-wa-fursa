-- 01 · Tighten table privileges (audit item 3)
-- Apply ONLY through Lovable Cloud's managed SQL migration workflow, after review.
-- Effect: anon (signed-out visitors) loses every privilege on the six application tables;
-- authenticated keeps SELECT/INSERT/UPDATE/DELETE (still filtered by the existing RLS
-- policies) and loses TRUNCATE/REFERENCES/TRIGGER/MAINTAIN, which RLS does not cover.
-- No code path uses these tables while signed out, and none uses TRUNCATE/REFERENCES/
-- TRIGGER/MAINTAIN, so registration and every current feature keep working.
-- profiles and user_roles already have minimal grants and are not touched.
-- Rollback: 01_tighten_table_grants.rollback.sql
BEGIN;

REVOKE ALL ON TABLE
  public.candidate_skills, public.learning_tasks, public.matching_runs,
  public.opportunities, public.opportunity_datasets, public.skill_assessments
FROM anon;

REVOKE TRUNCATE, REFERENCES, TRIGGER, MAINTAIN ON TABLE
  public.candidate_skills, public.learning_tasks, public.matching_runs,
  public.opportunities, public.opportunity_datasets, public.skill_assessments
FROM authenticated;

-- New tables created later in public must not silently inherit anon access.
ALTER DEFAULT PRIVILEGES FOR ROLE postgres IN SCHEMA public REVOKE ALL ON TABLES FROM anon;

COMMIT;
