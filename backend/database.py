"""
BridgeMaker SQL Database Engine & Data Access Layer
Powered by SQLite (Standard Library, zero external dependencies required).
Handles table creation, initial JSON/relational seeding, and type-safe CRUD operations.
"""

import os
import json
import sqlite3
from contextlib import contextmanager

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
DATA_DIR = os.path.join(BASE_DIR, "data")
DB_PATH = os.path.join(DATA_DIR, "bridge_maker.db")
SCHEMA_PATH = os.path.join(BASE_DIR, "schema.sql")

@contextmanager
def get_db():
    conn = sqlite3.connect(DB_PATH, timeout=10)
    conn.row_factory = sqlite3.Row
    conn.execute("PRAGMA foreign_keys = ON;")
    try:
        yield conn
        conn.commit()
    except Exception:
        conn.rollback()
        raise
    finally:
        conn.close()


def init_database():
    """Initializes tables and seeds initial data from JSON and defaults if empty."""
    os.makedirs(DATA_DIR, exist_ok=True)
    
    with get_db() as conn:
        cursor = conn.cursor()
        
        # Execute schema definition
        if os.path.exists(SCHEMA_PATH):
            with open(SCHEMA_PATH, "r", encoding="utf-8") as f:
                cursor.executescript(f.read())
        
        # 1. Seed Students
        cursor.execute("SELECT COUNT(*) FROM students;")
        if cursor.fetchone()[0] == 0:
            students_file = os.path.join(DATA_DIR, "students.json")
            if os.path.exists(students_file):
                try:
                    with open(students_file, "r", encoding="utf-8") as f:
                        students_data = json.load(f)
                    for s in students_data:
                        edu = s.get("education", {})
                        cursor.execute("""
                            INSERT INTO students (id, name, degree, branch, college, yearOfPassing, cgpa, targetRole, assessmentScore)
                            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
                        """, (
                            s["id"], s["name"], edu.get("degree"), edu.get("branch"),
                            edu.get("college"), edu.get("yearOfPassing"), edu.get("cgpa"),
                            s.get("targetRole", "Software Developer"), s.get("assessmentScore", 85)
                        ))
                        for sk in s.get("skills", []):
                            cursor.execute("""
                                INSERT INTO student_skills (student_id, skill, score)
                                VALUES (?, ?, ?)
                            """, (s["id"], sk.get("skill"), sk.get("score", 75)))
                        for proj in s.get("projects", []):
                            cursor.execute("""
                                INSERT INTO student_projects (student_id, projectName, description)
                                VALUES (?, ?, ?)
                            """, (s["id"], proj.get("projectName"), proj.get("description", "")))
                except Exception as e:
                    print(f"[DB Seed Error] students.json: {e}")

        # 2. Seed Internships
        cursor.execute("SELECT COUNT(*) FROM internships;")
        if cursor.fetchone()[0] == 0:
            intern_file = os.path.join(DATA_DIR, "internship.json")
            if os.path.exists(intern_file):
                try:
                    with open(intern_file, "r", encoding="utf-8") as f:
                        intern_data = json.load(f)
                    for item in intern_data:
                        cursor.execute("""
                            INSERT INTO internships (id, company, title, description, requiredSkills, preferredSkills, duration, location, isPaid, stipend)
                            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
                        """, (
                            item["id"], item["company"], item["title"], item.get("description", ""),
                            json.dumps(item.get("requiredSkills", [])),
                            json.dumps(item.get("preferredSkills", [])),
                            item.get("duration", "3 months"), item.get("location", "Remote"),
                            1 if item.get("isPaid", True) else 0, item.get("stipend", "Unpaid")
                        ))
                except Exception as e:
                    print(f"[DB Seed Error] internship.json: {e}")

        # 3. Seed Jobs
        cursor.execute("SELECT COUNT(*) FROM jobs;")
        if cursor.fetchone()[0] == 0:
            job_file = os.path.join(DATA_DIR, "job.json")
            if os.path.exists(job_file):
                try:
                    with open(job_file, "r", encoding="utf-8") as f:
                        job_data = json.load(f)
                    for item in job_data:
                        cursor.execute("""
                            INSERT INTO jobs (id, company, title, description, requiredSkills, preferredSkills, location, salaryForFresher, workingHours, jobType)
                            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
                        """, (
                            item["id"], item["company"], item["title"], item.get("description", ""),
                            json.dumps(item.get("requiredSkills", [])),
                            json.dumps(item.get("preferredSkills", [])),
                            item.get("location", "Bengaluru"), item.get("salaryForFresher", "INR 6-8 LPA"),
                            item.get("workingHours", "9 AM - 6 PM"), item.get("jobType", "Full-time")
                        ))
                except Exception as e:
                    print(f"[DB Seed Error] job.json: {e}")

        # 4. Seed Target Roles
        cursor.execute("SELECT COUNT(*) FROM roles;")
        if cursor.fetchone()[0] == 0:
            roles_file = os.path.join(DATA_DIR, "roles.json")
            if os.path.exists(roles_file):
                try:
                    with open(roles_file, "r", encoding="utf-8") as f:
                        roles_data = json.load(f)
                    for r in roles_data:
                        role_name = r.get("role") or r.get("title")
                        cursor.execute("""
                            INSERT OR IGNORE INTO roles (role, requiredSkills, preferredSkills)
                            VALUES (?, ?, ?)
                        """, (
                            role_name,
                            json.dumps(r.get("requiredSkills", [])),
                            json.dumps(r.get("preferredSkills", []))
                        ))
                except Exception as e:
                    print(f"[DB Seed Error] roles.json: {e}")

        # 5. Seed Applications
        cursor.execute("SELECT COUNT(*) FROM applications;")
        if cursor.fetchone()[0] == 0:
            cursor.execute("""
                INSERT INTO applications (opportunityId, opportunityTitle, company, type, appliedDate, status)
                VALUES 
                ('INT2001', 'AI Engineer Intern', 'NeuralArc AI Labs', 'Internship', '2 days ago', 'Shortlisted'),
                ('JOB3001', 'Associate AI Engineer', 'NeuralArc AI Labs', 'Job', '5 days ago', 'In Review');
            """)

        # 6. Seed Meetings
        cursor.execute("SELECT COUNT(*) FROM meetings;")
        if cursor.fetchone()[0] == 0:
            cursor.execute("""
                INSERT INTO meetings (title, type, host, date, time, status, meetLink)
                VALUES 
                ('1:1 Career Mentorship Session', 'Mentorship', 'Dr. Alok Verma (IIT Delhi Alumni)', 'Tomorrow', '4:00 PM - 4:45 PM', 'Confirmed', 'https://meet.google.com/abc-defg-hij'),
                ('Mock Technical Interview (System Design & AI)', 'Mock Interview', 'Rohit Sen (Staff Engineer @ Google)', 'Friday', '6:00 PM - 7:00 PM', 'Confirmed', 'https://meet.google.com/xyz-uvwx-rst');
            """)

        # 7. Seed Community Posts
        cursor.execute("SELECT COUNT(*) FROM community_posts;")
        if cursor.fetchone()[0] == 0:
            cursor.execute("""
                INSERT INTO community_posts (author, role, avatar, time, title, content, likes, replies, tags)
                VALUES 
                ('Priya Sharma', 'Final Year CSE', '👩‍💻', '2 hours ago', 'How to prepare for System Design interviews at top tech companies?', 'Hey everyone! I have an upcoming interview next week. What are the key topics and best resources for Low-Level and High-Level Design?', 24, 12, '["Interview Prep", "System Design"]'),
                ('Aman Verma', 'AI Enthusiast', '👨‍🔬', '5 hours ago', 'Building a RAG application with LangChain & OpenAI', 'Just published a project guide on building a custom knowledge base Q&A bot. Check out the GitHub repo and share feedback!', 45, 19, '["Machine Learning", "Projects"]'),
                ('Rohan Mehta', 'UI/UX Designer', '🎨', '1 day ago', 'Best practices for design systems in 2024', 'Creating cohesive component libraries with Tailwind and Figma tokens. Lets discuss token naming conventions!', 18, 7, '["Design", "Frontend"]');
            """)

        # 8. Seed Community Groups
        cursor.execute("SELECT COUNT(*) FROM community_groups;")
        if cursor.fetchone()[0] == 0:
            cursor.execute("""
                INSERT INTO community_groups (name, members, topic, icon, membersList)
                VALUES 
                ('Web Dev Innovators', 1200, 'Frontend & Fullstack', '💻', '[]'),
                ('AI & Data Science Hub', 2400, 'ML / DL / PyTorch', '🤖', '[]'),
                ('Competitive Coding Club', 850, 'DSA & LeetCode', '⚡', '[]');
            """)

        # 9. Seed Courses
        cursor.execute("SELECT COUNT(*) FROM courses;")
        if cursor.fetchone()[0] == 0:
            cursor.execute("""
                INSERT INTO courses (emoji, bg, title, provider, rating, hours, progress, level, enrolled)
                VALUES 
                ('⚛️', '#eff6ff', 'React – The Complete Guide 2024', 'Udemy', 4.8, 42, 72, 'Intermediate', 145000),
                ('🐍', '#f0fdf4', 'Python for Data Science & ML', 'Coursera', 4.7, 36, 45, 'Beginner', 89000),
                ('🎨', '#fdf4ff', 'UI/UX Design Fundamentals', 'Skillshare', 4.6, 18, 28, 'Beginner', 32000),
                ('☁️', '#f0fdfa', 'AWS Cloud Practitioner', 'AWS Training', 4.9, 24, 0, 'Beginner', 210000),
                ('🔧', '#fff7ed', 'Node.js & Express.js Masterclass', 'Udemy', 4.7, 30, 0, 'Advanced', 67000),
                ('📊', '#fefce8', 'Data Structures & Algorithms', 'Coursera', 4.8, 48, 0, 'Intermediate', 124000);
            """)

        # 10. Seed Notifications
        cursor.execute("SELECT COUNT(*) FROM notifications;")
        if cursor.fetchone()[0] == 0:
            cursor.execute("""
                INSERT INTO notifications (type, title, desc, time, read)
                VALUES 
                ('success', 'Application Shortlisted!', 'TechCorp India shortlisted your resume for Frontend Developer Intern.', '10 mins ago', 0),
                ('info', 'New Opportunity Match', 'React Developer job matching 92% of your skills posted by Infosys.', '2 hours ago', 0),
                ('warning', 'Resume Score Alert', 'Your ATS score for Cloud Engineer role is low (65%). Consider adding AWS keywords.', '1 day ago', 0),
                ('info', 'New Campus Drive – Google', 'Applications open for SWE Intern 2025. Apply before Sep 20.', '2 days ago', 1),
                ('success', 'Hackathon Results Out', 'Congratulations! You ranked #12 in the National Coding Challenge.', '3 days ago', 1);
            """)

        # 11. Seed Conversations & Messages
        cursor.execute("SELECT COUNT(*) FROM conversations;")
        if cursor.fetchone()[0] == 0:
            cursor.execute("""
                INSERT INTO conversations (id, name, avatar, role, unread, lastMsg, time, online)
                VALUES 
                (1, 'TechCorp Recruiter (Ananya)', '👩‍💼', 'Talent Acquisition', 2, 'Your resume looks great! Are you available for a technical discussion this Friday at 3 PM?', '10:42 AM', 1),
                (2, 'Dr. R.K. Sharma', '👨‍🏫', 'Academic Advisor', 0, 'Please submit your final semester project proposal by tomorrow evening.', 'Yesterday', 0),
                (3, 'BridgeMaker Mentor Hub', '🤖', 'AI Assistant', 0, 'Your ATS score improved to 88%. Click to review recommendations.', '2 days ago', 1);
            """)
            cursor.execute("""
                INSERT INTO chat_messages (conversationId, sender, text, time)
                VALUES 
                (1, 'them', 'Hi Rahul, we reviewed your application for the Frontend Developer Intern role.', '10:30 AM'),
                (1, 'me', 'Thank you Ananya! I am really excited about this opportunity.', '10:35 AM'),
                (1, 'them', 'Your resume looks great! Are you available for a technical discussion this Friday at 3 PM?', '10:42 AM'),
                (2, 'them', 'Good morning Rahul. How is your final semester project coming along?', '9:00 AM'),
                (2, 'me', 'Good morning sir. I have completed the backend integration. Frontend is 80% done.', '9:15 AM'),
                (2, 'them', 'Please submit your final semester project proposal by tomorrow evening.', '9:30 AM'),
                (3, 'them', 'Welcome to BridgeMaker! I am your AI career assistant. How can I help you today?', 'Mon'),
                (3, 'me', 'Can you analyze my resume for ATS compatibility?', 'Mon'),
                (3, 'them', 'Your ATS score improved to 88%. Click to review recommendations.', 'Tue');
            """)

        # 12. Seed User Settings
        cursor.execute("SELECT COUNT(*) FROM user_settings;")
        if cursor.fetchone()[0] == 0:
            cursor.execute("""
                INSERT INTO user_settings (id, emailNotifs, jobAlerts, weeklyDigest, darkMode, profileVisibility, twoFactorAuth)
                VALUES (1, 1, 1, 1, 0, 'public', 0);
            """)

        # 13. Seed ATS Resume
        cursor.execute("SELECT COUNT(*) FROM resume;")
        if cursor.fetchone()[0] == 0:
            cursor.execute("""
                INSERT INTO resume (id, fullName, roleTitle, email, phone, location, summary, skills, experience, projects, activeTemplate)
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
            """)

    print(f"[SQL Database] Initialized and verified at: {DB_PATH}")


