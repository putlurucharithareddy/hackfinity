BEGIN;

ALTER TABLE public.aptitude_attempts
  ADD COLUMN IF NOT EXISTS answered_questions smallint NOT NULL DEFAULT 0,
  ADD COLUMN IF NOT EXISTS last_updated_at timestamptz NOT NULL DEFAULT now();

UPDATE public.aptitude_attempts AS attempt
SET answered_questions = (
      SELECT count(*)::smallint
      FROM jsonb_object_keys(attempt.selected_answers)
    ),
    last_updated_at = COALESCE(attempt.submitted_at, attempt.created_at, now())
WHERE attempt.answered_questions = 0
  AND attempt.selected_answers <> '{}'::jsonb;

CREATE OR REPLACE FUNCTION public.aptitude_jsonb_object_count(p_value jsonb)
RETURNS integer
LANGUAGE sql
IMMUTABLE
SET search_path = ''
AS $$
  SELECT count(*)::integer
  FROM pg_catalog.jsonb_object_keys(COALESCE(p_value, '{}'::jsonb));
$$;

REVOKE ALL ON FUNCTION public.aptitude_jsonb_object_count(jsonb) FROM PUBLIC, anon, authenticated;

CREATE OR REPLACE FUNCTION public.sync_aptitude_attempt_progress_metadata()
RETURNS trigger
LANGUAGE plpgsql
SET search_path = ''
AS $$
BEGIN
  NEW.answered_questions := public.aptitude_jsonb_object_count(NEW.selected_answers)::smallint;
  NEW.last_updated_at := clock_timestamp();
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS aptitude_attempts_progress_metadata ON public.aptitude_attempts;
CREATE TRIGGER aptitude_attempts_progress_metadata
BEFORE UPDATE OF selected_answers, current_question_index, status ON public.aptitude_attempts
FOR EACH ROW EXECUTE FUNCTION public.sync_aptitude_attempt_progress_metadata();

DO $$
DECLARE
  v_function regprocedure;
BEGIN
  SELECT p.oid::regprocedure INTO v_function
  FROM pg_proc p
  JOIN pg_namespace n ON n.oid = p.pronamespace
  WHERE n.nspname = 'public'
    AND p.proname = 'save_aptitude_progress'
    AND pg_get_function_identity_arguments(p.oid) = 'p_attempt_id uuid, p_answers jsonb, p_current_question_index integer';

  IF v_function IS NOT NULL THEN
    EXECUTE replace(
      pg_get_functiondef(v_function),
      'jsonb_object_length(',
      'public.aptitude_jsonb_object_count('
    );
  END IF;

  SELECT p.oid::regprocedure INTO v_function
  FROM pg_proc p
  JOIN pg_namespace n ON n.oid = p.pronamespace
  WHERE n.nspname = 'public'
    AND p.proname = 'submit_aptitude_test'
    AND pg_get_function_identity_arguments(p.oid) = 'p_attempt_id uuid, p_answers jsonb';

  IF v_function IS NOT NULL THEN
    EXECUTE replace(
      pg_get_functiondef(v_function),
      'jsonb_object_length(',
      'public.aptitude_jsonb_object_count('
    );
  END IF;
END;
$$;

COMMIT;
