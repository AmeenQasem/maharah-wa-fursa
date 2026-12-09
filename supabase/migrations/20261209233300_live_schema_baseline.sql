-- Documentation-only baseline captured from live PostgreSQL catalogs on 2026-12-09 (UTC).
-- Rebuild ONLY in an empty Lovable Cloud-compatible PostgreSQL 17+ database.
-- DO NOT apply to the existing database: these objects already exist there.
-- Prerequisites and verification notes: docs/DATABASE.md. No application data is included.
BEGIN;
SET LOCAL search_path = public, extensions;

CREATE TYPE public.app_role AS ENUM ('job_seeker', 'employer', 'admin');
CREATE TABLE public.candidate_skills (
  id uuid DEFAULT gen_random_uuid() NOT NULL,
  user_id uuid DEFAULT auth.uid() NOT NULL,
  assessment_id uuid,
  name text NOT NULL,
  canonical_name text NOT NULL,
  category text NOT NULL,
  level text DEFAULT 'unspecified'::text NOT NULL,
  evidence text NOT NULL,
  source text NOT NULL,
  created_at timestamp with time zone DEFAULT now() NOT NULL);
GRANT DELETE ON TABLE public.candidate_skills TO postgres;
GRANT INSERT ON TABLE public.candidate_skills TO postgres;
GRANT MAINTAIN ON TABLE public.candidate_skills TO postgres;
GRANT REFERENCES ON TABLE public.candidate_skills TO postgres;
GRANT SELECT ON TABLE public.candidate_skills TO postgres;
GRANT TRIGGER ON TABLE public.candidate_skills TO postgres;
GRANT TRUNCATE ON TABLE public.candidate_skills TO postgres;
GRANT UPDATE ON TABLE public.candidate_skills TO postgres;
GRANT DELETE ON TABLE public.candidate_skills TO anon;
GRANT INSERT ON TABLE public.candidate_skills TO anon;
GRANT MAINTAIN ON TABLE public.candidate_skills TO anon;
GRANT REFERENCES ON TABLE public.candidate_skills TO anon;
GRANT SELECT ON TABLE public.candidate_skills TO anon;
GRANT TRIGGER ON TABLE public.candidate_skills TO anon;
GRANT TRUNCATE ON TABLE public.candidate_skills TO anon;
GRANT UPDATE ON TABLE public.candidate_skills TO anon;
GRANT DELETE ON TABLE public.candidate_skills TO authenticated;
GRANT INSERT ON TABLE public.candidate_skills TO authenticated;
GRANT MAINTAIN ON TABLE public.candidate_skills TO authenticated;
GRANT REFERENCES ON TABLE public.candidate_skills TO authenticated;
GRANT SELECT ON TABLE public.candidate_skills TO authenticated;
GRANT TRIGGER ON TABLE public.candidate_skills TO authenticated;
GRANT TRUNCATE ON TABLE public.candidate_skills TO authenticated;
GRANT UPDATE ON TABLE public.candidate_skills TO authenticated;
GRANT DELETE ON TABLE public.candidate_skills TO service_role;
GRANT INSERT ON TABLE public.candidate_skills TO service_role;
GRANT MAINTAIN ON TABLE public.candidate_skills TO service_role;
GRANT REFERENCES ON TABLE public.candidate_skills TO service_role;
GRANT SELECT ON TABLE public.candidate_skills TO service_role;
GRANT TRIGGER ON TABLE public.candidate_skills TO service_role;
GRANT TRUNCATE ON TABLE public.candidate_skills TO service_role;
GRANT UPDATE ON TABLE public.candidate_skills TO service_role;
GRANT INSERT ON TABLE public.candidate_skills TO sandbox_exec;
GRANT SELECT ON TABLE public.candidate_skills TO sandbox_exec;
ALTER TABLE public.candidate_skills ENABLE ROW LEVEL SECURITY;
CREATE TABLE public.learning_tasks (
  id uuid DEFAULT gen_random_uuid() NOT NULL,
  user_id uuid DEFAULT auth.uid() NOT NULL,
  run_id uuid,
  skill text NOT NULL,
  canonical_skill text NOT NULL,
  priority smallint NOT NULL,
  reason text NOT NULL,
  objective text NOT NULL,
  task text NOT NULL,
  status text DEFAULT 'todo'::text NOT NULL,
  updated_at timestamp with time zone DEFAULT now() NOT NULL);
