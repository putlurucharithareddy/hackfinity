BEGIN;

CREATE TABLE public.sectors (
  slug text PRIMARY KEY CHECK (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  name text NOT NULL UNIQUE,
  description text NOT NULL DEFAULT '',
  icon text NOT NULL DEFAULT 'sparkles',
  position integer NOT NULL UNIQUE CHECK (position >= 0)
);

CREATE TABLE public.profiles (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  role text NOT NULL DEFAULT 'student' CHECK (role IN ('student', 'organizer', 'super_admin')),
  organizer_status text CHECK (organizer_status IN ('pending', 'approved', 'rejected')),
  full_name text NOT NULL DEFAULT '' CHECK (char_length(full_name) <= 120),
  mobile text CHECK (mobile IS NULL OR char_length(mobile) <= 20),
  college text CHECK (college IS NULL OR char_length(college) <= 160),
  course text CHECK (course IS NULL OR char_length(course) <= 120),
  year text CHECK (year IS NULL OR char_length(year) <= 20),
  team_name text CHECK (team_name IS NULL OR char_length(team_name) <= 80),
  organization text CHECK (organization IS NULL OR char_length(organization) <= 160),
  description text CHECK (description IS NULL OR char_length(description) <= 1000),
  created_at timestamptz NOT NULL DEFAULT now(),
  CHECK ((role = 'organizer' AND organizer_status IS NOT NULL) OR (role <> 'organizer' AND organizer_status IS NULL))
);

CREATE TABLE public.problem_statements (
  code text PRIMARY KEY CHECK (code ~ '^PS-[A-Z0-9-]{2,20}$'),
  sector_slug text NOT NULL REFERENCES public.sectors(slug) ON DELETE RESTRICT,
  title text NOT NULL CHECK (char_length(title) BETWEEN 3 AND 200),
  description text NOT NULL,
  objectives text,
  expected_solution text,
  key_features text[] NOT NULL DEFAULT '{}',
  required_skills text[] NOT NULL DEFAULT '{}',
  suggested_technologies text[] NOT NULL DEFAULT '{}',
  difficulty text NOT NULL CHECK (difficulty IN ('Beginner', 'Intermediate', 'Advanced')),
  expected_outcome text,
  deliverables text[] NOT NULL DEFAULT '{}',
  submission_guidelines text,
  is_published boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE public.events (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  organizer_id uuid NOT NULL REFERENCES public.profiles(id) ON DELETE RESTRICT,
  slug text NOT NULL UNIQUE CHECK (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  title text NOT NULL CHECK (char_length(title) BETWEEN 3 AND 160),
  organizer_name text NOT NULL CHECK (char_length(organizer_name) BETWEEN 1 AND 160),
  sector_slug text REFERENCES public.sectors(slug) ON DELETE SET NULL,
  event_type text NOT NULL CHECK (event_type IN ('Hackathon', 'Competition', 'Challenge', 'Workshop', 'Quiz', 'Opportunity', 'Technical Event')),
  mode text NOT NULL CHECK (mode IN ('Online', 'Offline', 'Hybrid')),
  difficulty text NOT NULL CHECK (difficulty IN ('Beginner', 'Intermediate', 'Advanced')),
  banner_url text CHECK (banner_url IS NULL OR banner_url ~ '^https://'),
  description text NOT NULL CHECK (char_length(description) BETWEEN 1 AND 5000),
  eligibility text CHECK (eligibility IS NULL OR char_length(eligibility) <= 1000),
  team_size_max smallint NOT NULL CHECK (team_size_max BETWEEN 1 AND 10),
  prize_pool text CHECK (prize_pool IS NULL OR char_length(prize_pool) <= 120),
  registration_deadline timestamptz NOT NULL,
  event_date timestamptz NOT NULL,
  status text NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'published', 'rejected')),
  created_at timestamptz NOT NULL DEFAULT now(),
  CHECK (registration_deadline < event_date)
);

CREATE INDEX events_public_date_idx ON public.events (event_date) WHERE status = 'published';
CREATE INDEX events_organizer_recent_idx ON public.events (organizer_id, created_at DESC);

CREATE TABLE public.registrations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  event_id uuid NOT NULL REFERENCES public.events(id) ON DELETE CASCADE,
  problem_statement_code text REFERENCES public.problem_statements(code) ON DELETE SET NULL,
  full_name text NOT NULL CHECK (char_length(full_name) BETWEEN 1 AND 120),
  mobile text NOT NULL CHECK (char_length(mobile) BETWEEN 10 AND 20),
  email text NOT NULL CHECK (char_length(email) <= 254),
  team_name text NOT NULL CHECK (char_length(team_name) BETWEEN 1 AND 80),
  team_leader_name text NOT NULL CHECK (char_length(team_leader_name) BETWEEN 1 AND 120),
  team_members jsonb NOT NULL DEFAULT '[]'::jsonb CHECK (jsonb_typeof(team_members) = 'array'),
  registration_status text NOT NULL DEFAULT 'registered' CHECK (registration_status = 'registered'),
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (event_id, user_id)
);

