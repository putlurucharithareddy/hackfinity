BEGIN;

ALTER TABLE public.problem_statements
  ADD COLUMN IF NOT EXISTS technical_requirements text,
  ADD COLUMN IF NOT EXISTS evaluation_criteria text;

CREATE OR REPLACE FUNCTION public.can_manage_problem_statements()
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = ''
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.profiles AS p
    WHERE p.id = (SELECT auth.uid())
      AND (
        p.role = 'super_admin'
        OR (p.role = 'organizer' AND p.organizer_status = 'approved')
      )
  );
$$;
REVOKE ALL ON FUNCTION public.can_manage_problem_statements() FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.can_manage_problem_statements() TO anon, authenticated;

GRANT SELECT ON TABLE public.problem_statements TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON TABLE public.problem_statements TO authenticated;

DROP POLICY IF EXISTS problem_statements_read_published ON public.problem_statements;
CREATE POLICY problem_statements_read_published_or_manageable
  ON public.problem_statements FOR SELECT TO anon, authenticated
  USING (is_published OR public.can_manage_problem_statements());
CREATE POLICY problem_statements_insert_manageable
  ON public.problem_statements FOR INSERT TO authenticated
  WITH CHECK (public.can_manage_problem_statements());
CREATE POLICY problem_statements_update_manageable
  ON public.problem_statements FOR UPDATE TO authenticated
  USING (public.can_manage_problem_statements())
  WITH CHECK (public.can_manage_problem_statements());
CREATE POLICY problem_statements_delete_manageable
  ON public.problem_statements FOR DELETE TO authenticated
  USING (public.can_manage_problem_statements());

