"""
BridgeMaker Career Readiness Calculator
Scores a student's overall career readiness (0-100) based on skills, projects, and assessment.
"""


def career_readiness(student):
    """
    Computes a career readiness score from 0-100 for a given student dict.
    Formula:
        50% avg skill score
        20% project score (20 pts per project, max 100)
        30% assessment score
    """
    if not student:
        return 0

    skills = student.get("skills", [])
    skill_scores = []

    for skill in skills:
        if isinstance(skill, dict):
            skill_scores.append(skill.get("score", 0))
        elif isinstance(skill, (int, float)):
            skill_scores.append(skill)

    skill_score = sum(skill_scores) / len(skill_scores) if skill_scores else 0

    projects = student.get("projects", [])
    project_score = min(len(projects) * 20, 100)

    assessment_score = student.get("assessmentScore", 0)

    readiness_score = (
        skill_score * 0.50
        + project_score * 0.20
        + assessment_score * 0.30
    )

    return round(readiness_score, 2)