GRANT DELETE ON TABLE public.learning_tasks TO postgres;
GRANT INSERT ON TABLE public.learning_tasks TO postgres;
GRANT MAINTAIN ON TABLE public.learning_tasks TO postgres;
GRANT REFERENCES ON TABLE public.learning_tasks TO postgres;
GRANT SELECT ON TABLE public.learning_tasks TO postgres;
GRANT TRIGGER ON TABLE public.learning_tasks TO postgres;
GRANT TRUNCATE ON TABLE public.learning_tasks TO postgres;
GRANT UPDATE ON TABLE public.learning_tasks TO postgres;
GRANT DELETE ON TABLE public.learning_tasks TO anon;
GRANT INSERT ON TABLE public.learning_tasks TO anon;
GRANT MAINTAIN ON TABLE public.learning_tasks TO anon;
GRANT REFERENCES ON TABLE public.learning_tasks TO anon;
GRANT SELECT ON TABLE public.learning_tasks TO anon;
GRANT TRIGGER ON TABLE public.learning_tasks TO anon;
GRANT TRUNCATE ON TABLE public.learning_tasks TO anon;
GRANT UPDATE ON TABLE public.learning_tasks TO anon;
GRANT DELETE ON TABLE public.learning_tasks TO authenticated;
GRANT INSERT ON TABLE public.learning_tasks TO authenticated;
GRANT MAINTAIN ON TABLE public.learning_tasks TO authenticated;
GRANT REFERENCES ON TABLE public.learning_tasks TO authenticated;
GRANT SELECT ON TABLE public.learning_tasks TO authenticated;
GRANT TRIGGER ON TABLE public.learning_tasks TO authenticated;
GRANT TRUNCATE ON TABLE public.learning_tasks TO authenticated;
GRANT UPDATE ON TABLE public.learning_tasks TO authenticated;
GRANT DELETE ON TABLE public.learning_tasks TO service_role;
GRANT INSERT ON TABLE public.learning_tasks TO service_role;
GRANT MAINTAIN ON TABLE public.learning_tasks TO service_role;
GRANT REFERENCES ON TABLE public.learning_tasks TO service_role;
GRANT SELECT ON TABLE public.learning_tasks TO service_role;
GRANT TRIGGER ON TABLE public.learning_tasks TO service_role;
GRANT TRUNCATE ON TABLE public.learning_tasks TO service_role;
GRANT UPDATE ON TABLE public.learning_tasks TO service_role;
GRANT INSERT ON TABLE public.learning_tasks TO sandbox_exec;
GRANT SELECT ON TABLE public.learning_tasks TO sandbox_exec;
ALTER TABLE public.learning_tasks ENABLE ROW LEVEL SECURITY;
CREATE TABLE public.matching_runs (
  id uuid DEFAULT gen_random_uuid() NOT NULL,
  user_id uuid DEFAULT auth.uid() NOT NULL,
  dataset_id uuid NOT NULL,
  provider text NOT NULL,
  method text NOT NULL,
  skills_snapshot jsonb NOT NULL,
  results jsonb NOT NULL,
  created_at timestamp with time zone DEFAULT now() NOT NULL);
GRANT DELETE ON TABLE public.matching_runs TO postgres;
GRANT INSERT ON TABLE public.matching_runs TO postgres;
GRANT MAINTAIN ON TABLE public.matching_runs TO postgres;
GRANT REFERENCES ON TABLE public.matching_runs TO postgres;
GRANT SELECT ON TABLE public.matching_runs TO postgres;
GRANT TRIGGER ON TABLE public.matching_runs TO postgres;
GRANT TRUNCATE ON TABLE public.matching_runs TO postgres;
GRANT UPDATE ON TABLE public.matching_runs TO postgres;
GRANT DELETE ON TABLE public.matching_runs TO anon;
GRANT INSERT ON TABLE public.matching_runs TO anon;
GRANT MAINTAIN ON TABLE public.matching_runs TO anon;
GRANT REFERENCES ON TABLE public.matching_runs TO anon;
GRANT SELECT ON TABLE public.matching_runs TO anon;
GRANT TRIGGER ON TABLE public.matching_runs TO anon;
GRANT TRUNCATE ON TABLE public.matching_runs TO anon;
GRANT UPDATE ON TABLE public.matching_runs TO anon;
GRANT DELETE ON TABLE public.matching_runs TO authenticated;
GRANT INSERT ON TABLE public.matching_runs TO authenticated;
GRANT MAINTAIN ON TABLE public.matching_runs TO authenticated;
GRANT REFERENCES ON TABLE public.matching_runs TO authenticated;
GRANT SELECT ON TABLE public.matching_runs TO authenticated;
GRANT TRIGGER ON TABLE public.matching_runs TO authenticated;
GRANT TRUNCATE ON TABLE public.matching_runs TO authenticated;
GRANT UPDATE ON TABLE public.matching_runs TO authenticated;
GRANT DELETE ON TABLE public.matching_runs TO service_role;
GRANT INSERT ON TABLE public.matching_runs TO service_role;
GRANT MAINTAIN ON TABLE public.matching_runs TO service_role;
GRANT REFERENCES ON TABLE public.matching_runs TO service_role;
GRANT SELECT ON TABLE public.matching_runs TO service_role;
GRANT TRIGGER ON TABLE public.matching_runs TO service_role;
GRANT TRUNCATE ON TABLE public.matching_runs TO service_role;
GRANT UPDATE ON TABLE public.matching_runs TO service_role;
GRANT INSERT ON TABLE public.matching_runs TO sandbox_exec;
GRANT SELECT ON TABLE public.matching_runs TO sandbox_exec;
ALTER TABLE public.matching_runs ENABLE ROW LEVEL SECURITY;
CREATE TABLE public.opportunities (
  id uuid DEFAULT gen_random_uuid() NOT NULL,
  dataset_id uuid NOT NULL,
  external_id text NOT NULL,
  title text NOT NULL,
  description text NOT NULL,
  required_skills jsonb DEFAULT '[]'::jsonb NOT NULL,
  preferred_skills jsonb DEFAULT '[]'::jsonb NOT NULL,
  experience_requirements text NOT NULL,
  sector text NOT NULL,
  employment_type text NOT NULL);
