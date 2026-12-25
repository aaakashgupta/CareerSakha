
import React, { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search, Trophy, CalendarDays, Users, MapPin, ArrowUpRight,
  Bookmark, BookmarkCheck, X, ExternalLink, ChevronDown,
  SlidersHorizontal, Sparkles, GraduationCap, Laptop,
  IndianRupee, RotateCcw, Info, Building2, Award,
  Bookmark as BookmarkIcon, Star, Flame, Clock3,
  CheckCircle2, AlertCircle
} from "lucide-react";

const SAVED_KEY = "careerSakhaSavedCompetitions";
const ORGANIZER_KEY = "careerSakhaOrganizerCompetitions";
const ATTEMPT_HISTORY_KEY = "careerSakhaStudentQuizAttempts";

const starterQuizzes = [
  {
    id: "nflq-2027",
    title: "National Financial Literacy Quiz 2027",
    organizer: "NISM in collaboration with SEBI",
    organizerType: "Institution",
    category: "Business",
    status: "Live",
    mode: "Online + Campus Rounds",
    location: "Pan India",
    teamText: "UG and PG cohorts",
    payment: "Free",
    prize: "Prizes worth ₹37 lakh",
    deadline: "Check official registration page",
    eventDate: "",
    description:
      "A nationwide financial literacy quiz for undergraduate and postgraduate students. Confirm current dates and rules on the official website.",
    eligibility:
      "Regular UG and PG students enrolled in a recognised college, university or institution in India. Confirm complete rules on the official website.",
    skills: ["Finance", "Financial Literacy", "Economics"],
    officialUrl: "https://nflq.nism.ac.in/",
    sourceLabel: "Official NISM-SEBI website",
    featured: true,
    source: "official",
  },
  {
    id: "tata-crucible-campus-2027",
    title: "Tata Crucible Campus Quiz 2026–27",
    organizer: "Tata Group",
    organizerType: "Company",
    category: "General Knowledge",
    status: "Check Registration",
    mode: "Online + Multiple Rounds",
    location: "Pan India",
    teamText: "Individual",
    payment: "Free",
    prize: "Prizes as per official rules",
    deadline: "Check official website",
    eventDate: "",
    description:
      "A national-level business quiz for eligible college students. Check the official website for registration availability, dates and prize details.",
    eligibility:
      "Full-time students aged 18 years or above pursuing eligible programmes at recognised educational institutions in India. Confirm the latest terms on the official website.",
    skills: ["Business", "General Knowledge", "Current Affairs"],
    officialUrl: "https://www.tatacrucible.com/campus-quiz/",
    sourceLabel: "Official Tata Crucible website",
    featured: true,
    source: "official",
  },
];

const categories = [
  "All Categories",
  "Technical",
  "Coding",
  "Aptitude",
  "Business",
  "General Knowledge",
  "Quiz",
  "Hackathon",
  "Innovation",
  "Other",
];

const statusStyles = {
  Live: "bg-emerald-500/10 text-emerald-600",
  Upcoming: "bg-sky-500/10 text-sky-600",
  Closed: "bg-slate-500/10 text-slate-500",
  "Check Registration": "bg-amber-500/10 text-amber-700",
};

function readStorage(key, fallback = []) {
  try {
    const data = JSON.parse(localStorage.getItem(key) || "null");
    return Array.isArray(data) ? data : fallback;
  } catch {
    return fallback;
  }
}

function getOrganizerCompetitions() {
  return readStorage(ORGANIZER_KEY)
    .filter((item) => item.status === "Approved")
    .map((item) => {
      const deadline = item.registrationDeadline;
      const deadlineDate = deadline
        ? new Date(`${deadline}T23:59:59`)
        : null;

      let status = "Live";

      if (deadlineDate && !Number.isNaN(deadlineDate.getTime())) {
        if (deadlineDate < new Date()) {
          status = "Closed";
        }
      }

      return {
        id: item.id,
        title: item.title,
        organizer: item.organizer,
        organizerType:
          item.organizerType === "Company" ? "Company" : "Institution",
        category: item.category || "Other",
        status,
        mode: item.mode || "Online",
        location: item.location || "Online",
        teamText: item.eligibility || "See organizer rules",
        payment: item.registrationFee || "Free",
        prize: item.prize || "See official details",
        deadline: deadline || "Not specified",
        eventDate: item.eventDate || "",
        description: item.description || "",
        eligibility: item.eligibility || "See organizer rules.",
        skills: [item.category || "Competition"],
        officialUrl: item.registrationLink || "",
        sourceLabel: "CareerSakha organizer submission",
        featured: false,
        source: "organizer",
        rules: item.rules || "",
        competitionType: item.competitionType || "External Competition",
        duration: Number(item.duration) || 30,
        totalMarks: Number(item.totalMarks) || 0,
        questions: Array.isArray(item.questions) ? item.questions : [],
      };
    });
}

function Meta({ icon: Icon, children }) {
  return (
    <span className="inline-flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
      <Icon size={14} />
      {children}
    </span>
  );
}

