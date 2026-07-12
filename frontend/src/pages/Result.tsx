import { useLocation, useNavigate } from "react-router-dom";
import ReactMarkdown from "react-markdown";
import ScoreCard from "../components/ScoreCard";
import ProgressBar from "../components/ProgressBar";
import SkillBadge from "../components/SkillBadge";
import StatsCard from "../components/StatsCard";

function Result() {
  const location = useLocation();
  const navigate = useNavigate();

  const data = location.state;

  if (!data) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-100">
        <div className="rounded-xl bg-white p-8 text-center shadow-lg">
          <h1 className="mb-4 text-2xl font-bold">
            No Resume Analysis Found
          </h1>

          <button
            onClick={() => navigate("/upload")}
            className="rounded-lg bg-blue-600 px-6 py-3 text-white hover:bg-blue-700"
          >
            Upload Resume
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-100 px-4 py-10">
      <div className="mx-auto max-w-6xl rounded-2xl bg-white p-8 shadow-xl">

        {/* Heading */}
        <h1 className="mb-10 text-center text-4xl font-bold text-gray-800">
          Resume Analysis
        </h1>

        {/* Score Card */}
        <div className="mb-6">
          <ScoreCard score={data.score} />
        </div>

        {/* Progress Bar */}
        <div className="mb-10">
          <ProgressBar score={data.score} />
        </div>

        {/* Statistics */}
        <div className="mb-10 grid gap-6 md:grid-cols-3">
          <StatsCard
            title="ATS Score"
            value={`${data.score}%`}
            color="text-blue-600"
          />

          <StatsCard
            title="Matched Skills"
            value={data.matched.length}
            color="text-green-600"
          />

          <StatsCard
            title="Missing Skills"
            value={data.missing.length}
            color="text-red-600"
          />
        </div>

        {/* Resume File */}
        <div className="mb-10 rounded-xl border bg-white p-6 shadow-sm">
          <h2 className="mb-2 text-2xl font-bold">
            Resume File
          </h2>

          <p className="text-lg text-gray-600">
            {data.filename}
          </p>
        </div>

        {/* Skills */}
        <div className="grid gap-8 md:grid-cols-2">

          {/* Matched Skills */}
          <div className="rounded-xl border border-green-300 bg-green-50 p-6 shadow">
            <h2 className="mb-5 text-2xl font-bold text-green-700">
              ✅ Matched Skills
            </h2>

            {data.matched.length > 0 ? (
              <div className="flex flex-wrap gap-3">
                {data.matched.map((skill: string, index: number) => (
                  <SkillBadge
                    key={index}
                    skill={skill}
                    type="matched"
                  />
                ))}
              </div>
            ) : (
              <p>No matching skills found.</p>
            )}
          </div>

          {/* Missing Skills */}
          <div className="rounded-xl border border-red-300 bg-red-50 p-6 shadow">
            <h2 className="mb-5 text-2xl font-bold text-red-700">
              ❌ Missing Skills
            </h2>

            {data.missing.length > 0 ? (
              <div className="flex flex-wrap gap-3">
                {data.missing.map((skill: string, index: number) => (
                  <SkillBadge
                    key={index}
                    skill={skill}
                    type="missing"
                  />
                ))}
              </div>
            ) : (
              <p>Excellent! No missing skills 🎉</p>
            )}
          </div>

        </div>

        {/* AI Feedback */}
        <div className="mt-10 rounded-xl border border-blue-200 bg-blue-50 p-6 shadow">
          <h2 className="mb-5 text-2xl font-bold text-blue-700">
            🤖 AI Resume Feedback
          </h2>

          <div className="prose max-w-none">
            <ReactMarkdown>
              {data.ai_feedback}
            </ReactMarkdown>
          </div>
        </div>

        {/* Buttons */}
        <div className="mt-12 flex justify-center">
          <button
            onClick={() => navigate("/upload")}
            className="rounded-lg bg-blue-600 px-8 py-3 text-lg font-semibold text-white transition hover:bg-blue-700"
          >
            Analyze Another Resume
          </button>
        </div>

      </div>
    </div>
  );
}

export default Result;