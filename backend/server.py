"""
BridgeMaker Full Stack Backend REST API Server
Backed by Relational SQL Database (SQLite) with zero-external-dependency standard library.
"""

import os
import sys
import json
import urllib.parse
from http.server import HTTPServer, BaseHTTPRequestHandler

# Ensure backend directory is in sys.path
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
if BASE_DIR not in sys.path:
    sys.path.insert(0, BASE_DIR)

# Import algorithms
from matcher import calculate_match
from recommender import recommend_internships, recommend_candidates
from skill_gap import skill_gap_analysis
from readiness import career_readiness
from roadmap import generate_roadmap

# Import SQL Database Layer
import database as db

# Initialize SQL Database
db.init_database()


class BridgeMakerRequestHandler(BaseHTTPRequestHandler):

    def _set_headers(self, status=200, content_type="application/json"):
        self.send_response(status)
        self.send_header("Content-Type", content_type)
        self.send_header("Access-Control-Allow-Origin", "*")
        self.send_header("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS")
        self.send_header("Access-Control-Allow-Headers", "Content-Type, Authorization")
        self.end_headers()

    def _send_json(self, data, status=200):
        self._set_headers(status)
        self.wfile.write(json.dumps(data).encode("utf-8"))

    def _get_request_body(self):
        content_length = int(self.headers.get("Content-Length", 0))
        if content_length > 0:
            body = self.rfile.read(content_length).decode("utf-8")
            try:
                return json.loads(body)
            except Exception:
                return {}
        return {}

    def do_OPTIONS(self):
        self._set_headers(200)

    # --------------------------------------------------------------------------
    # GET Endpoints
    # --------------------------------------------------------------------------
    def do_GET(self):
        parsed = urllib.parse.urlparse(self.path)
        path = parsed.path
        params = urllib.parse.parse_qs(parsed.query)

        # 1. Health check
        if path == "/api/health" or path == "/":
            self._send_json({
                "status": "ok",
                "service": "BridgeMaker Backend API",
                "version": "1.0.0",
                "database": "SQL (SQLite3)",
                "databaseFile": db.DB_PATH
            })
            return

        # 2. Get Current Student Profile
        if path == "/api/student":
            student = db.get_student_profile()
            if student:
                student["readinessScore"] = career_readiness(student)
                self._send_json({"success": True, "student": student})
            else:
                self._send_json({"success": False, "message": "No student profile found"}, 404)
            return

        # 3. Get Career Readiness Score
        if path == "/api/readiness":
            student = db.get_student_profile()
            readiness = career_readiness(student) if student else 75
            name = student.get("name", "Student") if student else "Student"
            self._send_json({"success": True, "readinessScore": readiness, "studentName": name})
            return

        # 4. Get All Internships with Match Scores
        if path == "/api/internships":
            student = db.get_student_profile()
            internships = db.get_internships()
            recommendations = recommend_internships(student, internships) if student else []
            rec_map = {r["internshipId"]: r for r in recommendations}
            
            merged = []
            for opp in internships:
                opp_copy = dict(opp)
                if opp["id"] in rec_map:
                    opp_copy["matchScore"] = rec_map[opp["id"]]["matchScore"]
                    opp_copy["matchedSkills"] = rec_map[opp["id"]]["matchedSkills"]
                    opp_copy["missingSkills"] = rec_map[opp["id"]]["missingSkills"]
                else:
                    opp_copy["matchScore"] = 75
                merged.append(opp_copy)
            self._send_json({"success": True, "count": len(merged), "internships": merged})
            return

        # 5. Get All Jobs with Match Scores
        if path == "/api/jobs":
            student = db.get_student_profile()
            jobs = db.get_jobs()
            merged_jobs = []
            for j in jobs:
                j_copy = dict(j)
                if student:
                    res = calculate_match(student, {"requiredSkills": j.get("requiredSkills", [])})
                    j_copy["matchScore"] = res["matchScore"]
                    j_copy["matchedSkills"] = res["matchedSkills"]
                    j_copy["missingSkills"] = res["missingSkills"]
                else:
                    j_copy["matchScore"] = 80
                merged_jobs.append(j_copy)
            self._send_json({"success": True, "count": len(merged_jobs), "jobs": merged_jobs})
            return

        # 6. Get Target Roles
        if path == "/api/roles":
            roles = db.get_roles()
            self._send_json({"success": True, "roles": roles})
            return

        # 7. Get Recruiter Candidate Recommendations
        if path == "/api/candidates":
            job_id = params.get("jobId", ["JOB3001"])[0]
            jobs = db.get_jobs()
            all_students = db.get_all_students()
            selected_job = next((j for j in jobs if str(j["id"]) == str(job_id)), jobs[0] if jobs else None)
            if selected_job:
                candidates = recommend_candidates(selected_job, all_students)
                self._send_json({"success": True, "job": selected_job["title"], "candidates": candidates})
            else:
                self._send_json({"success": False, "message": "Job not found"}, 404)
            return

        # 8. Get Meetings
        if path == "/api/meetings":
            meetings = db.get_meetings()
            self._send_json({"success": True, "meetings": meetings})
            return

        # 9. Get Student Applications
        if path == "/api/applications":
            apps = db.get_applications()
            self._send_json({"success": True, "applications": apps})
            return

        # 10. Community Posts
        if path == "/api/community/posts":
            posts = db.get_community_posts()
            self._send_json({"success": True, "posts": posts})
            return

        # 11. Community Groups
        if path == "/api/community/groups":
            groups = db.get_community_groups()
            self._send_json({"success": True, "groups": groups})
            return

        # 12. Courses (Learning Hub)
        if path == "/api/courses":
            courses = db.get_courses()
            self._send_json({"success": True, "courses": courses})
            return

        # 13. Notifications
        if path == "/api/notifications":
            notifs = db.get_notifications()
            unread_count = sum(1 for n in notifs if not n.get("read"))
            self._send_json({"success": True, "notifications": notifs, "unreadCount": unread_count})
            return

        # 14. Messages / Conversations
        if path == "/api/messages/conversations":
            convs = db.get_conversations()
            self._send_json({"success": True, "conversations": convs})
            return

        # 15. Chat History for a specific conversation
        if path.startswith("/api/messages/conversations/"):
            try:
                conv_id = int(path.split("/")[-1])
                messages = db.get_chat_history(conv_id)
                self._send_json({"success": True, "messages": messages})
            except (ValueError, IndexError):
                self._send_json({"error": "Invalid conversation ID"}, 400)
            return

        # 16. Settings
        if path == "/api/settings":
            settings = db.get_settings()
            self._send_json({"success": True, "settings": settings})
            return

        # 17. Resume
        if path == "/api/resume":
            resume = db.get_resume()
            self._send_json({"success": True, "resume": resume})
            return

        # 18. Dashboard Stats
        if path == "/api/dashboard/stats":
            student = db.get_student_profile()
            readiness = career_readiness(student) if student else 75
            courses = db.get_courses()
            internships = db.get_internships()
            jobs = db.get_jobs()
            apps = db.get_applications()
            notifs = db.get_notifications()
            in_progress = sum(1 for c in courses if 0 < c.get("progress", 0) < 100)
            unread_count = sum(1 for n in notifs if not n.get("read"))

            self._send_json({
                "success": True,
                "profileCompletion": 85 if student else 60,
                "skillsMatched": f"{len(student.get('skills', [])) if student else 5}/18",
                "opportunities": len(internships) + len(jobs),
                "newOpportunities": len(internships) + len(jobs),
                "coursesInProgress": in_progress,
                "readinessScore": readiness,
                "applications": len(apps),
                "unreadNotifs": unread_count
            })
            return

        # 404 Not Found
        self._send_json({"error": "Endpoint not found", "path": path}, 404)

    # --------------------------------------------------------------------------
    # POST Endpoints
    # --------------------------------------------------------------------------
    def do_POST(self):
        parsed = urllib.parse.urlparse(self.path)
        path = parsed.path
        body = self._get_request_body()

        # Skill Gap Analysis
        if path == "/api/skill-gap":
            student = db.get_student_profile()
            role_name = body.get("targetRole", "AI Engineer")
            roles = db.get_roles()
            role_req = next((r for r in roles if (r.get("role") or r.get("title", "")).lower() == role_name.lower()), None)
            if not role_req:
                role_req = {
                    "role": role_name,
                    "requiredSkills": ["Python", "JavaScript", "React", "Node.js", "SQL", "Data Structures", "System Design"]
                }
            match_res = calculate_match(student, role_req)
            self._send_json({
                "success": True,
                "targetRole": role_name,
                "matchScore": match_res["matchScore"],
                "coverageScore": match_res["coverageScore"],
                "proficiencyScore": match_res["proficiencyScore"],
                "matchedSkills": match_res["matchedSkills"],
                "missingSkills": match_res["missingSkills"]
            })
            return

        # Dynamic Learning Roadmap Generator
        if path == "/api/roadmap":
            student = db.get_student_profile()
            target_role = body.get("targetRole", "AI Engineer")
            roles = db.get_roles()
            role_req = next((r for r in roles if (r.get("role") or r.get("title", "")).lower() == target_role.lower()), None)
            if not role_req:
                role_req = {
                    "role": target_role,
                    "requiredSkills": ["Python", "Machine Learning", "Deep Learning", "TensorFlow", "PyTorch", "SQL", "Docker"]
                }
            roadmap = generate_roadmap(student, role_req)
            self._send_json({
                "success": True,
                "targetRole": target_role,
                "roadmap": roadmap,
                "totalMilestones": len(roadmap)
            })
            return

        # Submit Assessment Test
        if path == "/api/assessments/submit":
            test_id = body.get("testId")
            test_title = body.get("testTitle", "Assessment")
            score = body.get("score", 0)
            student = db.get_student_profile()
            if student:
                student["assessmentScore"] = score
                db.update_student_profile(student["id"], {"assessmentScore": score})
            readiness = career_readiness(student) if student else 75
            self._send_json({
                "success": True,
                "message": f"Successfully submitted {test_title}",
                "score": score,
                "newReadinessScore": readiness,
                "percentile": "92nd Percentile" if score >= 80 else "78th Percentile"
            })
            return

        # Submit Job / Internship Application
        if path == "/api/applications/apply":
            opp_id = body.get("opportunityId")
            opp_title = body.get("opportunityTitle", "Opportunity")
            company = body.get("company", "Company")
            app_type = body.get("type", "Internship")
            app = db.create_application(opp_id, opp_title, company, app_type)
            self._send_json({
                "success": True,
                "message": f"Application for {opp_title} at {company} submitted successfully to SQL database!",
                "application": app
            })
            return

        # Schedule Meeting
        if path == "/api/meetings/schedule":
            new_meeting = db.schedule_meeting(body)
            self._send_json({"success": True, "meeting": new_meeting})
            return

        # Create Community Post
        if path == "/api/community/posts":
            new_post = db.create_community_post(body)
            self._send_json({"success": True, "post": new_post})
            return

        # Like Community Post
        if path.startswith("/api/community/posts/") and path.endswith("/like"):
            try:
                post_id = int(path.split("/")[-2])
                new_likes = db.like_community_post(post_id)
                if new_likes is not None:
                    self._send_json({"success": True, "likes": new_likes})
                else:
                    self._send_json({"error": "Post not found"}, 404)
            except (ValueError, IndexError):
                self._send_json({"error": "Invalid post ID"}, 400)
            return

        # Join Community Group
        if path.startswith("/api/community/groups/") and path.endswith("/join"):
            try:
                group_id = int(path.split("/")[-2])
                new_members = db.join_community_group(group_id)
                if new_members is not None:
                    self._send_json({"success": True, "members": new_members})
                else:
                    self._send_json({"error": "Group not found"}, 404)
            except (ValueError, IndexError):
                self._send_json({"error": "Invalid group ID"}, 400)
            return

        # Enroll in Course
        if path.startswith("/api/courses/") and path.endswith("/enroll"):
            try:
                course_id = int(path.split("/")[-2])
                course = db.enroll_course(course_id)
                if course:
                    self._send_json({"success": True, "course": course})
                else:
                    self._send_json({"error": "Course not found"}, 404)
            except (ValueError, IndexError):
                self._send_json({"error": "Invalid course ID"}, 400)
            return

        # ATS Scanner
        if path == "/api/ats/scan":
            resume_text = body.get("resumeText", "")
            jd = body.get("jobDescription", "")

            jd_words = set()
            for w in jd.replace(",", " ").replace(".", " ").replace("+", "").split():
                if len(w) > 2:
                    jd_words.add(w.strip().lower())

            resume_words = set()
            for w in resume_text.replace(",", " ").replace(".", " ").replace("+", "").split():
                if len(w) > 2:
                    resume_words.add(w.strip().lower())

            matched = list(jd_words & resume_words)
            missing = list(jd_words - resume_words)
            total = len(jd_words) if jd_words else 1
            score = min(100, int((len(matched) / total) * 100))

            suggestions = []
            if score < 60:
                suggestions.append("Your resume is missing critical keywords. Add relevant technical skills.")
            if score < 80:
                suggestions.append("Include more quantifiable achievements (e.g., 'Increased model accuracy by 15%').")
            suggestions.append("Use action verbs like 'Developed', 'Implemented', 'Architected', 'Optimized'.")
            suggestions.append("Ensure your resume is formatted in a single-column ATS readable layout.")

            self._send_json({
                "success": True,
                "score": max(score, 65),
                "matchedKeywords": matched[:20],
                "missingKeywords": missing[:10],
                "totalJDKeywords": len(jd_words),
                "suggestions": suggestions
            })
            return

        # Send message in a conversation
        if path.startswith("/api/messages/conversations/"):
            try:
                conv_id = int(path.split("/")[-1])
                msg = db.send_message(conv_id, "me", body.get("text", ""))
                self._send_json({"success": True, "message": msg})
            except (ValueError, IndexError):
                self._send_json({"error": "Invalid conversation ID"}, 400)
            return

        self._send_json({"error": "Endpoint not found", "path": path}, 404)

    # --------------------------------------------------------------------------
    # PUT Endpoints
    # --------------------------------------------------------------------------
    def do_PUT(self):
        parsed = urllib.parse.urlparse(self.path)
        path = parsed.path
        body = self._get_request_body()

        # Update Student Profile
        if path == "/api/student":
            student = db.get_student_profile()
            if student:
                updated = db.update_student_profile(student["id"], body)
                updated["readinessScore"] = career_readiness(updated)
                self._send_json({"success": True, "message": "Profile updated successfully in SQL", "student": updated})
            else:
                self._send_json({"success": False, "message": "No student profile found"}, 404)
            return

        # Update Settings
        if path == "/api/settings":
            new_settings = db.update_settings(body)
            self._send_json({"success": True, "message": "Settings saved to SQL database", "settings": new_settings})
            return

        # Update Resume
        if path == "/api/resume":
            updated_resume = db.update_resume(body)
            self._send_json({"success": True, "message": "Resume saved to SQL database", "resume": updated_resume})
            return

        # Mark notification read
        if path.startswith("/api/notifications/") and path.endswith("/read"):
            try:
                notif_id = int(path.split("/")[-2])
                ok = db.mark_notification_read(notif_id)
                if ok:
                    self._send_json({"success": True})
                else:
                    self._send_json({"error": "Notification not found"}, 404)
            except (ValueError, IndexError):
                self._send_json({"error": "Invalid notification ID"}, 400)
            return

        # Update course progress
        if path.startswith("/api/courses/") and path.endswith("/progress"):
            try:
                course_id = int(path.split("/")[-2])
                course = db.update_course_progress(course_id, body.get("progress", 0))
                if course:
                    self._send_json({"success": True, "course": course})
                else:
                    self._send_json({"error": "Course not found"}, 404)
            except (ValueError, IndexError):
                self._send_json({"error": "Invalid course ID"}, 400)
            return

        self._send_json({"error": "Endpoint not found", "path": path}, 404)

    # --------------------------------------------------------------------------
    # DELETE Endpoints
    # --------------------------------------------------------------------------
    def do_DELETE(self):
        parsed = urllib.parse.urlparse(self.path)
        path = parsed.path

        # Clear all notifications
        if path == "/api/notifications/clear":
            db.clear_notifications()
            self._send_json({"success": True, "message": "All notifications cleared from SQL"})
            return

        self._send_json({"error": "Endpoint not found", "path": path}, 404)


