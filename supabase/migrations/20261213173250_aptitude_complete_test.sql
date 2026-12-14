BEGIN;

ALTER TABLE public.aptitude_questions
  ADD COLUMN IF NOT EXISTS question_number integer;

UPDATE public.aptitude_questions SET is_active = false WHERE question_number IS NULL;

CREATE UNIQUE INDEX IF NOT EXISTS aptitude_questions_question_number_uidx
  ON public.aptitude_questions (question_number) WHERE question_number IS NOT NULL;
ALTER TABLE public.aptitude_questions
  DROP CONSTRAINT IF EXISTS aptitude_questions_question_number_check,
  ADD CONSTRAINT aptitude_questions_question_number_check
    CHECK (question_number IS NULL OR question_number BETWEEN 1 AND 100);
CREATE UNIQUE INDEX IF NOT EXISTS aptitude_attempts_one_active_per_user_idx
  ON public.aptitude_attempts (user_id) WHERE status = 'in_progress';

ALTER TABLE public.aptitude_attempts
  DROP CONSTRAINT IF EXISTS aptitude_attempts_question_count_check,
  ADD CONSTRAINT aptitude_attempts_question_count_check CHECK (question_count BETWEEN 1 AND 100);
ALTER TABLE public.aptitude_attempts
  DROP CONSTRAINT IF EXISTS aptitude_attempts_question_ids_check,
  ADD CONSTRAINT aptitude_attempts_question_ids_check CHECK (cardinality(question_ids) BETWEEN 1 AND 100);
ALTER TABLE public.aptitude_attempts
  DROP CONSTRAINT IF EXISTS aptitude_attempts_time_limit_seconds_check,
  ADD CONSTRAINT aptitude_attempts_time_limit_seconds_check CHECK (time_limit_seconds BETWEEN 60 AND 5400);
ALTER TABLE public.aptitude_attempts
  ADD COLUMN IF NOT EXISTS current_question_index smallint NOT NULL DEFAULT 0;
ALTER TABLE public.aptitude_attempts
  DROP CONSTRAINT IF EXISTS aptitude_attempts_current_question_index_check,
  ADD CONSTRAINT aptitude_attempts_current_question_index_check CHECK (current_question_index BETWEEN 0 AND 99);

REVOKE SELECT (answer_index, explanation) ON TABLE public.aptitude_questions FROM PUBLIC, anon, authenticated;
GRANT SELECT (id, question_number, category, difficulty, prompt, options, is_active)
  ON TABLE public.aptitude_questions TO authenticated;

INSERT INTO public.aptitude_questions
  (question_number, slug, category, difficulty, prompt, options, answer_index, explanation, is_active)
