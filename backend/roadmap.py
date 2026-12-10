"""
BridgeMaker Learning Roadmap Generator
Generates a skill-based learning roadmap for a student targeting a specific role.
"""

from matcher import calculate_match

# Curated priority actions for common skills
SKILL_ACTIONS = {
    "python": {"priority": "High", "action": "Complete Python for Data Science & Automation (Coursera, 30 hrs)"},
    "machine learning": {"priority": "High", "action": "Take Hands-on ML with Scikit-learn and TensorFlow course"},
    "deep learning": {"priority": "High", "action": "Complete Deep Learning Specialization by Andrew Ng"},
    "tensorflow": {"priority": "High", "action": "Build 3 projects using TensorFlow (image classification, NLP)"},
    "pytorch": {"priority": "High", "action": "Complete PyTorch fundamentals and build a neural network project"},
    "natural language processing": {"priority": "High", "action": "Study Transformers, BERT, and Hugging Face library"},
    "data structures": {"priority": "High", "action": "Solve 100+ LeetCode problems on Arrays, Trees, and Graphs"},
    "algorithms": {"priority": "High", "action": "Practice Dynamic Programming, Backtracking, and Greedy algorithms"},
    "sql": {"priority": "Medium", "action": "Complete SQL for Data Analysis (Mode Analytics, free)"},
    "javascript": {"priority": "High", "action": "Master ES6+, Async/Await, and Closures via JavaScript.info"},
    "react": {"priority": "High", "action": "Build 2 full React apps with hooks, context, and REST API integration"},
    "node.js": {"priority": "Medium", "action": "Build a RESTful API with Node.js, Express, and MongoDB"},
    "rest api development": {"priority": "Medium", "action": "Design and document a REST API following OpenAPI/Swagger spec"},
    "docker": {"priority": "Medium", "action": "Learn Docker fundamentals: images, containers, volumes, Compose"},
    "kubernetes": {"priority": "Medium", "action": "Deploy a microservice app on Kubernetes using Minikube"},
    "aws": {"priority": "Medium", "action": "Get AWS Cloud Practitioner certification (AWS Training, free tier)"},
    "system design": {"priority": "Medium", "action": "Study Grokking the System Design Interview (Educative)"},
    "git": {"priority": "Low", "action": "Practice branching, merging, rebasing, and pull requests on GitHub"},
    "computer vision": {"priority": "Medium", "action": "Complete OpenCV + CNN image processing tutorial with projects"},
    "statistics": {"priority": "Medium", "action": "Complete Statistics for Data Science (Khan Academy + exercises)"},
    "linear algebra": {"priority": "Medium", "action": "Study 3Blue1Brown Essence of Linear Algebra (YouTube)"},
    "scikit-learn": {"priority": "High", "action": "Complete practical ML projects using Scikit-learn pipelines"},
    "pandas": {"priority": "Medium", "action": "Practice data wrangling with real datasets on Kaggle"},
    "numpy": {"priority": "Medium", "action": "Learn NumPy array operations and vectorized computations"},
    "java": {"priority": "High", "action": "Study Core Java OOP concepts, Collections, and Multithreading"},
    "spring boot": {"priority": "Medium", "action": "Build a REST API project with Spring Boot and JPA"},
    "ci/cd": {"priority": "Low", "action": "Set up a GitHub Actions pipeline for automated testing and deployment"},
}


def generate_roadmap(student, opportunity_or_role):
    """
    Generates a prioritized skill roadmap for the student based on missing skills.
    Uses curated action plans where available, falls back to generic.
    """
    result = calculate_match(student, opportunity_or_role)
    roadmap = []

    for skill in result["missingSkills"]:
        skill_key = skill.strip().lower()
        action_info = SKILL_ACTIONS.get(skill_key, {
            "priority": "High",
            "action": f"Learn and practice {skill} with hands-on projects"
        })
        roadmap.append({
            "skill": skill,
            "priority": action_info["priority"],
            "action": action_info["action"]
        })

    # Sort: High first, then Medium, then Low
    priority_order = {"High": 0, "Medium": 1, "Low": 2}
    roadmap.sort(key=lambda x: priority_order.get(x["priority"], 3))

    return roadmap