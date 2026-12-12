-- Rollback for 03. The app keeps working without these objects (it skips the quota check).
BEGIN;
DROP FUNCTION IF EXISTS public.consume_ai_quota(text);
DROP TABLE IF EXISTS public.ai_usage;
COMMIT;
