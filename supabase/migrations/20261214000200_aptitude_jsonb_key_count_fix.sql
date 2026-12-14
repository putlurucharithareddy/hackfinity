BEGIN;

CREATE OR REPLACE FUNCTION public.aptitude_jsonb_object_count(p_value jsonb)
RETURNS integer
LANGUAGE sql
IMMUTABLE
SET search_path = ''
AS $$
  SELECT count(*)::integer
  FROM pg_catalog.jsonb_object_keys(COALESCE(p_value, '{}'::jsonb));
$$;

DO $$
DECLARE
  v_function regprocedure;
BEGIN
  FOR v_function IN
    SELECT p.oid::regprocedure
    FROM pg_proc p
    JOIN pg_namespace n ON n.oid = p.pronamespace
    WHERE n.nspname = 'public'
      AND p.proname IN (
        'start_aptitude_test',
        'get_aptitude_test_progress',
        'save_aptitude_progress',
        'submit_aptitude_test'
      )
      AND pg_get_functiondef(p.oid) LIKE '%jsonb_object_length(%'
  LOOP
    EXECUTE replace(
      pg_get_functiondef(v_function),
      'jsonb_object_length(',
      'public.aptitude_jsonb_object_count('
    );
  END LOOP;
END;
$$;

COMMIT;