VALUES
(1, 'aptitude-q001', 'quantitative', 'easy', 'What is 25% of 240?', '["40","50","60","80"]'::jsonb, 2, '25% = 25/100. Therefore, (25/100) × 240 = 60.', true),
(2, 'aptitude-q002', 'quantitative', 'easy', 'A number is increased by 20% and becomes 120. What was the original number?', '["90","100","110","115"]'::jsonb, 1, 'Original number = 120/1.20 = 100.', true),
(3, 'aptitude-q003', 'quantitative', 'easy', 'Find the average of 10, 20, 30, 40, and 50.', '["25","30","35","40"]'::jsonb, 1, 'Average = (10 + 20 + 30 + 40 + 50)/5 = 150/5 = 30.', true),
(4, 'aptitude-q004', 'quantitative', 'easy', 'A train travels 120 km in 2 hours. Find its speed.', '["40 km/h","50 km/h","60 km/h","80 km/h"]'::jsonb, 2, 'Speed = Distance/Time = 120/2 = 60 km/h.', true),
(5, 'aptitude-q005', 'quantitative', 'easy', 'Find the simple interest on ₹5,000 at 10% per annum for 2 years.', '["₹500","₹750","₹1,000","₹1,500"]'::jsonb, 2, 'SI = (P × R × T)/100 = (5000 × 10 × 2)/100 = ₹1,000.', true),
(6, 'aptitude-q006', 'quantitative', 'easy', 'The ratio of two numbers is 2:3 and their sum is 50. Find the smaller number.', '["10","20","25","30"]'::jsonb, 1, 'Total parts = 2 + 3 = 5. One part = 50/5 = 10. Smaller number = 2 × 10 = 20.', true),
(7, 'aptitude-q007', 'quantitative', 'easy', 'A product costs ₹800 and is sold for ₹1,000. Find the profit percentage.', '["20%","25%","30%","35%"]'::jsonb, 1, 'Profit = 1000 − 800 = ₹200. Profit percentage = (200/800) × 100 = 25%.', true),
(8, 'aptitude-q008', 'quantitative', 'easy', 'Find the LCM of 12 and 18.', '["24","30","36","48"]'::jsonb, 2, 'Multiples of 12: 12, 24, 36. Multiples of 18: 18, 36. LCM = 36.', true),
(9, 'aptitude-q009', 'quantitative', 'easy', 'Find the next number: 3, 6, 12, 24, __.', '["36","42","48","50"]'::jsonb, 2, 'Each number is multiplied by 2. 24 × 2 = 48.', true),
(10, 'aptitude-q010', 'quantitative', 'easy', 'If 5 workers complete a job in 10 days, how many days will 10 workers take at the same rate?', '["2","5","10","20"]'::jsonb, 1, 'Total work = 5 × 10 = 50 worker-days. Days = 50/10 = 5.', true),
(11, 'aptitude-q011', 'quantitative', 'medium', 'Find 3/4 of 200.', '["100","125","150","175"]'::jsonb, 2, '(3/4) × 200 = 150.', true),
(12, 'aptitude-q012', 'quantitative', 'medium', 'A shop gives a 10% discount on an item priced at ₹2,000. Find the selling price.', '["₹1,600","₹1,700","₹1,800","₹1,900"]'::jsonb, 2, 'Discount = 10% of 2000 = ₹200. Selling price = 2000 − 200 = ₹1,800.', true),
(13, 'aptitude-q013', 'quantitative', 'medium', 'Find the compound interest on ₹1,000 at 10% annually for 2 years.', '["₹200","₹210","₹220","₹250"]'::jsonb, 1, 'Amount = 1000 × (1.1)² = ₹1,210. Compound interest = 1210 − 1000 = ₹210.', true),
(14, 'aptitude-q014', 'quantitative', 'medium', 'If x + 5 = 15, find x.', '["5","10","15","20"]'::jsonb, 1, 'x = 15 − 5 = 10.', true),
(15, 'aptitude-q015', 'quantitative', 'medium', 'Find the area of a rectangle with length 12 cm and breadth 5 cm.', '["17 cm²","34 cm²","60 cm²","120 cm²"]'::jsonb, 2, 'Area = Length × Breadth = 12 × 5 = 60 cm².', true),
(16, 'aptitude-q016', 'quantitative', 'medium', 'A person spends 40% of ₹10,000. How much money remains?', '["₹4,000","₹5,000","₹6,000","₹7,000"]'::jsonb, 2, 'Remaining percentage = 100 − 40 = 60%. Remaining money = 60% of 10000 = ₹6,000.', true),
(17, 'aptitude-q017', 'quantitative', 'medium', 'Find the HCF of 24 and 36.', '["6","8","12","18"]'::jsonb, 2, 'The greatest number that divides both 24 and 36 exactly is 12.', true),
(18, 'aptitude-q018', 'quantitative', 'medium', 'A car travels at 60 km/h for 3 hours. Find the distance.', '["120 km","150 km","180 km","200 km"]'::jsonb, 2, 'Distance = Speed × Time = 60 × 3 = 180 km.', true),
(19, 'aptitude-q019', 'quantitative', 'medium', 'Find the missing number: 5, 10, 20, 40, __.', '["60","70","80","100"]'::jsonb, 2, 'Each number is multiplied by 2. 40 × 2 = 80.', true),
(20, 'aptitude-q020', 'quantitative', 'medium', 'If 8 pens cost ₹80, what is the cost of 15 pens?', '["₹100","₹120","₹150","₹180"]'::jsonb, 2, 'One pen costs ₹80/8 = ₹10. Fifteen pens cost ₹150.', true),
(21, 'aptitude-q021', 'quantitative', 'hard', 'Find the square root of 625.', '["15","20","25","30"]'::jsonb, 2, '25 × 25 = 625.', true),
(22, 'aptitude-q022', 'quantitative', 'hard', 'A number is divided in the ratio 3:2. If the total is 100, find the larger part.', '["40","50","60","70"]'::jsonb, 2, 'Total parts = 5. One part = 100/5 = 20. Larger part = 3 × 20 = 60.', true),
(23, 'aptitude-q023', 'quantitative', 'hard', 'What is the probability of getting an even number when rolling a fair six-sided die?', '["1/6","1/3","1/2","2/3"]'::jsonb, 2, 'Even outcomes are 2, 4, and 6. Probability = 3/6 = 1/2.', true),
(24, 'aptitude-q024', 'quantitative', 'hard', 'A can finish a job in 12 days and B in 6 days. How long will they take working together?', '["2 days","4 days","6 days","8 days"]'::jsonb, 1, 'Combined work per day = 1/12 + 1/6 = 3/12 = 1/4. They finish in 4 days.', true),
(25, 'aptitude-q025', 'quantitative', 'hard', 'Find the next number: 2, 6, 12, 20, 30, __.', '["36","40","42","48"]'::jsonb, 2, 'Differences are 4, 6, 8, 10. The next difference is 12. So 30 + 12 = 42.', true),
(26, 'aptitude-q026', 'logical', 'easy', 'Find the next number: 2, 4, 8, 16, __.', '["20","24","32","36"]'::jsonb, 2, 'Each number is multiplied by 2.', true),
(27, 'aptitude-q027', 'logical', 'easy', 'Find the odd one out.', '["Apple","Mango","Banana","Carrot"]'::jsonb, 3, 'Carrot is a vegetable; the others are fruits.', true),
(28, 'aptitude-q028', 'logical', 'easy', 'If CAT is coded as DBU, how is DOG coded?', '["EPH","EOG","FPH","DPH"]'::jsonb, 0, 'Each letter is shifted forward by one position: D→E, O→P, G→H.', true),
(29, 'aptitude-q029', 'logical', 'easy', 'Complete the series: A, C, E, G, __.', '["H","I","J","K"]'::jsonb, 1, 'The sequence skips one letter each time.', true),
(30, 'aptitude-q030', 'logical', 'easy', 'Ravi is taller than Kumar. Kumar is taller than Suresh. Who is the shortest?', '["Ravi","Kumar","Suresh","Cannot determine"]'::jsonb, 2, 'Ravi > Kumar > Suresh. Therefore, Suresh is shortest.', true),
(31, 'aptitude-q031', 'logical', 'easy', 'Find the missing number: 1, 4, 9, 16, __.', '["20","25","30","36"]'::jsonb, 1, 'These are squares: 1², 2², 3², 4², 5².', true),
(32, 'aptitude-q032', 'logical', 'easy', 'If MONDAY is coded as NPOEBZ by shifting each letter one position forward, how is SUNDAY coded?', '["TVOEBZ","TVOFCZ","RTOEBZ","TVNEBZ"]'::jsonb, 0, 'S→T, U→V, N→O, D→E, A→B, Y→Z.', true),
(33, 'aptitude-q033', 'logical', 'easy', 'Which number does not belong?', '["4","9","16","20"]'::jsonb, 3, '4, 9, and 16 are perfect squares. 20 is not.', true),
(34, 'aptitude-q034', 'logical', 'easy', 'A is the brother of B. B is the sister of C. What is A to C?', '["Sister","Brother","Father","Mother"]'::jsonb, 1, 'A is male and is the sibling of C, so A is C''s brother.', true),
(35, 'aptitude-q035', 'logical', 'easy', 'Find the next term: Z, X, V, T, __.', '["Q","R","S","P"]'::jsonb, 1, 'The sequence moves backward by two letters.', true),
(36, 'aptitude-q036', 'logical', 'medium', 'If all roses are flowers and some flowers fade quickly, which statement is definitely true?', '["All flowers are roses","All roses are flowers","No roses are flowers","All roses fade quickly"]'::jsonb, 1, 'This is directly given in the statement.', true),
(37, 'aptitude-q037', 'logical', 'medium', 'Find the next number: 5, 11, 17, 23, __.', '["27","28","29","30"]'::jsonb, 2, 'Each term increases by 6.', true),
(38, 'aptitude-q038', 'logical', 'medium', 'A person walks 5 km north and then 5 km south. Where is the person now relative to the starting point?', '["5 km north","5 km south","Starting point","10 km north"]'::jsonb, 2, 'The two movements cancel each other.', true),
(39, 'aptitude-q039', 'logical', 'medium', 'Find the odd one out.', '["January","March","Sunday","July"]'::jsonb, 2, 'Sunday is a day; the others are months.', true),
(40, 'aptitude-q040', 'logical', 'medium', 'If 1 = 3, 2 = 6, 3 = 9, then 5 = ?', '["10","12","15","20"]'::jsonb, 2, 'Each number is multiplied by 3.', true),
(41, 'aptitude-q041', 'logical', 'medium', 'Complete the series: 100, 90, 80, 70, __.', '["50","55","60","65"]'::jsonb, 2, 'Subtract 10 each time.', true),
(42, 'aptitude-q042', 'logical', 'medium', 'If today is Wednesday, what day will it be after 10 days?', '["Friday","Saturday","Sunday","Monday"]'::jsonb, 1, '10 divided by 7 leaves a remainder of 3. Three days after Wednesday is Saturday.', true),
(43, 'aptitude-q043', 'logical', 'medium', 'Find the missing letter: B, D, F, H, __.', '["I","J","K","L"]'::jsonb, 1, 'The series skips one letter each time.', true),
(44, 'aptitude-q044', 'logical', 'medium', 'In a class, 20 students like cricket, 15 like football, and 5 like both. How many like at least one?', '["25","30","35","40"]'::jsonb, 1, '20 + 15 − 5 = 30.', true),
(45, 'aptitude-q045', 'logical', 'medium', 'Which is the correct order from smallest to largest?', '["0.5, 0.25, 0.75","0.25, 0.5, 0.75","0.75, 0.5, 0.25","0.5, 0.75, 0.25"]'::jsonb, 1, 'Compare decimal values: 0.25 < 0.50 < 0.75.', true),
(46, 'aptitude-q046', 'logical', 'hard', 'If SOUTH is written as HTUOS, how is NORTH written?', '["HTRON","HTRNO","NROTH","TROHN"]'::jsonb, 0, 'The word is written in reverse order.', true),
(47, 'aptitude-q047', 'logical', 'hard', 'Find the next number: 1, 1, 2, 3, 5, 8, __.', '["11","12","13","15"]'::jsonb, 2, 'Fibonacci series: add the previous two numbers. 5 + 8 = 13.', true),
(48, 'aptitude-q048', 'logical', 'hard', 'If P is the father of Q and Q is the mother of R, how is P related to R?', '["Father","Grandfather","Uncle","Brother"]'::jsonb, 1, 'P is Q''s father, and Q is R''s mother. Therefore, P is R''s grandfather.', true),
(49, 'aptitude-q049', 'logical', 'hard', 'Find the odd one out.', '["121","144","169","180"]'::jsonb, 3, '121 = 11², 144 = 12², 169 = 13². 180 is not a perfect square.', true),
(50, 'aptitude-q050', 'logical', 'hard', 'A clock shows 3:00. What is the angle between the hour and minute hands?', '["45°","60°","90°","180°"]'::jsonb, 2, 'At 3:00, the minute hand is at 12 and the hour hand is at 3. The angle is 90°.', true),
(51, 'aptitude-q051', 'verbal', 'easy', 'Choose the synonym of "Happy".', '["Sad","Joyful","Angry","Tired"]'::jsonb, 1, 'Joyful means feeling happiness.', true),
(52, 'aptitude-q052', 'verbal', 'easy', 'Choose the antonym of "Brave".', '["Courageous","Fearless","Cowardly","Strong"]'::jsonb, 2, 'Cowardly means lacking courage.', true),
(53, 'aptitude-q053', 'verbal', 'easy', 'Fill in the blank: She ___ to college every day.', '["go","goes","going","gone"]'::jsonb, 1, '"She" is third-person singular, so the simple present verb takes "s".', true),
(54, 'aptitude-q054', 'verbal', 'easy', 'Choose the correctly spelled word.', '["Recieve","Receive","Receeve","Receve"]'::jsonb, 1, 'The correct spelling is Receive.', true),
(55, 'aptitude-q055', 'verbal', 'easy', 'Choose the correct article: He is ___ honest person.', '["a","an","the","no article"]'::jsonb, 1, '"Honest" starts with a vowel sound, so use "an".', true),
(56, 'aptitude-q056', 'verbal', 'easy', 'Choose the plural form of "Child".', '["Childs","Childes","Children","Childrens"]'::jsonb, 2, 'Children is the irregular plural form of child.', true),
(57, 'aptitude-q057', 'verbal', 'easy', 'Identify the noun: "The student reads a book."', '["Reads","The","Student","A"]'::jsonb, 2, 'Student is a noun because it names a person.', true),
(58, 'aptitude-q058', 'verbal', 'easy', 'Choose the correct sentence.', '["He don''t like tea.","He doesn''t likes tea.","He doesn''t like tea.","He not like tea."]'::jsonb, 2, 'After "doesn''t", use the base form "like".', true),
(59, 'aptitude-q059', 'verbal', 'easy', 'Choose the synonym of "Quick".', '["Slow","Fast","Weak","Late"]'::jsonb, 1, 'Quick means fast.', true),
(60, 'aptitude-q060', 'verbal', 'easy', 'Choose the antonym of "Ancient".', '["Old","Historic","Modern","Traditional"]'::jsonb, 2, 'Modern means belonging to the present or recent times.', true),
(61, 'aptitude-q061', 'verbal', 'medium', 'Fill in the blank: I have been studying ___ two hours.', '["since","for","from","by"]'::jsonb, 1, 'Use "for" with a duration of time.', true),
(62, 'aptitude-q062', 'verbal', 'medium', 'Choose the correct past tense of "Go".', '["Goed","Gone","Went","Going"]'::jsonb, 2, 'Went is the simple past form of go.', true),
(63, 'aptitude-q063', 'verbal', 'medium', 'Identify the adjective: "She has a beautiful dress."', '["She","Has","Beautiful","Dress"]'::jsonb, 2, 'Beautiful describes the noun dress.', true),
(64, 'aptitude-q064', 'verbal', 'medium', 'Choose the synonym of "Difficult".', '["Easy","Hard","Simple","Light"]'::jsonb, 1, 'Hard can mean difficult.', true),
(65, 'aptitude-q065', 'verbal', 'medium', 'Choose the correct preposition: The book is ___ the table.', '["in","on","at","by"]'::jsonb, 1, '"On" indicates that the book is placed on the surface of the table.', true),
(66, 'aptitude-q066', 'verbal', 'medium', 'Choose the correct passive voice: "The boy kicked the ball."', '["The ball kicked the boy.","The ball was kicked by the boy.","The boy was kicked by the ball.","The ball is kicking the boy."]'::jsonb, 1, 'The object becomes the subject in passive voice. Use "was + past participle".', true),
(67, 'aptitude-q067', 'verbal', 'medium', 'Choose the correct indirect speech: He said, "I am happy."', '["He said that he was happy.","He said that I am happy.","He says he happy.","He said he is happiness."]'::jsonb, 0, 'In reported speech, "am" changes to "was" when the reporting verb is in the past.', true),
(68, 'aptitude-q068', 'verbal', 'medium', 'Choose the correctly punctuated sentence.', '["where are you going.","Where are you going?","Where are you going,","where are you going!"]'::jsonb, 1, 'Begin the sentence with a capital letter and use a question mark.', true),
(69, 'aptitude-q069', 'verbal', 'medium', 'Choose the antonym of "Expand".', '["Increase","Extend","Contract","Grow"]'::jsonb, 2, 'Contract means to become smaller.', true),
(70, 'aptitude-q070', 'verbal', 'medium', 'Fill in the blank: Neither Ravi nor his friends ___ present.', '["is","are","was","be"]'::jsonb, 1, 'With "neither...nor", the verb agrees with the nearer subject, "friends", which is plural.', true),
(71, 'aptitude-q071', 'verbal', 'hard', 'Choose the synonym of "Intelligent".', '["Foolish","Clever","Weak","Lazy"]'::jsonb, 1, 'Clever means intelligent.', true),
(72, 'aptitude-q072', 'verbal', 'hard', 'Choose the correct comparative form of "Good".', '["Gooder","Best","Better","More good"]'::jsonb, 2, 'Better is the comparative form of good.', true),
(73, 'aptitude-q073', 'verbal', 'hard', 'Identify the adverb: "He runs quickly."', '["He","Runs","Quickly","None"]'::jsonb, 2, 'Quickly describes how he runs.', true),
(74, 'aptitude-q074', 'verbal', 'hard', 'Choose the correct sentence.', '["I has completed my work.","I have completed my work.","I having completed my work.","I completes my work."]'::jsonb, 1, '"I" takes "have" in the present perfect tense.', true),
(75, 'aptitude-q075', 'verbal', 'hard', 'Choose the meaning of the idiom "Once in a blue moon".', '["Every day","Very rarely","Every month","At night"]'::jsonb, 1, 'The idiom means something that happens very rarely.', true),
(76, 'aptitude-q076', 'technical', 'easy', 'Which data structure follows FIFO?', '["Stack","Queue","Tree","Graph"]'::jsonb, 1, 'Queue follows First In, First Out.', true),
(77, 'aptitude-q077', 'technical', 'easy', 'Which data structure follows LIFO?', '["Queue","Array","Stack","Linked List"]'::jsonb, 2, 'Stack follows Last In, First Out.', true),
(78, 'aptitude-q078', 'technical', 'easy', 'What is the time complexity of binary search in a sorted array?', '["O(n)","O(log n)","O(n²)","O(1)"]'::jsonb, 1, 'Binary search repeatedly divides the search space into half.', true),
(79, 'aptitude-q079', 'technical', 'easy', 'Which keyword is used to define a function in Python?', '["function","define","def","fun"]'::jsonb, 2, 'Python uses the keyword "def" to define a function.', true),
(80, 'aptitude-q080', 'technical', 'easy', 'What is the output of print(2 ** 3) in Python?', '["5","6","8","9"]'::jsonb, 2, 'The ** operator performs exponentiation. 2³ = 8.', true),
(81, 'aptitude-q081', 'technical', 'easy', 'Which language is primarily used to structure web pages?', '["CSS","HTML","SQL","Python"]'::jsonb, 1, 'HTML defines the structure and content of web pages.', true),
(82, 'aptitude-q082', 'technical', 'easy', 'Which language is used to style web pages?', '["HTML","Java","CSS","C"]'::jsonb, 2, 'CSS controls the visual appearance and layout of web pages.', true),
(83, 'aptitude-q083', 'technical', 'easy', 'What does SQL stand for?', '["Structured Query Language","Simple Question Language","Standard Quick Language","System Query Logic"]'::jsonb, 0, 'SQL stands for Structured Query Language and is used to manage relational databases.', true),
(84, 'aptitude-q084', 'technical', 'easy', 'Which SQL command retrieves data from a table?', '["INSERT","UPDATE","SELECT","DELETE"]'::jsonb, 2, 'SELECT retrieves records from a database table.', true),
(85, 'aptitude-q085', 'technical', 'easy', 'Which of the following is not a programming language?', '["Python","Java","HTML","C++"]'::jsonb, 2, 'HTML is a markup language, not a programming language.', true),
(86, 'aptitude-q086', 'technical', 'medium', 'What is the output of print(10 // 3) in Python?', '["3.33","3","4","1"]'::jsonb, 1, '// performs floor division. The result is 3.', true),
(87, 'aptitude-q087', 'technical', 'medium', 'Which symbol is used for comments in Python for a single line?', '["//","<!-- -->","#","**"]'::jsonb, 2, 'Python uses # for single-line comments.', true),
(88, 'aptitude-q088', 'technical', 'medium', 'What is an algorithm?', '["A programming language","A step-by-step procedure to solve a problem","A computer device","A database"]'::jsonb, 1, 'An algorithm is a finite sequence of steps used to solve a problem.', true),
(89, 'aptitude-q089', 'technical', 'medium', 'Which of these is a primary key property?', '["It allows duplicate values","It uniquely identifies each record","It stores only text","It must always be NULL"]'::jsonb, 1, 'A primary key uniquely identifies each row in a database table.', true),
(90, 'aptitude-q090', 'technical', 'medium', 'What is the output of print(len("Python"))?', '["5","6","7","8"]'::jsonb, 1, 'Python has six characters.', true),
(91, 'aptitude-q091', 'technical', 'medium', 'Which of the following is a NoSQL database?', '["MySQL","PostgreSQL","MongoDB","SQLite"]'::jsonb, 2, 'MongoDB is a document-oriented NoSQL database.', true),
(92, 'aptitude-q092', 'technical', 'medium', 'What does API stand for?', '["Application Programming Interface","Advanced Program Integration","Application Process Internet","Automated Programming Input"]'::jsonb, 0, 'An API allows different software applications to communicate with each other.', true),
(93, 'aptitude-q093', 'technical', 'medium', 'Which HTTP method is commonly used to retrieve data?', '["POST","GET","DELETE","PATCH"]'::jsonb, 1, 'GET requests are used to retrieve resources from a server.', true),
(94, 'aptitude-q094', 'technical', 'medium', 'What does AI stand for?', '["Automated Internet","Artificial Intelligence","Advanced Information","Application Integration"]'::jsonb, 1, 'Artificial Intelligence enables machines to perform tasks that typically require human intelligence.', true),
(95, 'aptitude-q095', 'technical', 'medium', 'What is Machine Learning?', '["A type of computer hardware","A method where computers learn patterns from data","A web browser","A database query"]'::jsonb, 1, 'Machine Learning allows systems to learn from data and improve their performance.', true),
(96, 'aptitude-q096', 'technical', 'hard', 'Which data structure is commonly used to implement recursion?', '["Queue","Stack","Graph","Hash table"]'::jsonb, 1, 'Function calls are managed using the call stack.', true),
(97, 'aptitude-q097', 'technical', 'hard', 'What is the output of this Python code? `x = [1, 2, 3]; print(x[0])`', '["1","2","3","Error"]'::jsonb, 0, 'Python list indexing starts at 0. Therefore, x[0] is 1.', true),
(98, 'aptitude-q098', 'technical', 'hard', 'Which of the following is a version control system?', '["Git","HTML","CSS","MySQL"]'::jsonb, 0, 'Git tracks changes in source code and supports collaboration.', true),
(99, 'aptitude-q099', 'technical', 'hard', 'What is the main purpose of cloud computing?', '["Only to write code","To provide computing resources over the internet","To design images","To replace programming languages"]'::jsonb, 1, 'Cloud computing provides services such as storage, servers, databases, and computing power over the internet.', true),
(100, 'aptitude-q100', 'technical', 'hard', 'What does LLM stand for?', '["Large Language Model","Logical Learning Machine","Long Language Method","Linear Learning Model"]'::jsonb, 0, 'A Large Language Model is an AI model trained on large amounts of text to understand and generate language.', true)
ON CONFLICT (question_number) WHERE question_number IS NOT NULL DO NOTHING;

