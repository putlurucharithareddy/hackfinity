BEGIN;

WITH sector_content (sector_slug, domain, focus, skills, technologies) AS (
  VALUES
    ('ai', 'artificial intelligence', 'personal assistance, information analysis, and responsible decision support', ARRAY['Python', 'API design', 'data handling', 'model evaluation']::text[], ARRAY['Python', 'FastAPI', 'scikit-learn', 'PostgreSQL', 'Next.js']::text[]),
    ('ml', 'machine learning', 'building a transparent prediction workflow and evaluating it on representative data', ARRAY['Python', 'data analysis', 'feature engineering', 'model evaluation']::text[], ARRAY['Python', 'pandas', 'scikit-learn', 'FastAPI', 'PostgreSQL']::text[]),
    ('gen-ai', 'generative AI', 'creating useful drafts and media with human review, clear provenance, and safe handling of inputs', ARRAY['prompt design', 'API integration', 'content evaluation', 'UX design']::text[], ARRAY['Next.js', 'Vercel AI SDK', 'Python', 'FastAPI', 'PostgreSQL']::text[]),
    ('agentic-ai', 'agentic AI', 'coordinating bounded tasks with observable steps, explicit approval gates, and recoverable failures', ARRAY['Python or TypeScript', 'workflow design', 'tool integration', 'testing']::text[], ARRAY['TypeScript', 'Next.js', 'Vercel AI SDK', 'PostgreSQL', 'Workflow SDK']::text[]),
    ('cybersecurity', 'cybersecurity', 'detecting and explaining risks using authorized, synthetic, or consented data without acting on real targets', ARRAY['Python', 'secure software design', 'log analysis', 'threat modeling']::text[], ARRAY['Python', 'FastAPI', 'scikit-learn', 'PostgreSQL', 'Next.js']::text[]),
    ('computer-vision', 'computer vision', 'processing images with measurable confidence, privacy-aware handling, and human verification where needed', ARRAY['Python', 'image processing', 'model evaluation', 'data labeling']::text[], ARRAY['Python', 'OpenCV', 'PyTorch', 'FastAPI', 'PostgreSQL']::text[]),
    ('nlp', 'natural language processing', 'understanding language across varied inputs and communicating uncertainty in accessible ways', ARRAY['Python', 'NLP', 'language evaluation', 'API design']::text[], ARRAY['Python', 'Hugging Face', 'FastAPI', 'PostgreSQL', 'Next.js']::text[]),
    ('iot', 'Internet of Things', 'collecting device telemetry, showing system health, and responding safely to missing or unusual readings', ARRAY['embedded systems', 'sensor integration', 'networking', 'dashboard development']::text[], ARRAY['ESP32', 'MQTT', 'Python', 'FastAPI', 'PostgreSQL']::text[]),
    ('robotics', 'robotics and automation', 'planning and demonstrating safe, repeatable automation in simulation or a controlled environment', ARRAY['Python or C++', 'robotics fundamentals', 'sensors and actuators', 'simulation']::text[], ARRAY['ROS 2', 'Python', 'C++', 'Gazebo', 'OpenCV']::text[]),
    ('fintech', 'financial technology', 'supporting informed decisions while protecting financial data and avoiding unreviewed high-impact decisions', ARRAY['Python', 'data analysis', 'security fundamentals', 'financial literacy']::text[], ARRAY['Python', 'FastAPI', 'scikit-learn', 'PostgreSQL', 'Next.js']::text[]),
    ('healthtech', 'health technology', 'organizing health information with privacy safeguards and clear clinician or user review', ARRAY['Python', 'data privacy', 'health informatics', 'accessible UX']::text[], ARRAY['Python', 'FastAPI', 'PostgreSQL', 'Next.js', 'scikit-learn']::text[]),
    ('agritech', 'agricultural technology', 'combining field observations and contextual data into practical, explainable support for growers', ARRAY['Python', 'data analysis', 'agronomy fundamentals', 'geospatial or sensor data']::text[], ARRAY['Python', 'pandas', 'scikit-learn', 'FastAPI', 'PostgreSQL']::text[]),
    ('edtech', 'education technology', 'supporting personalized learning while keeping learners in control and making progress understandable', ARRAY['TypeScript', 'learning design', 'data analysis', 'accessible UX']::text[], ARRAY['Next.js', 'TypeScript', 'PostgreSQL', 'Python', 'scikit-learn']::text[]),
    ('smart-city', 'smart cities', 'turning operational data into accessible information for residents and accountable city teams', ARRAY['data analysis', 'API design', 'geospatial fundamentals', 'accessible UX']::text[], ARRAY['Python', 'PostgreSQL', 'PostGIS', 'FastAPI', 'Next.js']::text[]),
    ('big-data', 'big data and data science', 'processing appropriately scoped datasets, communicating trends, and documenting data quality and limits', ARRAY['Python', 'SQL', 'statistics', 'data visualization']::text[], ARRAY['Python', 'pandas', 'Apache Spark', 'PostgreSQL', 'Plotly']::text[]),
    ('cloud-devops', 'cloud computing and DevOps', 'making deployments and operations observable, repeatable, secure, and cost-aware', ARRAY['Linux', 'CI/CD', 'cloud fundamentals', 'monitoring']::text[], ARRAY['Docker', 'GitHub Actions', 'Terraform', 'Next.js', 'PostgreSQL']::text[]),
    ('disaster-management', 'disaster management', 'helping communities and responders interpret timely information while preserving human verification and fallback procedures', ARRAY['Python', 'data analysis', 'mapping fundamentals', 'reliable communication']::text[], ARRAY['Python', 'FastAPI', 'PostgreSQL', 'PostGIS', 'Next.js']::text[])
)
UPDATE public.problem_statements AS statement
SET
  description = format(
    'Design and build %s, a prototype for %s. The project should turn relevant inputs into clear, actionable outputs for its intended users. Prioritize accessibility, privacy, explainability, and graceful handling of incomplete or uncertain data. Demonstrate the concept with synthetic, public, or consented data and document its limitations.',
    statement.title,
    sector_content.focus
  ),
  objectives = format(
    'Understand the needs of the people using %s; define the inputs and success measures; implement a complete, usable workflow; evaluate it with representative test cases; and explain accuracy, limitations, privacy choices, and next steps.',
    statement.title
  ),
  expected_solution = format(
    'Deliver a responsive application for %s with a clear input flow, a focused processing or analysis layer, and results that explain what was produced and what the user should consider next. Include validation, useful empty and error states, and an auditable demonstration using safe sample data.',
    lower(statement.title)
  ),
  key_features = ARRAY[
    format('A guided workflow for the main task in %s', lower(statement.title)),
    'Input validation and clear handling of missing or uncertain information',
    format('A results view that explains the output in the context of %s', sector_content.domain),
    'Privacy-conscious settings, accessible navigation, and useful error states'
  ],
  required_skills = sector_content.skills,
  suggested_technologies = sector_content.technologies,
  expected_outcome = format(
    'A working, demonstrable prototype of %s that helps its intended users complete the core task more clearly and consistently. The team should report evaluation results honestly and identify appropriate human review and known limitations.',
    lower(statement.title)
  ),
  deliverables = ARRAY[
    'Runnable application or prototype with a concise setup guide',
    'Source code and a short architecture overview',
    'Sample dataset or test scenarios using synthetic, public, or consented information',
    'Evaluation summary, known limitations, and a brief demonstration'
  ],
  submission_guidelines = 'Submit a working demonstration, source code, setup instructions, and a short explanation of the design and evaluation. Use only synthetic, public, or properly consented data; do not include credentials, personal records, or confidential information. Describe assumptions, accessibility considerations, failure cases, and limitations. For high-impact decisions, show that outputs support rather than replace qualified human judgment.'
FROM sector_content
WHERE statement.sector_slug = sector_content.sector_slug
  AND statement.is_published = true
  AND nullif(btrim(coalesce(statement.description, '')), '') IS NULL;

COMMIT;