// Supports correct answer stored as index, A/B/C/D or option text.
function getCorrectOptionIndex(question) {
  const answer = question.correctAnswer;

  if (typeof answer === "number") return answer;

  if (answer === undefined || answer === null) return -1;

  const value = String(answer).trim();
  const letterIndex = ["A", "B", "C", "D"].indexOf(value.toUpperCase());

  if (letterIndex !== -1) return letterIndex;

  const options = question.options || [];
  const textIndex = options.findIndex(
    (option) => String(option).trim() === value
  );

  if (textIndex !== -1) return textIndex;

  const numericIndex = Number(value);
  if (
    value !== "" &&
    Number.isInteger(numericIndex) &&
    numericIndex >= 0 &&
    numericIndex < options.length
  ) {
    return numericIndex;
  }

  return -1;
}

function QuizCard({ quiz, saved, onSave, onDetails }) {
  const isCompany = quiz.organizerType === "Company";

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="group flex flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:border-indigo-300 hover:shadow-lg dark:border-slate-800 dark:bg-slate-900"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 items-center gap-3">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-300">
            {isCompany ? <Building2 size={23} /> : <GraduationCap size={23} />}
          </div>

          <div className="min-w-0">
            <p className="truncate text-sm font-bold text-slate-900 dark:text-white">
              {quiz.organizer}
            </p>
            <p className="text-xs text-slate-500">{quiz.organizerType}</p>
          </div>
        </div>

        <button
          onClick={() => onSave(quiz.id)}
          aria-label={saved ? "Remove saved quiz" : "Save quiz"}
          className="rounded-lg border border-slate-200 p-2 text-slate-500 transition hover:border-indigo-300 hover:text-indigo-600 dark:border-slate-700"
        >
          {saved ? (
            <BookmarkCheck size={18} className="text-indigo-600" />
          ) : (
            <Bookmark size={18} />
          )}
        </button>
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-2">
        <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${statusStyles[quiz.status] || statusStyles.Upcoming}`}>
          {quiz.status}
        </span>

        <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs text-slate-600 dark:bg-slate-800 dark:text-slate-300">
          {quiz.payment}
        </span>

        <span className="rounded-full bg-indigo-50 px-2.5 py-1 text-xs font-medium text-indigo-700 dark:bg-indigo-500/10 dark:text-indigo-300">
          {quiz.category}
        </span>

        {quiz.source === "organizer" && (
          <span className="rounded-full bg-green-500/10 px-2.5 py-1 text-xs font-semibold text-green-700 dark:text-green-400">
            Approved
          </span>
        )}
      </div>

      <h3 className="mt-3 text-lg font-bold leading-snug text-slate-900 dark:text-white">
        {quiz.title}
      </h3>

      <p className="mt-2 min-h-[72px] text-sm leading-6 text-slate-500 dark:text-slate-400">
        {quiz.description}
      </p>

      {quiz.competitionType === "Hosted Quiz" && (
        <div className="mt-3 flex flex-wrap gap-3 text-xs font-semibold text-indigo-600 dark:text-indigo-300">
          <Meta icon={Clock3}>{quiz.duration} minutes</Meta>
          <Meta icon={CheckCircle2}>{quiz.questions?.length || 0} questions</Meta>
          <Meta icon={Trophy}>{quiz.totalMarks} marks</Meta>
        </div>
      )}

      <div className="mt-4 grid grid-cols-2 gap-3">
        <div className="rounded-xl bg-slate-50 p-3 dark:bg-slate-800">
          <Meta icon={Trophy}>Prize</Meta>
          <p className="mt-1 text-xs font-semibold text-slate-800 dark:text-white">
            {quiz.prize}
          </p>
        </div>

        <div className="rounded-xl bg-slate-50 p-3 dark:bg-slate-800">
          <Meta icon={Users}>Participation</Meta>
          <p className="mt-1 text-xs font-semibold text-slate-800 dark:text-white">
            {quiz.teamText}
          </p>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2">
        <Meta icon={MapPin}>{quiz.location}</Meta>
        <Meta icon={Laptop}>{quiz.mode}</Meta>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {(quiz.skills || []).slice(0, 4).map((skill) => (
          <span
            key={skill}
            className="rounded-lg bg-indigo-50 px-2.5 py-1 text-xs font-medium text-indigo-700 dark:bg-indigo-500/10 dark:text-indigo-300"
          >
            {skill}
          </span>
        ))}
      </div>

      <div className="mt-auto flex items-center justify-between gap-3 border-t border-slate-100 pt-4 mt-5 dark:border-slate-800">
        <div className="min-w-0">
          <p className="text-[11px] text-slate-400">Registration deadline</p>
          <p className="mt-1 text-xs font-semibold text-slate-700 dark:text-slate-200">
            {quiz.deadline}
          </p>
        </div>

        <button
          onClick={() => onDetails(quiz)}
          className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2.5 text-xs font-bold text-white transition hover:bg-indigo-700"
        >
          Details <ArrowUpRight size={15} />
        </button>
      </div>
    </motion.article>
  );
}

function StudentQuizAttempt({ quiz, onClose }) {
  const questions = Array.isArray(quiz?.questions) ? quiz.questions : [];
  const durationSeconds = Math.max(1, Number(quiz?.duration) || 30) * 60;

  const [answers, setAnswers] = useState({});
  const [current, setCurrent] = useState(0);
  const [timeLeft, setTimeLeft] = useState(durationSeconds);
  const [submitted, setSubmitted] = useState(false);
  const [result, setResult] = useState(null);

  const submitQuiz = () => {
    if (submitted) return;

    let score = 0;
    let correct = 0;
    let wrong = 0;
    let attempted = 0;

    questions.forEach((question, index) => {
      const selected = answers[index];
      const correctIndex = getCorrectOptionIndex(question);

      if (selected !== undefined) {
        attempted++;

        if (Number(selected) === correctIndex && correctIndex !== -1) {
          score += Number(question.marks) || 1;
          correct++;
        } else {
          wrong++;
        }
      }
    });

    const totalMarks = questions.reduce(
      (total, question) => total + (Number(question.marks) || 1),
      0
    );

    const attemptResult = {
      id: `${quiz.id}-${Date.now()}`,
      quizId: quiz.id,
      quizTitle: quiz.title,
      organizer: quiz.organizer,
      score,
      totalMarks,
      correct,
      wrong,
      attempted,
      unanswered: questions.length - attempted,
      percentage: totalMarks ? Math.round((score / totalMarks) * 100) : 0,
      submittedAt: new Date().toISOString(),
      answers,
    };

    try {
      const history = readStorage(ATTEMPT_HISTORY_KEY);
      localStorage.setItem(
        ATTEMPT_HISTORY_KEY,
        JSON.stringify([attemptResult, ...history])
      );
    } catch (error) {
      console.error("Unable to save quiz attempt:", error);
    }

    setResult(attemptResult);
    setSubmitted(true);
  };

  useEffect(() => {
    if (submitted) return undefined;

    const timer = window.setInterval(() => {
      setTimeLeft((previous) => {
        if (previous <= 1) {
          window.clearInterval(timer);
          return 0;
        }
        return previous - 1;
      });
    }, 1000);

    return () => window.clearInterval(timer);
  }, [submitted]);

  useEffect(() => {
    if (timeLeft === 0 && !submitted) {
      submitQuiz();
    }
  }, [timeLeft, submitted]);

  const formatTime = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const remaining = seconds % 60;

    return `${String(minutes).padStart(2, "0")}:${String(remaining).padStart(2, "0")}`;
  };

  if (!questions.length) {
    return (
      <div className="fixed inset-0 z-[70] flex items-center justify-center bg-slate-950/80 p-4">
        <div className="w-full max-w-md rounded-2xl bg-white p-6 text-center dark:bg-slate-900">
          <AlertCircle size={40} className="mx-auto text-amber-500" />

          <h2 className="mt-4 text-xl font-bold text-slate-900 dark:text-white">
            Quiz questions unavailable
          </h2>

          <p className="mt-2 text-sm text-slate-500">
            This competition does not contain any valid questions.
          </p>

          <button
            onClick={onClose}
            className="mt-5 rounded-xl bg-indigo-600 px-5 py-2.5 text-white"
          >
            Close
          </button>
        </div>
      </div>
    );
  }

  const currentQuestion = questions[current];

  return (
    <div className="fixed inset-0 z-[70] overflow-y-auto bg-slate-950/80 p-3 backdrop-blur-sm sm:p-6">
      <div className="mx-auto my-4 max-w-5xl overflow-hidden rounded-3xl bg-slate-50 shadow-2xl dark:bg-slate-950">

        <div className="flex flex-wrap items-center justify-between gap-3 bg-indigo-950 px-5 py-4 text-white sm:px-7">
          <div>
            <p className="text-xs text-indigo-200">CAREERSAKHA QUIZ ARENA</p>
            <h2 className="mt-1 text-lg font-bold">{quiz.title}</h2>
          </div>

          {!submitted && (
            <div className={`flex items-center gap-2 rounded-xl px-4 py-2 ${timeLeft < 60 ? "bg-red-500/30" : "bg-white/10"}`}>
              <Clock3 size={17} />
              <span className="font-mono text-lg font-bold">
                {formatTime(timeLeft)}
              </span>
            </div>
          )}
        </div>

        {submitted ? (
          <div className="p-5 sm:p-8">
            <div className="rounded-2xl bg-white p-6 text-center shadow-sm dark:bg-slate-900">
              <Trophy size={48} className="mx-auto text-amber-500" />

              <h2 className="mt-4 text-2xl font-black text-slate-900 dark:text-white">
                Quiz Submitted!
              </h2>

              <p className="mt-2 text-sm text-slate-500">
                Your result has been saved on this device.
              </p>

              <div className="mt-6">
                <p className="text-5xl font-black text-indigo-600">
                  {result.score}/{result.totalMarks}
                </p>
                <p className="mt-2 text-sm font-semibold text-slate-500">
                  {result.percentage}% Score
                </p>
              </div>

              <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {[
                  ["Correct", result.correct],
                  ["Wrong", result.wrong],
                  ["Attempted", result.attempted],
                  ["Unanswered", result.unanswered],
                ].map(([label, value]) => (
                  <div key={label} className="rounded-xl bg-slate-50 p-4 dark:bg-slate-800">
                    <p className="text-2xl font-bold text-slate-900 dark:text-white">
                      {value}
                    </p>
                    <p className="mt-1 text-xs text-slate-500">{label}</p>
                  </div>
                ))}
              </div>
            </div>

            <h3 className="mt-7 text-lg font-bold text-slate-900 dark:text-white">
              Answer Review
            </h3>

            <div className="mt-4 space-y-4">
              {questions.map((question, index) => {
                const selected = answers[index];
                const correctIndex = getCorrectOptionIndex(question);
                const isCorrect =
                  selected !== undefined &&
                  Number(selected) === correctIndex &&
                  correctIndex !== -1;

                return (
                  <div
                    key={question.id || index}
                    className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900"
                  >
                    <p className="font-semibold text-slate-900 dark:text-white">
                      {index + 1}. {question.question}
                    </p>

                    <p className="mt-2 text-sm text-slate-500">
                      Your answer:{" "}
                      {selected !== undefined
                        ? question.options?.[Number(selected)] || "Not answered"
                        : "Not answered"}
                    </p>

                    <p className="mt-1 text-sm font-semibold text-emerald-600">
                      Correct answer:{" "}
                      {correctIndex >= 0
                        ? question.options?.[correctIndex]
                        : "Answer unavailable"}
                    </p>

                    <p className={`mt-2 text-xs font-bold ${isCorrect ? "text-emerald-600" : "text-red-500"}`}>
                      {isCorrect ? "Correct" : "Incorrect / Unanswered"}
                    </p>
                  </div>
                );
              })}
            </div>

            <button
              onClick={onClose}
              className="mt-6 w-full rounded-xl bg-indigo-600 px-5 py-3 font-bold text-white hover:bg-indigo-700"
            >
              Back to Competition Arena
            </button>
          </div>
        ) : (
          <div className="grid gap-5 p-4 sm:p-7 lg:grid-cols-[1fr_260px]">
            <div>
              <div className="flex items-center justify-between gap-3">
                <p className="text-sm font-semibold text-slate-500">
                  Question {current + 1} of {questions.length}
                </p>

                <p className="text-xs font-semibold text-indigo-600">
                  {Number(currentQuestion.marks) || 1} Marks
                </p>
              </div>

              <div className="mt-3 h-2 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                <div
                  className="h-full rounded-full bg-indigo-600 transition-all"
                  style={{ width: `${((current + 1) / questions.length) * 100}%` }}
                />
              </div>

              <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900 sm:p-7">
                <h3 className="text-lg font-bold leading-7 text-slate-900 dark:text-white">
                  {current + 1}. {currentQuestion.question}
                </h3>

                <div className="mt-6 space-y-3">
                  {(currentQuestion.options || []).map((option, index) => (
                    <button
                      key={index}
                      onClick={() =>
                        setAnswers((previous) => ({
                          ...previous,
                          [current]: index,
                        }))
                      }
                      className={`flex w-full items-center gap-3 rounded-xl border p-4 text-left text-sm font-medium transition ${
                        answers[current] === index
                          ? "border-indigo-600 bg-indigo-50 text-indigo-800 dark:bg-indigo-500/10 dark:text-indigo-200"
                          : "border-slate-200 bg-white text-slate-700 hover:border-indigo-300 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                      }`}
                    >
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-slate-100 font-bold dark:bg-slate-700">
                        {String.fromCharCode(65 + index)}
                      </span>
                      {option}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-5 flex flex-wrap justify-between gap-3">
                <button
                  disabled={current === 0}
                  onClick={() => setCurrent((value) => value - 1)}
                  className="rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-700 disabled:opacity-40 dark:border-slate-700 dark:text-white"
                >
                  Previous
                </button>

                {current < questions.length - 1 ? (
                  <button
                    onClick={() => setCurrent((value) => value + 1)}
                    className="rounded-xl bg-indigo-600 px-5 py-3 text-sm font-bold text-white hover:bg-indigo-700"
                  >
                    Save & Next
                  </button>
                ) : (
                  <button
                    onClick={() => {
                      if (window.confirm("Are you sure you want to submit this quiz?")) {
                        submitQuiz();
                      }
                    }}
                    className="rounded-xl bg-emerald-600 px-5 py-3 text-sm font-bold text-white hover:bg-emerald-700"
                  >
                    Submit Quiz
                  </button>
                )}
              </div>
            </div>

            <aside className="h-fit rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
              <h3 className="font-bold text-slate-900 dark:text-white">
                Question Palette
              </h3>

              <div className="mt-4 grid grid-cols-5 gap-2">
                {questions.map((question, index) => (
                  <button
                    key={question.id || index}
                    onClick={() => setCurrent(index)}
                    className={`h-10 rounded-lg text-sm font-bold ${
                      current === index
                        ? "bg-indigo-600 text-white"
                        : answers[index] !== undefined
                          ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300"
                          : "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300"
                    }`}
                  >
                    {index + 1}
                  </button>
                ))}
              </div>

              <div className="mt-5 space-y-2 text-xs text-slate-500">
                <p>🟣 Current question</p>
                <p>🟢 Answered</p>
                <p>⚪ Not answered</p>
              </div>

              <div className="mt-5 border-t border-slate-200 pt-4 dark:border-slate-700">
                <p className="text-sm text-slate-500">
                  Answered: <strong>{Object.keys(answers).length}</strong> / {questions.length}
                </p>

                <button
                  onClick={() => {
                    if (window.confirm("Submit your quiz now?")) {
                      submitQuiz();
                    }
                  }}
                  className="mt-4 w-full rounded-xl bg-emerald-600 px-4 py-3 text-sm font-bold text-white hover:bg-emerald-700"
                >
                  Submit Quiz
                </button>
              </div>
            </aside>
          </div>
        )}
      </div>
    </div>
  );
}