INSERT INTO public.problem_statements (code, sector_slug, title, description, difficulty, is_published) VALUES
  ('PS-AI-01', 'ai', 'AI-Powered Smart Personal Assistant', '', 'Beginner', true),
  ('PS-AI-02', 'ai', 'AI-Based Fake News Detection System', '', 'Beginner', true),
  ('PS-AI-03', 'ai', 'AI-Powered Smart Recruitment System', '', 'Beginner', true),
  ('PS-ML-01', 'ml', 'Student Academic Performance Prediction', '', 'Beginner', true),
  ('PS-ML-02', 'ml', 'Smart Weather and Rainfall Prediction', '', 'Beginner', true),
  ('PS-ML-03', 'ml', 'Employee Attrition Prediction System', '', 'Beginner', true),
  ('PS-GEN-01', 'gen-ai', 'AI-Based Automatic Document Generator', '', 'Beginner', true),
  ('PS-GEN-02', 'gen-ai', 'AI Image and Poster Generator', '', 'Beginner', true),
  ('PS-GEN-03', 'gen-ai', 'AI Video Content Creation Platform', '', 'Beginner', true),
  ('PS-AG-01', 'agentic-ai', 'Multi-Agent AI Office Automation System', '', 'Beginner', true),
  ('PS-AG-02', 'agentic-ai', 'AI-Based Autonomous Research Assistant', '', 'Beginner', true),
  ('PS-AG-03', 'agentic-ai', 'AI-Based Smart Project Management Agent', '', 'Beginner', true),
  ('PS-CY-01', 'cybersecurity', 'AI-Based Phishing Website Detection', '', 'Beginner', true),
  ('PS-CY-02', 'cybersecurity', 'Intelligent Network Intrusion Detection System', '', 'Beginner', true),
  ('PS-CY-03', 'cybersecurity', 'Secure Password and Data Protection Platform', '', 'Beginner', true),
  ('PS-CV-01', 'computer-vision', 'AI-Based Road Damage Detection', '', 'Beginner', true),
  ('PS-CV-02', 'computer-vision', 'Smart Attendance Using Face Recognition', '', 'Beginner', true),
  ('PS-CV-03', 'computer-vision', 'AI-Based Waste Image Classification', '', 'Beginner', true),
  ('PS-NLP-01', 'nlp', 'Multilingual Government Scheme Assistant', '', 'Beginner', true),
  ('PS-NLP-02', 'nlp', 'AI-Based Customer Feedback Sentiment Analyzer', '', 'Beginner', true),
  ('PS-NLP-03', 'nlp', 'Regional Language Speech-to-Text Assistant', '', 'Beginner', true),
  ('PS-IOT-01', 'iot', 'Smart Water Quality Monitoring System', '', 'Beginner', true),
  ('PS-IOT-02', 'iot', 'Smart Agriculture Monitoring System', '', 'Beginner', true),
  ('PS-IOT-03', 'iot', 'Smart Parking Management System', '', 'Beginner', true),
  ('PS-ROB-01', 'robotics', 'Autonomous Obstacle Avoidance Robot', '', 'Beginner', true),
  ('PS-ROB-02', 'robotics', 'Smart Warehouse Sorting Robot', '', 'Beginner', true),
  ('PS-ROB-03', 'robotics', 'Automated Waste Collection Robot', '', 'Beginner', true),
  ('PS-FT-01', 'fintech', 'UPI Fraud Detection System', '', 'Beginner', true),
  ('PS-FT-02', 'fintech', 'AI Personal Finance Manager', '', 'Beginner', true),
  ('PS-FT-03', 'fintech', 'Smart Loan Eligibility Assessment System', '', 'Beginner', true),
  ('PS-HT-01', 'healthtech', 'AI-Based Medical Report Analyzer', '', 'Beginner', true),
  ('PS-HT-02', 'healthtech', 'Smart Hospital Appointment and Queue Management', '', 'Beginner', true),
  ('PS-HT-03', 'healthtech', 'AI-Based Medicine Reminder Platform', '', 'Beginner', true),
  ('PS-AGRI-01', 'agritech', 'AI Crop Disease Detection', '', 'Beginner', true),
  ('PS-AGRI-02', 'agritech', 'Smart Crop Recommendation System', '', 'Beginner', true),
  ('PS-AGRI-03', 'agritech', 'AI-Based Agricultural Market Price Predictor', '', 'Beginner', true),
  ('PS-EDU-01', 'edtech', 'AI Personalized Learning Assistant', '', 'Beginner', true),
  ('PS-EDU-02', 'edtech', 'Smart Online Examination and Evaluation System', '', 'Beginner', true),
  ('PS-EDU-03', 'edtech', 'AI-Based Student Skill Development Platform', '', 'Beginner', true),
  ('PS-SC-01', 'smart-city', 'Smart Traffic Management System', '', 'Beginner', true),
  ('PS-SC-02', 'smart-city', 'Intelligent Public Grievance Management Platform', '', 'Beginner', true),
  ('PS-SC-03', 'smart-city', 'Smart Streetlight Energy Management', '', 'Beginner', true),
  ('PS-BD-01', 'big-data', 'Real-Time Social Media Trend Analyzer', '', 'Beginner', true),
  ('PS-BD-02', 'big-data', 'Smart Retail Sales Forecasting Platform', '', 'Beginner', true),
  ('PS-BD-03', 'big-data', 'Public Health Data Analytics System', '', 'Beginner', true),
  ('PS-CL-01', 'cloud-devops', 'Automated Cloud Deployment Platform', '', 'Beginner', true),
  ('PS-CL-02', 'cloud-devops', 'Cloud Resource Cost Optimization System', '', 'Beginner', true),
  ('PS-CL-03', 'cloud-devops', 'AI-Based Application Log Monitoring System', '', 'Beginner', true),
  ('PS-DM-01', 'disaster-management', 'AI-Based Flood Prediction and Early Warning System', '', 'Beginner', true),
  ('PS-DM-02', 'disaster-management', 'Emergency Rescue and Resource Coordination System', '', 'Beginner', true),
  ('PS-DM-03', 'disaster-management', 'AI-Based Landslide Risk Monitoring System', '', 'Beginner', true)
ON CONFLICT (code) DO NOTHING;

COMMIT;
