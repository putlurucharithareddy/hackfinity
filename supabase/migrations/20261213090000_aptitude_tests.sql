BEGIN;

CREATE TABLE public.aptitude_questions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug text NOT NULL UNIQUE,
  category text NOT NULL CHECK (category IN ('quantitative', 'logical', 'verbal', 'technical')),
  difficulty text NOT NULL CHECK (difficulty IN ('easy', 'medium', 'hard')),
  prompt text NOT NULL CHECK (char_length(prompt) BETWEEN 8 AND 1000),
  options jsonb NOT NULL CHECK (
    CASE WHEN jsonb_typeof(options) = 'array' THEN jsonb_array_length(options) = 4 ELSE false END
  ),
  answer_index smallint NOT NULL CHECK (answer_index BETWEEN 0 AND 3),
  explanation text NOT NULL CHECK (char_length(explanation) <= 1000),
  is_active boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX aptitude_questions_filter_idx
  ON public.aptitude_questions (category, difficulty)
  WHERE is_active;

ALTER TABLE public.aptitude_questions ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON TABLE public.aptitude_questions FROM PUBLIC, anon, authenticated;
GRANT SELECT (id, category, difficulty, prompt, options, explanation)
  ON TABLE public.aptitude_questions TO anon, authenticated;
CREATE POLICY aptitude_questions_read_active
  ON public.aptitude_questions FOR SELECT TO anon, authenticated
  USING (is_active);

CREATE TABLE public.aptitude_attempts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  category text NOT NULL CHECK (category IN ('quantitative', 'logical', 'verbal', 'technical', 'combined')),
  difficulty text NOT NULL CHECK (difficulty IN ('any', 'easy', 'medium', 'hard')),
  question_ids uuid[] NOT NULL CHECK (cardinality(question_ids) BETWEEN 1 AND 20),
  question_count smallint NOT NULL CHECK (question_count BETWEEN 1 AND 20),
  score smallint,
  percentage numeric(5, 2),
  duration_seconds integer,
  time_limit_seconds integer NOT NULL CHECK (time_limit_seconds BETWEEN 60 AND 1200),
  selected_answers jsonb NOT NULL DEFAULT '{}'::jsonb,
  status text NOT NULL DEFAULT 'in_progress' CHECK (status IN ('in_progress', 'submitted')),
  started_at timestamptz NOT NULL DEFAULT now(),
  expires_at timestamptz NOT NULL,
  submitted_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now(),
  CHECK (question_count = cardinality(question_ids)),
  CHECK ((score IS NULL AND percentage IS NULL AND duration_seconds IS NULL AND submitted_at IS NULL AND status = 'in_progress') OR
         (score BETWEEN 0 AND question_count AND percentage BETWEEN 0 AND 100 AND duration_seconds >= 0 AND submitted_at IS NOT NULL AND status = 'submitted')),
  CHECK (jsonb_typeof(selected_answers) = 'object')
);

CREATE INDEX aptitude_attempts_user_recent_idx
  ON public.aptitude_attempts (user_id, created_at DESC);

ALTER TABLE public.aptitude_attempts ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON TABLE public.aptitude_attempts FROM PUBLIC, anon, authenticated;
GRANT SELECT (id, user_id, category, difficulty, question_count, score, percentage, duration_seconds, time_limit_seconds, status, started_at, expires_at, submitted_at, created_at)
  ON TABLE public.aptitude_attempts TO authenticated;
CREATE POLICY aptitude_attempts_read_own
  ON public.aptitude_attempts FOR SELECT TO authenticated
  USING (auth.uid() = user_id);