GRANT DELETE ON TABLE public.opportunities TO postgres;
GRANT INSERT ON TABLE public.opportunities TO postgres;
GRANT MAINTAIN ON TABLE public.opportunities TO postgres;
GRANT REFERENCES ON TABLE public.opportunities TO postgres;
GRANT SELECT ON TABLE public.opportunities TO postgres;
GRANT TRIGGER ON TABLE public.opportunities TO postgres;
GRANT TRUNCATE ON TABLE public.opportunities TO postgres;
GRANT UPDATE ON TABLE public.opportunities TO postgres;
GRANT DELETE ON TABLE public.opportunities TO anon;
GRANT INSERT ON TABLE public.opportunities TO anon;
GRANT MAINTAIN ON TABLE public.opportunities TO anon;
GRANT REFERENCES ON TABLE public.opportunities TO anon;
GRANT SELECT ON TABLE public.opportunities TO anon;
GRANT TRIGGER ON TABLE public.opportunities TO anon;
GRANT TRUNCATE ON TABLE public.opportunities TO anon;
GRANT UPDATE ON TABLE public.opportunities TO anon;
GRANT DELETE ON TABLE public.opportunities TO authenticated;
GRANT INSERT ON TABLE public.opportunities TO authenticated;
GRANT MAINTAIN ON TABLE public.opportunities TO authenticated;
GRANT REFERENCES ON TABLE public.opportunities TO authenticated;
GRANT SELECT ON TABLE public.opportunities TO authenticated;
GRANT TRIGGER ON TABLE public.opportunities TO authenticated;
GRANT TRUNCATE ON TABLE public.opportunities TO authenticated;
GRANT UPDATE ON TABLE public.opportunities TO authenticated;
GRANT DELETE ON TABLE public.opportunities TO service_role;
GRANT INSERT ON TABLE public.opportunities TO service_role;
GRANT MAINTAIN ON TABLE public.opportunities TO service_role;
GRANT REFERENCES ON TABLE public.opportunities TO service_role;
GRANT SELECT ON TABLE public.opportunities TO service_role;
GRANT TRIGGER ON TABLE public.opportunities TO service_role;
GRANT TRUNCATE ON TABLE public.opportunities TO service_role;
GRANT UPDATE ON TABLE public.opportunities TO service_role;
GRANT INSERT ON TABLE public.opportunities TO sandbox_exec;
GRANT SELECT ON TABLE public.opportunities TO sandbox_exec;
ALTER TABLE public.opportunities ENABLE ROW LEVEL SECURITY;
CREATE TABLE public.opportunity_datasets (
  id uuid DEFAULT gen_random_uuid() NOT NULL,
  name text NOT NULL,
  source text NOT NULL,
  is_demonstration boolean DEFAULT false NOT NULL,
  is_active boolean DEFAULT false NOT NULL,
  created_by uuid DEFAULT auth.uid() NOT NULL,
  created_at timestamp with time zone DEFAULT now() NOT NULL);
