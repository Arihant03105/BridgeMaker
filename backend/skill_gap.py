"""
BridgeMaker Skill Gap Analyzer
Returns matched and missing skills for a student vs. a target role or opportunity.
"""

from matcher import calculate_match


def skill_gap_analysis(student, opportunity):
    """Returns matched and missing skills between student and an internship/job/role."""
    result = calculate_match(student, opportunity)

    return {
        "student": student.get("name", "Student"),
        "targetInternship": opportunity.get("title") or opportunity.get("role") or "Target Role",
        "missingSkills": result["missingSkills"],
        "matchedSkills": result["matchedSkills"],
        "matchScore": result["matchScore"],
        "coverageScore": result["coverageScore"],
        "proficiencyScore": result["proficiencyScore"]
    }