-- ==============================================================================
-- BridgeMaker Platform - Complete Relational SQL Database Schema
-- Compatible with SQLite, MySQL, PostgreSQL, and standard SQL runners.
-- ==============================================================================

-- 1. Students Master Table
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

-- 2. Student Skills (Normalized 1-to-Many)
CREATE TABLE IF NOT EXISTS student_skills (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    student_id TEXT NOT NULL,
    skill TEXT NOT NULL,
    score INTEGER NOT NULL,
    FOREIGN KEY (student_id) REFERENCES students(id) ON DELETE CASCADE
);

-- 3. Student Projects (Normalized 1-to-Many)
CREATE TABLE IF NOT EXISTS student_projects (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    student_id TEXT NOT NULL,
    projectName TEXT NOT NULL,
    description TEXT,
    FOREIGN KEY (student_id) REFERENCES students(id) ON DELETE CASCADE
);

-- 4. Internships Catalog
CREATE TABLE IF NOT EXISTS internships (
    id TEXT PRIMARY KEY,
    company TEXT NOT NULL,
    title TEXT NOT NULL,
    description TEXT,
    requiredSkills TEXT NOT NULL, -- JSON array string
    preferredSkills TEXT,         -- JSON array string
    duration TEXT,
    location TEXT,
    isPaid INTEGER DEFAULT 1,     -- 1 for True, 0 for False
    stipend TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 5. Jobs Catalog
CREATE TABLE IF NOT EXISTS jobs (
    id TEXT PRIMARY KEY,
    company TEXT NOT NULL,
    title TEXT NOT NULL,
    description TEXT,
    requiredSkills TEXT NOT NULL, -- JSON array string
    preferredSkills TEXT,         -- JSON array string
    location TEXT,
    salaryForFresher TEXT,
    workingHours TEXT,
    jobType TEXT DEFAULT 'Full-time',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 6. Target Roles Benchmark Profiles
CREATE TABLE IF NOT EXISTS roles (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    role TEXT NOT NULL UNIQUE,
    requiredSkills TEXT NOT NULL, -- JSON array string
    preferredSkills TEXT          -- JSON array string
);

-- 7. Student Applications
CREATE TABLE IF NOT EXISTS applications (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    opportunityId TEXT,
    opportunityTitle TEXT NOT NULL,
    company TEXT NOT NULL,
    type TEXT DEFAULT 'Internship', -- 'Internship' or 'Job'
    appliedDate TEXT NOT NULL,
    status TEXT DEFAULT 'In Review',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 8. 1:1 Mentorship and Mock Interview Meetings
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

-- 9. Community Discussion Feed Posts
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
    tags TEXT, -- JSON array string
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 10. Community Learning Groups
CREATE TABLE IF NOT EXISTS community_groups (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    members INTEGER DEFAULT 0,
    topic TEXT,
    icon TEXT DEFAULT '💻',
    membersList TEXT, -- JSON array string
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 11. Learning Hub Courses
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

-- 12. System & Opportunity Notifications
CREATE TABLE IF NOT EXISTS notifications (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    type TEXT DEFAULT 'info', -- 'success', 'info', 'warning', 'error'
    title TEXT NOT NULL,
    desc TEXT,
    time TEXT,
    read INTEGER DEFAULT 0,   -- 1 for read, 0 for unread
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 13. Direct Messaging Conversations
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

-- 14. Chat Messages History
CREATE TABLE IF NOT EXISTS chat_messages (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    conversationId INTEGER NOT NULL,
    sender TEXT NOT NULL, -- 'me' or 'them'
    text TEXT NOT NULL,
    time TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (conversationId) REFERENCES conversations(id) ON DELETE CASCADE
);

-- 15. User Account & Platform Settings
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

-- 16. Dynamic ATS Resume Profile
CREATE TABLE IF NOT EXISTS resume (
    id INTEGER PRIMARY KEY,
    fullName TEXT,
    roleTitle TEXT,
    email TEXT,
    phone TEXT,
    location TEXT,
    summary TEXT,
    skills TEXT,
    experience TEXT, -- JSON array string
    projects TEXT,   -- JSON array string
    activeTemplate INTEGER DEFAULT 1,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