GRANT DELETE ON TABLE public.opportunity_datasets TO postgres;
GRANT INSERT ON TABLE public.opportunity_datasets TO postgres;
GRANT MAINTAIN ON TABLE public.opportunity_datasets TO postgres;
GRANT REFERENCES ON TABLE public.opportunity_datasets TO postgres;
GRANT SELECT ON TABLE public.opportunity_datasets TO postgres;
GRANT TRIGGER ON TABLE public.opportunity_datasets TO postgres;
GRANT TRUNCATE ON TABLE public.opportunity_datasets TO postgres;
GRANT UPDATE ON TABLE public.opportunity_datasets TO postgres;
GRANT DELETE ON TABLE public.opportunity_datasets TO anon;
GRANT INSERT ON TABLE public.opportunity_datasets TO anon;
GRANT MAINTAIN ON TABLE public.opportunity_datasets TO anon;
GRANT REFERENCES ON TABLE public.opportunity_datasets TO anon;
GRANT SELECT ON TABLE public.opportunity_datasets TO anon;
GRANT TRIGGER ON TABLE public.opportunity_datasets TO anon;
GRANT TRUNCATE ON TABLE public.opportunity_datasets TO anon;
GRANT UPDATE ON TABLE public.opportunity_datasets TO anon;
GRANT DELETE ON TABLE public.opportunity_datasets TO authenticated;
GRANT INSERT ON TABLE public.opportunity_datasets TO authenticated;
GRANT MAINTAIN ON TABLE public.opportunity_datasets TO authenticated;
GRANT REFERENCES ON TABLE public.opportunity_datasets TO authenticated;
GRANT SELECT ON TABLE public.opportunity_datasets TO authenticated;
GRANT TRIGGER ON TABLE public.opportunity_datasets TO authenticated;
GRANT TRUNCATE ON TABLE public.opportunity_datasets TO authenticated;
GRANT UPDATE ON TABLE public.opportunity_datasets TO authenticated;
GRANT DELETE ON TABLE public.opportunity_datasets TO service_role;
GRANT INSERT ON TABLE public.opportunity_datasets TO service_role;
GRANT MAINTAIN ON TABLE public.opportunity_datasets TO service_role;
GRANT REFERENCES ON TABLE public.opportunity_datasets TO service_role;
GRANT SELECT ON TABLE public.opportunity_datasets TO service_role;
GRANT TRIGGER ON TABLE public.opportunity_datasets TO service_role;
GRANT TRUNCATE ON TABLE public.opportunity_datasets TO service_role;
GRANT UPDATE ON TABLE public.opportunity_datasets TO service_role;
GRANT INSERT ON TABLE public.opportunity_datasets TO sandbox_exec;
GRANT SELECT ON TABLE public.opportunity_datasets TO sandbox_exec;
ALTER TABLE public.opportunity_datasets ENABLE ROW LEVEL SECURITY;
CREATE TABLE public.profiles (
  id uuid NOT NULL,
  full_name text,
  avatar_url text,
  locale text DEFAULT 'ar'::text NOT NULL,
  created_at timestamp with time zone DEFAULT now() NOT NULL,
  updated_at timestamp with time zone DEFAULT now() NOT NULL);
GRANT DELETE ON TABLE public.profiles TO postgres;
GRANT INSERT ON TABLE public.profiles TO postgres;
GRANT MAINTAIN ON TABLE public.profiles TO postgres;
GRANT REFERENCES ON TABLE public.profiles TO postgres;
GRANT SELECT ON TABLE public.profiles TO postgres;
GRANT TRIGGER ON TABLE public.profiles TO postgres;
GRANT TRUNCATE ON TABLE public.profiles TO postgres;
GRANT UPDATE ON TABLE public.profiles TO postgres;
GRANT INSERT ON TABLE public.profiles TO authenticated;
GRANT SELECT ON TABLE public.profiles TO authenticated;
GRANT UPDATE ON TABLE public.profiles TO authenticated;
GRANT DELETE ON TABLE public.profiles TO service_role;
GRANT INSERT ON TABLE public.profiles TO service_role;
GRANT MAINTAIN ON TABLE public.profiles TO service_role;
GRANT REFERENCES ON TABLE public.profiles TO service_role;
GRANT SELECT ON TABLE public.profiles TO service_role;
GRANT TRIGGER ON TABLE public.profiles TO service_role;
GRANT TRUNCATE ON TABLE public.profiles TO service_role;
GRANT UPDATE ON TABLE public.profiles TO service_role;
GRANT INSERT ON TABLE public.profiles TO sandbox_exec;
GRANT SELECT ON TABLE public.profiles TO sandbox_exec;
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
CREATE TABLE public.skill_assessments (
  id uuid DEFAULT gen_random_uuid() NOT NULL,
  user_id uuid DEFAULT auth.uid() NOT NULL,
  cv_text text,
  extraction_model text,
  created_at timestamp with time zone DEFAULT now() NOT NULL);