CREATE TABLE public.problem_registrations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  event_id uuid REFERENCES public.events(id) ON DELETE SET NULL,
  problem_statement_code text NOT NULL REFERENCES public.problem_statements(code) ON DELETE CASCADE,
  full_name text NOT NULL CHECK (char_length(full_name) BETWEEN 1 AND 120),
  mobile text NOT NULL CHECK (char_length(mobile) BETWEEN 10 AND 20),
  email text NOT NULL CHECK (char_length(email) <= 254),
  team_name text NOT NULL CHECK (char_length(team_name) BETWEEN 1 AND 80),
  team_leader_name text NOT NULL CHECK (char_length(team_leader_name) BETWEEN 1 AND 120),
  team_members jsonb NOT NULL DEFAULT '[]'::jsonb CHECK (jsonb_typeof(team_members) = 'array'),
  registration_status text NOT NULL DEFAULT 'registered' CHECK (registration_status = 'registered'),
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (problem_statement_code, user_id)
);

CREATE INDEX registrations_user_recent_idx ON public.registrations (user_id, created_at DESC);
CREATE INDEX problem_registrations_user_recent_idx ON public.problem_registrations (user_id, created_at DESC);

CREATE OR REPLACE FUNCTION public.is_super_admin()
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = ''
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.profiles AS p
    WHERE p.id = (SELECT auth.uid()) AND p.role = 'super_admin'
  );
$$;
REVOKE ALL ON FUNCTION public.is_super_admin() FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.is_super_admin() TO anon, authenticated;

CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_role text := CASE WHEN NEW.raw_user_meta_data ->> 'account_type' = 'organizer' THEN 'organizer' ELSE 'student' END;
BEGIN
  INSERT INTO public.profiles (
    id, role, organizer_status, full_name, mobile, college, course, year, team_name, organization, description
  ) VALUES (
    NEW.id,
    v_role,
    CASE WHEN v_role = 'organizer' THEN 'pending' ELSE NULL END,
    COALESCE(NEW.raw_user_meta_data ->> 'full_name', ''),
    NULLIF(NEW.raw_user_meta_data ->> 'mobile', ''),
    NULLIF(NEW.raw_user_meta_data ->> 'college', ''),
    NULLIF(NEW.raw_user_meta_data ->> 'course', ''),
    NULLIF(NEW.raw_user_meta_data ->> 'year', ''),
    NULLIF(NEW.raw_user_meta_data ->> 'team_name', ''),
    NULLIF(NEW.raw_user_meta_data ->> 'organization', ''),
    NULLIF(NEW.raw_user_meta_data ->> 'description', '')
  );
  RETURN NEW;
END;
$$;
REVOKE ALL ON FUNCTION public.handle_new_user() FROM PUBLIC, anon, authenticated;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