# ==============================================================================
# DATA ACCESS METHODS (CRUD)
# ==============================================================================

def get_student_profile(student_id="STU1001"):
    with get_db() as conn:
        c = conn.cursor()
        if student_id:
            c.execute("SELECT * FROM students WHERE id = ?;", (student_id,))
        else:
            c.execute("SELECT * FROM students LIMIT 1;")
        row = c.fetchone()
        if not row:
            return None
        student = dict(row)
        student["education"] = {
            "degree": student.pop("degree"),
            "branch": student.pop("branch"),
            "college": student.pop("college"),
            "yearOfPassing": student.pop("yearOfPassing"),
            "cgpa": student.pop("cgpa")
        }
        # Skills
        c.execute("SELECT skill, score FROM student_skills WHERE student_id = ?;", (student["id"],))
        student["skills"] = [dict(r) for r in c.fetchall()]
        # Projects
        c.execute("SELECT projectName, description FROM student_projects WHERE student_id = ?;", (student["id"],))
        student["projects"] = [dict(r) for r in c.fetchall()]
        return student


def get_all_students():
    with get_db() as conn:
        c = conn.cursor()
        c.execute("SELECT id FROM students;")
        ids = [r[0] for r in c.fetchall()]
    return [get_student_profile(sid) for sid in ids if sid]


