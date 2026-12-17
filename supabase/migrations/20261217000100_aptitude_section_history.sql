BEGIN;

CREATE OR REPLACE FUNCTION public.get_my_aptitude_section_summaries()
RETURNS TABLE (
  attempt_id uuid,
  category text,
  section_score integer,
  section_total integer
)
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = ''
AS $$
  SELECT
    attempt.id,
    question.category,
    count(*) FILTER (
      WHERE attempt.selected_answers -> question.id::text = to_jsonb(question.answer_index)
    )::integer,
    count(*)::integer
  FROM public.aptitude_attempts AS attempt
  CROSS JOIN LATERAL unnest(attempt.question_ids) AS selected(question_id)
  JOIN public.aptitude_questions AS question ON question.id = selected.question_id
  WHERE attempt.user_id = auth.uid()
    AND attempt.status = 'submitted'
  GROUP BY attempt.id, question.category
  ORDER BY attempt.id, question.category;
$$;

REVOKE ALL ON FUNCTION public.get_my_aptitude_section_summaries() FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.get_my_aptitude_section_summaries() TO authenticated;

COMMIT;