CREATE OR REPLACE FUNCTION public.start_aptitude_test(
  p_category text, p_difficulty text, p_question_count integer
) RETURNS jsonb LANGUAGE plpgsql SECURITY DEFINER SET search_path = '' AS $$
DECLARE
  v_user_id uuid := auth.uid();
  v_attempt public.aptitude_attempts%ROWTYPE;
  v_questions jsonb;
BEGIN
  IF v_user_id IS NULL THEN RAISE EXCEPTION 'Sign in as a student to start a test.' USING ERRCODE = '28000'; END IF;
  IF NOT EXISTS (SELECT 1 FROM public.profiles p WHERE p.id = v_user_id AND p.role = 'student') THEN
    RAISE EXCEPTION 'A student account is required to start a test.' USING ERRCODE = '42501';
  END IF;
  IF p_category IS DISTINCT FROM 'combined' OR p_difficulty IS DISTINCT FROM 'any' OR p_question_count IS DISTINCT FROM 100 THEN
    RAISE EXCEPTION 'The complete 100-question aptitude test is required.' USING ERRCODE = '22023';
  END IF;
  SELECT * INTO v_attempt FROM public.aptitude_attempts a
    WHERE a.user_id = v_user_id AND a.status = 'in_progress' ORDER BY a.created_at DESC LIMIT 1 FOR UPDATE;
  IF NOT FOUND THEN
    INSERT INTO public.aptitude_attempts (user_id, category, difficulty, question_ids, question_count, time_limit_seconds, expires_at)
    SELECT v_user_id, 'combined', 'any', array_agg(q.id ORDER BY q.question_number), 100, 5400, now() + interval '90 minutes'
    FROM public.aptitude_questions q WHERE q.is_active AND q.question_number BETWEEN 1 AND 100
    RETURNING * INTO v_attempt;
    IF cardinality(v_attempt.question_ids) <> 100 THEN
      RAISE EXCEPTION 'The complete aptitude question bank is not available.' USING ERRCODE = '22023';
    END IF;
  END IF;
  SELECT jsonb_agg(jsonb_build_object(
    'id', q.id, 'questionNumber', q.question_number, 'category', q.category,
    'difficulty', q.difficulty, 'prompt', q.prompt, 'options', q.options
  ) ORDER BY q.question_number) INTO v_questions
  FROM public.aptitude_questions q WHERE q.id = ANY(v_attempt.question_ids);
  RETURN jsonb_build_object(
    'attemptId', v_attempt.id, 'startedAt', v_attempt.started_at, 'expiresAt', v_attempt.expires_at,
    'timeLimitSeconds', v_attempt.time_limit_seconds, 'currentQuestionIndex', v_attempt.current_question_index,
    'answers', v_attempt.selected_answers, 'questions', COALESCE(v_questions, '[]'::jsonb)
  );