CREATE OR REPLACE FUNCTION public.set_organizer_status(target_id uuid, new_status text)
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
BEGIN
  IF NOT public.is_super_admin() THEN
    RAISE EXCEPTION 'Super admin access is required.' USING ERRCODE = '42501';
  END IF;
  IF new_status NOT IN ('approved', 'rejected') THEN
    RAISE EXCEPTION 'Choose a valid organizer status.' USING ERRCODE = '22023';
  END IF;
  UPDATE public.profiles
  SET organizer_status = new_status
  WHERE id = target_id AND role = 'organizer';
  IF NOT FOUND THEN
    RAISE EXCEPTION 'Organizer profile not found.' USING ERRCODE = 'P0002';
  END IF;
END;
$$;
REVOKE ALL ON FUNCTION public.set_organizer_status(uuid, text) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.set_organizer_status(uuid, text) TO authenticated;

CREATE OR REPLACE FUNCTION public.set_event_status(target_id uuid, new_status text)
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
BEGIN
  IF NOT public.is_super_admin() THEN
    RAISE EXCEPTION 'Super admin access is required.' USING ERRCODE = '42501';
  END IF;
  IF new_status NOT IN ('published', 'rejected') THEN
    RAISE EXCEPTION 'Choose a valid event status.' USING ERRCODE = '22023';
  END IF;
  UPDATE public.events SET status = new_status WHERE id = target_id;
  IF NOT FOUND THEN
    RAISE EXCEPTION 'Event not found.' USING ERRCODE = 'P0002';
  END IF;
END;
$$;
REVOKE ALL ON FUNCTION public.set_event_status(uuid, text) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.set_event_status(uuid, text) TO authenticated;

ALTER TABLE public.sectors ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.problem_statements ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.events ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.registrations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.problem_registrations ENABLE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE public.sectors, public.profiles, public.problem_statements, public.events, public.registrations, public.problem_registrations FROM PUBLIC, anon, authenticated;
GRANT SELECT ON TABLE public.sectors TO anon, authenticated;
GRANT SELECT ON TABLE public.profiles TO authenticated;
GRANT SELECT ON TABLE public.problem_statements TO anon, authenticated;
GRANT SELECT ON TABLE public.events TO anon, authenticated;
GRANT INSERT (organizer_id, slug, title, organizer_name, sector_slug, event_type, mode, difficulty, banner_url, description, eligibility, team_size_max, prize_pool, registration_deadline, event_date) ON TABLE public.events TO authenticated;
GRANT SELECT ON TABLE public.registrations, public.problem_registrations TO authenticated;
GRANT INSERT (user_id, event_id, problem_statement_code, full_name, mobile, email, team_name, team_leader_name, team_members, registration_status) ON TABLE public.registrations TO authenticated;
GRANT INSERT (user_id, event_id, problem_statement_code, full_name, mobile, email, team_name, team_leader_name, team_members, registration_status) ON TABLE public.problem_registrations TO authenticated;

CREATE POLICY sectors_read_all ON public.sectors FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY profiles_read_self_or_admin ON public.profiles FOR SELECT TO authenticated
  USING (id = (SELECT auth.uid()) OR public.is_super_admin());
CREATE POLICY problem_statements_read_published ON public.problem_statements FOR SELECT TO anon, authenticated
  USING (is_published OR public.is_super_admin());
CREATE POLICY events_read_published_or_owner_or_admin ON public.events FOR SELECT TO anon, authenticated
  USING (status = 'published' OR organizer_id = (SELECT auth.uid()) OR public.is_super_admin());
CREATE POLICY events_insert_approved_organizer ON public.events FOR INSERT TO authenticated
  WITH CHECK (
    organizer_id = (SELECT auth.uid())
    AND EXISTS (
      SELECT 1 FROM public.profiles AS p
      WHERE p.id = (SELECT auth.uid()) AND p.role = 'organizer' AND p.organizer_status = 'approved'
    )
    AND status = 'pending'
  );
CREATE POLICY registrations_read_self_or_admin ON public.registrations FOR SELECT TO authenticated
  USING (user_id = (SELECT auth.uid()) OR public.is_super_admin());
