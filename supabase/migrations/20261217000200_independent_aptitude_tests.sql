BEGIN;

ALTER TABLE public.aptitude_attempts
  ADD COLUMN IF NOT EXISTS test_type text,
  ADD COLUMN IF NOT EXISTS total_questions smallint,
  ADD COLUMN IF NOT EXISTS accuracy numeric(5, 2),
  ADD COLUMN IF NOT EXISTS time_used integer;

UPDATE public.aptitude_attempts
SET test_type = CASE WHEN category = 'combined' THEN 'full' ELSE category END,
    total_questions = question_count,
    accuracy = percentage,
    time_used = duration_seconds
WHERE test_type IS NULL OR total_questions IS NULL
   OR (status = 'submitted' AND (accuracy IS NULL OR time_used IS NULL));

ALTER TABLE public.aptitude_attempts
  ALTER COLUMN test_type SET NOT NULL,
  ALTER COLUMN total_questions SET NOT NULL,
  DROP CONSTRAINT IF EXISTS aptitude_attempts_test_type_check,
  ADD CONSTRAINT aptitude_attempts_test_type_check
    CHECK (test_type IN ('quantitative', 'logical', 'verbal', 'technical', 'full')),
  DROP CONSTRAINT IF EXISTS aptitude_attempts_total_questions_check,
  ADD CONSTRAINT aptitude_attempts_total_questions_check
    CHECK (total_questions = question_count),
  DROP CONSTRAINT IF EXISTS aptitude_attempts_accuracy_check,
  ADD CONSTRAINT aptitude_attempts_accuracy_check
    CHECK (accuracy IS NULL OR accuracy BETWEEN 0 AND 100),
  DROP CONSTRAINT IF EXISTS aptitude_attempts_time_used_check,
  ADD CONSTRAINT aptitude_attempts_time_used_check
    CHECK (time_used IS NULL OR time_used >= 0);

DROP INDEX IF EXISTS public.aptitude_attempts_one_active_per_user_idx;
CREATE UNIQUE INDEX aptitude_attempts_one_active_per_user_test_idx
  ON public.aptitude_attempts (user_id, test_type)
  WHERE status = 'in_progress';

GRANT SELECT (test_type, total_questions, accuracy, time_used)
  ON TABLE public.aptitude_attempts TO authenticated;

CREATE OR REPLACE FUNCTION public.start_aptitude_test(
  p_category text,
  p_difficulty text,
  p_question_count integer
)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_user_id uuid := auth.uid();
  v_test_type text;
  v_expected_count integer;
  v_time_limit integer;
  v_attempt public.aptitude_attempts%ROWTYPE;
  v_question_ids uuid[];
  v_questions jsonb;
BEGIN
  IF v_user_id IS NULL THEN
    RAISE EXCEPTION 'Sign in as a student to start a test.' USING ERRCODE = '28000';
  END IF;
  IF NOT EXISTS (
    SELECT 1 FROM public.profiles AS profile
    WHERE profile.id = v_user_id AND profile.role = 'student'
  ) THEN
    RAISE EXCEPTION 'A student account is required to start a test.' USING ERRCODE = '42501';
  END IF;

  IF p_category = 'combined' THEN
    v_test_type := 'full';
    v_expected_count := 100;
    v_time_limit := 5400;
  ELSIF p_category IN ('quantitative', 'logical', 'verbal', 'technical') THEN
    v_test_type := p_category;
    v_expected_count := 25;
    v_time_limit := 1500;
  ELSE
    RAISE EXCEPTION 'Select a valid aptitude test.' USING ERRCODE = '22023';
  END IF;

  IF p_difficulty IS DISTINCT FROM 'any' OR p_question_count IS DISTINCT FROM v_expected_count THEN
    RAISE EXCEPTION 'The selected test has an invalid format.' USING ERRCODE = '22023';
  END IF;

  PERFORM pg_catalog.pg_advisory_xact_lock(
    pg_catalog.hashtextextended(v_user_id::text || ':' || v_test_type, 0)
  );

  SELECT * INTO v_attempt
  FROM public.aptitude_attempts AS attempt
  WHERE attempt.user_id = v_user_id
    AND attempt.test_type = v_test_type
    AND attempt.status = 'in_progress'
  ORDER BY attempt.created_at DESC
  LIMIT 1
  FOR UPDATE;

  IF NOT FOUND THEN
    SELECT array_agg(question.id ORDER BY question.question_number)
      INTO v_question_ids
    FROM public.aptitude_questions AS question
    WHERE question.is_active
      AND (p_category = 'combined' OR question.category = p_category);

    IF COALESCE(cardinality(v_question_ids), 0) <> v_expected_count THEN
      RAISE EXCEPTION 'This aptitude test is not available yet.' USING ERRCODE = '22023';
    END IF;

    INSERT INTO public.aptitude_attempts (
      user_id, category, test_type, difficulty, question_ids, question_count,
      total_questions, time_limit_seconds, expires_at
    ) VALUES (
      v_user_id, p_category, v_test_type, 'any', v_question_ids, v_expected_count,
      v_expected_count, v_time_limit, clock_timestamp() + make_interval(secs => v_time_limit)
    )
    RETURNING * INTO v_attempt;
  END IF;

  SELECT jsonb_agg(jsonb_build_object(
    'id', question.id,
    'questionNumber', question.question_number,
    'category', question.category,
    'difficulty', question.difficulty,
    'prompt', question.prompt,
    'options', question.options
  ) ORDER BY question.question_number)
  INTO v_questions
  FROM public.aptitude_questions AS question
  WHERE question.id = ANY(v_attempt.question_ids);

  RETURN jsonb_build_object(
    'attemptId', v_attempt.id,
    'testType', v_attempt.test_type,
    'startedAt', v_attempt.started_at,
    'expiresAt', v_attempt.expires_at,
    'timeLimitSeconds', v_attempt.time_limit_seconds,
    'currentQuestionIndex', v_attempt.current_question_index,
    'answers', v_attempt.selected_answers,
    'questions', COALESCE(v_questions, '[]'::jsonb)
  );
