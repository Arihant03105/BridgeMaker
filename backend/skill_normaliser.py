"""
BridgeMaker Skill Normalizer
Normalizes skill variations, abbreviations, and common synonyms to canonical skill names.
"""

SKILL_MAPPING = {
    # Programming Languages
    "py": "python",
    "python3": "python",
    "js": "javascript",
    "es6": "javascript",
    "es6+": "javascript",
    "ts": "typescript",
    "c++": "cpp",
    "golang": "go",
    
    # Frontend Frameworks & Libraries
    "react": "react",
    "react.js": "react",
    "reactjs": "react",
    "react native": "react native",
    "vue": "vue",
    "vue.js": "vue",
    "vuejs": "vue",
    "angular": "angular",
    "angular.js": "angular",
    "angularjs": "angular",
    "tailwind": "tailwind css",
    "tailwindcss": "tailwind css",
    "html": "html5",
    "html5": "html5",
    "css": "css3",
    "css3": "css3",
    
    # Backend & Databases
    "node": "node.js",
    "nodejs": "node.js",
    "express": "express.js",
    "expressjs": "express.js",
    "rest api": "rest api development",
    "rest apis": "rest api development",
    "rest api integration": "rest api development",
    "restapis": "rest api development",
    "restful api": "rest api development",
    "fastapi": "fastapi",
    "flask": "flask",
    "django": "django",
    "spring": "spring boot",
    "springboot": "spring boot",
    "sql": "sql",
    "database": "sql",
    "database management": "sql",
    "rdbms": "sql",
    "postgres": "postgresql",
    "postgresql": "postgresql",
    "mongo": "mongodb",
    "mongodb": "mongodb",
    
    # AI / ML / Data Science
    "nlp": "natural language processing",
    "natural language processing": "natural language processing",
    "cv": "computer vision",
    "computer vision": "computer vision",
    "ml": "machine learning",
    "machine learning": "machine learning",
    "dl": "deep learning",
    "deep learning": "deep learning",
    "ai": "artificial intelligence",
    "artificial intelligence": "artificial intelligence",
    "scikit learn": "scikit-learn",
    "scikitlearn": "scikit-learn",
    "sklearn": "scikit-learn",
    "tf": "tensorflow",
    "tensorflow": "tensorflow",
    "pytorch": "pytorch",
    "torch": "pytorch",
    "pandas": "pandas",
    "numpy": "numpy",
    "powerbi": "power bi",
    "power bi": "power bi",
    "tableau": "tableau",
    
    # Core CS & DevOps
    "dsa": "data structures",
    "data structures": "data structures",
    "data structures & algorithms": "data structures",
    "algorithms": "algorithms",
    "system design": "system design",
    "git": "git",
    "github": "git",
    "version control": "git",
    "docker": "docker",
    "k8s": "kubernetes",
    "kubernetes": "kubernetes",
    "aws": "aws",
    "gcp": "gcp",
    "azure": "azure",
    "ci/cd": "ci/cd",
}

def normalize_skill(skill):
    if not skill:
        return ""
    cleaned = skill.strip().lower()
    return SKILL_MAPPING.get(cleaned, cleaned)
