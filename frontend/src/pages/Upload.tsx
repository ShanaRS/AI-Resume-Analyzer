import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/api";

function Upload() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [jobTitle, setJobTitle] = useState("");
  const [experience, setExperience] = useState("");
  const [jobDescription, setJobDescription] = useState("");
  const [resume, setResume] = useState<File | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!resume) {
      alert("Please upload your resume.");
      return;
    }

    const formData = new FormData();

    formData.append("resume", resume);
    formData.append("name", name);
    formData.append("jobTitle", jobTitle);
    formData.append("experience", experience);
    formData.append("jobDescription", jobDescription);

    try {
      const response = await api.post("/upload", formData);

      console.log(response.data);

      navigate("/result", {
        state: response.data,
      });

    } catch (error) {
      console.error(error);
      alert("Something went wrong!");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-100 p-6">
      <div className="w-full max-w-2xl rounded-2xl bg-white p-8 shadow-lg">
        <h1 className="mb-6 text-center text-3xl font-bold">
          Upload Your Resume
        </h1>

        <form onSubmit={handleSubmit} className="space-y-5">

          {/* Full Name */}
          <div>
            <label className="mb-2 block font-semibold">
              Full Name
            </label>

            <input
              type="text"
              placeholder="Enter your name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full rounded-lg border p-3"
              required
            />
          </div>

          {/* Job Title */}
          <div>
            <label className="mb-2 block font-semibold">
              Job Title
            </label>

            <input
              type="text"
              placeholder="Frontend Developer"
              value={jobTitle}
              onChange={(e) => setJobTitle(e.target.value)}
              className="w-full rounded-lg border p-3"
              required
            />
          </div>

          {/* Experience */}
          <div>
            <label className="mb-2 block font-semibold">
              Years of Experience
            </label>

            <input
              type="number"
              placeholder="2"
              value={experience}
              onChange={(e) => setExperience(e.target.value)}
              className="w-full rounded-lg border p-3"
              required
            />
          </div>

          {/* Job Description */}
          <div>
            <label className="mb-2 block font-semibold">
              Job Description
            </label>

            <textarea
              rows={6}
              placeholder="Paste the job description here..."
              value={jobDescription}
              onChange={(e) => setJobDescription(e.target.value)}
              className="w-full rounded-lg border p-3"
              required
            />
          </div>

          {/* Resume */}
          <div>
            <label className="mb-2 block font-semibold">
              Resume (PDF)
            </label>

            <input
              type="file"
              accept=".pdf"
              onChange={(e) => {
                if (e.target.files && e.target.files.length > 0) {
                  setResume(e.target.files[0]);
                }
              }}
              className="w-full"
              required
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full rounded-lg bg-blue-600 p-4 font-semibold text-white hover:bg-blue-700"
          >
            Analyze Resume
          </button>

        </form>
      </div>
    </div>
  );
}

export default Upload;