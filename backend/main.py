import json

from recommender import recommend_internships, recommend_candidates
from skill_gap import skill_gap_analysis
from readiness import career_readiness
from roadmap import generate_roadmap


# ==============================
# 1. Load Data
# ==============================

with open("data/students.json", "r") as file:
    student_data = json.load(file)

with open("data/internship.json", "r") as file:
    internship_data = json.load(file)

with open("data/job.json", "r") as file:
    job_data = json.load(file)


print("Students:", len(student_data))
print("Internships:", len(internship_data))
print("Jobs:", len(job_data))


# ==============================
# 2. Select Student
# ==============================

student = student_data[0]


# ==============================
# 3. Career Readiness
# ==============================

readiness = career_readiness(student)

print("\n==============================")
print("CAREER READINESS")
print("==============================")

print(
    student["name"],
    "→",
    readiness,
    "%"
)


# ==============================
# 4. Internship Recommendations
# ==============================

recommendations = recommend_internships(
    student,
    internship_data
)

print("\n==============================")
print("TOP INTERNSHIPS")
print("==============================")

for recommendation in recommendations[:3]:

    print(
        recommendation["title"],
        "→",
        recommendation["matchScore"],
        "%"
    )


# ==============================
# 5. Best Internship
# ==============================

best_internship_id = recommendations[0]["internshipId"]

best_internship = None

for internship in internship_data:

    if internship["id"] == best_internship_id:
        best_internship = internship
        break


# ==============================
# 6. Skill Gap
# ==============================

gap = skill_gap_analysis(
    student,
    best_internship
)

print("\n==============================")
print("SKILL GAP")
print("==============================")

print("Matched Skills:", gap["matchedSkills"])
print("Missing Skills:", gap["missingSkills"])


# ==============================
# 7. Learning Roadmap
# ==============================

roadmap = generate_roadmap(
    student,
    best_internship
)

print("\n==============================")
print("LEARNING ROADMAP")
print("==============================")

for item in roadmap:

    print(
        item["skill"],
        "→",
        item["action"]
    )


# ==============================
# 8. Candidate Matching
# ==============================

job = job_data[0]

candidates = recommend_candidates(
    job,
    student_data
)

print("\n==============================")
print("TOP CANDIDATES")
print("==============================")

for candidate in candidates[:3]:

    print(
        candidate["studentName"],
        "→",
        candidate["matchScore"],
        "%"
    )