GRANT DELETE ON TABLE public.skill_assessments TO postgres;
GRANT INSERT ON TABLE public.skill_assessments TO postgres;
GRANT MAINTAIN ON TABLE public.skill_assessments TO postgres;
GRANT REFERENCES ON TABLE public.skill_assessments TO postgres;
GRANT SELECT ON TABLE public.skill_assessments TO postgres;
GRANT TRIGGER ON TABLE public.skill_assessments TO postgres;
GRANT TRUNCATE ON TABLE public.skill_assessments TO postgres;
GRANT UPDATE ON TABLE public.skill_assessments TO postgres;
GRANT DELETE ON TABLE public.skill_assessments TO anon;
GRANT INSERT ON TABLE public.skill_assessments TO anon;
GRANT MAINTAIN ON TABLE public.skill_assessments TO anon;
GRANT REFERENCES ON TABLE public.skill_assessments TO anon;
GRANT SELECT ON TABLE public.skill_assessments TO anon;
GRANT TRIGGER ON TABLE public.skill_assessments TO anon;
GRANT TRUNCATE ON TABLE public.skill_assessments TO anon;
GRANT UPDATE ON TABLE public.skill_assessments TO anon;
GRANT DELETE ON TABLE public.skill_assessments TO authenticated;
GRANT INSERT ON TABLE public.skill_assessments TO authenticated;
GRANT MAINTAIN ON TABLE public.skill_assessments TO authenticated;
GRANT REFERENCES ON TABLE public.skill_assessments TO authenticated;
GRANT SELECT ON TABLE public.skill_assessments TO authenticated;
GRANT TRIGGER ON TABLE public.skill_assessments TO authenticated;
GRANT TRUNCATE ON TABLE public.skill_assessments TO authenticated;
GRANT UPDATE ON TABLE public.skill_assessments TO authenticated;
GRANT DELETE ON TABLE public.skill_assessments TO service_role;
GRANT INSERT ON TABLE public.skill_assessments TO service_role;
GRANT MAINTAIN ON TABLE public.skill_assessments TO service_role;
GRANT REFERENCES ON TABLE public.skill_assessments TO service_role;
GRANT SELECT ON TABLE public.skill_assessments TO service_role;
GRANT TRIGGER ON TABLE public.skill_assessments TO service_role;
GRANT TRUNCATE ON TABLE public.skill_assessments TO service_role;
GRANT UPDATE ON TABLE public.skill_assessments TO service_role;
GRANT INSERT ON TABLE public.skill_assessments TO sandbox_exec;
GRANT SELECT ON TABLE public.skill_assessments TO sandbox_exec;
ALTER TABLE public.skill_assessments ENABLE ROW LEVEL SECURITY;
CREATE TABLE public.user_roles (
  id uuid DEFAULT gen_random_uuid() NOT NULL,
  user_id uuid NOT NULL,
  role app_role NOT NULL,
  created_at timestamp with time zone DEFAULT now() NOT NULL);