def update_student_profile(student_id, updates):
    with get_db() as conn:
        c = conn.cursor()
        edu = updates.get("education", {})
        
        # Update direct fields
        fields = []
        values = []
        for key in ["name", "targetRole", "assessmentScore"]:
            if key in updates:
                fields.append(f"{key} = ?")
                values.append(updates[key])
                
        if "degree" in edu:
            fields.append("degree = ?")
            values.append(edu["degree"])
        if "branch" in edu:
            fields.append("branch = ?")
            values.append(edu["branch"])
        if "college" in edu:
            fields.append("college = ?")
            values.append(edu["college"])
        if "yearOfPassing" in edu:
            fields.append("yearOfPassing = ?")
            values.append(edu["yearOfPassing"])
        if "cgpa" in edu:
            fields.append("cgpa = ?")
            values.append(edu["cgpa"])

        if fields:
            values.append(student_id)
            c.execute(f"UPDATE students SET {', '.join(fields)} WHERE id = ?;", values)

        # Update skills if provided
        if "skills" in updates and isinstance(updates["skills"], list):
            c.execute("DELETE FROM student_skills WHERE student_id = ?;", (student_id,))
            for sk in updates["skills"]:
                c.execute("INSERT INTO student_skills (student_id, skill, score) VALUES (?, ?, ?);",
                          (student_id, sk.get("skill"), sk.get("score", 75)))

        # Update projects if provided
        if "projects" in updates and isinstance(updates["projects"], list):
            c.execute("DELETE FROM student_projects WHERE student_id = ?;", (student_id,))
            for p in updates["projects"]:
                c.execute("INSERT INTO student_projects (student_id, projectName, description) VALUES (?, ?, ?);",
                          (student_id, p.get("projectName"), p.get("description", "")))

    return get_student_profile(student_id)