function QuizDetailModal({ quiz, onClose, onStartQuiz }) {
  if (!quiz) return null;

  const isHostedQuiz =
    quiz.source === "organizer" &&
    quiz.competitionType === "Hosted Quiz" &&
    quiz.questions?.length > 0;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-sm"
        onMouseDown={(e) => {
          if (e.target === e.currentTarget) onClose();
        }}
      >
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.97 }}
          className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl dark:bg-slate-900 sm:p-8"
        >
          <div className="flex items-start justify-between gap-4">
            <div>
              <span className={`rounded-full px-3 py-1 text-xs font-semibold ${statusStyles[quiz.status] || statusStyles.Upcoming}`}>
                {quiz.status}
              </span>

              <h2 className="mt-3 text-2xl font-black text-slate-900 dark:text-white">
                {quiz.title}
              </h2>

              <p className="mt-1 text-sm text-slate-500">{quiz.organizer}</p>
            </div>

            <button
              onClick={onClose}
              className="rounded-xl p-2 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
              aria-label="Close"
            >
              <X size={21} />
            </button>
          </div>

          <p className="mt-5 text-sm leading-7 text-slate-600 dark:text-slate-300">
            {quiz.description}
          </p>

          {isHostedQuiz && (
            <div className="mt-5 grid grid-cols-3 gap-3">
              <div className="rounded-xl bg-indigo-50 p-3 dark:bg-indigo-500/10">
                <Clock3 className="text-indigo-600" size={18} />
                <p className="mt-2 text-lg font-bold text-slate-900 dark:text-white">
                  {quiz.duration} min
                </p>
                <p className="text-xs text-slate-500">Duration</p>
              </div>

              <div className="rounded-xl bg-indigo-50 p-3 dark:bg-indigo-500/10">
                <CheckCircle2 className="text-indigo-600" size={18} />
                <p className="mt-2 text-lg font-bold text-slate-900 dark:text-white">
                  {quiz.questions.length}
                </p>
                <p className="text-xs text-slate-500">Questions</p>
              </div>

              <div className="rounded-xl bg-indigo-50 p-3 dark:bg-indigo-500/10">
                <Trophy className="text-indigo-600" size={18} />
                <p className="mt-2 text-lg font-bold text-slate-900 dark:text-white">
                  {quiz.totalMarks}
                </p>
                <p className="text-xs text-slate-500">Total Marks</p>
              </div>
            </div>
          )}

          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {[
              [MapPin, "Location", quiz.location],
              [Laptop, "Mode", quiz.mode],
              [Users, "Participation", quiz.teamText],
              [IndianRupee, "Entry Fee", quiz.payment],
              [Trophy, "Prizes", quiz.prize],
              [CalendarDays, "Deadline", quiz.deadline],
            ].map(([Icon, label, value]) => (
              <div key={label} className="rounded-xl bg-slate-50 p-4 dark:bg-slate-800">
                <p className="flex items-center gap-2 text-xs text-slate-500">
                  <Icon size={14} /> {label}
                </p>
                <p className="mt-2 text-sm font-semibold text-slate-900 dark:text-white">
                  {value}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-5 rounded-xl border border-slate-200 p-4 dark:border-slate-700">
            <p className="text-xs font-bold uppercase tracking-wide text-slate-500">
              Eligibility
            </p>
            <p className="mt-2 text-sm leading-6 text-slate-700 dark:text-slate-300">
              {quiz.eligibility}
            </p>
          </div>

          {quiz.rules && (
            <div className="mt-4 rounded-xl border border-slate-200 p-4 dark:border-slate-700">
              <p className="text-xs font-bold uppercase tracking-wide text-slate-500">
                Rules and Instructions
              </p>
              <p className="mt-2 whitespace-pre-wrap text-sm leading-6 text-slate-700 dark:text-slate-300">
                {quiz.rules}
              </p>
            </div>
          )}

          <div className="mt-4 rounded-xl border border-slate-200 p-4 dark:border-slate-700">
            <p className="text-xs font-bold uppercase tracking-wide text-slate-500">
              Topics
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {(quiz.skills || []).map((skill) => (
                <span
                  key={skill}
                  className="rounded-lg bg-indigo-50 px-3 py-1.5 text-xs font-medium text-indigo-700 dark:bg-indigo-500/10 dark:text-indigo-300"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-4 flex items-start gap-2 rounded-xl bg-amber-50 p-4 text-amber-800 dark:bg-amber-950/30 dark:text-amber-300">
            <Info size={17} className="mt-0.5 shrink-0" />
            <p className="text-xs leading-5">
              Confirm registration availability, eligibility, prizes and dates
              on the organizer's official website.
            </p>
          </div>

          <div className="mt-4 text-xs text-slate-400">
            Source: {quiz.sourceLabel}
          </div>

          <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row">
            <button
              onClick={onClose}
              className="flex-1 rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-700 dark:border-slate-700 dark:text-slate-200"
            >
              Close
            </button>

            {isHostedQuiz ? (
              <button
                onClick={() => onStartQuiz(quiz)}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-3 text-sm font-bold text-white hover:bg-emerald-700"
              >
                <Trophy size={16} /> Start Quiz
              </button>
            ) : quiz.officialUrl ? (
              <a
                href={quiz.officialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-3 text-sm font-bold text-white hover:bg-indigo-700"
              >
                Register / Official Website <ExternalLink size={16} />
              </a>
            ) : null}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

export default function CompanyChallengeArenaPage() {
  const [search, setSearch] = useState("");
  const [activeTab, setActiveTab] = useState("All");
  const [organizerType, setOrganizerType] = useState("All");
  const [category, setCategory] = useState("All Categories");
  const [payment, setPayment] = useState("All");
  const [sort, setSort] = useState("Featured");
  const [showFilters, setShowFilters] = useState(false);
  const [saved, setSaved] = useState(() => readStorage(SAVED_KEY));
  const [selectedQuiz, setSelectedQuiz] = useState(null);
  const [attemptQuiz, setAttemptQuiz] = useState(null);
  const [organizerQuizzes, setOrganizerQuizzes] = useState([]);

  const refreshOrganizerQuizzes = () => {
    setOrganizerQuizzes(getOrganizerCompetitions());
  };

  useEffect(() => {
    refreshOrganizerQuizzes();

    const handleStorage = (event) => {
      if (!event.key || event.key === ORGANIZER_KEY) {
        refreshOrganizerQuizzes();
      }
    };

    window.addEventListener("storage", handleStorage);
    window.addEventListener("focus", refreshOrganizerQuizzes);

    return () => {
      window.removeEventListener("storage", handleStorage);
      window.removeEventListener("focus", refreshOrganizerQuizzes);
    };
  }, []);

  useEffect(() => {
    localStorage.setItem(SAVED_KEY, JSON.stringify(saved));
  }, [saved]);

  const allQuizzes = useMemo(
    () => [...starterQuizzes, ...organizerQuizzes],
    [organizerQuizzes]
  );

  const toggleSave = (id) => {
    setSaved((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id]
    );
  };

  const filteredQuizzes = useMemo(() => {
    let result = allQuizzes.filter((quiz) => {
      const q = search.trim().toLowerCase();

      const matchesSearch =
        !q ||
        [
          quiz.title,
          quiz.organizer,
          quiz.organizerType,
          quiz.category,
          quiz.location,
          ...(quiz.skills || []),
        ]
          .join(" ")
          .toLowerCase()
          .includes(q);

      const matchesTab =
        activeTab === "All" ||
        (activeTab === "Live" && quiz.status === "Live") ||
        (activeTab === "Upcoming" && quiz.status === "Upcoming") ||
        (activeTab === "Saved" && saved.includes(quiz.id));

      const matchesOrganizer =
        organizerType === "All" || quiz.organizerType === organizerType;

      const matchesCategory =
        category === "All Categories" || quiz.category === category;

      const matchesPayment =
        payment === "All" || quiz.payment === payment;

      return (
        matchesSearch &&
        matchesTab &&
        matchesOrganizer &&
        matchesCategory &&
        matchesPayment
      );
    });

    if (sort === "A-Z") {
      result.sort((a, b) => a.title.localeCompare(b.title));
    } else if (sort === "Z-A") {
      result.sort((a, b) => b.title.localeCompare(a.title));
    } else if (sort === "Featured") {
      result.sort((a, b) => Number(b.featured) - Number(a.featured));
    }

    return result;
  }, [
    allQuizzes,
    search,
    activeTab,
    organizerType,
    category,
    payment,
    sort,
    saved,
  ]);

  const clearFilters = () => {
    setSearch("");
    setActiveTab("All");
    setOrganizerType("All");
    setCategory("All Categories");
    setPayment("All");
    setSort("Featured");
  };

  const liveCount = allQuizzes.filter((q) => q.status === "Live").length;
  const featuredQuizzes = allQuizzes.filter((q) => q.featured);

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-6 dark:bg-slate-950 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl space-y-8">

        <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-950 via-indigo-800 to-violet-800 p-7 text-white shadow-xl sm:p-10">
          <div className="pointer-events-none absolute -right-16 -top-20 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-32 left-1/3 h-72 w-72 rounded-full bg-fuchsia-300/20 blur-3xl" />

          <div className="relative grid items-center gap-8 lg:grid-cols-[1.4fr_0.6fr]">
            <div>
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-semibold">
                <Sparkles size={14} /> CAREERSAKHA COMPETITION ARENA
              </div>

              <h1 className="max-w-3xl text-3xl font-black leading-tight sm:text-5xl">
                Discover. Compete.
                <span className="block text-indigo-200">Win Your Future.</span>
              </h1>

              <p className="mt-4 max-w-2xl text-sm leading-7 text-indigo-100 sm:text-base">
                Discover online quizzes, competitions and challenges from
                companies, universities and institutions — all in one place.
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href="#explore"
                  className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-indigo-700 hover:bg-indigo-50"
                >
                  Explore Competitions <ArrowUpRight size={17} />
                </a>

                <button
                  onClick={() => setActiveTab("Saved")}
                  className="inline-flex items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-5 py-3 text-sm font-bold text-white hover:bg-white/20"
                >
                  <Bookmark size={16} /> My Saved
                </button>
              </div>
            </div>

            <div className="hidden justify-center lg:flex">
              <div className="relative flex h-56 w-56 items-center justify-center rounded-full border border-white/20 bg-white/10">
                <div className="flex h-40 w-40 items-center justify-center rounded-full border border-white/20 bg-white/10">
                  <Trophy size={76} strokeWidth={1.2} />
                </div>

                <div className="absolute -right-4 top-7 rounded-xl bg-white px-3 py-2 text-xs font-bold text-indigo-700 shadow-lg">
                  <Award className="mr-1 inline" size={14} /> Win & Learn
                </div>

                <div className="absolute -bottom-1 -left-8 rounded-xl bg-white px-3 py-2 text-xs font-bold text-indigo-700 shadow-lg">
                  <GraduationCap className="mr-1 inline" size={14} /> Student Events
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="grid gap-4 sm:grid-cols-3">
          {[
            [Trophy, "Total Listings", allQuizzes.length, "Official starter + approved organizer listings"],
            [Flame, "Marked Live", liveCount, "Confirm current status with organizer"],
            [BookmarkIcon, "Saved Competitions", saved.length, "Saved on this device"],
          ].map(([Icon, label, value, description]) => (
            <div key={label} className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
              <div className="flex items-center gap-2 text-slate-500">
                <Icon size={18} />
                <p className="text-sm">{label}</p>
              </div>

              <p className="mt-2 text-3xl font-black text-slate-900 dark:text-white">
                {value}
              </p>

              <p className="mt-1 text-xs text-slate-400">{description}</p>
            </div>
          ))}
        </section>

        <section className="space-y-4">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-sm font-bold text-indigo-600">HANDPICKED</p>
              <h2 className="mt-1 text-2xl font-black text-slate-900 dark:text-white">
                Featured Competitions
              </h2>
            </div>
            <Star className="text-amber-500" size={24} />
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {featuredQuizzes.map((quiz) => (
              <div
                key={quiz.id}
                className="rounded-2xl border border-indigo-100 bg-white p-5 dark:border-indigo-900 dark:bg-slate-900"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700 dark:bg-indigo-500/10 dark:text-indigo-300">
                    Featured
                  </span>

                  <span className={`rounded-full px-3 py-1 text-xs font-semibold ${statusStyles[quiz.status] || statusStyles.Upcoming}`}>
                    {quiz.status}
                  </span>
                </div>

                <h3 className="mt-4 text-lg font-bold text-slate-900 dark:text-white">
                  {quiz.title}
                </h3>

                <p className="mt-1 text-sm text-slate-500">{quiz.organizer}</p>

                <div className="mt-4 flex flex-wrap gap-3">
                  <Meta icon={Trophy}>{quiz.prize}</Meta>
                  <Meta icon={IndianRupee}>{quiz.payment}</Meta>
                </div>

                <button
                  onClick={() => setSelectedQuiz(quiz)}
                  className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-indigo-600 hover:text-indigo-800"
                >
                  Explore Competition <ArrowUpRight size={16} />
                </button>
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-4">
          <div>
            <p className="text-sm font-bold text-indigo-600">BROWSE BY INTEREST</p>
            <h2 className="mt-1 text-2xl font-black text-slate-900 dark:text-white">
              Explore Categories
            </h2>
          </div>

          <div className="flex gap-2 overflow-x-auto pb-2">
            {categories.map((item) => (
              <button
                key={item}
                onClick={() => setCategory(item)}
                className={`shrink-0 rounded-xl border px-4 py-3 text-sm font-semibold transition ${
                  category === item
                    ? "border-indigo-600 bg-indigo-600 text-white"
                    : "border-slate-200 bg-white text-slate-600 hover:border-indigo-300 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300"
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </section>

        <section id="explore" className="scroll-mt-6 space-y-5">
          <div>
            <p className="text-sm font-bold text-indigo-600">FIND YOUR NEXT OPPORTUNITY</p>
            <h2 className="mt-1 text-2xl font-black text-slate-900 dark:text-white">
              Explore Competitions
            </h2>

            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              Search and filter quizzes by organiser, category and entry fee.
            </p>
          </div>

          <div className="flex flex-col gap-3 lg:flex-row">
            <div className="relative flex-1">
              <Search
                size={18}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
              />

              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search competitions, companies, universities or skills..."
                className="w-full rounded-xl border border-slate-200 bg-white py-3.5 pl-11 pr-4 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/10 dark:border-slate-800 dark:bg-slate-900 dark:text-white"
              />
            </div>

            <button
              onClick={() => setShowFilters((value) => !value)}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200"
            >
              <SlidersHorizontal size={17} />
              Filters
              <ChevronDown
                size={16}
                className={showFilters ? "rotate-180" : ""}
              />
            </button>
          </div>

          <AnimatePresence>
            {showFilters && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="overflow-hidden"
              >
                <div className="grid gap-3 rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900 sm:grid-cols-2 xl:grid-cols-4">
                  <label className="text-xs font-semibold text-slate-500">
                    Organiser
                    <select
                      value={organizerType}
                      onChange={(e) => setOrganizerType(e.target.value)}
                      className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-3 py-3 text-sm text-slate-800 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                    >
                      <option value="All">All Organisers</option>
                      <option value="Company">Companies</option>
                      <option value="Institution">Universities / Institutions</option>
                    </select>
                  </label>

                  <label className="text-xs font-semibold text-slate-500">
                    Category
                    <select
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                      className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-3 py-3 text-sm text-slate-800 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                    >
                      {categories.map((item) => (
                        <option key={item} value={item}>{item}</option>
                      ))}
                    </select>
                  </label>

                  <label className="text-xs font-semibold text-slate-500">
                    Entry Fee
                    <select
                      value={payment}
                      onChange={(e) => setPayment(e.target.value)}
                      className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-3 py-3 text-sm text-slate-800 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                    >
                      <option value="All">Free & Paid</option>
                      <option value="Free">Free</option>
                      <option value="Paid">Paid</option>
                    </select>
                  </label>

                  <label className="text-xs font-semibold text-slate-500">
                    Sort By
                    <select
                      value={sort}
                      onChange={(e) => setSort(e.target.value)}
                      className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-3 py-3 text-sm text-slate-800 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                    >
                      <option value="Featured">Featured First</option>
                      <option value="A-Z">Name A-Z</option>
                      <option value="Z-A">Name Z-A</option>
                    </select>
                  </label>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="flex gap-2 overflow-x-auto border-b border-slate-200 dark:border-slate-800">
            {[
              ["All", "All Competitions"],
              ["Live", "Live Now"],
              ["Upcoming", "Upcoming"],
              ["Saved", "Saved"],
            ].map(([value, label]) => (
              <button
                key={value}
                onClick={() => setActiveTab(value)}
                className={`shrink-0 border-b-2 px-4 py-3 text-sm font-semibold transition ${
                  activeTab === value
                    ? "border-indigo-600 text-indigo-600"
                    : "border-transparent text-slate-500 hover:text-indigo-600"
                }`}
              >
                {label}
                {value === "Saved" && ` (${saved.length})`}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm text-slate-500">
              Showing{" "}
              <strong className="text-slate-900 dark:text-white">
                {filteredQuizzes.length}
              </strong>{" "}
              competitions
            </p>

            <button
              onClick={clearFilters}
              className="inline-flex items-center gap-2 text-sm font-semibold text-slate-500 hover:text-indigo-600"
            >
              <RotateCcw size={15} /> Reset filters
            </button>
          </div>

          {filteredQuizzes.length ? (
            <motion.div layout className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {filteredQuizzes.map((quiz) => (
                <QuizCard
                  key={quiz.id}
                  quiz={quiz}
                  saved={saved.includes(quiz.id)}
                  onSave={toggleSave}
                  onDetails={setSelectedQuiz}
                />
              ))}
            </motion.div>
          ) : (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-5 py-16 text-center dark:border-slate-700 dark:bg-slate-900">
              <Search size={34} className="mx-auto text-slate-400" />

              <h3 className="mt-3 font-bold text-slate-900 dark:text-white">
                No competitions found
              </h3>

              <p className="mt-1 text-sm text-slate-500">
                Try another search or change your filters.
              </p>

              <button
                onClick={clearFilters}
                className="mt-4 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white"
              >
                Clear filters
              </button>
            </div>
          )}
        </section>

        <section className="rounded-2xl border border-blue-200 bg-blue-50 p-5 dark:border-blue-900/60 dark:bg-blue-950/30">
          <div className="flex items-start gap-3">
            <Info size={20} className="mt-0.5 shrink-0 text-blue-600" />

            <div>
              <h3 className="text-sm font-bold text-blue-900 dark:text-blue-200">
                About competition listings
              </h3>

              <p className="mt-1 text-xs leading-6 text-blue-800 dark:text-blue-300">
                This arena combines its starter catalog with organizer submissions
                marked Approved in this browser. Organizer submissions and quiz
                attempts are currently frontend prototypes and are not yet
                server-verified or shared across devices.
              </p>
            </div>
          </div>
        </section>
      </div>

      <QuizDetailModal
        quiz={selectedQuiz}
        onClose={() => setSelectedQuiz(null)}
        onStartQuiz={(quiz) => {
          setSelectedQuiz(null);
          setAttemptQuiz(quiz);
        }}
      />

      {attemptQuiz && (
        <StudentQuizAttempt
          quiz={attemptQuiz}
          onClose={() => setAttemptQuiz(null)}
        />
      )}
    </div>
  );
}
