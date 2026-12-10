"""
BridgeMaker Recommender Engine
Recommends top internships for a student and top candidates for a job.
Uses the core calculate_match engine from matcher.py.
"""

from matcher import calculate_match


def recommend_internships(student, internships):
    """Returns internships sorted by match score for a given student."""
    if not student or not internships:
        return []

    recommendations = []

    for internship in internships:
        result = calculate_match(student, internship)
        recommendations.append({
            "internshipId": internship["id"],
            "company": internship["company"],
            "title": internship["title"],
            "matchScore": result["matchScore"],
            "matchedSkills": result["matchedSkills"],
            "missingSkills": result["missingSkills"]
        })

    recommendations.sort(key=lambda x: x["matchScore"], reverse=True)
    return recommendations


def recommend_candidates(job, students):
    """Returns students sorted by match score for a given job."""
    if not students:
        return []

    recommendations = []

    for student in students:
        if not student:
            continue
        result = calculate_match(
            student,
            {"requiredSkills": job.get("requiredSkills", [])}
        )
        recommendations.append({
            "studentId": student.get("id"),
            "studentName": student.get("name", "Unknown"),
            "college": student.get("education", {}).get("college", "") if isinstance(student.get("education"), dict) else "",
            "targetRole": student.get("targetRole", ""),
            "matchScore": result["matchScore"],
            "matchedSkills": result["matchedSkills"],
            "missingSkills": result["missingSkills"]
        })

    recommendations.sort(key=lambda x: x["matchScore"], reverse=True)
    return recommendations