def get_internships():
    with get_db() as conn:
        c = conn.cursor()
        c.execute("SELECT * FROM internships;")
        rows = c.fetchall()
        result = []
        for r in rows:
            item = dict(r)
            try:
                item["requiredSkills"] = json.loads(item["requiredSkills"])
            except Exception:
                item["requiredSkills"] = []
            try:
                item["preferredSkills"] = json.loads(item["preferredSkills"])
            except Exception:
                item["preferredSkills"] = []
            item["isPaid"] = bool(item.get("isPaid", 1))
            result.append(item)
        return result


def get_jobs():
    with get_db() as conn:
        c = conn.cursor()
        c.execute("SELECT * FROM jobs;")
        rows = c.fetchall()
        result = []
        for r in rows:
            item = dict(r)
            try:
                item["requiredSkills"] = json.loads(item["requiredSkills"])
            except Exception:
                item["requiredSkills"] = []
            try:
                item["preferredSkills"] = json.loads(item["preferredSkills"])
            except Exception:
                item["preferredSkills"] = []
            result.append(item)
        return result


def get_roles():
    with get_db() as conn:
        c = conn.cursor()
        c.execute("SELECT * FROM roles;")
        rows = c.fetchall()
        result = []
        for r in rows:
            item = dict(r)
            try:
                item["requiredSkills"] = json.loads(item["requiredSkills"])
            except Exception:
                item["requiredSkills"] = []
            try:
                item["preferredSkills"] = json.loads(item["preferredSkills"])
            except Exception:
                item["preferredSkills"] = []
            result.append(item)
        return result