END;
$$;

CREATE OR REPLACE FUNCTION public.get_aptitude_test_progress(p_test_type text)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_user_id uuid := auth.uid();
  v_attempt public.aptitude_attempts%ROWTYPE;
  v_questions jsonb;
BEGIN
  IF v_user_id IS NULL THEN
    RAISE EXCEPTION 'Sign in to resume your test.' USING ERRCODE = '28000';
  END IF;
  IF NOT EXISTS (
    SELECT 1 FROM public.profiles AS profile
    WHERE profile.id = v_user_id AND profile.role = 'student'
  ) THEN
    RAISE EXCEPTION 'A student account is required to resume a test.' USING ERRCODE = '42501';
  END IF;
  IF p_test_type NOT IN ('quantitative', 'logical', 'verbal', 'technical', 'full') THEN
    RAISE EXCEPTION 'Select a valid aptitude test.' USING ERRCODE = '22023';
  END IF;

  SELECT * INTO v_attempt
  FROM public.aptitude_attempts AS attempt
  WHERE attempt.user_id = v_user_id
    AND attempt.test_type = p_test_type
    AND attempt.status = 'in_progress'
  ORDER BY attempt.created_at DESC
  LIMIT 1;
  IF NOT FOUND THEN RETURN NULL; END IF;

  SELECT jsonb_agg(jsonb_build_object(
    'id', question.id,
    'questionNumber', question.question_number,
    'category', question.category,
    'difficulty', question.difficulty,
    'prompt', question.prompt,
    'options', question.options
  ) ORDER BY question.question_number)
  INTO v_questions
  FROM public.aptitude_questions AS question
  WHERE question.id = ANY(v_attempt.question_ids);

  RETURN jsonb_build_object(
    'attemptId', v_attempt.id,
    'testType', v_attempt.test_type,
    'startedAt', v_attempt.started_at,
    'expiresAt', v_attempt.expires_at,
    'timeLimitSeconds', v_attempt.time_limit_seconds,
    'currentQuestionIndex', v_attempt.current_question_index,
    'answers', v_attempt.selected_answers,
    'questions', COALESCE(v_questions, '[]'::jsonb)
  );
END;
$$;

CREATE OR REPLACE FUNCTION public.save_aptitude_progress(
  p_attempt_id uuid,
  p_answers jsonb,
  p_current_question_index integer
)
RETURNS boolean
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_user_id uuid := auth.uid();
  v_attempt public.aptitude_attempts%ROWTYPE;
