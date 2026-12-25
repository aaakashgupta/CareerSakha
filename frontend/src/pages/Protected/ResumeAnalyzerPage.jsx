
import React, { useRef, useState } from "react";
import {
  Upload,
  FileText,
  Star,
  CheckCircle2,
  AlertTriangle,
  Sparkles,
  Target,
  Search,
  BriefcaseBusiness,
  TrendingUp,
  X,
  ClipboardCheck,
  Lightbulb,
  RotateCcw,
} from "lucide-react";

const STORAGE_KEY = "careerSakhaResumeAnalysis";

const skillLibrary = [
  "HTML", "CSS", "JavaScript", "React", "Node.js",
  "Express.js", "MongoDB", "SQL", "Python", "Java",
  "C++", "Git", "GitHub", "REST API", "Tailwind CSS",
  "DSA", "OOP", "DBMS", "Operating Systems",
  "Computer Networks", "TypeScript", "AWS",
];

const ResumeAnalyzerPage = () => {
  const fileInputRef = useRef(null);

  const [file, setFile] = useState(null);
  const [resumeText, setResumeText] = useState("");
  const [jobDescription, setJobDescription] = useState("");
  const [analysis, setAnalysis] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleFile = (selectedFile) => {
    setError("");

    if (!selectedFile) return;

    if (selectedFile.type !== "application/pdf") {
      setError("Please select a PDF file.");
      return;
    }

    if (selectedFile.size > 5 * 1024 * 1024) {
      setError("PDF size must be less than 5 MB.");
      return;
    }

    setFile(selectedFile);
  };

  const analyzeResume = () => {
    setError("");

    if (!resumeText.trim()) {
      setError(
        "Please paste your resume text. Selecting a PDF alone does not extract its content yet."
      );
      return;
    }

    if (resumeText.trim().length < 80) {
      setError("Please enter more resume content for a useful analysis.");
      return;
    }

    setLoading(true);

    setTimeout(() => {
      const text = resumeText.toLowerCase();
      const jd = jobDescription.toLowerCase();

      const foundSkills = skillLibrary.filter((skill) =>
        text.includes(skill.toLowerCase())
      );

      const requiredSkills = skillLibrary.filter((skill) =>
        jd.includes(skill.toLowerCase())
      );

      const matchedSkills = requiredSkills.filter((skill) =>
        foundSkills.includes(skill)
      );

      const missingSkills = requiredSkills.filter(
        (skill) => !foundSkills.includes(skill)
      );

      const keywordScore = requiredSkills.length
        ? Math.round(
            (matchedSkills.length / requiredSkills.length) * 100
          )
        : null;

      const sections = [
        {
          name: "Contact Information",
          found: /email|@|phone|mobile|contact/.test(text),
        },
        {
          name: "Professional Summary",
          found: /summary|objective|profile/.test(text),
        },
        {
          name: "Education",
          found: /education|bachelor|degree|university|college|b\.tech/.test(text),
        },
        {
          name: "Technical Skills",
          found: foundSkills.length >= 2,
        },
        {
          name: "Projects",
          found: /projects|project|developed|built|created/.test(text),
        },
        {
          name: "Experience",
          found: /experience|internship|employment|worked/.test(text),
        },
      ];

      const sectionScore = Math.round(
        (sections.filter((section) => section.found).length /
          sections.length) *
          100
      );

      const skillsScore = Math.min(
        100,
        foundSkills.length * 12
      );

      const atsScore = Math.round(
        sectionScore * 0.5 + skillsScore * 0.5
      );

      const suggestions = [];

      if (!sections[0].found) {
        suggestions.push("Add clear contact information, email and phone number.");
      }

      if (!sections[1].found) {
        suggestions.push("Add a short professional summary for your target role.");
      }

      if (!sections[2].found) {
        suggestions.push("Include your degree, college and graduation details.");
      }

      if (!sections[3].found) {
        suggestions.push("Add relevant technical skills in a dedicated section.");
      }

      if (!sections[4].found) {
        suggestions.push("Add practical projects with your role and contributions.");
      }

      if (!sections[5].found) {
        suggestions.push("Include internships or relevant practical experience, if available.");
      }

      if (!/github|linkedin/.test(text)) {
        suggestions.push("Consider adding your LinkedIn and GitHub links.");
      }

      if (!/\d+%|\d+\+|\d+x|\d+ users|\d+ projects/.test(text)) {
        suggestions.push("Add measurable results to your achievements where accurate.");
      }

      if (missingSkills.length) {
        suggestions.push(
          `Consider demonstrating these job keywords if you genuinely have these skills: ${missingSkills.join(", ")}.`
        );
      }

      if (!suggestions.length) {
        suggestions.push("Keep your resume updated and tailor it to each job description.");
      }

      const result = {
        atsScore,
        keywordScore,
        foundSkills,
        matchedSkills,
        missingSkills,
        sections,
        suggestions,
        date: new Date().toLocaleString(),
      };

      setAnalysis(result);

      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(result));
      } catch (storageError) {
        console.error("Unable to save analysis:", storageError);
      }

      setLoading(false);
    }, 700);
  };

  const resetAnalysis = () => {
    setFile(null);
    setResumeText("");
    setJobDescription("");
    setAnalysis(null);
    setError("");
    localStorage.removeItem(STORAGE_KEY);

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const scoreColor = (score) => {
    if (score >= 75) return "text-emerald-600";
    if (score >= 50) return "text-amber-600";
    return "text-red-600";
  };

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-7 text-slate-900 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl space-y-7">

        {/* Header */}
        <div>
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-indigo-50 px-3 py-1.5 text-xs font-bold text-indigo-700">
            <Sparkles size={14} />
            CAREERSAKHA RESUME INTELLIGENCE
          </div>

          <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
            AI Resume Analyzer
          </h1>

          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500 sm:text-base">
            Understand your resume, identify skill gaps and improve
            your job application.
          </p>
        </div>

        {/* Notice */}
        <div className="flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-4">
          <AlertTriangle className="mt-0.5 shrink-0 text-amber-600" size={20} />
          <p className="text-sm leading-6 text-amber-800">
            This version uses a local keyword and section-based heuristic.
            It is not a real ATS scan or AI evaluation. PDF text extraction
            and AI analysis will be connected through the backend later.
          </p>
        </div>

        {/* Upload */}
        <section className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
          <div className="mb-5 flex items-center gap-3">
            <div className="rounded-xl bg-indigo-50 p-3 text-indigo-600">
              <Upload size={22} />
            </div>
            <div>
              <h2 className="text-xl font-bold">Upload Your Resume</h2>
              <p className="text-sm text-slate-500">
                Select your PDF and provide its text below.
              </p>
            </div>
          </div>

          <div
            onDragOver={(event) => event.preventDefault()}
            onDrop={(event) => {
              event.preventDefault();
              handleFile(event.dataTransfer.files?.[0]);
            }}
            onClick={() => fileInputRef.current?.click()}
            className="cursor-pointer rounded-2xl border-2 border-dashed border-slate-300 bg-slate-50 p-8 text-center transition hover:border-indigo-500 hover:bg-indigo-50/40 sm:p-12"
          >
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-indigo-100 text-indigo-600">
              <FileText size={32} />
            </div>

            <h3 className="text-lg font-bold">
              {file ? file.name : "Drop your resume here"}
            </h3>

            <p className="mt-2 text-sm text-slate-500">
              PDF only · Maximum 5 MB
            </p>

            <span className="mt-5 inline-flex rounded-xl bg-indigo-600 px-5 py-3 text-sm font-bold text-white">
              Choose PDF
            </span>

            <input
              ref={fileInputRef}
              type="file"
              accept="application/pdf,.pdf"
              className="hidden"
              onChange={(event) => handleFile(event.target.files?.[0])}
            />
          </div>

          {file && (
            <div className="mt-4 flex items-center justify-between rounded-xl border border-emerald-200 bg-emerald-50 p-3">
              <div className="flex items-center gap-2 text-sm font-semibold text-emerald-700">
                <CheckCircle2 size={18} />
                {file.name}
              </div>
              <button
                onClick={() => {
                  setFile(null);
                  if (fileInputRef.current) fileInputRef.current.value = "";
                }}
                className="text-slate-500 hover:text-red-600"
                aria-label="Remove PDF"
              >
                <X size={18} />
              </button>
            </div>
          )}
        </section>

        {/* Resume Text */}
        <section className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
          <div className="mb-4">
            <h2 className="text-xl font-bold">Resume Content</h2>
            <p className="mt-1 text-sm text-slate-500">
              Copy and paste the text from your resume here.
            </p>
          </div>

          <textarea
            value={resumeText}
            onChange={(event) => setResumeText(event.target.value)}
            rows={9}
            placeholder="Paste your resume content here...

Example:
Name: Your Name
Email: your@email.com
Education: B.Tech in Information Technology
Skills: React, JavaScript, Node.js, MongoDB
Projects: Developed a full-stack application..."
            className="w-full resize-y rounded-2xl border border-slate-200 bg-slate-50 p-4 text-sm leading-7 outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100"
          />

          <p className="mt-2 text-right text-xs text-slate-400">
            {resumeText.length} characters
          </p>
        </section>

        {/* Job Description */}
        <section className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
          <div className="mb-4 flex items-center gap-3">
            <div className="rounded-xl bg-violet-50 p-3 text-violet-600">
              <BriefcaseBusiness size={21} />
            </div>
            <div>
              <h2 className="text-xl font-bold">Target Job Description</h2>
              <p className="text-sm text-slate-500">
                Optional: paste the job description to compare skills.
              </p>
            </div>
          </div>

          <textarea
            value={jobDescription}
            onChange={(event) => setJobDescription(event.target.value)}
            rows={5}
            placeholder="Paste the job description here...

Example:
We are looking for a React Developer with JavaScript,
HTML, CSS, REST API and Git knowledge."
            className="w-full resize-y rounded-2xl border border-slate-200 bg-slate-50 p-4 text-sm leading-7 outline-none transition focus:border-violet-500 focus:ring-4 focus:ring-violet-100"
          />
        </section>

        {/* Error */}
        {error && (
          <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm font-medium text-red-700">
            {error}
          </div>
        )}

        {/* Actions */}
        <div className="flex flex-col gap-3 sm:flex-row">
          <button
            onClick={analyzeResume}
            disabled={loading}
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-indigo-600 px-6 py-4 font-bold text-white shadow-lg shadow-indigo-600/20 transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            <Sparkles size={19} />
            {loading ? "Analyzing..." : "Analyze My Resume"}
          </button>

          <button
            onClick={resetAnalysis}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-6 py-4 font-bold text-slate-600 transition hover:bg-slate-100"
          >
            <RotateCcw size={18} />
            Reset
          </button>
        </div>

        {/* Results */}
        {analysis && (
          <section className="space-y-6">

            <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
              <div>
                <div className="flex items-center gap-2 text-sm font-bold text-indigo-600">
                  <ClipboardCheck size={18} />
                  ANALYSIS REPORT
                </div>
                <h2 className="mt-1 text-2xl font-extrabold">
                  Your Resume Insights
                </h2>
              </div>
              <span className="text-xs text-slate-400">
                {analysis.date}
              </span>
            </div>

            {/* Score Cards */}
            <div className="grid gap-5 md:grid-cols-3">
              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <Star className="mb-4 text-amber-500" size={30} />
                <p className="text-sm font-semibold text-slate-500">
                  Indicative Resume Score
                </p>
                <p className={`mt-2 text-5xl font-extrabold ${scoreColor(analysis.atsScore)}`}>
                  {analysis.atsScore}%
                </p>
                <p className="mt-2 text-xs text-slate-400">
                  Based on sections and detected skills
                </p>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <Search className="mb-4 text-blue-600" size={30} />
                <p className="text-sm font-semibold text-slate-500">
                  Skills Detected
                </p>
                <p className="mt-2 text-5xl font-extrabold text-blue-600">
                  {analysis.foundSkills.length}
                </p>
                <p className="mt-2 text-xs text-slate-400">
                  Skills identified in pasted text
                </p>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <Target className="mb-4 text-violet-600" size={30} />
                <p className="text-sm font-semibold text-slate-500">
                  Job Keyword Match
                </p>
                <p className="mt-2 text-5xl font-extrabold text-violet-600">
                  {analysis.keywordScore === null
                    ? "N/A"
                    : `${analysis.keywordScore}%`}
                </p>
                <p className="mt-2 text-xs text-slate-400">
                  {analysis.keywordScore === null
                    ? "Add a job description to compare"
                    : `${analysis.matchedSkills.length} matching keywords`}
                </p>
              </div>
            </div>

            {/* Skills */}
            <div className="grid gap-5 lg:grid-cols-2">
              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <h3 className="mb-4 flex items-center gap-2 font-bold">
                  <CheckCircle2 className="text-emerald-600" size={20} />
                  Skills Found
                </h3>

                <div className="flex flex-wrap gap-2">
                  {analysis.foundSkills.length ? (
                    analysis.foundSkills.map((skill) => (
                      <span key={skill} className="rounded-full border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm font-semibold text-emerald-700">
                        {skill}
                      </span>
                    ))
                  ) : (
                    <p className="text-sm text-slate-500">
                      No known skills detected. Check your pasted resume text.
                    </p>
                  )}
                </div>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <h3 className="mb-4 flex items-center gap-2 font-bold">
                  <AlertTriangle className="text-amber-600" size={20} />
                  Missing Job Keywords
                </h3>

                <div className="flex flex-wrap gap-2">
                  {jobDescription.trim() ? (
                    analysis.missingSkills.length ? (
                      analysis.missingSkills.map((skill) => (
                        <span key={skill} className="rounded-full border border-amber-200 bg-amber-50 px-3 py-2 text-sm font-semibold text-amber-700">
                          {skill}
                        </span>
                      ))
                    ) : (
                      <p className="text-sm text-emerald-700">
                        All detected target skills were found in your resume.
                      </p>
                    )
                  ) : (
                    <p className="text-sm text-slate-500">
                      Add a job description to identify missing keywords.
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* Section Analysis */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <h3 className="mb-5 flex items-center gap-2 text-lg font-bold">
                <FileText className="text-indigo-600" size={21} />
                Resume Section Analysis
              </h3>

              <div className="grid gap-3 sm:grid-cols-2">
                {analysis.sections.map((section) => (
                  <div key={section.name} className="flex items-center justify-between rounded-xl bg-slate-50 p-4">
                    <span className="text-sm font-semibold text-slate-700">
                      {section.name}
                    </span>
                    {section.found ? (
                      <CheckCircle2 className="text-emerald-600" size={20} />
                    ) : (
                      <AlertTriangle className="text-amber-500" size={20} />
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Suggestions */}
            <div className="rounded-2xl border border-indigo-100 bg-white p-6 shadow-sm">
              <h3 className="mb-5 flex items-center gap-2 text-lg font-bold">
                <Lightbulb className="text-indigo-600" size={22} />
                Improvement Suggestions
              </h3>

              <div className="space-y-3">
                {analysis.suggestions.map((suggestion, index) => (
                  <div key={index} className="flex items-start gap-3 rounded-xl bg-indigo-50/70 p-4">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-indigo-100 text-xs font-bold text-indigo-700">
                      {index + 1}
                    </span>
                    <p className="text-sm leading-6 text-slate-700">
                      {suggestion}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex items-start gap-3 rounded-2xl border border-emerald-100 bg-emerald-50 p-5">
              <TrendingUp className="mt-1 shrink-0 text-emerald-600" size={22} />
              <div>
                <h3 className="font-bold text-emerald-900">
                  Your next improvement step
                </h3>
                <p className="mt-1 text-sm leading-6 text-emerald-800">
                  Update your resume using the suggestions above. Only add
                  skills and achievements that genuinely represent your experience.
                  This score does not guarantee ATS selection or an interview.
                </p>
              </div>
            </div>
          </section>
        )}
      </div>
    </div>
  );
};

export default ResumeAnalyzerPage;