def get_applications():
    with get_db() as conn:
        c = conn.cursor()
        c.execute("SELECT * FROM applications ORDER BY id DESC;")
        return [dict(r) for r in c.fetchall()]


def create_application(opp_id, title, company, app_type="Internship"):
    with get_db() as conn:
        c = conn.cursor()
        c.execute("""
            INSERT INTO applications (opportunityId, opportunityTitle, company, type, appliedDate, status)
            VALUES (?, ?, ?, ?, 'Just now', 'In Review');
        """, (opp_id, title, company, app_type))
        app_id = c.lastrowid
        c.execute("SELECT * FROM applications WHERE id = ?;", (app_id,))
        return dict(c.fetchone())


def get_meetings():
    with get_db() as conn:
        c = conn.cursor()
        c.execute("SELECT * FROM meetings ORDER BY id ASC;")
        return [dict(r) for r in c.fetchall()]


def schedule_meeting(data):
    with get_db() as conn:
        c = conn.cursor()
        c.execute("""
            INSERT INTO meetings (title, type, host, date, time, status, meetLink)
            VALUES (?, ?, ?, ?, ?, ?, ?);
        """, (
            data.get("title", "1:1 Career Mentorship"),
            data.get("type", "Mentorship"),
            data.get("host", "Industry Mentor"),
            data.get("date", "Tomorrow"),
            data.get("time", "5:00 PM - 5:45 PM"),
            data.get("status", "Confirmed"),
            data.get("meetLink", "https://meet.google.com/new-session")
        ))
        m_id = c.lastrowid
        c.execute("SELECT * FROM meetings WHERE id = ?;", (m_id,))
        return dict(c.fetchone())