BEGIN
  IF v_user_id IS NULL THEN
    RAISE EXCEPTION 'Sign in to save test progress.' USING ERRCODE = '28000';
  END IF;
  SELECT * INTO v_attempt
  FROM public.aptitude_attempts AS attempt
  WHERE attempt.id = p_attempt_id AND attempt.user_id = v_user_id
  FOR UPDATE;
  IF NOT FOUND THEN
    RAISE EXCEPTION 'This test attempt was not found.' USING ERRCODE = 'P0002';
  END IF;
  IF p_answers IS NULL OR jsonb_typeof(p_answers) <> 'object'
    OR p_current_question_index IS NULL
    OR p_current_question_index NOT BETWEEN 0 AND v_attempt.question_count - 1 THEN
    RAISE EXCEPTION 'Test progress is invalid.' USING ERRCODE = '22023';
  END IF;
  IF v_attempt.status <> 'in_progress' OR clock_timestamp() > v_attempt.expires_at THEN
    RAISE EXCEPTION 'This test is no longer accepting changes.' USING ERRCODE = '22023';
  END IF;
  IF public.aptitude_jsonb_object_count(p_answers) > v_attempt.question_count OR EXISTS (
    SELECT 1
    FROM jsonb_each(p_answers) AS answer(key, value)
    WHERE NOT (answer.key = ANY(ARRAY(SELECT question_id::text FROM unnest(v_attempt.question_ids) AS question_id)))
      OR jsonb_typeof(answer.value) <> 'number'
      OR answer.value::text !~ '^[0-3]$'
  ) THEN
    RAISE EXCEPTION 'Answers contain an invalid question or option.' USING ERRCODE = '22023';
  END IF;

  UPDATE public.aptitude_attempts
  SET selected_answers = p_answers,
      current_question_index = p_current_question_index
  WHERE id = p_attempt_id AND user_id = v_user_id AND status = 'in_progress';
  RETURN true;
END;
$$;

CREATE OR REPLACE FUNCTION public.submit_aptitude_test(p_attempt_id uuid, p_answers jsonb)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_user_id uuid := auth.uid();
  v_attempt public.aptitude_attempts%ROWTYPE;
  v_answers jsonb;
  v_now timestamptz := clock_timestamp();
  v_score integer;
  v_elapsed integer;
  v_accuracy numeric(5, 2);
  v_review jsonb;
BEGIN
  IF v_user_id IS NULL THEN
    RAISE EXCEPTION 'Sign in to submit your test.' USING ERRCODE = '28000';
  END IF;
  SELECT * INTO v_attempt
  FROM public.aptitude_attempts AS attempt
  WHERE attempt.id = p_attempt_id AND attempt.user_id = v_user_id
  FOR UPDATE;
  IF NOT FOUND THEN
    RAISE EXCEPTION 'This test attempt was not found.' USING ERRCODE = 'P0002';
  END IF;

  IF v_attempt.status = 'submitted' THEN
    v_answers := v_attempt.selected_answers;
  ELSE
    IF p_answers IS NULL OR jsonb_typeof(p_answers) <> 'object'
      OR public.aptitude_jsonb_object_count(p_answers) > v_attempt.question_count THEN
      RAISE EXCEPTION 'Test answers exceed the question count.' USING ERRCODE = '22023';
    END IF;
    v_answers := CASE
      WHEN v_now > v_attempt.expires_at + interval '5 seconds' THEN v_attempt.selected_answers
      ELSE p_answers
    END;
    IF EXISTS (
      SELECT 1
      FROM jsonb_each(v_answers) AS answer(key, value)
      WHERE NOT (answer.key = ANY(ARRAY(SELECT question_id::text FROM unnest(v_attempt.question_ids) AS question_id)))
        OR jsonb_typeof(answer.value) <> 'number'
        OR answer.value::text !~ '^[0-3]$'
    ) THEN
      RAISE EXCEPTION 'Answers contain an invalid question or option.' USING ERRCODE = '22023';
    END IF;

    v_elapsed := LEAST(
      v_attempt.time_limit_seconds,
      GREATEST(0, floor(extract(epoch FROM (LEAST(v_now, v_attempt.expires_at) - v_attempt.started_at)))::integer)
    );
    SELECT count(*) FILTER (
      WHERE v_answers ? question.id::text
        AND (v_answers ->> question.id::text)::smallint = question.answer_index
    )::integer
    INTO v_score
    FROM unnest(v_attempt.question_ids) AS selected(question_id)
    JOIN public.aptitude_questions AS question ON question.id = selected.question_id;

    v_accuracy := round((v_score::numeric * 100) / v_attempt.question_count, 2);
    UPDATE public.aptitude_attempts
    SET selected_answers = v_answers,
        score = v_score,
        percentage = v_accuracy,
        accuracy = v_accuracy,
        duration_seconds = v_elapsed,
        time_used = v_elapsed,
        status = 'submitted',
        submitted_at = v_now
    WHERE id = v_attempt.id;

    SELECT * INTO v_attempt FROM public.aptitude_attempts WHERE id = v_attempt.id;
  END IF;

  SELECT jsonb_agg(jsonb_build_object(
    'id', question.id,
    'questionNumber', question.question_number,
    'category', question.category,
    'difficulty', question.difficulty,
    'prompt', question.prompt,
    'options', question.options,
    'correctOption', question.answer_index,
    'selectedOption', CASE WHEN v_answers ? question.id::text THEN (v_answers ->> question.id::text)::integer ELSE NULL END,
    'isCorrect', COALESCE((v_answers ->> question.id::text)::smallint = question.answer_index, false),
    'explanation', question.explanation
  ) ORDER BY question.question_number)
  INTO v_review
  FROM unnest(v_attempt.question_ids) AS selected(question_id)
  JOIN public.aptitude_questions AS question ON question.id = selected.question_id;

  RETURN jsonb_build_object(
    'attemptId', v_attempt.id,
    'testType', v_attempt.test_type,
    'score', v_attempt.score,
    'total', v_attempt.total_questions,
    'percentage', v_attempt.accuracy,
    'timeTakenSeconds', v_attempt.time_used,
    'timeLimitSeconds', v_attempt.time_limit_seconds,
    'review', COALESCE(v_review, '[]'::jsonb)
  );
