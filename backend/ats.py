import re

SKILLS = [
    "java",
    "python",
    "c",
    "c++",
    "html",
    "css",
    "javascript",
    "typescript",
    "react",
    "node",
    "express",
    "spring",
    "spring boot",
    "mysql",
    "sql",
    "mongodb",
    "git",
    "github",
    "docker",
    "aws",
    "rest",
    "api",
    "hibernate",
    "junit",
    "tensorflow",
    "numpy",
    "pandas",
    "scikit",
    "machine learning",
    "deep learning",
    "ai",
    "ml",
    "power bi",
    "tableau",
    "excel",
    "linux",
    "firebase"
]


def extract_skills(text):
    text = text.lower()

    found = []

    for skill in SKILLS:
        if skill in text:
            found.append(skill)

    return set(found)


def calculate_ats_score(resume_text, job_description):

    resume_skills = extract_skills(resume_text)

    job_skills = extract_skills(job_description)

    if len(job_skills) == 0:
        return 0, [], []

    matched = resume_skills.intersection(job_skills)

    missing = job_skills - resume_skills

    score = int((len(matched) / len(job_skills)) * 100)

    return score, list(matched), list(missing)