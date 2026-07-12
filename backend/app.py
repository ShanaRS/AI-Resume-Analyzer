from flask import Flask, request, jsonify
from flask_cors import CORS
import fitz
import os
from ats import calculate_ats_score
from gemini_service import get_ai_feedback

app = Flask(__name__)
CORS(app)

UPLOAD_FOLDER = "uploads"
os.makedirs(UPLOAD_FOLDER, exist_ok=True)


@app.route("/")
def home():
    return jsonify({
        "message": "Backend Running 🚀"
    })


@app.route("/upload", methods=["POST"])
def upload_resume():

    if "resume" not in request.files:
        return jsonify({
            "error": "No file uploaded"
        }), 400

    file = request.files["resume"]

    filepath = os.path.join(UPLOAD_FOLDER, file.filename)
    file.save(filepath)

    doc = fitz.open(filepath)

    resume_text = ""

    for page in doc:
        resume_text += page.get_text()

    doc.close()

    job_description = request.form.get("jobDescription", "")

    score, matched, missing = calculate_ats_score(
        resume_text,
        job_description
    )

    ai_feedback = get_ai_feedback(
        resume_text,
        job_description
    )

    return jsonify({
        "filename": file.filename,
        "score": score,
        "matched": matched,
        "missing": missing,
        "text": resume_text,
        "ai_feedback": ai_feedback
    })


if __name__ == "__main__":
    app.run(debug=True)