def get_community_posts():
    with get_db() as conn:
        c = conn.cursor()
        c.execute("SELECT * FROM community_posts ORDER BY id DESC;")
        posts = []
        for r in c.fetchall():
            post = dict(r)
            try:
                post["tags"] = json.loads(post["tags"])
            except Exception:
                post["tags"] = []
            posts.append(post)
        return posts


def create_community_post(data):
    with get_db() as conn:
        c = conn.cursor()
        tags_json = json.dumps(data.get("tags", []))
        c.execute("""
            INSERT INTO community_posts (author, role, avatar, time, title, content, likes, replies, tags)
            VALUES (?, ?, ?, 'Just now', ?, ?, 0, 0, ?);
        """, (
            data.get("author", "You"),
            data.get("role", "Student"),
            data.get("avatar", "🧑‍💻"),
            data.get("title", ""),
            data.get("content", ""),
            tags_json
        ))
        pid = c.lastrowid
        c.execute("SELECT * FROM community_posts WHERE id = ?;", (pid,))
        new_post = dict(c.fetchone())
        new_post["tags"] = data.get("tags", [])
        return new_post


def like_community_post(post_id):
    with get_db() as conn:
        c = conn.cursor()
        c.execute("UPDATE community_posts SET likes = likes + 1 WHERE id = ?;", (post_id,))
        c.execute("SELECT likes FROM community_posts WHERE id = ?;", (post_id,))
        row = c.fetchone()
        return row[0] if row else None


def get_community_groups():
    with get_db() as conn:
        c = conn.cursor()
        c.execute("SELECT * FROM community_groups ORDER BY id ASC;")
        groups = []
        for r in c.fetchall():
            grp = dict(r)
            try:
                grp["membersList"] = json.loads(grp["membersList"])
            except Exception:
                grp["membersList"] = []
            groups.append(grp)
        return groups


def join_community_group(group_id):
    with get_db() as conn:
        c = conn.cursor()
        c.execute("UPDATE community_groups SET members = members + 1 WHERE id = ?;", (group_id,))
        c.execute("SELECT members FROM community_groups WHERE id = ?;", (group_id,))
        row = c.fetchone()
        return row[0] if row else None


def get_courses():
    with get_db() as conn:
        c = conn.cursor()
        c.execute("SELECT * FROM courses ORDER BY id ASC;")
        return [dict(r) for r in c.fetchall()]


def enroll_course(course_id):
    with get_db() as conn:
        c = conn.cursor()
        c.execute("SELECT * FROM courses WHERE id = ?;", (course_id,))
        row = c.fetchone()
        if not row:
            return None
        course = dict(row)
        if course["progress"] == 0:
            c.execute("UPDATE courses SET progress = 5, enrolled = enrolled + 1 WHERE id = ?;", (course_id,))
            course["progress"] = 5
            course["enrolled"] += 1
        return course


def update_course_progress(course_id, progress):
    with get_db() as conn:
        c = conn.cursor()
        c.execute("UPDATE courses SET progress = ? WHERE id = ?;", (progress, course_id))
        c.execute("SELECT * FROM courses WHERE id = ?;", (course_id,))
        row = c.fetchone()
        return dict(row) if row else None


def get_notifications():
    with get_db() as conn:
        c = conn.cursor()
        c.execute("SELECT * FROM notifications ORDER BY id DESC;")
        notifs = []
        for r in c.fetchall():
            item = dict(r)
            item["read"] = bool(item.get("read", 0))
            notifs.append(item)
        return notifs


def mark_notification_read(notif_id):
    with get_db() as conn:
        c = conn.cursor()
        c.execute("UPDATE notifications SET read = 1 WHERE id = ?;", (notif_id,))
        return c.rowcount > 0