INSERT INTO public.aptitude_questions (slug, category, difficulty, prompt, options, answer_index, explanation) VALUES
('quant-percent-250', 'quantitative', 'easy', 'What is 20% of 250?', '["25", "40", "50", "60"]'::jsonb, 2, '20% is one fifth, and 250 divided by 5 is 50.'),
('quant-average-3', 'quantitative', 'easy', 'What is the arithmetic mean of 12, 15, and 21?', '["15", "16", "17", "18"]'::jsonb, 1, 'The sum is 48; dividing by 3 gives 16.'),
('quant-ratio-64', 'quantitative', 'easy', 'Two quantities are in the ratio 3:5 and total 64. What is the smaller quantity?', '["18", "24", "32", "40"]'::jsonb, 1, 'There are 8 equal parts, so each part is 8 and the smaller quantity is 3 × 8 = 24.'),
('quant-speed-train', 'quantitative', 'medium', 'A 180 m train travels at 54 km/h. How many seconds does it take to pass a signal post?', '["10", "12", "15", "18"]'::jsonb, 1, '54 km/h is 15 m/s. At that speed, 180 m takes 12 seconds.'),
('quant-simple-interest', 'quantitative', 'medium', 'What simple interest accrues on $6,000 at 8% per year for 2 years?', '["$480", "$840", "$960", "$1,120"]'::jsonb, 2, 'Simple interest is principal × rate × time: 6000 × 0.08 × 2 = 960.'),
('quant-probability-coins', 'quantitative', 'medium', 'Two fair coins are tossed. What is the probability of getting exactly two heads?', '["1/2", "1/3", "1/4", "3/4"]'::jsonb, 2, 'The outcomes are HH, HT, TH, and TT; one of the four has two heads.'),
('quant-work-together', 'quantitative', 'hard', 'A can complete a job in 12 days and B in 18 days. Working together at constant rates, how long will they take?', '["6 days", "7.2 days", "8 days", "15 days"]'::jsonb, 1, 'Their combined daily rate is 1/12 + 1/18 = 5/36, so the job takes 36/5 = 7.2 days.'),
('quant-percentage-change', 'quantitative', 'hard', 'A price rises by 20% and then falls by 20%. What is the net change from the original price?', '["No change", "4% decrease", "4% increase", "2% decrease"]'::jsonb, 1, 'For an original 100, the price becomes 120 then 96, which is 4% below 100.'),
('quant-mixture', 'quantitative', 'medium', 'A 30 L solution is 40% juice. How many litres of water must be added to make it 30% juice?', '["8 L", "10 L", "12 L", "15 L"]'::jsonb, 1, 'There are 12 L of juice. For that to be 30% of the final volume, the volume must be 40 L, so add 10 L.'),
('quant-permutations', 'quantitative', 'hard', 'How many distinct arrangements can be made from the letters in LEVEL?', '["20", "30", "60", "120"]'::jsonb, 1, 'There are 5 letters with L repeated twice and E repeated twice: 5!/(2! × 2!) = 30.'),

('logic-sequence-42', 'logical', 'easy', 'What number comes next: 2, 6, 12, 20, 30, ...?', '["36", "40", "42", "44"]'::jsonb, 2, 'The differences are 4, 6, 8, and 10; the next difference is 12.'),
('logic-direction-west', 'logical', 'easy', 'A person faces north, turns right by 90°, then turns left by 180°. Which direction are they facing?', '["North", "South", "East", "West"]'::jsonb, 3, 'North to right is east; turning left 180° from east ends at west.'),
('logic-letters-v', 'logical', 'medium', 'Which letter completes the sequence: B, D, G, K, P, ...?', '["U", "V", "W", "X"]'::jsonb, 1, 'The alphabet-position increments are +2, +3, +4, +5, then +6, giving V.'),
('logic-syllogism-devices', 'logical', 'medium', 'All laptops are devices. Some devices are portable. Which conclusion must be true?', '["Some laptops are portable", "All portable things are laptops", "All laptops are devices", "No devices are laptops"]'::jsonb, 2, 'The first statement directly guarantees that all laptops are devices; the second does not establish that laptops are among the portable devices.'),
('logic-analogy-weather', 'logical', 'easy', 'Thermometer is to temperature as barometer is to what?', '["Wind speed", "Air pressure", "Humidity", "Rainfall"]'::jsonb, 1, 'A thermometer measures temperature; a barometer measures air pressure.'),
('logic-square-sequence', 'logical', 'medium', 'What number comes next: 1, 4, 9, 16, 25, ...?', '["30", "32", "36", "49"]'::jsonb, 2, 'The terms are consecutive squares: 1², 2², 3², 4², 5²; the next is 6² = 36.'),
('logic-ordering', 'logical', 'hard', 'Mira is taller than Noor. Noor is taller than Oren. Pia is shorter than Oren. Who is tallest?', '["Mira", "Noor", "Oren", "Pia"]'::jsonb, 0, 'The stated order is Mira > Noor > Oren > Pia.'),
('logic-letter-pattern-u', 'logical', 'hard', 'Which letter comes next: A, C, F, J, O, ...?', '["T", "U", "V", "W"]'::jsonb, 1, 'The alphabet-position increments are +2, +3, +4, +5, then +6, giving U.'),
('logic-clock-angle', 'logical', 'medium', 'What is the smaller angle between the clock hands at exactly 3:00?', '["0°", "45°", "90°", "180°"]'::jsonb, 2, 'At 3:00 the minute hand is at 12 and the hour hand is at 3, one quarter-turn apart.'),
('logic-odd-number', 'logical', 'hard', 'Which number does not belong: 8, 27, 64, 100, 125?', '["8", "27", "100", "125"]'::jsonb, 2, '8, 27, 64, and 125 are cubes of integers; 100 is not.'),