GRANT DELETE ON TABLE public.user_roles TO postgres;
GRANT INSERT ON TABLE public.user_roles TO postgres;
GRANT MAINTAIN ON TABLE public.user_roles TO postgres;
GRANT REFERENCES ON TABLE public.user_roles TO postgres;
GRANT SELECT ON TABLE public.user_roles TO postgres;
GRANT TRIGGER ON TABLE public.user_roles TO postgres;
GRANT TRUNCATE ON TABLE public.user_roles TO postgres;
GRANT UPDATE ON TABLE public.user_roles TO postgres;
GRANT SELECT ON TABLE public.user_roles TO authenticated;
GRANT DELETE ON TABLE public.user_roles TO service_role;
GRANT INSERT ON TABLE public.user_roles TO service_role;
GRANT MAINTAIN ON TABLE public.user_roles TO service_role;
GRANT REFERENCES ON TABLE public.user_roles TO service_role;
GRANT SELECT ON TABLE public.user_roles TO service_role;
GRANT TRIGGER ON TABLE public.user_roles TO service_role;
GRANT TRUNCATE ON TABLE public.user_roles TO service_role;
GRANT UPDATE ON TABLE public.user_roles TO service_role;
GRANT INSERT ON TABLE public.user_roles TO sandbox_exec;
GRANT SELECT ON TABLE public.user_roles TO sandbox_exec;
ALTER TABLE public.user_roles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.candidate_skills ADD CONSTRAINT candidate_skills_pkey PRIMARY KEY (id);
ALTER TABLE public.candidate_skills ADD CONSTRAINT candidate_skills_user_id_canonical_name_key UNIQUE (user_id, canonical_name);
ALTER TABLE public.learning_tasks ADD CONSTRAINT learning_tasks_pkey PRIMARY KEY (id);
ALTER TABLE public.learning_tasks ADD CONSTRAINT learning_tasks_user_id_canonical_skill_key UNIQUE (user_id, canonical_skill);
ALTER TABLE public.matching_runs ADD CONSTRAINT matching_runs_pkey PRIMARY KEY (id);
ALTER TABLE public.opportunities ADD CONSTRAINT opportunities_dataset_id_external_id_key UNIQUE (dataset_id, external_id);
ALTER TABLE public.opportunities ADD CONSTRAINT opportunities_pkey PRIMARY KEY (id);
ALTER TABLE public.opportunity_datasets ADD CONSTRAINT opportunity_datasets_pkey PRIMARY KEY (id);
ALTER TABLE public.profiles ADD CONSTRAINT profiles_pkey PRIMARY KEY (id);
ALTER TABLE public.skill_assessments ADD CONSTRAINT skill_assessments_pkey PRIMARY KEY (id);
ALTER TABLE public.user_roles ADD CONSTRAINT user_roles_pkey PRIMARY KEY (id);
ALTER TABLE public.user_roles ADD CONSTRAINT user_roles_user_id_role_key UNIQUE (user_id, role);
ALTER TABLE public.candidate_skills ADD CONSTRAINT candidate_skills_canonical_name_check CHECK (char_length(canonical_name) >= 1 AND char_length(canonical_name) <= 100);
ALTER TABLE public.candidate_skills ADD CONSTRAINT candidate_skills_category_check CHECK (category = ANY (ARRAY['technical'::text, 'professional'::text, 'language'::text, 'personal'::text, 'managerial'::text]));
ALTER TABLE public.candidate_skills ADD CONSTRAINT candidate_skills_evidence_check CHECK (char_length(evidence) >= 1 AND char_length(evidence) <= 1500);
ALTER TABLE public.candidate_skills ADD CONSTRAINT candidate_skills_level_check CHECK (level = ANY (ARRAY['beginner'::text, 'intermediate'::text, 'advanced'::text, 'unspecified'::text]));
ALTER TABLE public.candidate_skills ADD CONSTRAINT candidate_skills_name_check CHECK (char_length(name) >= 1 AND char_length(name) <= 100);
ALTER TABLE public.candidate_skills ADD CONSTRAINT candidate_skills_source_check CHECK (source = ANY (ARRAY['cv'::text, 'manual'::text, 'acquired'::text]));
ALTER TABLE public.learning_tasks ADD CONSTRAINT learning_tasks_priority_check CHECK (priority >= 1 AND priority <= 3);
ALTER TABLE public.learning_tasks ADD CONSTRAINT learning_tasks_status_check CHECK (status = ANY (ARRAY['todo'::text, 'in_progress'::text, 'done'::text]));
ALTER TABLE public.opportunities ADD CONSTRAINT opportunities_external_id_check CHECK (char_length(external_id) >= 1 AND char_length(external_id) <= 100);
ALTER TABLE public.opportunities ADD CONSTRAINT opportunities_preferred_skills_check CHECK (jsonb_typeof(preferred_skills) = 'array'::text);
ALTER TABLE public.opportunities ADD CONSTRAINT opportunities_required_skills_check CHECK (jsonb_typeof(required_skills) = 'array'::text);
ALTER TABLE public.opportunity_datasets ADD CONSTRAINT opportunity_datasets_name_check CHECK (char_length(name) >= 1 AND char_length(name) <= 200);
ALTER TABLE public.opportunity_datasets ADD CONSTRAINT opportunity_datasets_source_check CHECK (char_length(source) >= 1 AND char_length(source) <= 500);
ALTER TABLE public.skill_assessments ADD CONSTRAINT skill_assessments_cv_text_check CHECK (cv_text IS NULL OR char_length(cv_text) <= 20000);
ALTER TABLE public.candidate_skills ADD CONSTRAINT candidate_skills_assessment_id_fkey FOREIGN KEY (assessment_id) REFERENCES skill_assessments(id) ON DELETE SET NULL;
ALTER TABLE public.learning_tasks ADD CONSTRAINT learning_tasks_run_id_fkey FOREIGN KEY (run_id) REFERENCES matching_runs(id) ON DELETE SET NULL;
ALTER TABLE public.matching_runs ADD CONSTRAINT matching_runs_dataset_id_fkey FOREIGN KEY (dataset_id) REFERENCES opportunity_datasets(id);
ALTER TABLE public.opportunities ADD CONSTRAINT opportunities_dataset_id_fkey FOREIGN KEY (dataset_id) REFERENCES opportunity_datasets(id) ON DELETE CASCADE;
ALTER TABLE public.profiles ADD CONSTRAINT profiles_id_fkey FOREIGN KEY (id) REFERENCES auth.users(id) ON DELETE CASCADE;
ALTER TABLE public.user_roles ADD CONSTRAINT user_roles_user_id_fkey FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE CASCADE;
CREATE INDEX matching_runs_user_idx ON public.matching_runs USING btree (user_id, created_at);
CREATE UNIQUE INDEX opportunity_datasets_one_active ON public.opportunity_datasets USING btree (is_active) WHERE is_active;
CREATE INDEX skill_assessments_user_idx ON public.skill_assessments USING btree (user_id, created_at DESC);
CREATE OR REPLACE FUNCTION public.choose_initial_role(_role app_role)
 RETURNS void
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
BEGIN
  IF auth.uid() IS NULL THEN RAISE EXCEPTION 'not authenticated'; END IF;
  IF _role IS NULL OR _role NOT IN ('job_seeker', 'employer') THEN RAISE EXCEPTION 'role not allowed'; END IF;
  PERFORM pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended(auth.uid()::text, 0));
  IF EXISTS (SELECT 1 FROM public.user_roles WHERE user_id = auth.uid()) THEN
    RAISE EXCEPTION 'role already set';
  END IF;
  INSERT INTO public.user_roles (user_id, role) VALUES (auth.uid(), _role);
END $function$
;
REVOKE ALL ON FUNCTION public.choose_initial_role(_role app_role) FROM PUBLIC, anon, authenticated, service_role;
GRANT EXECUTE ON FUNCTION public.choose_initial_role(_role app_role) TO postgres;
GRANT EXECUTE ON FUNCTION public.choose_initial_role(_role app_role) TO authenticated;
GRANT EXECUTE ON FUNCTION public.choose_initial_role(_role app_role) TO service_role;
CREATE OR REPLACE FUNCTION public.handle_new_user()
 RETURNS trigger
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
DECLARE _type text := NEW.raw_user_meta_data->>'account_type';
BEGIN
  INSERT INTO public.profiles (id, full_name)
  VALUES (NEW.id, COALESCE(NEW.raw_user_meta_data->>'full_name', NEW.raw_user_meta_data->>'name'));
  IF _type IN ('job_seeker', 'employer') THEN
    INSERT INTO public.user_roles (user_id, role) VALUES (NEW.id, _type::public.app_role);
  END IF;
  RETURN NEW;