def clear_notifications():
    with get_db() as conn:
        c = conn.cursor()
        c.execute("DELETE FROM notifications;")
        return True


def get_conversations():
    with get_db() as conn:
        c = conn.cursor()
        c.execute("SELECT * FROM conversations ORDER BY id ASC;")
        convs = []
        for r in c.fetchall():
            item = dict(r)
            item["online"] = bool(item.get("online", 1))
            convs.append(item)
        return convs


def get_chat_history(conversation_id):
    with get_db() as conn:
        c = conn.cursor()
        c.execute("SELECT sender, text, time FROM chat_messages WHERE conversationId = ? ORDER BY id ASC;", (conversation_id,))
        return [dict(r) for r in c.fetchall()]


def send_message(conversation_id, sender, text):
    with get_db() as conn:
        c = conn.cursor()
        c.execute("""
            INSERT INTO chat_messages (conversationId, sender, text, time)
            VALUES (?, ?, ?, 'Just now');
        """, (conversation_id, sender, text))
        c.execute("""
            UPDATE conversations SET lastMsg = ?, time = 'Just now' WHERE id = ?;
        """, (text, conversation_id))
        return {"sender": sender, "text": text, "time": "Just now"}


def get_settings():
    with get_db() as conn:
        c = conn.cursor()
        c.execute("SELECT * FROM user_settings WHERE id = 1;")
        row = c.fetchone()
        if not row:
            return {
                "emailNotifs": True, "jobAlerts": True, "weeklyDigest": True,
                "darkMode": False, "profileVisibility": "public", "twoFactorAuth": False
            }
        item = dict(row)
        return {
            "emailNotifs": bool(item.get("emailNotifs", 1)),
            "jobAlerts": bool(item.get("jobAlerts", 1)),
            "weeklyDigest": bool(item.get("weeklyDigest", 1)),
            "darkMode": bool(item.get("darkMode", 0)),
            "profileVisibility": item.get("profileVisibility", "public"),
            "twoFactorAuth": bool(item.get("twoFactorAuth", 0))
        }


def update_settings(updates):
    with get_db() as conn:
        c = conn.cursor()
        current = get_settings()
        current.update(updates)
        c.execute("""
            UPDATE user_settings SET 
                emailNotifs = ?, jobAlerts = ?, weeklyDigest = ?,
                darkMode = ?, profileVisibility = ?, twoFactorAuth = ?,
                updated_at = CURRENT_TIMESTAMP
            WHERE id = 1;
        """, (
            1 if current["emailNotifs"] else 0,
            1 if current["jobAlerts"] else 0,
            1 if current["weeklyDigest"] else 0,
            1 if current["darkMode"] else 0,
            current["profileVisibility"],
            1 if current["twoFactorAuth"] else 0
        ))
        return current


def get_resume():
    with get_db() as conn:
        c = conn.cursor()
        c.execute("SELECT * FROM resume WHERE id = 1;")
        row = c.fetchone()
        if not row:
            return None
        res = dict(row)
        try:
            res["experience"] = json.loads(res["experience"])
        except Exception:
            res["experience"] = []
        try:
            res["projects"] = json.loads(res["projects"])
        except Exception:
            res["projects"] = []
        return res


def update_resume(updates):
    with get_db() as conn:
        c = conn.cursor()
        current = get_resume() or {}
        current.update(updates)
        exp_json = json.dumps(current.get("experience", []))
        proj_json = json.dumps(current.get("projects", []))
        c.execute("""
            UPDATE resume SET 
                fullName = ?, roleTitle = ?, email = ?, phone = ?, location = ?,
                summary = ?, skills = ?, experience = ?, projects = ?,
                activeTemplate = ?, updated_at = CURRENT_TIMESTAMP
            WHERE id = 1;
        """, (
            current.get("fullName"), current.get("roleTitle"), current.get("email"),
            current.get("phone"), current.get("location"), current.get("summary"),
            current.get("skills"), exp_json, proj_json, current.get("activeTemplate", 1)
        ))
        return get_resume()