END;
$$;

CREATE OR REPLACE FUNCTION public.get_aptitude_test_result(p_attempt_id uuid)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_user_id uuid := auth.uid();
  v_attempt public.aptitude_attempts%ROWTYPE;
  v_review jsonb;
BEGIN
  IF v_user_id IS NULL THEN
    RAISE EXCEPTION 'Sign in to view this result.' USING ERRCODE = '28000';
  END IF;
  SELECT * INTO v_attempt
  FROM public.aptitude_attempts AS attempt
  WHERE attempt.id = p_attempt_id
    AND attempt.user_id = v_user_id
    AND attempt.status = 'submitted';
  IF NOT FOUND THEN
    RAISE EXCEPTION 'This submitted result could not be found.' USING ERRCODE = 'P0002';
  END IF;

  SELECT jsonb_agg(jsonb_build_object(
    'id', question.id,
    'questionNumber', question.question_number,
    'category', question.category,
    'difficulty', question.difficulty,
    'prompt', question.prompt,
    'options', question.options,
    'correctOption', question.answer_index,
    'selectedOption', CASE WHEN v_attempt.selected_answers ? question.id::text THEN (v_attempt.selected_answers ->> question.id::text)::integer ELSE NULL END,
    'isCorrect', COALESCE((v_attempt.selected_answers ->> question.id::text)::smallint = question.answer_index, false),
    'explanation', question.explanation
  ) ORDER BY question.question_number)
  INTO v_review
  FROM unnest(v_attempt.question_ids) AS selected(question_id)
  JOIN public.aptitude_questions AS question ON question.id = selected.question_id;

  RETURN jsonb_build_object(
    'attemptId', v_attempt.id,
    'testType', v_attempt.test_type,
    'score', v_attempt.score,
    'total', v_attempt.total_questions,
    'percentage', v_attempt.accuracy,
    'timeTakenSeconds', v_attempt.time_used,
    'timeLimitSeconds', v_attempt.time_limit_seconds,
    'review', COALESCE(v_review, '[]'::jsonb)
  );
END;
$$;

DROP FUNCTION IF EXISTS public.get_aptitude_test_progress();

REVOKE ALL ON FUNCTION public.start_aptitude_test(text, text, integer) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.start_aptitude_test(text, text, integer) TO authenticated;
REVOKE ALL ON FUNCTION public.get_aptitude_test_progress(text) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.get_aptitude_test_progress(text) TO authenticated;
REVOKE ALL ON FUNCTION public.save_aptitude_progress(uuid, jsonb, integer) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.save_aptitude_progress(uuid, jsonb, integer) TO authenticated;
REVOKE ALL ON FUNCTION public.submit_aptitude_test(uuid, jsonb) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.submit_aptitude_test(uuid, jsonb) TO authenticated;
REVOKE ALL ON FUNCTION public.get_aptitude_test_result(uuid) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.get_aptitude_test_result(uuid) TO authenticated;

COMMIT;
