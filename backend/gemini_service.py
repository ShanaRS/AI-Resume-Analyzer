import os
from dotenv import load_dotenv
from google import genai

# Load .env
load_dotenv()

# Create Gemini client
client = genai.Client(api_key=os.getenv("GEMINI_API_KEY"))

def get_ai_feedback(resume_text, job_description):
    prompt = f"""
You are an ATS Resume Expert.

Analyze the following resume against the job description.

Resume:
{resume_text}

Job Description:
{job_description}

Provide:
1. Overall Feedback
2. Strengths
3. Weaknesses
4. Suggestions to Improve

Keep the response short and easy to understand.
"""

    response = client.models.generate_content(
        model="gemini-flash-latest",
        contents=prompt,
    )

    return response.text


if __name__ == "__main__":
    feedback = get_ai_feedback(
        "Java, React, SQL",
        "Looking for Java, React, Docker developer"
    )

    print(feedback)