END $function$
;
REVOKE ALL ON FUNCTION public.handle_new_user() FROM PUBLIC, anon, authenticated, service_role;
GRANT EXECUTE ON FUNCTION public.handle_new_user() TO postgres;
GRANT EXECUTE ON FUNCTION public.handle_new_user() TO service_role;
CREATE OR REPLACE FUNCTION public.has_role(_user_id uuid, _role app_role)
 RETURNS boolean
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
  SELECT (auth.uid() = _user_id OR auth.role() = 'service_role')
    AND EXISTS (SELECT 1 FROM public.user_roles WHERE user_id = _user_id AND role = _role)
$function$
;
REVOKE ALL ON FUNCTION public.has_role(_user_id uuid, _role app_role) FROM PUBLIC, anon, authenticated, service_role;
GRANT EXECUTE ON FUNCTION public.has_role(_user_id uuid, _role app_role) TO postgres;
GRANT EXECUTE ON FUNCTION public.has_role(_user_id uuid, _role app_role) TO authenticated;
GRANT EXECUTE ON FUNCTION public.has_role(_user_id uuid, _role app_role) TO service_role;
CREATE OR REPLACE FUNCTION public.import_opportunity_dataset(_name text, _source text, _demo boolean, _rows jsonb)
 RETURNS uuid
 LANGUAGE plpgsql
 SET search_path TO 'public'
AS $function$
DECLARE _id uuid;
BEGIN
  IF NOT public.has_role(auth.uid(), 'admin') THEN RAISE EXCEPTION 'admin required'; END IF;
  UPDATE public.opportunity_datasets SET is_active = false WHERE is_active;
  INSERT INTO public.opportunity_datasets (name, source, is_demonstration, is_active) VALUES (_name, _source, _demo, true) RETURNING id INTO _id;
  INSERT INTO public.opportunities (dataset_id, external_id, title, description, required_skills, preferred_skills, experience_requirements, sector, employment_type)
  SELECT _id, r->>'opportunityId', r->>'title', r->>'description', r->'requiredSkills', r->'preferredSkills', r->>'experienceRequirements', r->>'sector', r->>'employmentType'
  FROM jsonb_array_elements(_rows) r;
  RETURN _id;
END $function$
;
REVOKE ALL ON FUNCTION public.import_opportunity_dataset(_name text, _source text, _demo boolean, _rows jsonb) FROM PUBLIC, anon, authenticated, service_role;
GRANT EXECUTE ON FUNCTION public.import_opportunity_dataset(_name text, _source text, _demo boolean, _rows jsonb) TO postgres;
GRANT EXECUTE ON FUNCTION public.import_opportunity_dataset(_name text, _source text, _demo boolean, _rows jsonb) TO authenticated;
GRANT EXECUTE ON FUNCTION public.import_opportunity_dataset(_name text, _source text, _demo boolean, _rows jsonb) TO service_role;
CREATE OR REPLACE FUNCTION public.replace_my_skills(_assessment_id uuid, _skills jsonb)
 RETURNS void
 LANGUAGE plpgsql
 SET search_path TO 'public'
AS $function$
BEGIN
  IF auth.uid() IS NULL THEN RAISE EXCEPTION 'not authenticated'; END IF;
  IF jsonb_typeof(_skills) <> 'array' OR jsonb_array_length(_skills) = 0 THEN RAISE EXCEPTION 'skills required'; END IF;
  DELETE FROM public.candidate_skills WHERE user_id = auth.uid();
  INSERT INTO public.candidate_skills (user_id, assessment_id, name, canonical_name, category, level, evidence, source)
  SELECT auth.uid(), _assessment_id, s->>'name', s->>'canonical', s->>'category', s->>'level', s->>'evidence', s->>'source'
  FROM jsonb_array_elements(_skills) s;
END $function$
;
REVOKE ALL ON FUNCTION public.replace_my_skills(_assessment_id uuid, _skills jsonb) FROM PUBLIC, anon, authenticated, service_role;
GRANT EXECUTE ON FUNCTION public.replace_my_skills(_assessment_id uuid, _skills jsonb) TO postgres;
GRANT EXECUTE ON FUNCTION public.replace_my_skills(_assessment_id uuid, _skills jsonb) TO authenticated;
GRANT EXECUTE ON FUNCTION public.replace_my_skills(_assessment_id uuid, _skills jsonb) TO service_role;
CREATE OR REPLACE FUNCTION public.touch_updated_at()
 RETURNS trigger
 LANGUAGE plpgsql
 SET search_path TO 'public'