END; $$;

CREATE OR REPLACE FUNCTION public.get_aptitude_test_progress()
RETURNS jsonb LANGUAGE plpgsql SECURITY DEFINER SET search_path = '' AS $$
DECLARE
  v_user_id uuid := auth.uid();
  v_attempt public.aptitude_attempts%ROWTYPE;
  v_questions jsonb;
BEGIN
  IF v_user_id IS NULL THEN RAISE EXCEPTION 'Sign in to resume your test.' USING ERRCODE = '28000'; END IF;
  IF NOT EXISTS (SELECT 1 FROM public.profiles p WHERE p.id = v_user_id AND p.role = 'student') THEN
    RAISE EXCEPTION 'A student account is required to resume a test.' USING ERRCODE = '42501';
  END IF;
  SELECT * INTO v_attempt FROM public.aptitude_attempts a
    WHERE a.user_id = v_user_id AND a.status = 'in_progress'
    ORDER BY a.created_at DESC LIMIT 1;
  IF NOT FOUND THEN RETURN NULL; END IF;
  SELECT jsonb_agg(jsonb_build_object(
    'id', q.id, 'questionNumber', q.question_number, 'category', q.category,
    'difficulty', q.difficulty, 'prompt', q.prompt, 'options', q.options
  ) ORDER BY q.question_number) INTO v_questions
  FROM public.aptitude_questions q WHERE q.id = ANY(v_attempt.question_ids);
  RETURN jsonb_build_object(
    'attemptId', v_attempt.id, 'startedAt', v_attempt.started_at, 'expiresAt', v_attempt.expires_at,
    'timeLimitSeconds', v_attempt.time_limit_seconds, 'currentQuestionIndex', v_attempt.current_question_index,
    'answers', v_attempt.selected_answers, 'questions', COALESCE(v_questions, '[]'::jsonb)
  );