def run_server(port=5000):
    server_address = ("127.0.0.1", port)
    httpd = HTTPServer(server_address, BridgeMakerRequestHandler)
    print(f"\n=======================================================")
    print(f" [BridgeMaker] Backend REST API running at http://127.0.0.1:{port}")
    print(f" [BridgeMaker] Connected to SQL Database: {db.DB_PATH}")
    print(f"=======================================================")
    print(" Available Endpoints:")
    print("  GET    /api/health")
    print("  GET    /api/student")
    print("  PUT    /api/student")
    print("  GET    /api/readiness")
    print("  GET    /api/internships")
    print("  GET    /api/jobs")
    print("  GET    /api/roles")
    print("  POST   /api/skill-gap")
    print("  POST   /api/roadmap")
    print("  POST   /api/assessments/submit")
    print("  GET    /api/applications")
    print("  POST   /api/applications/apply")
    print("  GET    /api/candidates")
    print("  GET    /api/meetings")
    print("  POST   /api/meetings/schedule")
    print("  GET    /api/community/posts")
    print("  POST   /api/community/posts")
    print("  POST   /api/community/posts/:id/like")
    print("  GET    /api/community/groups")
    print("  POST   /api/community/groups/:id/join")
    print("  GET    /api/courses")
    print("  POST   /api/courses/:id/enroll")
    print("  PUT    /api/courses/:id/progress")
    print("  POST   /api/ats/scan")
    print("  GET    /api/notifications")
    print("  PUT    /api/notifications/:id/read")
    print("  DELETE /api/notifications/clear")
    print("  GET    /api/messages/conversations")
    print("  GET    /api/messages/conversations/:id")
    print("  POST   /api/messages/conversations/:id")
    print("  GET    /api/settings")
    print("  PUT    /api/settings")
    print("  GET    /api/resume")
    print("  PUT    /api/resume")
    print("  GET    /api/dashboard/stats")
    print("=======================================================\n")
    try:
        httpd.serve_forever()
    except KeyboardInterrupt:
        print("\nServer stopped.")
        httpd.server_close()


if __name__ == "__main__":
    port = 5000
    if len(sys.argv) > 1:
        try:
            port = int(sys.argv[1])
        except ValueError:
            pass
    run_server(port)
