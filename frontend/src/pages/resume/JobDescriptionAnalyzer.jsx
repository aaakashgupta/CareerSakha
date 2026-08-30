import { useMemo, useState } from "react";
import {
  Target,
  Search,
  CheckCircle2,
  AlertCircle,
  XCircle,
} from "lucide-react";

const JobDescriptionAnalyzer = ({ data }) => {
  const [jobDescription, setJobDescription] = useState("");

  const analysis = useMemo(() => {
    const jd = jobDescription.toLowerCase();

    const skills = [
      "javascript",
      "react",
      "react.js",
      "node.js",
      "node",
      "express",
      "express.js",
      "mongodb",
      "mysql",
      "typescript",
      "next.js",
      "html",
      "css",
      "tailwind",
      "git",
      "github",
      "rest api",
      "api",
      "redux",
      "python",
      "java",
      "aws",
      "docker",
    ];

    const uniqueSkills = [...new Set(skills)];

    const foundKeywords = uniqueSkills.filter((keyword) =>
      jd.includes(keyword)
    );

    const resumeText = JSON.stringify(data || {}).toLowerCase();

    const matchedResumeKeywords = foundKeywords.filter(
      (keyword) => resumeText.includes(keyword)
    );

    const missingKeywords = foundKeywords.filter(
      (keyword) => !resumeText.includes(keyword)
    );

    const score =
      foundKeywords.length === 0
        ? 0
        : Math.round(
            (matchedResumeKeywords.length /
              foundKeywords.length) *
              100
          );

    return {
      foundKeywords,
      matchedResumeKeywords,
      missingKeywords,
      score,
    };
  }, [jobDescription, data]);

  const getScoreColor = () => {
    if (analysis.score >= 80) return "text-green-600";
    if (analysis.score >= 60) return "text-yellow-600";
    return "text-red-600";
  };

  return (
    <section className="mt-6 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">

      {/* HEADER */}

      <div className="mb-6 flex items-center gap-3">

        <div className="rounded-xl bg-blue-100 p-3">
          <Target className="h-6 w-6 text-blue-600" />
        </div>

        <div>
          <h2 className="text-xl font-bold">
            Job Description Analyzer
          </h2>

          <p className="text-sm text-gray-500">
            Compare your resume with a job description.
          </p>
        </div>

      </div>


      {/* JOB DESCRIPTION */}

      <textarea
        rows="9"
        value={jobDescription}
        onChange={(e) =>
          setJobDescription(e.target.value)
        }
        placeholder="Paste the complete job description here..."
        className="w-full resize-none rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
      />


      {/* EMPTY STATE */}

      {!jobDescription.trim() && (
        <div className="mt-4 rounded-xl bg-gray-50 p-4 text-sm text-gray-500">
          Paste a job description to see keyword matching,
          missing skills and ATS compatibility.
        </div>
      )}


      {/* RESULTS */}

      {jobDescription.trim() && (
        <div className="mt-6 space-y-6">

          {/* SCORE */}

          <div className="rounded-2xl bg-gray-50 p-6 text-center">

            <p className="text-sm font-medium text-gray-500">
              Job Match Score
            </p>

            <div
              className={`mt-2 text-5xl font-extrabold ${getScoreColor()}`}
            >
              {analysis.score}
              <span className="text-2xl text-gray-400">
                /100
              </span>
            </div>

          </div>


          {/* KEYWORDS FOUND IN JD */}

          <div>

            <h3 className="mb-3 font-semibold">
              Keywords Found in Job Description
            </h3>

            {analysis.foundKeywords.length > 0 ? (
              <div className="flex flex-wrap gap-2">

                {analysis.foundKeywords.map(
                  (keyword) => (

                    <span
                      key={keyword}
                      className="rounded-full bg-blue-100 px-3 py-1 text-sm text-blue-700"
                    >
                      {keyword}
                    </span>

                  )
                )}

              </div>
            ) : (
              <p className="text-sm text-gray-500">
                No supported technical keywords detected.
              </p>
            )}

          </div>


          {/* MATCHED */}

          <div>

            <div className="mb-3 flex items-center gap-2">

              <CheckCircle2 className="h-5 w-5 text-green-600" />

              <h3 className="font-semibold">
                Matching Resume Keywords
              </h3>

            </div>

            {analysis.matchedResumeKeywords.length >
            0 ? (
              <div className="flex flex-wrap gap-2">

                {analysis.matchedResumeKeywords.map(
                  (keyword) => (

                    <span
                      key={keyword}
                      className="rounded-full bg-green-100 px-3 py-1 text-sm text-green-700"
                    >
                      {keyword}
                    </span>

                  )
                )}

              </div>
            ) : (
              <p className="text-sm text-gray-500">
                No matching keywords found yet.
              </p>
            )}

          </div>


          {/* MISSING */}

          <div>

            <div className="mb-3 flex items-center gap-2">

              <AlertCircle className="h-5 w-5 text-yellow-600" />

              <h3 className="font-semibold">
                Missing Keywords
              </h3>

            </div>

            {analysis.missingKeywords.length > 0 ? (
              <div className="flex flex-wrap gap-2">

                {analysis.missingKeywords.map(
                  (keyword) => (

                    <span
                      key={keyword}
                      className="rounded-full bg-yellow-100 px-3 py-1 text-sm text-yellow-700"
                    >
                      {keyword}
                    </span>

                  )
                )}

              </div>
            ) : (
              <p className="text-sm text-green-600">
                Great! No missing detected keywords.
              </p>
            )}

          </div>


          {/* SUGGESTION */}

          <div className="rounded-xl border border-blue-100 bg-blue-50 p-4">

            <div className="flex gap-3">

              {analysis.score >= 80 ? (
                <CheckCircle2 className="h-5 w-5 shrink-0 text-green-600" />
              ) : analysis.score >= 60 ? (
                <AlertCircle className="h-5 w-5 shrink-0 text-yellow-600" />
              ) : (
                <XCircle className="h-5 w-5 shrink-0 text-red-600" />
              )}

              <div>

                <h4 className="font-semibold">
                  Recommendation
                </h4>

                <p className="mt-1 text-sm text-gray-600">

                  {analysis.score >= 80
                    ? "Your resume has a strong keyword match for this job."
                    : analysis.score >= 60
                    ? "Your resume has a decent match. Add relevant missing keywords where they genuinely apply to your experience."
                    : "Your resume has a low keyword match. Review the job requirements and update relevant sections of your resume."}

                </p>

              </div>

            </div>

          </div>

        </div>
      )}

    </section>
  );
};

export default JobDescriptionAnalyzer;