('verbal-meticulous', 'verbal', 'easy', 'Which word is closest in meaning to meticulous?', '["Careless", "Precise", "Hasty", "Ordinary"]'::jsonb, 1, 'Meticulous describes careful attention to detail; precise is the closest choice.'),
('verbal-scarce', 'verbal', 'easy', 'Which word is the opposite of scarce?', '["Rare", "Limited", "Abundant", "Insufficient"]'::jsonb, 2, 'Abundant means plentiful, the opposite of scarce.'),
('verbal-neither', 'verbal', 'medium', 'Choose the correct verb: Neither of the reports ___ complete.', '["are", "were", "is", "have been"]'::jsonb, 2, 'Neither is singular in this construction, so it takes is.'),
('verbal-despite', 'verbal', 'easy', 'Choose the best completion: Despite the heavy rain, the match ___ as scheduled.', '["continued", "continuing", "continue", "has continue"]'::jsonb, 0, 'The sentence needs a finite past-tense verb; continued completes it.'),
('verbal-analogy', 'verbal', 'medium', 'Seed is to plant as egg is to what?', '["Nest", "Bird", "Feather", "Shell"]'::jsonb, 1, 'A seed can develop into a plant; an egg can develop into a bird.'),
('verbal-idiom-ice', 'verbal', 'medium', 'What does the idiom break the ice mean?', '["End a friendship", "Start a relaxed conversation", "Make a difficult task harder", "Reveal a secret"]'::jsonb, 1, 'To break the ice is to ease social tension and begin conversation.'),
('verbal-each-applicant', 'verbal', 'hard', 'Choose the grammatically correct sentence.', '["Each of the applicants have submitted a résumé.", "Each of the applicants has submitted a résumé.", "Each of the applicant have submitted their résumé.", "Each applicants has submitted a résumé."]'::jsonb, 1, 'Each is singular, so it takes has; the phrase of the applicants does not change the subject.'),
('verbal-pragmatic', 'verbal', 'medium', 'A pragmatic decision is primarily based on what?', '["Practical considerations", "Personal wishes", "Tradition alone", "Speculation"]'::jsonb, 0, 'Pragmatic means practical and focused on workable results.'),
('verbal-although', 'verbal', 'hard', 'Which sentence uses although correctly?', '["Although the task was difficult, the team completed it.", "Although the task was difficult, but the team completed it.", "The team although completed it difficult.", "Although difficult the task, completed team it."]'::jsonb, 0, 'Although introduces a concessive clause and does not pair with but in the same construction.'),
('verbal-inference', 'verbal', 'hard', 'A notice says the library closes at 8 p.m. on weekdays and at 5 p.m. on Saturdays. What can be concluded for a Saturday?', '["It closes at 8 p.m.", "It closes at 5 p.m.", "It is closed all day", "Its hours are not stated"]'::jsonb, 1, 'The notice explicitly gives Saturday closing time as 5 p.m.'),

