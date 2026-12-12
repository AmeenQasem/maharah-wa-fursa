-- 03 · Per-user daily AI quota (audit item 20)
-- Each signed-in user may run AI skill extraction up to 10 times per UTC day.
-- When the limit is reached the app tells the user to add skills manually (which stays
-- unlimited), so nobody is blocked from completing their profile.
-- The app calls consume_ai_quota() before every AI request. Until this file is applied the
-- function does not exist and the app skips the check (fail-open), so the order of
-- deploying code and SQL does not matter.
-- Rollback: 03_ai_usage_quota.rollback.sql
BEGIN;

CREATE TABLE public.ai_usage (
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  feature text NOT NULL CHECK (char_length(feature) BETWEEN 1 AND 50),
  usage_date date NOT NULL DEFAULT (now() AT TIME ZONE 'utc')::date,
  calls integer NOT NULL DEFAULT 0 CHECK (calls >= 0),
  PRIMARY KEY (user_id, feature, usage_date)
);
ALTER TABLE public.ai_usage ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON TABLE public.ai_usage FROM PUBLIC, anon, authenticated;
GRANT SELECT ON TABLE public.ai_usage TO authenticated;
CREATE POLICY "Own ai usage select" ON public.ai_usage AS PERMISSIVE FOR SELECT TO authenticated
  USING (auth.uid() = user_id);

-- Atomically records one call and reports whether it is within the limit.
-- SECURITY DEFINER because users have no write grant on ai_usage; it only ever touches
-- the caller's own row (auth.uid()), and the feature/limit come from a fixed allow-list.
CREATE FUNCTION public.consume_ai_quota(_feature text)
RETURNS boolean
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  _uid uuid := auth.uid();
  _limit integer;
  _calls integer;
BEGIN
  IF _uid IS NULL THEN RAISE EXCEPTION 'not authenticated' USING ERRCODE = '42501'; END IF;
  _limit := CASE _feature WHEN 'skill_extraction' THEN 10 ELSE NULL END;
  IF _limit IS NULL THEN RAISE EXCEPTION 'unknown feature' USING ERRCODE = '22023'; END IF;

  INSERT INTO public.ai_usage AS u (user_id, feature, usage_date, calls)
  VALUES (_uid, _feature, (now() AT TIME ZONE 'utc')::date, 1)
  ON CONFLICT (user_id, feature, usage_date)
  DO UPDATE SET calls = u.calls + 1
    WHERE u.calls < _limit
  RETURNING calls INTO _calls;

  RETURN _calls IS NOT NULL;  -- NULL: row exists and is already at the limit
END;
$$;
REVOKE ALL ON FUNCTION public.consume_ai_quota(text) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.consume_ai_quota(text) TO authenticated, service_role;

COMMIT;