CREATE POLICY registrations_insert_own_student ON public.registrations FOR INSERT TO authenticated
  WITH CHECK (
    user_id = (SELECT auth.uid())
    AND registration_status = 'registered'
    AND jsonb_array_length(team_members) + 1 <= 11
    AND EXISTS (SELECT 1 FROM public.profiles AS p WHERE p.id = (SELECT auth.uid()) AND p.role = 'student')
    AND EXISTS (
      SELECT 1 FROM public.events AS e
      WHERE e.id = event_id AND e.status = 'published'
        AND e.registration_deadline > now()
        AND jsonb_array_length(team_members) + 1 <= e.team_size_max
    )
    AND (problem_statement_code IS NULL OR EXISTS (
      SELECT 1 FROM public.problem_statements AS ps
      WHERE ps.code = problem_statement_code AND ps.is_published
    ))
  );
CREATE POLICY problem_registrations_read_self_or_admin ON public.problem_registrations FOR SELECT TO authenticated
  USING (user_id = (SELECT auth.uid()) OR public.is_super_admin());
CREATE POLICY problem_registrations_insert_own_student ON public.problem_registrations FOR INSERT TO authenticated
  WITH CHECK (
    user_id = (SELECT auth.uid())
    AND registration_status = 'registered'
    AND jsonb_array_length(team_members) + 1 <= 11
    AND EXISTS (SELECT 1 FROM public.profiles AS p WHERE p.id = (SELECT auth.uid()) AND p.role = 'student')
    AND EXISTS (
      SELECT 1 FROM public.problem_statements AS ps
      WHERE ps.code = problem_statement_code AND ps.is_published
    )
    AND (event_id IS NULL OR EXISTS (
      SELECT 1 FROM public.events AS e WHERE e.id = event_id AND e.status = 'published'
    ))
  );

INSERT INTO public.sectors (slug, name, description, icon, position) VALUES
  ('ai', 'Artificial Intelligence', 'Machine learning, intelligent systems and applied AI.', 'brain', 0),
  ('ml', 'Machine Learning', 'Predictive models, data-driven systems and responsible ML.', 'line-chart', 1),
  ('gen-ai', 'Generative AI', 'Creative and productive applications powered by generative models.', 'sparkles', 2),
  ('agentic-ai', 'Agentic AI', 'Autonomous and tool-using AI systems designed for real workflows.', 'bot', 3),
  ('cybersecurity', 'Cybersecurity', 'Security engineering, privacy protection and threat defense.', 'shield', 4),
  ('computer-vision', 'Computer Vision', 'Image and video understanding for practical applications.', 'scan-eye', 5),
  ('nlp', 'Natural Language Processing', 'Language technology for communication, analysis and accessibility.', 'message-square', 6),
  ('iot', 'Internet of Things', 'Connected devices, sensors and real-time systems.', 'radio', 7),
  ('robotics', 'Robotics and Automation', 'Robotic systems, process automation and intelligent control.', 'cog', 8),
  ('fintech', 'Fintech', 'Financial technology, digital payments and accessible finance.', 'wallet', 9),
  ('healthtech', 'Healthtech', 'Technology that supports health, care delivery and wellbeing.', 'heart-pulse', 10),
  ('agritech', 'Agritech', 'Technology for agriculture, food systems and sustainability.', 'sprout', 11),
  ('edtech', 'Edtech', 'Tools that improve learning, teaching and access to education.', 'graduation-cap', 12),
  ('smart-city', 'Smart Cities', 'Urban infrastructure, mobility and resilient communities.', 'building', 13),
  ('big-data', 'Big Data and Data Science', 'Large-scale data engineering, analytics and visualization.', 'database', 14),
  ('cloud-devops', 'Cloud Computing and DevOps', 'Cloud infrastructure, delivery automation and reliability.', 'cloud', 15),
  ('disaster-management', 'Disaster Management', 'Preparedness, response and recovery for resilient communities.', 'triangle-alert', 16)
ON CONFLICT (slug) DO UPDATE SET
  name = EXCLUDED.name,
  description = EXCLUDED.description,
  icon = EXCLUDED.icon,
  position = EXCLUDED.position;

COMMIT;