('tech-binary-search', 'technical', 'easy', 'What is the time complexity of binary search on a sorted array of n elements?', '["O(1)", "O(log n)", "O(n)", "O(n log n)"]'::jsonb, 1, 'Each comparison halves the remaining search interval, producing logarithmic time.'),
('tech-stack-lifo', 'technical', 'easy', 'Which principle describes a stack?', '["FIFO", "LIFO", "Random access only", "Priority order"]'::jsonb, 1, 'A stack is last-in, first-out.'),
('tech-tcp-handshake', 'technical', 'medium', 'Which sequence is the TCP three-way handshake?', '["SYN, ACK, FIN", "SYN, SYN-ACK, ACK", "ACK, SYN, SYN-ACK", "FIN, FIN-ACK, ACK"]'::jsonb, 1, 'A TCP connection starts with SYN, then SYN-ACK, then ACK.'),
('tech-count-null', 'technical', 'medium', 'In SQL, what does COUNT(email) count?', '["All rows, including rows where email is NULL", "Only rows where email is not NULL", "Distinct email values only", "The number of columns in the table"]'::jsonb, 1, 'COUNT(expression) counts non-NULL values; COUNT(*) counts rows.'),
('tech-http-404', 'technical', 'easy', 'What does HTTP status code 404 indicate?', '["The request succeeded", "Authentication is required", "The resource was not found", "The server is unavailable"]'::jsonb, 2, '404 Not Found means the server could not find the requested resource.'),
('tech-first-normal-form', 'technical', 'medium', 'Which property is associated with first normal form (1NF)?', '["Every table must have exactly two columns", "Each field contains an atomic value with no repeating groups", "Every column must be a foreign key", "All values must be unique across the whole database"]'::jsonb, 1, '1NF requires atomic field values and removes repeating groups.'),
('tech-alt-text', 'technical', 'easy', 'What is the primary purpose of meaningful alt text on an informative image?', '["Improve image compression", "Describe the image to users who cannot see it", "Set the image dimensions", "Load the image asynchronously"]'::jsonb, 1, 'Alt text provides a text equivalent for users of assistive technology and when an image cannot load.'),
('tech-stable-sort', 'technical', 'hard', 'What does it mean for a sorting algorithm to be stable?', '["It always runs in O(n log n)", "It uses constant extra memory", "Equal-key items keep their original relative order", "It can sort only integer values"]'::jsonb, 2, 'A stable sort preserves the original order of elements with equal keys.'),
('tech-recursion-base-case', 'technical', 'medium', 'What is the role of a base case in a recursive function?', '["It stores every recursive result permanently", "It stops recursion when a terminating condition is reached", "It converts recursion into parallel execution", "It guarantees constant-time performance"]'::jsonb, 1, 'A base case provides the stopping condition that prevents unbounded recursive calls.'),
('tech-http-method', 'technical', 'hard', 'Which HTTP method is intended to be safe and idempotent for retrieving a representation?', '["POST", "PATCH", "GET", "CONNECT"]'::jsonb, 2, 'GET is defined as a safe, idempotent method for retrieving a representation.')
ON CONFLICT (slug) DO UPDATE SET
  category = EXCLUDED.category,
  difficulty = EXCLUDED.difficulty,
  prompt = EXCLUDED.prompt,
  options = EXCLUDED.options,
  answer_index = EXCLUDED.answer_index,
  explanation = EXCLUDED.explanation,
  is_active = true;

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
  v_question_ids uuid[];
  v_questions jsonb;
  v_attempt public.aptitude_attempts%ROWTYPE;
BEGIN
  IF v_user_id IS NULL THEN
    RAISE EXCEPTION 'Sign in as a student to start a test.' USING ERRCODE = '28000';
  END IF;
  IF NOT EXISTS (SELECT 1 FROM public.profiles AS p WHERE p.id = v_user_id AND p.role = 'student') THEN
    RAISE EXCEPTION 'A student account is required to start a test.' USING ERRCODE = '42501';
  END IF;
  IF p_category NOT IN ('quantitative', 'logical', 'verbal', 'technical', 'combined') THEN
    RAISE EXCEPTION 'Choose a valid aptitude category.' USING ERRCODE = '22023';
  END IF;
  IF p_difficulty NOT IN ('any', 'easy', 'medium', 'hard') THEN
    RAISE EXCEPTION 'Choose a valid difficulty.' USING ERRCODE = '22023';
  END IF;
  IF p_question_count IS NULL OR p_question_count NOT BETWEEN 1 AND 20 THEN
    RAISE EXCEPTION 'Choose between 1 and 20 questions.' USING ERRCODE = '22023';
  END IF;

  SELECT COALESCE(array_agg(picked.id ORDER BY picked.random_order), ARRAY[]::uuid[])
    INTO v_question_ids
    FROM (
      SELECT q.id, random() AS random_order
      FROM public.aptitude_questions AS q
      WHERE q.is_active
        AND (p_category = 'combined' OR q.category = p_category)
        AND (p_difficulty = 'any' OR q.difficulty = p_difficulty)
      ORDER BY random()
      LIMIT p_question_count
    ) AS picked;

  IF cardinality(v_question_ids) <> p_question_count THEN
    RAISE EXCEPTION 'Not enough questions are available for this selection.' USING ERRCODE = '22023';
  END IF;

  INSERT INTO public.aptitude_attempts (
    user_id, category, difficulty, question_ids, question_count, time_limit_seconds, expires_at
  ) VALUES (
    v_user_id, p_category, p_difficulty, v_question_ids,
    p_question_count, p_question_count * 60, now() + make_interval(secs => p_question_count * 60)
  ) RETURNING * INTO v_attempt;

  SELECT jsonb_agg(
    jsonb_build_object(
      'id', q.id,
      'category', q.category,
      'difficulty', q.difficulty,
      'prompt', q.prompt,
      'options', q.options,
      'explanation', q.explanation
    ) ORDER BY selected.position
  ) INTO v_questions
  FROM unnest(v_question_ids) WITH ORDINALITY AS selected(question_id, position)
  JOIN public.aptitude_questions AS q ON q.id = selected.question_id;

  RETURN jsonb_build_object(
    'attemptId', v_attempt.id,
    'startedAt', v_attempt.started_at,
    'expiresAt', v_attempt.expires_at,
    'timeLimitSeconds', v_attempt.time_limit_seconds,
    'questions', COALESCE(v_questions, '[]'::jsonb)
  );