END; $$;

CREATE OR REPLACE FUNCTION public.save_aptitude_progress(
  p_attempt_id uuid, p_answers jsonb, p_current_question_index integer
) RETURNS boolean LANGUAGE plpgsql SECURITY DEFINER SET search_path = '' AS $$
DECLARE
  v_user_id uuid := auth.uid();
  v_attempt public.aptitude_attempts%ROWTYPE;
BEGIN
  IF v_user_id IS NULL THEN RAISE EXCEPTION 'Sign in to save test progress.' USING ERRCODE = '28000'; END IF;
  IF p_answers IS NULL OR jsonb_typeof(p_answers) <> 'object' OR p_current_question_index IS NULL OR p_current_question_index NOT BETWEEN 0 AND 99 THEN
    RAISE EXCEPTION 'Test progress is invalid.' USING ERRCODE = '22023';
  END IF;
  SELECT * INTO v_attempt FROM public.aptitude_attempts a
    WHERE a.id = p_attempt_id AND a.user_id = v_user_id FOR UPDATE;
  IF NOT FOUND THEN RAISE EXCEPTION 'This test attempt was not found.' USING ERRCODE = 'P0002'; END IF;
  IF v_attempt.status <> 'in_progress' OR clock_timestamp() > v_attempt.expires_at THEN
    RAISE EXCEPTION 'This test is no longer accepting changes.' USING ERRCODE = '22023';
  END IF;
  IF jsonb_object_length(p_answers) > 100 OR EXISTS (
    SELECT 1 FROM jsonb_each(p_answers) a(key, value)
    WHERE NOT (a.key = ANY(ARRAY(SELECT x::text FROM unnest(v_attempt.question_ids) x)))
      OR jsonb_typeof(a.value) <> 'number' OR a.value::text !~ '^[0-3]$'
  ) THEN RAISE EXCEPTION 'Answers contain an invalid question or option.' USING ERRCODE = '22023'; END IF;
  UPDATE public.aptitude_attempts SET selected_answers = p_answers, current_question_index = p_current_question_index
    WHERE id = p_attempt_id AND user_id = v_user_id AND status = 'in_progress';
  RETURN true;
