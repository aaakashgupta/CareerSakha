
import React, { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Brain,
  CheckCircle2,
  Clock3,
  Code2,
  Lightbulb,
  MessageSquare,
  RotateCcw,
  Sparkles,
  Target,
  Users,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

// ======================================================
// QUESTION BANK
// ======================================================

const questionBank = {
  Technical: {
    Easy: [
      {
        question: "What is JavaScript?",
        topic: "JavaScript",
        tip: "Explain what JavaScript is and how it makes websites interactive.",
      },
      {
        question: "What is React?",
        topic: "React",
        tip: "Discuss components, reusable UI and declarative rendering.",
      },
      {
        question: "What is HTML?",
        topic: "HTML",
        tip: "Explain the structure of a web page and semantic elements.",
      },
      {
        question: "What is the difference between let, const and var?",
        topic: "JavaScript",
        tip: "Explain scope, reassignment and redeclaration.",
      },
      {
        question: "What is MongoDB?",
        topic: "Database",
        tip: "Explain NoSQL, documents and collections.",
      },
    ],
    Medium: [
      {
        question: "What is the difference between state and props in React?",
        topic: "React",
        tip: "Explain how props are passed to components and how state is managed.",
      },
      {
        question: "Explain React Hooks with examples.",
        topic: "React",
        tip: "You can discuss useState, useEffect and custom hooks.",
      },
      {
        question: "What is the Node.js event loop?",
        topic: "Node.js",
        tip: "Explain non-blocking operations and asynchronous execution.",
      },
      {
        question: "How does JWT authentication work?",
        topic: "Authentication",
        tip: "Discuss login, token creation, verification and protected routes.",
      },
      {
        question: "What is the difference between SQL and NoSQL databases?",
        topic: "Database",
        tip: "Compare relational tables with document-based storage.",
      },
    ],
    Hard: [
      {
        question: "How would you design a scalable MERN application?",
        topic: "System Design",
        tip: "Discuss architecture, APIs, database indexes, caching and deployment.",
      },
      {
        question: "How would you optimize a slow React application?",
        topic: "React",
        tip: "Mention profiling, memoization, lazy loading and code splitting.",
      },
      {
        question: "Explain authentication and authorization in a production application.",
        topic: "Security",
        tip: "Discuss password hashing, access control and token expiry.",
      },
      {
        question: "How would you improve MongoDB performance?",
        topic: "MongoDB",
        tip: "Explain indexes, query optimization and schema design.",
      },
      {
        question: "How would you design a REST API for a job portal?",
        topic: "Backend",
        tip: "Discuss routes, HTTP methods, validation and error handling.",
      },
    ],
  },
  HR: {
    Easy: [
      {
        question: "Tell me about yourself.",
        topic: "Introduction",
        tip: "Start with your education, skills, projects and career goal.",
      },
      {
        question: "What are your strengths?",
        topic: "Self Awareness",
        tip: "Mention genuine strengths and support them with examples.",
      },
      {
        question: "Why do you want to join our company?",
        topic: "Motivation",
        tip: "Connect your interests and skills with the role.",
      },
      {
        question: "Where do you see yourself in five years?",
        topic: "Career Goals",
        tip: "Describe a realistic professional growth plan.",
      },
      {
        question: "Why should we hire you?",
        topic: "Personal Value",
        tip: "Explain the skills and qualities you can contribute.",
      },
    ],
    Medium: [
      {
        question: "Tell me about a challenge you faced in a project.",
        topic: "Problem Solving",
        tip: "Use the STAR method: Situation, Task, Action and Result.",
      },
      {
        question: "How do you handle pressure and deadlines?",
        topic: "Time Management",
        tip: "Explain how you prioritize and communicate.",
      },
      {
        question: "Tell me about a time you worked in a team.",
        topic: "Teamwork",
        tip: "Explain your contribution and how you collaborated.",
      },
      {
        question: "What is your biggest weakness?",
        topic: "Self Improvement",
        tip: "Choose a genuine weakness and describe how you are improving.",
      },
      {
        question: "How do you respond to feedback?",
        topic: "Adaptability",
        tip: "Explain how you listen, learn and apply suggestions.",
      },
    ],
    Hard: [
      {
        question: "Tell me about a failure and what you learned from it.",
        topic: "Resilience",
        tip: "Take responsibility and focus on lessons learned.",
      },
      {
        question: "How would you handle disagreement with your manager?",
        topic: "Conflict Management",
        tip: "Show professional communication and respect.",
      },
      {
        question: "How do you manage multiple urgent tasks?",
        topic: "Decision Making",
        tip: "Discuss impact, deadlines and prioritization.",
      },
      {
        question: "Why should we select you over other candidates?",
        topic: "Personal Value",
        tip: "Focus on your relevant strengths without criticizing others.",
      },
      {
        question: "Describe a time you took initiative.",
        topic: "Leadership",
        tip: "Give a real example of identifying a need and taking action.",
      },
    ],
  },
};

// ======================================================
// HELPERS
// ======================================================

const formatTime = (seconds) => {
  const safe = Math.max(0, Number(seconds) || 0);
  const minutes = Math.floor(safe / 60);
  const remaining = safe % 60;

  return `${String(minutes).padStart(2, "0")}:${String(remaining).padStart(2, "0")}`;
};

const countWords = (value = "") =>
  value.trim() ? value.trim().split(/\s+/).length : 0;

// ======================================================
// MAIN COMPONENT
// ======================================================

function InterviewSessionPage() {
  const navigate = useNavigate();

  const [mode, setMode] = useState("Technical");
  const [level, setLevel] = useState("Medium");
  const [role, setRole] = useState("MERN Developer");

  const [started, setStarted] = useState(false);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({});
  const [answer, setAnswer] = useState("");
  const [showHint, setShowHint] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [showFinishDialog, setShowFinishDialog] = useState(false);

  const startedAtRef = useRef(null);
  const timerRef = useRef(null);

  const questions = useMemo(
    () => questionBank[mode][level],
    [mode, level]
  );

  const totalQuestions = questions.length;
  const activeQuestion = questions[currentQuestion];

  const progress = ((currentQuestion + 1) / totalQuestions) * 100;

  const answeredCount = questions.filter((_, index) =>
    (answers[index] || "").trim()
  ).length;

  // ----------------------------------------------------
  // TIMER
  // ----------------------------------------------------

  useEffect(() => {
    if (!started) {
      clearInterval(timerRef.current);
      return;
    }

    timerRef.current = setInterval(() => {
      if (startedAtRef.current) {
        setElapsed(
          Math.floor((Date.now() - startedAtRef.current) / 1000)
        );
      }
    }, 1000);

    return () => clearInterval(timerRef.current);
  }, [started]);

  // ----------------------------------------------------
  // SAVE ANSWER
  // ----------------------------------------------------

  const saveAnswer = (value) => {
    setAnswer(value);

    setAnswers((previous) => ({
      ...previous,
      [currentQuestion]: value,
    }));
  };

  // ----------------------------------------------------
  // START SESSION
  // ----------------------------------------------------

  const startInterview = () => {
    setAnswers({});
    setCurrentQuestion(0);
    setAnswer("");
    setElapsed(0);
    setShowHint(false);
    setShowFinishDialog(false);

    startedAtRef.current = Date.now();

    localStorage.removeItem("careerSakhaInterviewResult");

    setStarted(true);
  };

  // ----------------------------------------------------
  // QUESTION NAVIGATION
  // ----------------------------------------------------

  const previousQuestion = () => {
    if (currentQuestion === 0) return;

    const previousIndex = currentQuestion - 1;

    setCurrentQuestion(previousIndex);
    setAnswer(answers[previousIndex] || "");
    setShowHint(false);
  };

  const nextQuestion = () => {
    if (currentQuestion >= totalQuestions - 1) {
      setShowFinishDialog(true);
      return;
    }

    const nextIndex = currentQuestion + 1;

    setCurrentQuestion(nextIndex);
    setAnswer(answers[nextIndex] || "");
    setShowHint(false);
  };

  const jumpToQuestion = (index) => {
    setCurrentQuestion(index);
    setAnswer(answers[index] || "");
    setShowHint(false);
  };

  // ----------------------------------------------------
  // FINISH SESSION
  // ----------------------------------------------------

  const finishInterview = () => {
    const finalAnswers = {
      ...answers,
      [currentQuestion]: answer,
    };

    const session = {
      role: mode === "Technical" ? role : "HR Interview",
      selectedRole: role,
      mode,
      level,
      answerMode: "Text",
      elapsed: startedAtRef.current
        ? Math.floor((Date.now() - startedAtRef.current) / 1000)
        : elapsed,
      answers: finalAnswers,
      questions,
      completedAt: new Date().toISOString(),
    };

    try {
      localStorage.setItem(
        "careerSakhaInterviewResult",
        JSON.stringify(session)
      );
    } catch (error) {
      console.error("Unable to save interview session:", error);
      return;
    }

    clearInterval(timerRef.current);
    setStarted(false);
    setShowFinishDialog(false);

    navigate("/dashboard/mock-interview/result");
  };

  // ----------------------------------------------------
  // CANCEL SESSION
  // ----------------------------------------------------

  const cancelInterview = () => {
    clearInterval(timerRef.current);
    startedAtRef.current = null;

    setStarted(false);
    setCurrentQuestion(0);
    setAnswers({});
    setAnswer("");
    setElapsed(0);
    setShowFinishDialog(false);
  };

  // ====================================================
  // SETUP SCREEN
  // ====================================================

  if (!started) {
    return (
      <div className="space-y-6 pb-10">
        <div>
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10">
              <Brain size={22} className="text-primary" />
            </div>

            <div>
              <h1 className="text-2xl font-bold tracking-tight">
                Interview Session
              </h1>
              <p className="text-sm text-muted-foreground">
                Prepare for your next interview with focused practice.
              </p>
            </div>
          </div>
        </div>

        <div className="grid gap-5 lg:grid-cols-[1.1fr_0.9fr]">
          <Card className="rounded-3xl border shadow-sm">
            <CardContent className="p-6 sm:p-8">
              <span className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1.5 text-xs font-semibold text-primary">
                <Sparkles size={14} />
                CareerSakha Practice Room
              </span>

              <h2 className="mt-5 text-2xl font-bold">
                Set up your interview
              </h2>

              <p className="mt-2 text-sm leading-6 text-muted-foreground">
                Choose your interview type, target role and difficulty
                before starting your practice session.
              </p>

              {/* MODE */}
              <div className="mt-7">
                <label className="text-sm font-semibold">
                  Interview Type
                </label>

                <div className="mt-3 grid grid-cols-2 gap-3">
                  {[
                    {
                      id: "Technical",
                      icon: Code2,
                      title: "Technical",
                      subtitle: "Programming & concepts",
                    },
                    {
                      id: "HR",
                      icon: Users,
                      title: "HR Interview",
                      subtitle: "Communication & behavior",
                    },
                  ].map((item) => {
                    const Icon = item.icon;
                    const active = mode === item.id;

                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setMode(item.id)}
                        className={`rounded-2xl border p-4 text-left transition ${
                          active
                            ? "border-primary bg-primary/5 ring-1 ring-primary"
                            : "hover:border-primary/40"
                        }`}
                      >
                        <Icon
                          size={21}
                          className={active ? "text-primary" : "text-muted-foreground"}
                        />

                        <p className="mt-3 text-sm font-bold">
                          {item.title}
                        </p>

                        <p className="mt-1 text-xs text-muted-foreground">
                          {item.subtitle}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* ROLE */}
              {mode === "Technical" && (
                <div className="mt-6 space-y-2">
                  <label className="text-sm font-semibold">
                    Target Role
                  </label>

                  <select
                    value={role}
                    onChange={(event) => setRole(event.target.value)}
                    className="h-11 w-full rounded-xl border bg-background px-4 text-sm outline-none focus:border-primary"
                  >
                    {[
                      "MERN Developer",
                      "Frontend Developer",
                      "Backend Developer",
                      "Full Stack Developer",
                      "React Developer",
                      "JavaScript Developer",
                      "Software Developer",
                    ].map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                </div>
              )}

              {/* LEVEL */}
              <div className="mt-6">
                <label className="text-sm font-semibold">
                  Difficulty Level
                </label>

                <div className="mt-3 grid grid-cols-3 gap-2">
                  {["Easy", "Medium", "Hard"].map((item) => (
                    <button
                      key={item}
                      type="button"
                      onClick={() => setLevel(item)}
                      className={`rounded-xl border p-3 text-sm font-semibold transition ${
                        level === item
                          ? "border-primary bg-primary/10 text-primary"
                          : "hover:bg-muted"
                      }`}
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </div>

              <Button
                onClick={startInterview}
                className="mt-8 h-12 w-full gap-2 rounded-xl"
              >
                Start Interview
                <ArrowRight size={17} />
              </Button>
            </CardContent>
          </Card>

          {/* RIGHT PANEL */}
          <div className="space-y-5">
            <Card className="overflow-hidden rounded-3xl border shadow-sm">
              <CardContent className="relative flex min-h-[300px] flex-col items-center justify-center overflow-hidden bg-muted/30 p-8 text-center">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,hsl(var(--primary)/0.13),transparent_65%)]" />

                <motion.div
                  animate={{ y: [0, -8, 0] }}
                  transition={{ duration: 3, repeat: Infinity }}
                  className="relative flex h-36 w-36 items-center justify-center rounded-full border-8 border-background bg-primary/10 shadow-xl"
                >
                  <span className="text-6xl">🤖</span>
                </motion.div>

                <h3 className="relative mt-5 text-lg font-bold">
                  Your Interview Practice Room
                </h3>

                <p className="relative mt-2 max-w-xs text-sm leading-6 text-muted-foreground">
                  Practice questions, save your responses and review your
                  session after completion.
                </p>
              </CardContent>
            </Card>

            <Card className="rounded-2xl border shadow-sm">
              <CardContent className="p-5">
                <h3 className="font-bold">Your Session Includes</h3>

                <div className="mt-4 space-y-4">
                  {[
                    "Five structured practice questions",
                    "Individual answer saving",
                    "Live session timer",
                    "Question-wise review",
                    "Completion summary",
                  ].map((item) => (
                    <div
                      key={item}
                      className="flex items-center gap-3 text-sm"
                    >
                      <CheckCircle2
                        size={17}
                        className="shrink-0 text-green-500"
                      />
                      {item}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    );
  }

  // ====================================================
  // ACTIVE INTERVIEW SCREEN
  // ====================================================

  return (
    <div className="space-y-6 pb-10">
      {/* HEADER */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10">
            {mode === "Technical" ? (
              <Code2 size={21} className="text-primary" />
            ) : (
              <Users size={21} className="text-primary" />
            )}
          </div>

          <div>
            <h1 className="text-xl font-bold">
              {mode} Interview
            </h1>
            <p className="text-xs text-muted-foreground">
              {mode === "Technical" ? role : "HR Practice"} · {level}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="flex items-center gap-2 rounded-full border bg-card px-4 py-2 text-sm font-semibold">
            <Clock3 size={16} className="text-primary" />
            {formatTime(elapsed)}
          </span>

          <Button
            variant="outline"
            size="sm"
            onClick={cancelInterview}
            className="gap-2 rounded-xl"
          >
            <X size={15} />
            Exit
          </Button>
        </div>
      </div>

      {/* PROGRESS */}
      <Card className="rounded-2xl border shadow-sm">
        <CardContent className="p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="text-sm font-semibold">
                Interview Progress
              </p>
              <p className="mt-1 text-xs text-muted-foreground">
                Question {currentQuestion + 1} of {totalQuestions}
              </p>
            </div>

            <span className="text-sm font-bold text-primary">
              {Math.round(progress)}%
            </span>
          </div>

          <div className="mt-4 h-2.5 overflow-hidden rounded-full bg-muted">
            <motion.div
              animate={{ width: `${progress}%` }}
              className="h-full rounded-full bg-primary"
            />
          </div>

          <div className="mt-4 flex items-center justify-between text-xs text-muted-foreground">
            <span>{answeredCount} answered</span>
            <span>{totalQuestions - answeredCount} remaining</span>
          </div>
        </CardContent>
      </Card>

      {/* MAIN INTERVIEW */}
      <div className="grid gap-5 lg:grid-cols-[1fr_300px]">
        <Card className="rounded-3xl border shadow-sm">
          <CardContent className="p-6 sm:p-8">
            <div className="flex items-center justify-between gap-3">
              <span className="rounded-full bg-primary/10 px-3 py-1.5 text-xs font-semibold text-primary">
                Question {currentQuestion + 1}
              </span>

              <span className="rounded-full bg-muted px-3 py-1.5 text-xs">
                {activeQuestion.topic}
              </span>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={currentQuestion}
                initial={{ opacity: 0, x: 15 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -15 }}
                transition={{ duration: 0.2 }}
              >
                <h2 className="mt-7 text-2xl font-bold leading-relaxed sm:text-3xl">
                  {activeQuestion.question}
                </h2>

                <p className="mt-3 text-sm leading-6 text-muted-foreground">
                  Think carefully and explain your answer clearly.
                  Use examples wherever possible.
                </p>
              </motion.div>
            </AnimatePresence>

            {/* HINT */}
            <div className="mt-6">
              <button
                type="button"
                onClick={() => setShowHint((previous) => !previous)}
                className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
              >
                <Lightbulb size={17} />
                {showHint ? "Hide practice hint" : "Need a hint?"}
              </button>

              <AnimatePresence>
                {showHint && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="mt-3 overflow-hidden"
                  >
                    <div className="rounded-xl border border-primary/20 bg-primary/5 p-4">
                      <p className="text-xs font-bold text-primary">
                        PRACTICE TIP
                      </p>
                      <p className="mt-2 text-sm leading-6 text-muted-foreground">
                        {activeQuestion.tip}
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* ANSWER INPUT */}
            <div className="mt-8">
              <div className="mb-3 flex items-center justify-between gap-3">
                <label className="text-sm font-semibold">
                  Your Answer
                </label>

                <span className="text-xs text-muted-foreground">
                  {countWords(answer)} words
                </span>
              </div>

              <textarea
                value={answer}
                onChange={(event) => saveAnswer(event.target.value)}
                rows={8}
                placeholder="Write your answer here. Try to explain your thoughts clearly..."
                className="w-full resize-y rounded-2xl border bg-background p-5 text-sm leading-7 outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/10"
              />

              <div className="mt-2 flex items-center justify-between gap-2 text-xs text-muted-foreground">
                <span>Your answer is saved for this session.</span>

                {answer.trim() && (
                  <span className="flex items-center gap-1 text-green-600">
                    <CheckCircle2 size={13} />
                    Answer saved
                  </span>
                )}
              </div>
            </div>

            {/* NAVIGATION */}
            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <Button
                variant="outline"
                onClick={previousQuestion}
                disabled={currentQuestion === 0}
                className="gap-2 rounded-xl"
              >
                <ArrowLeft size={16} />
                Previous
              </Button>

              {currentQuestion === totalQuestions - 1 ? (
                <Button
                  onClick={() => setShowFinishDialog(true)}
                  className="gap-2 rounded-xl"
                >
                  Finish Interview
                  <CheckCircle2 size={17} />
                </Button>
              ) : (
                <Button
                  onClick={nextQuestion}
                  className="gap-2 rounded-xl"
                >
                  Save & Next
                  <ArrowRight size={17} />
                </Button>
              )}
            </div>
          </CardContent>
        </Card>

        {/* SIDEBAR */}
        <div className="space-y-5">
          <Card className="rounded-2xl border shadow-sm">
            <CardContent className="p-5">
              <div className="flex items-center gap-2">
                <Target size={18} className="text-primary" />
                <h3 className="font-bold">Question Navigator</h3>
              </div>

              <div className="mt-5 grid grid-cols-5 gap-2">
                {questions.map((_, index) => {
                  const isAnswered = Boolean((answers[index] || "").trim());
                  const isCurrent = currentQuestion === index;

                  return (
                    <button
                      key={index}
                      type="button"
                      onClick={() => jumpToQuestion(index)}
                      className={`flex h-10 items-center justify-center rounded-lg border text-sm font-semibold transition ${
                        isCurrent
                          ? "border-primary bg-primary text-primary-foreground"
                          : isAnswered
                          ? "border-green-500/30 bg-green-500/10 text-green-600"
                          : "bg-background text-muted-foreground hover:bg-muted"
                      }`}
                    >
                      {index + 1}
                    </button>
                  );
                })}
              </div>

              <div className="mt-5 space-y-2 text-xs text-muted-foreground">
                <div className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded-sm bg-primary" />
                  Current question
                </div>

                <div className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded-sm bg-green-500" />
                  Answer saved
                </div>

                <div className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded-sm border" />
                  Not answered
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="rounded-2xl border shadow-sm">
            <CardContent className="p-5">
              <div className="flex items-center gap-2">
                <MessageSquare size={18} className="text-primary" />
                <h3 className="font-bold">Session Summary</h3>
              </div>

              <div className="mt-5 space-y-4">
                <SummaryRow
                  label="Total questions"
                  value={totalQuestions}
                />
                <SummaryRow
                  label="Answered"
                  value={answeredCount}
                />
                <SummaryRow
                  label="Not answered"
                  value={totalQuestions - answeredCount}
                />
                <SummaryRow
                  label="Duration"
                  value={formatTime(elapsed)}
                />
              </div>
            </CardContent>
          </Card>

          <div className="rounded-2xl border border-primary/20 bg-primary/[0.04] p-5">
            <div className="flex items-center gap-2">
              <Lightbulb size={18} className="text-primary" />
              <p className="text-sm font-bold">Interview Tip</p>
            </div>

            <p className="mt-2 text-xs leading-6 text-muted-foreground">
              Keep your answers structured. Explain the problem, your
              approach and the result. Use genuine examples from your
              projects and experience.
            </p>
          </div>
        </div>
      </div>

      {/* FINISH CONFIRMATION */}
      <AnimatePresence>
        {showFinishDialog && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
            onClick={() => setShowFinishDialog(false)}
          >
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.96 }}
              onClick={(event) => event.stopPropagation()}
              className="w-full max-w-md"
            >
              <Card className="rounded-3xl border shadow-2xl">
                <CardContent className="p-7">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                    <CheckCircle2 size={24} className="text-primary" />
                  </div>

                  <h2 className="mt-5 text-xl font-bold">
                    Finish your interview?
                  </h2>

                  <p className="mt-2 text-sm leading-6 text-muted-foreground">
                    Your answers will be saved and you will be taken to
                    your interview result page.
                  </p>

                  <div className="mt-5 rounded-xl bg-muted/50 p-4">
                    <SummaryRow
                      label="Answered"
                      value={`${answeredCount}/${totalQuestions}`}
                    />
                    <SummaryRow
                      label="Not answered"
                      value={totalQuestions - answeredCount}
                    />
                    <SummaryRow
                      label="Time taken"
                      value={formatTime(elapsed)}
                    />
                  </div>

                  {answeredCount < totalQuestions && (
                    <p className="mt-4 text-xs text-amber-600">
                      You have unanswered questions. You can still finish
                      the session and review them later.
                    </p>
                  )}

                  <div className="mt-6 flex gap-3">
                    <Button
                      variant="outline"
                      onClick={() => setShowFinishDialog(false)}
                      className="flex-1 rounded-xl"
                    >
                      Continue
                    </Button>

                    <Button
                      onClick={finishInterview}
                      className="flex-1 rounded-xl"
                    >
                      Finish
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ======================================================
// SMALL COMPONENT
// ======================================================

function SummaryRow({ label, value }) {
  return (
    <div className="flex items-center justify-between gap-3 text-sm">
      <span className="text-muted-foreground">{label}</span>
      <span className="font-semibold">{value}</span>
    </div>
  );
}

export default InterviewSessionPage;
