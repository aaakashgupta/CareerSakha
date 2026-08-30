import {
  CheckCircle2,
  AlertCircle,
  XCircle,
  Target,
} from "lucide-react";

const ATSScore = ({ data }) => {
  const personalInfo = data?.personalInfo || {};
  const summary = data?.summary || "";
  const education = data?.education || [];
  const technicalSkills = data?.technicalSkills || {};
  const projects = data?.projects || [];
  const experience = data?.experience || [];
  const certificates = data?.certificates || [];
  const achievements = data?.achievements || [];

  // ==========================================
  // CHECKS
  // ==========================================

  const checks = [
    {
      name: "Name",
      passed: Boolean(personalInfo.name?.trim()),
      weight: 8,
    },
    {
      name: "Email",
      passed: Boolean(personalInfo.email?.trim()),
      weight: 8,
    },
    {
      name: "Phone",
      passed: Boolean(personalInfo.phone?.trim()),
      weight: 6,
    },
    {
      name: "Professional Summary",
      passed: summary.trim().length >= 50,
      weight: 12,
    },
    {
      name: "Education",
      passed: education.some(
        (item) =>
          item.college?.trim() &&
          item.degree?.trim()
      ),
      weight: 12,
    },
    {
      name: "Technical Skills",
      passed: Object.values(technicalSkills).some(
        (items) =>
          Array.isArray(items) &&
          items.length > 0
      ),
      weight: 15,
    },
    {
      name: "Projects",
      passed: projects.some(
        (project) =>
          project.title?.trim() &&
          project.description?.trim()
      ),
      weight: 15,
    },
    {
      name: "Experience",
      passed: experience.some(
        (item) =>
          item.company?.trim() &&
          item.role?.trim()
      ),
      weight: 8,
    },
    {
      name: "Certifications",
      passed: certificates.some(
        (item) =>
          item.title?.trim()
      ),
      weight: 6,
    },
    {
      name: "Achievements",
      passed: achievements.some(
        (item) => item?.trim()
      ),
      weight: 5,
    },
    {
      name: "LinkedIn / GitHub",
      passed:
        Boolean(personalInfo.linkedin?.trim()) ||
        Boolean(personalInfo.github?.trim()),
      weight: 5,
    },
  ];

  // ==========================================
  // SCORE
  // ==========================================

  const score = checks.reduce(
    (total, check) =>
      total + (check.passed ? check.weight : 0),
    0
  );

  const getScoreColor = () => {
    if (score >= 80) {
      return "text-green-600";
    }

    if (score >= 60) {
      return "text-yellow-600";
    }

    return "text-red-600";
  };

  const getScoreMessage = () => {
    if (score >= 85) {
      return "Excellent! Your resume is highly ATS-friendly.";
    }

    if (score >= 70) {
      return "Good resume. A few improvements can increase your ATS score.";
    }

    if (score >= 50) {
      return "Your resume needs some improvements for better ATS compatibility.";
    }

    return "Complete more sections to improve your ATS score.";
  };

  const getStatusIcon = (passed) => {
    if (passed) {
      return (
        <CheckCircle2 className="h-5 w-5 text-green-500" />
      );
    }

    return (
      <AlertCircle className="h-5 w-5 text-yellow-500" />
    );
  };

  return (
    <div className="mt-6 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">

      {/* ======================================
          HEADER
      ====================================== */}

      <div className="mb-6 flex items-center gap-3">

        <div className="rounded-xl bg-blue-100 p-3">
          <Target className="h-6 w-6 text-blue-600" />
        </div>

        <div>
          <h2 className="text-xl font-bold text-gray-900">
            ATS Resume Score
          </h2>

          <p className="text-sm text-gray-500">
            Check how well your resume is prepared
            for ATS screening.
          </p>
        </div>

      </div>


      {/* ======================================
          SCORE
      ====================================== */}

      <div className="mb-6 flex flex-col items-center justify-center rounded-2xl bg-gray-50 p-6">

        <div
          className={`text-6xl font-extrabold ${getScoreColor()}`}
        >
          {score}
          <span className="text-2xl text-gray-400">
            /100
          </span>
        </div>

        <p className="mt-3 text-center text-sm text-gray-600">
          {getScoreMessage()}
        </p>

      </div>


      {/* ======================================
          PROGRESS BAR
      ====================================== */}

      <div className="mb-6">

        <div className="mb-2 flex justify-between text-sm">

          <span className="font-medium">
            ATS Compatibility
          </span>

          <span className="font-semibold">
            {score}%
          </span>

        </div>

        <div className="h-3 overflow-hidden rounded-full bg-gray-200">

          <div
            className={`h-full rounded-full transition-all duration-500 ${
              score >= 80
                ? "bg-green-500"
                : score >= 60
                ? "bg-yellow-500"
                : "bg-red-500"
            }`}
            style={{
              width: `${score}%`,
            }}
          />

        </div>

      </div>


      {/* ======================================
          CHECKLIST
      ====================================== */}

      <div>

        <h3 className="mb-3 font-semibold text-gray-900">
          Resume Checklist
        </h3>

        <div className="space-y-2">

          {checks.map((check) => (

            <div
              key={check.name}
              className="flex items-center justify-between rounded-xl border border-gray-100 bg-gray-50 px-4 py-3"
            >

              <div className="flex items-center gap-3">

                {getStatusIcon(check.passed)}

                <span className="text-sm font-medium text-gray-700">
                  {check.name}
                </span>

              </div>

              <span
                className={`text-xs font-semibold ${
                  check.passed
                    ? "text-green-600"
                    : "text-yellow-600"
                }`}
              >
                {check.passed
                  ? "Complete"
                  : "Needs Improvement"}
              </span>

            </div>

          ))}

        </div>

      </div>


      {/* ======================================
          IMPROVEMENT MESSAGE
      ====================================== */}

      {score < 100 && (
        <div className="mt-5 rounded-xl border border-yellow-100 bg-yellow-50 p-4">

          <div className="flex gap-3">

            <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-yellow-600" />

            <div>

              <h4 className="font-semibold text-yellow-800">
                Improve your score
              </h4>

              <p className="mt-1 text-sm text-yellow-700">
                Complete the missing sections and add
                detailed, job-relevant information to
                improve your ATS compatibility.
              </p>

            </div>

          </div>

        </div>
      )}

      {score === 100 && (
        <div className="mt-5 rounded-xl border border-green-100 bg-green-50 p-4">

          <div className="flex gap-3">

            <CheckCircle2 className="mt-0.5 h-5 w-5 text-green-600" />

            <div>

              <h4 className="font-semibold text-green-800">
                Excellent!
              </h4>

              <p className="mt-1 text-sm text-green-700">
                Your resume has all the major sections
                required by our current ATS checklist.
              </p>

            </div>

          </div>

        </div>
      )}

    </div>
  );
};

export default ATSScore;