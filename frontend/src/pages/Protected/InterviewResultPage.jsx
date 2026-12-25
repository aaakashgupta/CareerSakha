
import React, { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BarChart3,
  BookOpen,
  Brain,
  CheckCircle2,
  Clock3,
  Code2,
  FileText,
  Lightbulb,
  MessageSquare,
  Mic,
  RotateCcw,
  Target,
  TrendingUp,
  Users,
  XCircle,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

// ======================================================
// HELPERS
// ======================================================

const formatTime = (seconds = 0) => {
  const safeSeconds = Math.max(0, Number(seconds) || 0);
  const mins = Math.floor(safeSeconds / 60);
  const secs = safeSeconds % 60;

  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
};

const countWords = (text = "") => {
  return text.trim() ? text.trim().split(/\s+/).length : 0;
};

const formatDate = (date) => {
  if (!date) return "Not available";

  const parsed = new Date(date);

  if (Number.isNaN(parsed.getTime())) return "Not available";

  return parsed.toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
};

const getAnswer = (answers, index) => {
  if (!answers) return "";

  return typeof answers[index] === "string" ? answers[index] : "";
};

// ======================================================
// COMPONENT
// ======================================================

function InterviewResultPage() {
  const navigate = useNavigate();

  const [session, setSession] = useState(null);
  const [expandedQuestion, setExpandedQuestion] = useState(0);

  // ----------------------------------------------------
  // LOAD REAL INTERVIEW SESSION
  // ----------------------------------------------------

  useEffect(() => {
    try {
      const saved = localStorage.getItem("careerSakhaInterviewResult");

      if (!saved) {
        setSession(null);
        return;
      }

      const parsed = JSON.parse(saved);

      if (
        !parsed ||
        !Array.isArray(parsed.questions) ||
        typeof parsed.answers !== "object"
      ) {
        setSession(null);
        return;
      }

      setSession(parsed);
    } catch (error) {
      console.error("Unable to load interview result:", error);
      setSession(null);
    }
  }, []);

  // ----------------------------------------------------
  // CALCULATE SESSION STATISTICS
  // ----------------------------------------------------

  const statistics = useMemo(() => {
    if (!session) return null;

    const questions = session.questions || [];
    const answers = session.answers || {};

    const answeredQuestions = questions.filter((_, index) =>
      getAnswer(answers, index).trim()
    );

    const unansweredQuestions = questions.filter((_, index) =>
      !getAnswer(answers, index).trim()
    );

    const totalWords = answeredQuestions.reduce(
      (total, _, index) => {
        const originalIndex = questions.indexOf(answeredQuestions[index]);
        return total + countWords(getAnswer(answers, originalIndex));
      },
      0
    );

    const totalQuestions = questions.length;
    const answeredCount = answeredQuestions.length;
    const unansweredCount = unansweredQuestions.length;

    const completion =
      totalQuestions > 0
        ? Math.round((answeredCount / totalQuestions) * 100)
        : 0;

    const averageWords =
      answeredCount > 0 ? Math.round(totalWords / answeredCount) : 0;

    return {
      totalQuestions,
      answeredCount,
      unansweredCount,
      completion,
      totalWords,
      averageWords,
      elapsed: Number(session.elapsed) || 0,
    };
  }, [session]);

  // ----------------------------------------------------
  // ACTIONS
  // ----------------------------------------------------

  const practiceAgain = () => {
    localStorage.removeItem("careerSakhaInterviewResult");
    navigate("/dashboard/mock-interview");
  };

  const goToDashboard = () => {
    navigate("/dashboard");
  };

  // ----------------------------------------------------
  // EMPTY STATE
  // ----------------------------------------------------

  if (!session || !statistics) {
    return (
      <div className="flex min-h-[65vh] items-center justify-center p-5">
        <Card className="w-full max-w-lg rounded-3xl border shadow-lg">
          <CardContent className="p-8 text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10">
              <Brain size={30} className="text-primary" />
            </div>

            <h2 className="mt-5 text-2xl font-bold">
              No Interview Result Found
            </h2>

            <p className="mt-3 text-sm leading-6 text-muted-foreground">
              Complete a mock interview first. Your interview summary and
              answers will appear here.
            </p>

            <Button
              onClick={practiceAgain}
              className="mt-6 w-full gap-2 rounded-xl"
            >
              <PlayIcon />
              Start Mock Interview
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  const questions = session.questions || [];
  const answers = session.answers || {};

  // ====================================================
  // RESULT PAGE
  // ====================================================

  return (
    <div className="space-y-7 pb-10">
      {/* HEADER */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <button
            type="button"
            onClick={() => navigate("/dashboard/mock-interview")}
            className="mb-3 inline-flex items-center gap-2 text-sm text-muted-foreground transition hover:text-primary"
          >
            <ArrowLeft size={16} />
            Back to Mock Interview
          </button>

          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10">
              <Award size={23} className="text-primary" />
            </div>

            <div>
              <h1 className="text-2xl font-bold tracking-tight">
                Interview Summary
              </h1>

              <p className="text-sm text-muted-foreground">
                Your practice session report
              </p>
            </div>
          </div>
        </div>

        <Button
          onClick={practiceAgain}
          className="gap-2 rounded-xl"
        >
          <RotateCcw size={16} />
          Practice Again
        </Button>
      </div>

      {/* COMPLETION HERO */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <Card className="overflow-hidden rounded-3xl border shadow-lg">
          <div className="relative overflow-hidden bg-gradient-to-br from-slate-950 via-slate-900 to-primary/80 p-7 text-white sm:p-10">
            <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-white/5 blur-2xl" />
            <div className="absolute -bottom-24 left-1/3 h-64 w-64 rounded-full bg-primary/20 blur-3xl" />

            <div className="relative z-10 grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
              <div>
                <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-medium">
                  <CheckCircle2 size={14} />
                  Practice Session Completed
                </span>

                <h2 className="mt-5 text-3xl font-extrabold sm:text-4xl">
                  Great effort!
                </h2>

                <p className="mt-3 max-w-xl text-sm leading-6 text-white/75">
                  You completed a CareerSakha mock interview practice
                  session. Review your answers and identify what you can
                  improve in your next attempt.
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  <span className="rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs">
                    {session.mode || "Interview"}
                  </span>

                  <span className="rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs">
                    {session.level || "Practice"}
                  </span>

                  <span className="rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs">
                    {session.answerMode || "Answer"}
                  </span>
                </div>
              </div>

              <div className="flex items-center justify-center">
                <div className="flex h-36 w-36 flex-col items-center justify-center rounded-full border-8 border-white/20 bg-white/10 text-center">
                  <span className="text-4xl font-extrabold">
                    {statistics.completion}%
                  </span>
                  <span className="mt-1 text-xs text-white/70">
                    Answered
                  </span>
                </div>
              </div>
            </div>
          </div>
        </Card>
      </motion.div>

      {/* STATISTICS */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[
          {
            title: "Total Questions",
            value: statistics.totalQuestions,
            icon: BookOpen,
            description: "Questions in this session",
          },
          {
            title: "Answered",
            value: statistics.answeredCount,
            icon: CheckCircle2,
            description: "Questions with an answer",
          },
          {
            title: "Not Answered",
            value: statistics.unansweredCount,
            icon: XCircle,
            description: "Questions left blank",
          },
          {
            title: "Time Taken",
            value: formatTime(statistics.elapsed),
            icon: Clock3,
            description: "Total practice duration",
          },
        ].map((item, index) => {
          const Icon = item.icon;

          return (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.08 }}
            >
              <Card className="h-full rounded-2xl border shadow-sm transition hover:-translate-y-1 hover:shadow-md">
                <CardContent className="p-5">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">
                      {item.title}
                    </span>

                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10">
                      <Icon size={19} className="text-primary" />
                    </div>
                  </div>

                  <p className="mt-4 text-3xl font-bold">
                    {item.value}
                  </p>

                  <p className="mt-1 text-xs text-muted-foreground">
                    {item.description}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          );
        })}
      </div>

      {/* PERFORMANCE DETAILS */}
      <div className="grid gap-5 lg:grid-cols-2">
        <Card className="rounded-2xl border shadow-sm">
          <CardContent className="p-6">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10">
                <BarChart3 size={20} className="text-primary" />
              </div>

              <div>
                <h3 className="font-bold">Session Performance</h3>
                <p className="text-xs text-muted-foreground">
                  Based on your actual responses
                </p>
              </div>
            </div>

            <div className="mt-7 space-y-6">
              <div>
                <div className="mb-2 flex items-center justify-between text-sm">
                  <span className="font-medium">Question Completion</span>
                  <span className="font-bold">
                    {statistics.completion}%
                  </span>
                </div>

                <div className="h-3 overflow-hidden rounded-full bg-muted">
                  <div
                    className="h-full rounded-full bg-primary transition-all"
                    style={{ width: `${statistics.completion}%` }}
                  />
                </div>
              </div>

              <div>
                <div className="mb-2 flex items-center justify-between text-sm">
                  <span className="font-medium">Answered Questions</span>
                  <span className="font-bold">
                    {statistics.answeredCount}/{statistics.totalQuestions}
                  </span>
                </div>

                <div className="h-3 overflow-hidden rounded-full bg-muted">
                  <div
                    className="h-full rounded-full bg-green-500 transition-all"
                    style={{
                      width: `${
                        statistics.totalQuestions
                          ? (statistics.answeredCount /
                              statistics.totalQuestions) *
                            100
                          : 0
                      }%`,
                    }}
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-xl bg-muted/50 p-4">
                  <MessageSquare
                    size={19}
                    className="text-primary"
                  />

                  <p className="mt-3 text-2xl font-bold">
                    {statistics.totalWords}
                  </p>

                  <p className="text-xs text-muted-foreground">
                    Total words
                  </p>
                </div>

                <div className="rounded-xl bg-muted/50 p-4">
                  <TrendingUp
                    size={19}
                    className="text-primary"
                  />

                  <p className="mt-3 text-2xl font-bold">
                    {statistics.averageWords}
                  </p>

                  <p className="text-xs text-muted-foreground">
                    Average words per answer
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="rounded-2xl border shadow-sm">
          <CardContent className="p-6">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10">
                {session.mode === "HR" ? (
                  <Users size={20} className="text-primary" />
                ) : (
                  <Code2 size={20} className="text-primary" />
                )}
              </div>

              <div>
                <h3 className="font-bold">Interview Details</h3>
                <p className="text-xs text-muted-foreground">
                  Your selected practice settings
                </p>
              </div>
            </div>

            <div className="mt-6 space-y-4">
              <DetailRow
                label="Interview Type"
                value={session.mode || "Not available"}
              />

              <DetailRow
                label="Target Role"
                value={session.role || "Not available"}
              />

              <DetailRow
                label="Difficulty"
                value={session.level || "Not available"}
              />

              <DetailRow
                label="Answer Method"
                value={session.answerMode || "Not available"}
              />

              <DetailRow
                label="Completed At"
                value={formatDate(session.completedAt)}
              />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* QUESTION REVIEW */}
      <Card className="rounded-2xl border shadow-sm">
        <CardContent className="p-6">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h3 className="text-lg font-bold">Question-wise Review</h3>
              <p className="mt-1 text-sm text-muted-foreground">
                Review the answers you gave during the interview.
              </p>
            </div>

            <span className="rounded-full bg-muted px-3 py-1.5 text-xs">
              {statistics.answeredCount} of {statistics.totalQuestions} answered
            </span>
          </div>

          <div className="mt-6 space-y-3">
            {questions.map((question, index) => {
              const answer = getAnswer(answers, index);
              const answered = Boolean(answer.trim());
              const expanded = expandedQuestion === index;

              return (
                <div
                  key={`${index}-${question.question}`}
                  className="overflow-hidden rounded-xl border"
                >
                  <button
                    type="button"
                    onClick={() =>
                      setExpandedQuestion(expanded ? -1 : index)
                    }
                    className="flex w-full items-center justify-between gap-3 p-4 text-left transition hover:bg-muted/40"
                  >
                    <div className="flex min-w-0 items-start gap-3">
                      <div
                        className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${
                          answered
                            ? "bg-green-500/10 text-green-600"
                            : "bg-muted text-muted-foreground"
                        }`}
                      >
                        {answered ? (
                          <CheckCircle2 size={17} />
                        ) : (
                          <XCircle size={17} />
                        )}
                      </div>

                      <div className="min-w-0">
                        <p className="text-xs text-muted-foreground">
                          Question {index + 1}
                          {question.topic ? ` · ${question.topic}` : ""}
                        </p>

                        <p className="mt-1 text-sm font-semibold leading-6">
                          {question.question}
                        </p>
                      </div>
                    </div>

                    <span className="shrink-0 text-xs text-muted-foreground">
                      {expanded ? "Hide" : "Review"}
                    </span>
                  </button>

                  {expanded && (
                    <div className="border-t bg-muted/20 p-4">
                      <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                        Your Answer
                      </p>

                      {answered ? (
                        <p className="mt-3 whitespace-pre-wrap text-sm leading-7">
                          {answer}
                        </p>
                      ) : (
                        <p className="mt-3 text-sm italic text-muted-foreground">
                          You did not provide an answer to this question.
                        </p>
                      )}

                      <div className="mt-4 rounded-xl border bg-background p-4">
                        <div className="flex items-center gap-2 text-sm font-semibold">
                          <Lightbulb
                            size={16}
                            className="text-primary"
                          />
                          Practice Hint
                        </div>

                        <p className="mt-2 text-sm leading-6 text-muted-foreground">
                          {question.tip ||
                            question.explanation ||
                            "Review this topic and try answering it again with a clear, structured explanation."}
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* NEXT IMPROVEMENT */}
      <Card className="rounded-2xl border border-primary/20 bg-primary/[0.03] shadow-sm">
        <CardContent className="p-6">
          <div className="flex items-start gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10">
              <Target size={22} className="text-primary" />
            </div>

            <div>
              <h3 className="text-lg font-bold">
                Your Next Practice Goals
              </h3>

              <p className="mt-1 text-sm text-muted-foreground">
                Use this session to plan your next improvement.
              </p>
            </div>
          </div>

          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            {[
              {
                title: "Complete every question",
                description:
                  "Try to answer all questions in your next session.",
              },
              {
                title: "Use real examples",
                description:
                  "Support technical and HR answers with practical examples.",
              },
              {
                title: "Structure your answers",
                description:
                  "Keep your explanation clear, relevant and organized.",
              },
              {
                title: "Practice consistently",
                description:
                  "Repeat mock interviews and review your previous answers.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-xl border bg-background p-4"
              >
                <div className="flex items-center gap-2 text-sm font-semibold">
                  <CheckCircle2
                    size={16}
                    className="text-primary"
                  />
                  {item.title}
                </div>

                <p className="mt-2 text-xs leading-5 text-muted-foreground">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* HONEST AI NOTICE */}
      <div className="flex items-start gap-3 rounded-xl border bg-muted/30 p-4">
        <Brain
          size={19}
          className="mt-0.5 shrink-0 text-primary"
        />

        <div>
          <p className="text-sm font-semibold">
            About this report
          </p>

          <p className="mt-1 text-xs leading-6 text-muted-foreground">
            This report uses your actual saved answers, word counts and
            session duration. It does not currently generate an AI score,
            grammar score, technical accuracy score or hiring prediction.
            AI-powered answer evaluation will be added after backend and AI
            integration.
          </p>
        </div>
      </div>

      {/* BOTTOM ACTIONS */}
      <div className="flex flex-col justify-between gap-3 sm:flex-row">
        <Button
          variant="outline"
          onClick={goToDashboard}
          className="gap-2 rounded-xl"
        >
          <ArrowLeft size={16} />
          Dashboard
        </Button>

        <Button
          onClick={practiceAgain}
          className="gap-2 rounded-xl"
        >
          Practice Again
          <ArrowRight size={16} />
        </Button>
      </div>
    </div>
  );
}

// ======================================================
// SMALL COMPONENTS
// ======================================================

function DetailRow({ label, value }) {
  return (
    <div className="flex items-start justify-between gap-4 border-b pb-3 last:border-0 last:pb-0">
      <span className="text-sm text-muted-foreground">{label}</span>

      <span className="max-w-[60%] text-right text-sm font-semibold">
        {value}
      </span>
    </div>
  );
}

function PlayIcon() {
  return <ArrowRight size={17} />;
}

export default InterviewResultPage;