END; $$;

CREATE OR REPLACE FUNCTION public.submit_aptitude_test(p_attempt_id uuid, p_answers jsonb)
RETURNS jsonb LANGUAGE plpgsql SECURITY DEFINER SET search_path = '' AS $$
DECLARE
  v_user_id uuid := auth.uid();
  v_attempt public.aptitude_attempts%ROWTYPE;
  v_answers jsonb;
  v_now timestamptz := clock_timestamp();
  v_score integer;
  v_elapsed integer;
  v_percentage numeric(5,2);
  v_review jsonb;
BEGIN
  IF v_user_id IS NULL THEN RAISE EXCEPTION 'Sign in to submit your test.' USING ERRCODE = '28000'; END IF;
  SELECT * INTO v_attempt FROM public.aptitude_attempts a WHERE a.id = p_attempt_id AND a.user_id = v_user_id FOR UPDATE;
  IF NOT FOUND THEN RAISE EXCEPTION 'This test attempt was not found.' USING ERRCODE = 'P0002'; END IF;
  IF v_attempt.status = 'submitted' THEN v_answers := v_attempt.selected_answers;
  ELSE
    IF p_answers IS NULL OR jsonb_typeof(p_answers) <> 'object' OR jsonb_object_length(p_answers) > 100 THEN
      RAISE EXCEPTION 'Test answers must be an object with at most 100 answers.' USING ERRCODE = '22023';
    END IF;
    v_answers := CASE WHEN v_now > v_attempt.expires_at + interval '5 seconds' THEN v_attempt.selected_answers ELSE p_answers END;
    IF EXISTS (SELECT 1 FROM jsonb_each(v_answers) a(key, value)
      WHERE NOT (a.key = ANY(ARRAY(SELECT x::text FROM unnest(v_attempt.question_ids) x)))
        OR jsonb_typeof(a.value) <> 'number' OR a.value::text !~ '^[0-3]$') THEN
      RAISE EXCEPTION 'Answers contain an invalid question or option.' USING ERRCODE = '22023';
    END IF;
    v_elapsed := LEAST(v_attempt.time_limit_seconds, GREATEST(0, floor(extract(epoch FROM (LEAST(v_now, v_attempt.expires_at) - v_attempt.started_at)))::integer));
    SELECT count(*) FILTER (WHERE v_answers ? q.id::text AND (v_answers ->> q.id::text)::smallint = q.answer_index)::integer
      INTO v_score FROM unnest(v_attempt.question_ids) x JOIN public.aptitude_questions q ON q.id = x;
    v_percentage := round((v_score::numeric * 100) / v_attempt.question_count, 2);
    UPDATE public.aptitude_attempts SET selected_answers = v_answers, score = v_score, percentage = v_percentage,
      duration_seconds = v_elapsed, status = 'submitted', submitted_at = v_now WHERE id = v_attempt.id;
    v_attempt.selected_answers := v_answers;
    v_attempt.score := v_score;
    v_attempt.percentage := v_percentage;
    v_attempt.duration_seconds := v_elapsed;
    v_attempt.status := 'submitted';
    v_attempt.submitted_at := v_now;
  END IF;
  SELECT jsonb_agg(jsonb_build_object(
    'id', q.id, 'questionNumber', q.question_number, 'category', q.category, 'difficulty', q.difficulty,
    'prompt', q.prompt, 'options', q.options, 'correctOption', q.answer_index,
    'selectedOption', CASE WHEN v_answers ? q.id::text THEN (v_answers ->> q.id::text)::integer ELSE NULL END,
    'isCorrect', COALESCE((v_answers ->> q.id::text)::smallint = q.answer_index, false), 'explanation', q.explanation
  ) ORDER BY q.question_number) INTO v_review
  FROM unnest(v_attempt.question_ids) x JOIN public.aptitude_questions q ON q.id = x;
  RETURN jsonb_build_object(
    'attemptId', v_attempt.id, 'score', v_attempt.score, 'total', v_attempt.question_count,
    'percentage', v_attempt.percentage, 'timeTakenSeconds', v_attempt.duration_seconds,
    'review', COALESCE(v_review, '[]'::jsonb)
  );
END; $$;

REVOKE ALL ON FUNCTION public.start_aptitude_test(text, text, integer) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.start_aptitude_test(text, text, integer) TO authenticated;
REVOKE ALL ON FUNCTION public.get_aptitude_test_progress() FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.get_aptitude_test_progress() TO authenticated;
REVOKE ALL ON FUNCTION public.save_aptitude_progress(uuid, jsonb, integer) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.save_aptitude_progress(uuid, jsonb, integer) TO authenticated;
REVOKE ALL ON FUNCTION public.submit_aptitude_test(uuid, jsonb) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.submit_aptitude_test(uuid, jsonb) TO authenticated;

COMMIT;