END;
$$;

CREATE OR REPLACE FUNCTION public.submit_aptitude_test(
  p_attempt_id uuid,
  p_answers jsonb
)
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
  v_percentage numeric(5, 2);
  v_review jsonb;
BEGIN
  IF v_user_id IS NULL THEN
    RAISE EXCEPTION 'Sign in as a student to submit a test.' USING ERRCODE = '28000';
  END IF;
  IF p_answers IS NULL OR jsonb_typeof(p_answers) <> 'object' THEN
    RAISE EXCEPTION 'Test answers must be an object.' USING ERRCODE = '22023';
  END IF;

  SELECT * INTO v_attempt
  FROM public.aptitude_attempts AS a
  WHERE a.id = p_attempt_id AND a.user_id = v_user_id
  FOR UPDATE;

  IF NOT FOUND THEN
    RAISE EXCEPTION 'This test attempt was not found.' USING ERRCODE = 'P0002';
  END IF;
  IF v_attempt.status <> 'in_progress' THEN
    RAISE EXCEPTION 'This test has already been submitted.' USING ERRCODE = '22023';
  END IF;

  v_answers := CASE
    WHEN v_now > v_attempt.expires_at + interval '5 seconds' THEN '{}'::jsonb
    ELSE p_answers
  END;

  IF jsonb_object_length(v_answers) > v_attempt.question_count OR EXISTS (
    SELECT 1
    FROM jsonb_each(v_answers) AS answer(key, value)
    WHERE NOT (answer.key = ANY(ARRAY(SELECT selected.question_id::text FROM unnest(v_attempt.question_ids) AS selected(question_id))))
       OR jsonb_typeof(answer.value) <> 'number'
       OR answer.value::text !~ '^[0-3]$'
  ) THEN
    RAISE EXCEPTION 'Answers contain an invalid question or option.' USING ERRCODE = '22023';
  END IF;

  SELECT count(*) FILTER (
    WHERE v_answers ? q.id::text
      AND (v_answers ->> q.id::text)::smallint = q.answer_index
  )::integer
  INTO v_score
  FROM unnest(v_attempt.question_ids) AS selected(question_id)
  JOIN public.aptitude_questions AS q ON q.id = selected.question_id;

  v_elapsed := LEAST(
    v_attempt.time_limit_seconds,
    GREATEST(0, floor(extract(epoch FROM (LEAST(v_now, v_attempt.expires_at) - v_attempt.started_at)))::integer)
  );
  v_percentage := round((v_score::numeric * 100) / v_attempt.question_count, 2);

  SELECT jsonb_agg(
    jsonb_build_object(
      'id', q.id,
      'category', q.category,
      'difficulty', q.difficulty,
      'prompt', q.prompt,
      'options', q.options,
      'correctOption', q.answer_index,
      'selectedOption', CASE WHEN v_answers ? q.id::text THEN (v_answers ->> q.id::text)::integer ELSE NULL END,
      'isCorrect', COALESCE((v_answers ->> q.id::text)::smallint = q.answer_index, false),
      'explanation', q.explanation
    ) ORDER BY selected.position
  ) INTO v_review
  FROM unnest(v_attempt.question_ids) WITH ORDINALITY AS selected(question_id, position)
  JOIN public.aptitude_questions AS q ON q.id = selected.question_id;

  UPDATE public.aptitude_attempts
  SET selected_answers = v_answers,
      score = v_score,
      percentage = v_percentage,
      duration_seconds = v_elapsed,
      status = 'submitted',
      submitted_at = v_now
  WHERE id = v_attempt.id;

  RETURN jsonb_build_object(
    'attemptId', v_attempt.id,
    'score', v_score,
    'total', v_attempt.question_count,
    'percentage', v_percentage,
    'timeTakenSeconds', v_elapsed,
    'review', COALESCE(v_review, '[]'::jsonb)
  );
END;
$$;

REVOKE ALL ON FUNCTION public.start_aptitude_test(text, text, integer) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.start_aptitude_test(text, text, integer) TO authenticated;
REVOKE ALL ON FUNCTION public.submit_aptitude_test(uuid, jsonb) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.submit_aptitude_test(uuid, jsonb) TO authenticated;

COMMIT;