AS $function$ BEGIN NEW.updated_at = now(); RETURN NEW; END $function$
;
REVOKE ALL ON FUNCTION public.touch_updated_at() FROM PUBLIC, anon, authenticated, service_role;
GRANT EXECUTE ON FUNCTION public.touch_updated_at() TO postgres;
GRANT EXECUTE ON FUNCTION public.touch_updated_at() TO service_role;
CREATE POLICY "Own skills delete" ON public.candidate_skills AS PERMISSIVE FOR DELETE TO authenticated USING ((auth.uid() = user_id));
CREATE POLICY "Own skills insert" ON public.candidate_skills AS PERMISSIVE FOR INSERT TO authenticated WITH CHECK ((auth.uid() = user_id));
CREATE POLICY "Own skills select" ON public.candidate_skills AS PERMISSIVE FOR SELECT TO authenticated USING ((auth.uid() = user_id));
CREATE POLICY "Own skills update" ON public.candidate_skills AS PERMISSIVE FOR UPDATE TO authenticated USING ((auth.uid() = user_id)) WITH CHECK ((auth.uid() = user_id));
CREATE POLICY "Own tasks delete" ON public.learning_tasks AS PERMISSIVE FOR DELETE TO authenticated USING ((auth.uid() = user_id));
CREATE POLICY "Own tasks insert" ON public.learning_tasks AS PERMISSIVE FOR INSERT TO authenticated WITH CHECK ((auth.uid() = user_id));
CREATE POLICY "Own tasks select" ON public.learning_tasks AS PERMISSIVE FOR SELECT TO authenticated USING ((auth.uid() = user_id));
CREATE POLICY "Own tasks update" ON public.learning_tasks AS PERMISSIVE FOR UPDATE TO authenticated USING ((auth.uid() = user_id)) WITH CHECK ((auth.uid() = user_id));
CREATE POLICY "Own runs insert" ON public.matching_runs AS PERMISSIVE FOR INSERT TO authenticated WITH CHECK ((auth.uid() = user_id));
CREATE POLICY "Own runs select" ON public.matching_runs AS PERMISSIVE FOR SELECT TO authenticated USING ((auth.uid() = user_id));
CREATE POLICY "Admins insert opportunities" ON public.opportunities AS PERMISSIVE FOR INSERT TO authenticated WITH CHECK (has_role(auth.uid(), 'admin'::app_role));
CREATE POLICY "Read active opportunities or admin" ON public.opportunities AS PERMISSIVE FOR SELECT TO authenticated USING ((has_role(auth.uid(), 'admin'::app_role) OR ((has_role(auth.uid(), 'job_seeker'::app_role) OR has_role(auth.uid(), 'employer'::app_role)) AND (EXISTS ( SELECT 1
   FROM opportunity_datasets d
  WHERE ((d.id = opportunities.dataset_id) AND d.is_active))))));
CREATE POLICY "Admins insert datasets" ON public.opportunity_datasets AS PERMISSIVE FOR INSERT TO authenticated WITH CHECK ((has_role(auth.uid(), 'admin'::app_role) AND (created_by = auth.uid())));
CREATE POLICY "Admins update datasets" ON public.opportunity_datasets AS PERMISSIVE FOR UPDATE TO authenticated USING (has_role(auth.uid(), 'admin'::app_role)) WITH CHECK (has_role(auth.uid(), 'admin'::app_role));
CREATE POLICY "Read active datasets or admin" ON public.opportunity_datasets AS PERMISSIVE FOR SELECT TO authenticated USING ((has_role(auth.uid(), 'admin'::app_role) OR (is_active AND (has_role(auth.uid(), 'job_seeker'::app_role) OR has_role(auth.uid(), 'employer'::app_role)))));
CREATE POLICY "Own profile insert" ON public.profiles AS PERMISSIVE FOR INSERT TO authenticated WITH CHECK ((auth.uid() = id));
CREATE POLICY "Own profile select" ON public.profiles AS PERMISSIVE FOR SELECT TO authenticated USING ((auth.uid() = id));
CREATE POLICY "Own profile update" ON public.profiles AS PERMISSIVE FOR UPDATE TO authenticated USING ((auth.uid() = id)) WITH CHECK ((auth.uid() = id));
CREATE POLICY "Own assessments delete" ON public.skill_assessments AS PERMISSIVE FOR DELETE TO authenticated USING ((auth.uid() = user_id));
CREATE POLICY "Own assessments insert" ON public.skill_assessments AS PERMISSIVE FOR INSERT TO authenticated WITH CHECK ((auth.uid() = user_id));
CREATE POLICY "Own assessments select" ON public.skill_assessments AS PERMISSIVE FOR SELECT TO authenticated USING ((auth.uid() = user_id));
CREATE POLICY "Own roles select" ON public.user_roles AS PERMISSIVE FOR SELECT TO authenticated USING ((auth.uid() = user_id));
CREATE TRIGGER profiles_touch BEFORE UPDATE ON profiles FOR EACH ROW EXECUTE FUNCTION touch_updated_at();

COMMIT;
