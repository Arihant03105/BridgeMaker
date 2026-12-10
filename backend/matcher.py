"""
BridgeMaker Core Matcher
Calculates coverage and proficiency match scores between student skills and opportunity/role requirements.
"""

from skill_normaliser import normalize_skill


def calculate_match(student, opportunity_or_role):
    if not student:
        return {
            "matchedSkills": [],
            "missingSkills": [],
            "coverageScore": 0,
            "proficiencyScore": 0,
            "matchScore": 0
        }

    # Extract student skills dictionary
    student_skills = {}
    for skill_data in student.get("skills", []):
        if isinstance(skill_data, dict):
            s_name = normalize_skill(skill_data.get("skill", ""))
            s_score = skill_data.get("score", 75)
        elif isinstance(skill_data, str):
            s_name = normalize_skill(skill_data)
            s_score = 75
        else:
            continue
        if s_name:
            student_skills[s_name] = s_score

    # Extract required skills from opportunity or role
    raw_required = opportunity_or_role.get("requiredSkills", [])
    if isinstance(raw_required, str):
        try:
            import json
            raw_required = json.loads(raw_required)
        except Exception:
            raw_required = [s.strip() for s in raw_required.split(",") if s.strip()]

    required_skills = []
    original_skills_map = {}
    for skill in raw_required:
        normalized = normalize_skill(skill)
        if normalized:
            required_skills.append(normalized)
            original_skills_map[normalized] = skill

    matched_skills = []
    missing_skills = []

    for skill in required_skills:
        orig = original_skills_map.get(skill, skill.title())
        if skill in student_skills:
            if orig not in matched_skills:
                matched_skills.append(orig)
        else:
            if orig not in missing_skills:
                missing_skills.append(orig)

    total_req = len(required_skills)
    if total_req > 0:
        coverage_score = (len(matched_skills) / total_req) * 100
    else:
        coverage_score = 100.0

    if matched_skills:
        proficiency_scores = []
        for s in matched_skills:
            norm = normalize_skill(s)
            score = student_skills.get(norm, 75)
            proficiency_scores.append(score)
        proficiency_score = sum(proficiency_scores) / len(proficiency_scores)
    else:
        proficiency_score = 0.0

    final_score = (coverage_score * 0.60) + (proficiency_score * 0.40)

    return {
        "matchedSkills": matched_skills,
        "missingSkills": missing_skills,
        "coverageScore": round(coverage_score, 2),
        "proficiencyScore": round(proficiency_score, 2),
        "matchScore": round(final_score, 2)
    }