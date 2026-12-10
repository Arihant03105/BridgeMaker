-- ==============================================================================
-- BridgeMaker Database Seed & Setup Script (SQL)
-- Execute this script directly in SQLite, MySQL, or PostgreSQL to set up
-- tables and populate all initial platform data.
-- ==============================================================================

-- Include Schema Tables
CREATE TABLE IF NOT EXISTS students (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    degree TEXT,
    branch TEXT,
    college TEXT,
    yearOfPassing INTEGER,
    cgpa REAL,
    targetRole TEXT,
    assessmentScore INTEGER DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS student_skills (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    student_id TEXT NOT NULL,
    skill TEXT NOT NULL,
    score INTEGER NOT NULL,
    FOREIGN KEY (student_id) REFERENCES students(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS student_projects (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    student_id TEXT NOT NULL,
    projectName TEXT NOT NULL,
    description TEXT,
    FOREIGN KEY (student_id) REFERENCES students(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS internships (
    id TEXT PRIMARY KEY,
    company TEXT NOT NULL,
    title TEXT NOT NULL,
    description TEXT,
    requiredSkills TEXT NOT NULL,
    preferredSkills TEXT,
    duration TEXT,
    location TEXT,
    isPaid INTEGER DEFAULT 1,
    stipend TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS jobs (
    id TEXT PRIMARY KEY,
    company TEXT NOT NULL,
    title TEXT NOT NULL,
    description TEXT,
    requiredSkills TEXT NOT NULL,
    preferredSkills TEXT,
    location TEXT,
    salaryForFresher TEXT,
    workingHours TEXT,
    jobType TEXT DEFAULT 'Full-time',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS roles (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    role TEXT NOT NULL UNIQUE,
    requiredSkills TEXT NOT NULL,
    preferredSkills TEXT
);

CREATE TABLE IF NOT EXISTS applications (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    opportunityId TEXT,
    opportunityTitle TEXT NOT NULL,
    company TEXT NOT NULL,
    type TEXT DEFAULT 'Internship',
    appliedDate TEXT NOT NULL,
    status TEXT DEFAULT 'In Review',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS meetings (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    type TEXT DEFAULT 'Mentorship',
    host TEXT NOT NULL,
    date TEXT NOT NULL,
    time TEXT NOT NULL,
    status TEXT DEFAULT 'Confirmed',
    meetLink TEXT DEFAULT 'https://meet.google.com/new-session',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS community_posts (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    author TEXT NOT NULL,
    role TEXT,
    avatar TEXT DEFAULT '🧑‍💻',
    time TEXT,
    title TEXT NOT NULL,
    content TEXT NOT NULL,
    likes INTEGER DEFAULT 0,
    replies INTEGER DEFAULT 0,
    tags TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS community_groups (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    members INTEGER DEFAULT 0,
    topic TEXT,
    icon TEXT DEFAULT '💻',
    membersList TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS courses (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    emoji TEXT DEFAULT '📚',
    bg TEXT DEFAULT '#eff6ff',
    title TEXT NOT NULL,
    provider TEXT,
    rating REAL DEFAULT 4.5,
    hours INTEGER DEFAULT 10,
    progress INTEGER DEFAULT 0,
    level TEXT DEFAULT 'Beginner',
    enrolled INTEGER DEFAULT 0
);

CREATE TABLE IF NOT EXISTS notifications (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    type TEXT DEFAULT 'info',
    title TEXT NOT NULL,
    desc TEXT,
    time TEXT,
    read INTEGER DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS conversations (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    avatar TEXT DEFAULT '👤',
    role TEXT,
    unread INTEGER DEFAULT 0,
    lastMsg TEXT,
    time TEXT,
    online INTEGER DEFAULT 1
);

CREATE TABLE IF NOT EXISTS chat_messages (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    conversationId INTEGER NOT NULL,
    sender TEXT NOT NULL,
    text TEXT NOT NULL,
    time TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (conversationId) REFERENCES conversations(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS user_settings (
    id INTEGER PRIMARY KEY,
    emailNotifs INTEGER DEFAULT 1,
    jobAlerts INTEGER DEFAULT 1,
    weeklyDigest INTEGER DEFAULT 1,
    darkMode INTEGER DEFAULT 0,
    profileVisibility TEXT DEFAULT 'public',
    twoFactorAuth INTEGER DEFAULT 0,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS resume (
    id INTEGER PRIMARY KEY,
    fullName TEXT,
    roleTitle TEXT,
    email TEXT,
    phone TEXT,
    location TEXT,
    summary TEXT,
    skills TEXT,
    experience TEXT,
    projects TEXT,
    activeTemplate INTEGER DEFAULT 1,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ==============================================================================
-- SEED DATA INSERTS
-- ==============================================================================

-- 1. Students
INSERT OR REPLACE INTO students (id, name, degree, branch, college, yearOfPassing, cgpa, targetRole, assessmentScore)
VALUES ('STU1001', 'Aarav Sharma', 'B.Tech', 'Computer Science and Engineering', 'IIT Delhi', 2026, 8.7, 'AI Engineer', 87);

-- Skills for STU1001
INSERT INTO student_skills (student_id, skill, score) VALUES 
('STU1001', 'Python', 90),
('STU1001', 'TensorFlow', 85),
('STU1001', 'Deep Learning', 88),
('STU1001', 'NLP', 80),
('STU1001', 'PyTorch', 82);

-- Projects for STU1001
INSERT INTO student_projects (student_id, projectName, description) VALUES 
('STU1001', 'AI Customer Support Chatbot', 'Built a conversational AI chatbot using transformer-based architecture for e-commerce customer support, achieving 92% intent recognition accuracy.'),
('STU1001', 'Image Captioning System', 'Developed a CNN-RNN based image captioning model trained on the MS-COCO dataset to auto-generate descriptive captions for images.');

-- 2. Target Roles
INSERT OR REPLACE INTO roles (id, role, requiredSkills, preferredSkills) VALUES
(1, 'AI Engineer', '["Python", "Machine Learning", "Deep Learning", "TensorFlow", "PyTorch", "Data Structures", "Algorithms", "Linear Algebra", "Probability"]', '["Natural Language Processing", "Computer Vision", "Docker", "AWS", "GCP", "Azure", "MLOps", "Hugging Face Transformers"]'),
(2, 'Data Scientist', '["Python", "Statistics", "Probability", "SQL", "Machine Learning", "Pandas", "NumPy", "Data Visualization"]', '["Power BI", "Tableau", "A/B Testing", "Deep Learning", "Big Data", "Spark", "R Programming", "Storytelling with Data"]'),
(3, 'Backend Developer', '["Java", "Python", "Node.js", "Data Structures", "Algorithms", "REST API Development", "SQL", "Database Management", "Git"]', '["Docker", "Kubernetes", "Redis", "Microservices", "System Design", "AWS", "GraphQL", "CI/CD"]');

-- 3. Internships
INSERT OR REPLACE INTO internships (id, company, title, description, requiredSkills, preferredSkills, duration, location, isPaid, stipend) VALUES
('INT2001', 'NeuralArc AI Labs', 'AI Engineer Intern', 'Work with the applied AI team to build and fine-tune deep learning models for a document intelligence product.', '["Python", "Machine Learning", "Deep Learning", "TensorFlow", "PyTorch"]', '["Natural Language Processing", "Docker", "AWS", "Hugging Face Transformers"]', '6 months', 'Bengaluru, India (Hybrid)', 1, 'INR 35,000/month'),
('INT2002', 'Quantify Analytics', 'Data Science Intern', 'Assist the data science team in building predictive models for customer analytics use cases.', '["Python", "Statistics", "SQL", "Machine Learning", "Pandas"]', '["Power BI", "A/B Testing", "R Programming", "Spark"]', '3 months', 'Pune, India (On-site)', 1, 'INR 20,000/month'),
('INT2003', 'CoreStack Systems', 'Backend Developer Intern', 'Contribute to building and maintaining scalable backend services for a SaaS platform.', '["Java", "Data Structures", "Algorithms", "REST API Development", "SQL"]', '["Docker", "Redis", "Spring Boot", "Git"]', '6 months', 'Hyderabad, India (Remote)', 1, 'INR 25,000/month');

-- 4. Jobs
INSERT OR REPLACE INTO jobs (id, company, title, description, requiredSkills, preferredSkills, location, salaryForFresher, workingHours, jobType) VALUES
('JOB3001', 'NeuralArc AI Labs', 'Associate AI Engineer', 'Join our applied AI team to build, train, and deploy machine learning and deep learning models.', '["Python", "Machine Learning", "Deep Learning", "TensorFlow", "PyTorch", "Data Structures", "Algorithms"]', '["Natural Language Processing", "Computer Vision", "Docker", "AWS"]', 'Bengaluru, India (Hybrid)', 'INR 8,00,000 - 10,00,000 per annum', '9:30 AM - 6:30 PM, Monday to Friday', 'Full-time'),
('JOB3002', 'Quantify Analytics', 'Junior Data Scientist', 'Work with the data science team to build predictive models and statistical analysis.', '["Python", "Statistics", "SQL", "Machine Learning", "Pandas", "NumPy", "Data Visualization"]', '["Power BI", "A/B Testing", "R Programming", "Spark"]', 'Pune, India (On-site)', 'INR 6,00,000 - 8,00,000 per annum', '9:00 AM - 6:00 PM, Monday to Friday', 'Full-time'),
('JOB3003', 'CoreStack Systems', 'Backend Developer - I', 'Design, develop, and maintain scalable backend services and APIs for our SaaS platform.', '["Java", "Data Structures", "Algorithms", "REST API Development", "SQL", "Database Management"]', '["Docker", "Microservices", "Redis", "AWS"]', 'Hyderabad, India (Remote)', 'INR 7,00,000 - 9,50,000 per annum', '10:00 AM - 7:00 PM, Monday to Friday', 'Full-time');

-- 5. Applications
INSERT OR REPLACE INTO applications (id, opportunityId, opportunityTitle, company, type, appliedDate, status) VALUES
(1, 'INT2001', 'AI Engineer Intern', 'NeuralArc AI Labs', 'Internship', '2 days ago', 'Shortlisted'),
(2, 'JOB3001', 'Associate AI Engineer', 'NeuralArc AI Labs', 'Job', '5 days ago', 'In Review');

-- 6. Meetings
INSERT OR REPLACE INTO meetings (id, title, type, host, date, time, status, meetLink) VALUES
(1, '1:1 Career Mentorship Session', 'Mentorship', 'Dr. Alok Verma (IIT Delhi Alumni)', 'Tomorrow', '4:00 PM - 4:45 PM', 'Confirmed', 'https://meet.google.com/abc-defg-hij'),
(2, 'Mock Technical Interview (System Design & AI)', 'Mock Interview', 'Rohit Sen (Staff Engineer @ Google)', 'Friday', '6:00 PM - 7:00 PM', 'Confirmed', 'https://meet.google.com/xyz-uvwx-rst');

-- 7. Community Posts
INSERT OR REPLACE INTO community_posts (id, author, role, avatar, time, title, content, likes, replies, tags) VALUES
(1, 'Priya Sharma', 'Final Year CSE', '👩‍💻', '2 hours ago', 'How to prepare for System Design interviews at top tech companies?', 'Hey everyone! I have an upcoming interview next week. What are the key topics and best resources for Low-Level and High-Level Design?', 24, 12, '["Interview Prep", "System Design"]'),
(2, 'Aman Verma', 'AI Enthusiast', '👨‍🔬', '5 hours ago', 'Building a RAG application with LangChain & OpenAI', 'Just published a project guide on building a custom knowledge base Q&A bot. Check out the GitHub repo and share feedback!', 45, 19, '["Machine Learning", "Projects"]'),
(3, 'Rohan Mehta', 'UI/UX Designer', '🎨', '1 day ago', 'Best practices for design systems in 2024', 'Creating cohesive component libraries with Tailwind and Figma tokens. Lets discuss token naming conventions!', 18, 7, '["Design", "Frontend"]');

-- 8. Community Groups
INSERT OR REPLACE INTO community_groups (id, name, members, topic, icon, membersList) VALUES
(1, 'Web Dev Innovators', 1200, 'Frontend & Fullstack', '💻', '[]'),
(2, 'AI & Data Science Hub', 2400, 'ML / DL / PyTorch', '🤖', '[]'),
(3, 'Competitive Coding Club', 850, 'DSA & LeetCode', '⚡', '[]');

-- 9. Courses
INSERT OR REPLACE INTO courses (id, emoji, bg, title, provider, rating, hours, progress, level, enrolled) VALUES
(1, '⚛️', '#eff6ff', 'React – The Complete Guide 2024', 'Udemy', 4.8, 42, 72, 'Intermediate', 145000),
(2, '🐍', '#f0fdf4', 'Python for Data Science & ML', 'Coursera', 4.7, 36, 45, 'Beginner', 89000),
(3, '🎨', '#fdf4ff', 'UI/UX Design Fundamentals', 'Skillshare', 4.6, 18, 28, 'Beginner', 32000),
(4, '☁️', '#f0fdfa', 'AWS Cloud Practitioner', 'AWS Training', 4.9, 24, 0, 'Beginner', 210000),
(5, '🔧', '#fff7ed', 'Node.js & Express.js Masterclass', 'Udemy', 4.7, 30, 0, 'Advanced', 67000),
(6, '📊', '#fefce8', 'Data Structures & Algorithms', 'Coursera', 4.8, 48, 0, 'Intermediate', 124000);

-- 10. Notifications
INSERT OR REPLACE INTO notifications (id, type, title, desc, time, read) VALUES
(1, 'success', 'Application Shortlisted!', 'TechCorp India shortlisted your resume for Frontend Developer Intern.', '10 mins ago', 0),
(2, 'info', 'New Opportunity Match', 'React Developer job matching 92% of your skills posted by Infosys.', '2 hours ago', 0),
(3, 'warning', 'Resume Score Alert', 'Your ATS score for Cloud Engineer role is low (65%). Consider adding AWS keywords.', '1 day ago', 0),
(4, 'info', 'New Campus Drive – Google', 'Applications open for SWE Intern 2025. Apply before Sep 20.', '2 days ago', 1),
(5, 'success', 'Hackathon Results Out', 'Congratulations! You ranked #12 in the National Coding Challenge.', '3 days ago', 1);

-- 11. Conversations & Messages
INSERT OR REPLACE INTO conversations (id, name, avatar, role, unread, lastMsg, time, online) VALUES
(1, 'TechCorp Recruiter (Ananya)', '👩‍💼', 'Talent Acquisition', 2, 'Your resume looks great! Are you available for a technical discussion this Friday at 3 PM?', '10:42 AM', 1),
(2, 'Dr. R.K. Sharma', '👨‍🏫', 'Academic Advisor', 0, 'Please submit your final semester project proposal by tomorrow evening.', 'Yesterday', 0),
(3, 'BridgeMaker Mentor Hub', '🤖', 'AI Assistant', 0, 'Your ATS score improved to 88%. Click to review recommendations.', '2 days ago', 1);

INSERT INTO chat_messages (conversationId, sender, text, time) VALUES
(1, 'them', 'Hi Rahul, we reviewed your application for the Frontend Developer Intern role.', '10:30 AM'),
(1, 'me', 'Thank you Ananya! I am really excited about this opportunity.', '10:35 AM'),
(1, 'them', 'Your resume looks great! Are you available for a technical discussion this Friday at 3 PM?', '10:42 AM'),
(2, 'them', 'Good morning Rahul. How is your final semester project coming along?', '9:00 AM'),
(2, 'me', 'Good morning sir. I have completed the backend integration. Frontend is 80% done.', '9:15 AM'),
(2, 'them', 'Please submit your final semester project proposal by tomorrow evening.', '9:30 AM'),
(3, 'them', 'Welcome to BridgeMaker! I am your AI career assistant. How can I help you today?', 'Mon'),
(3, 'me', 'Can you analyze my resume for ATS compatibility?', 'Mon'),
(3, 'them', 'Your ATS score improved to 88%. Click to review recommendations.', 'Tue');

-- 12. User Settings
INSERT OR REPLACE INTO user_settings (id, emailNotifs, jobAlerts, weeklyDigest, darkMode, profileVisibility, twoFactorAuth)
VALUES (1, 1, 1, 1, 0, 'public', 0);

-- 13. ATS Resume
INSERT OR REPLACE INTO resume (id, fullName, roleTitle, email, phone, location, summary, skills, experience, projects, activeTemplate)
VALUES (
    1,
    'Rahul Verma',
    'Frontend & React Developer',
    'rahul.verma@example.com',
    '+91 98765 43210',
    'Bengaluru, India',
    'Passionate Final Year CSE Student proficient in React, JavaScript (ES6+), and UI/UX design. Experienced in building responsive web apps with REST APIs.',
    'React.js, JavaScript, Tailwind CSS, Node.js, Python, Git, REST APIs',
    '[{"role": "Frontend Developer Intern", "company": "TechCorp India", "period": "June 2024 – Aug 2024", "desc": "Built responsive UI components in React & Tailwind. Reduced page load times by 25%."}]',
    '[{"name": "BridgeMaker Platform", "tech": "React, Vite, Python, SQL", "desc": "Full-stack career dashboard connecting students, academicians, and corporate recruiters."}, {"name": "ATS Resume Evaluator", "tech": "Python, NLP, React", "desc": "AI-driven tool calculating keyword compatibility scores against job descriptions."}]',
    1
);
