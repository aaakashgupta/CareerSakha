
import React, { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Award,
  Brain,
  CalendarDays,
  CheckCircle2,
  Clock3,
  History,
  Target,
  Trophy,
  XCircle,
  RotateCcw,
  BookOpen,
  AlertTriangle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

// ------------------------------------------------------
// WEEKLY CHECKPOINT QUESTION BANK
// Sample practice questions - not official PYQs.
// ------------------------------------------------------

const checkpointQuestions = [
  {
    topic: "JavaScript",
    question: "Which keyword declares a block-scoped variable that can be reassigned?",
    options: ["var", "let", "const", "static"],
    answer: 1,
    explanation: "let declares a block-scoped variable that can be reassigned.",
  },
  {
    topic: "React",
    question: "Which React hook is commonly used to manage component state?",
    options: ["useEffect", "useState", "useMemo", "useRef"],
    answer: 1,
    explanation: "useState allows function components to manage state.",
  },
  {
    topic: "DSA",
    question: "Which data structure follows the LIFO principle?",
    options: ["Queue", "Stack", "Tree", "Graph"],
    answer: 1,
    explanation: "Stack follows Last In, First Out.",
  },
  {
    topic: "DBMS",
    question: "Which SQL command is used to retrieve records?",
    options: ["INSERT", "UPDATE", "SELECT", "DELETE"],
    answer: 2,
    explanation: "SELECT retrieves records from a database table.",
  },
  {
    topic: "OOP",
    question: "Which OOP concept bundles data and methods together?",
    options: ["Inheritance", "Encapsulation", "Polymorphism", "Compilation"],
    answer: 1,
    explanation: "Encapsulation combines data and related methods in a unit.",
  },
  {
    topic: "Aptitude",
    question: "What is 20% of 250?",
    options: ["25", "40", "50", "60"],
    answer: 2,
    explanation: "250 × 20 / 100 = 50.",
  },
  {
    topic: "JavaScript",
    question: "Which method converts a JSON string into a JavaScript value?",
    options: ["JSON.stringify()", "JSON.parse()", "JSON.convert()", "JSON.object()"],
    answer: 1,
    explanation: "JSON.parse() converts a valid JSON string into a JavaScript value.",
  },
  {
    topic: "React",
    question: "Why are keys used when rendering lists in React?",
    options: [
      "To style list items",
      "To identify items between renders",
      "To create database records",
      "To make components private",
    ],
    answer: 1,
    explanation: "Keys help React identify list items between renders.",
  },
  {
    topic: "DSA",
    question: "What is the time complexity of binary search on a sorted array?",
    options: ["O(n)", "O(log n)", "O(n²)", "O(1) always"],
    answer: 1,
    explanation: "Binary search repeatedly halves the search interval.",
  },
  {
    topic: "DBMS",
    question: "What is the purpose of a primary key?",
    options: [
      "To uniquely identify a row",
      "To sort records only",
      "To store passwords",
      "To duplicate records",
    ],
    answer: 0,
    explanation: "A primary key uniquely identifies each row in a table.",
  },
  {
    topic: "OOP",
    question: "Which concept allows a class to acquire features from another class?",
    options: ["Abstraction", "Inheritance", "Encapsulation", "Compilation"],
    answer: 1,
    explanation: "Inheritance allows a class to derive properties and behaviour from another class.",
  },
  {
    topic: "Aptitude",
    question: "What is the average of 12, 18 and 30?",
    options: ["18", "20", "22", "24"],
    answer: 1,
    explanation: "(12 + 18 + 30) / 3 = 20.",
  },
  {
    topic: "JavaScript",
    question: "What does Array.map() return?",
    options: [
      "The original array only",
      "A new transformed array",
      "A single number",
      "An object always",
    ],
    answer: 1,
    explanation: "map() creates a new array from the callback results.",
  },
  {
    topic: "React",
    question: "What is JSX?",
    options: [
      "A database language",
      "A JavaScript syntax extension",
      "A CSS framework",
      "A testing tool",
    ],
    answer: 1,
    explanation: "JSX lets developers write markup-like expressions in JavaScript.",
  },
  {
    topic: "DSA",
    question: "Which data structure is commonly used for BFS?",
    options: ["Stack", "Queue", "Heap", "Tree"],
    answer: 1,
    explanation: "Breadth-first search commonly uses a queue.",
  },
  {
    topic: "DBMS",
    question: "Which SQL clause filters grouped results?",
    options: ["WHERE", "ORDER BY", "HAVING", "LIMIT"],
    answer: 2,
    explanation: "HAVING filters groups after GROUP BY.",
  },
  {
    topic: "OOP",
    question: "What is polymorphism?",
    options: [
      "One interface with multiple implementations",
      "Deleting all objects",
      "Storing only numbers",
      "Converting code into SQL",
    ],
    answer: 0,
    explanation: "Polymorphism allows the same interface to have different implementations.",
  },
  {
    topic: "Aptitude",
    question: "A car travels 150 km in 3 hours. What is its average speed?",
    options: ["40 km/h", "45 km/h", "50 km/h", "60 km/h"],
    answer: 2,
    explanation: "Average speed = distance / time = 150 / 3 = 50 km/h.",
  },
  {
    topic: "JavaScript",
    question: "Which operator checks both value and type equality?",
    options: ["==", "=", "===", "!="],
    answer: 2,
    explanation: "The strict equality operator === checks both value and type.",
  },
  {
    topic: "DSA",
    question: "What is the average-case lookup time of a well-distributed hash table?",
    options: ["O(n²)", "O(log n)", "O(1)", "O(n log n)"],
    answer: 2,
    explanation: "A well-distributed hash table provides average-case O(1) lookup.",
  },
];

const HISTORY_KEY = "careerSakhaWeeklyCheckpointHistory";
const DURATION_SECONDS = 30 * 60;

const readStorage = (key, fallback) => {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
};

const formatTime = (seconds) => {
  const safeSeconds = Math.max(0, seconds);
  const minutes = Math.floor(safeSeconds / 60);
  const remainingSeconds = safeSeconds % 60;

  return `${String(minutes).padStart(2, "0")}:${String(
    remainingSeconds
  ).padStart(2, "0")}`;
};

const getAssessment = () => {
  const assessment = readStorage("careerSakhaAssessment", {});
  const formData = assessment?.formData || assessment || {};

  return {
    name: formData.name || "Student",
    career:
      formData.targetDomain ||
      formData.interest ||
      formData.domainDetails?.name ||
      "Career Preparation",
  };
};

// ------------------------------------------------------
// MAIN PAGE
// ------------------------------------------------------

export default function WeeklyCheckpointPage() {
  const assessment = useMemo(() => getAssessment(), []);

  const [started, setStarted] = useState(false);
  const [finished, setFinished] = useState(false);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({});
  const [timeLeft, setTimeLeft] = useState(DURATION_SECONDS);
  const [history, setHistory] = useState(() =>
    readStorage(HISTORY_KEY, [])
  );

  const questions = checkpointQuestions;
  const totalQuestions = questions.length;

  const correctCount = questions.reduce((total, question, index) => {
    return total + (answers[index] === question.answer ? 1 : 0);
  }, 0);

  const attemptedCount = Object.keys(answers).length;
  const score = Math.round((correctCount / totalQuestions) * 100);
  const activeQuestion = questions[currentQuestion];
  const selectedAnswer = answers[currentQuestion];

  const topicResults = useMemo(() => {
    const result = {};

    questions.forEach((question, index) => {
      if (!result[question.topic]) {
        result[question.topic] = {
          total: 0,
          correct: 0,
        };
      }

      result[question.topic].total += 1;

      if (answers[index] === question.answer) {
        result[question.topic].correct += 1;
      }
    });

    return result;
  }, [answers, questions]);

  const weakTopics = Object.entries(topicResults)
    .filter(([, result]) => result.correct < result.total)
    .sort(
      (a, b) =>
        a[1].correct / a[1].total -
        b[1].correct / b[1].total
    );

  // TIMER
  useEffect(() => {
    if (!started || finished) return;

    if (timeLeft <= 0) {
      setFinished(true);
      setStarted(false);
      return;
    }

    const timer = window.setTimeout(() => {
      setTimeLeft((previous) => previous - 1);
    }, 1000);

    return () => window.clearTimeout(timer);
  }, [started, finished, timeLeft]);

  // SAVE RESULT
  useEffect(() => {
    if (!finished) return;

    const result = {
      id: `checkpoint-${Date.now()}`,
      date: new Date().toISOString(),
      career: assessment.career,
      score,
      correctCount,
      totalQuestions,
      attemptedCount,
      timeUsed: DURATION_SECONDS - timeLeft,
      topics: topicResults,
      status: "Completed",
    };

    const existing = readStorage(HISTORY_KEY, []);
    const updated = [result, ...existing].slice(0, 20);

    localStorage.setItem(HISTORY_KEY, JSON.stringify(updated));
    setHistory(updated);
  }, [
    finished,
    assessment.career,
    score,
    correctCount,
    totalQuestions,
    attemptedCount,
    timeLeft,
    topicResults,
  ]);

  const startCheckpoint = () => {
    setAnswers({});
    setCurrentQuestion(0);
    setTimeLeft(DURATION_SECONDS);
    setFinished(false);
    setStarted(true);
  };

  const chooseAnswer = (index) => {
    if (selectedAnswer !== undefined) return;

    setAnswers((previous) => ({
      ...previous,
      [currentQuestion]: index,
    }));
  };

  const nextQuestion = () => {
    if (currentQuestion < totalQuestions - 1) {
      setCurrentQuestion((previous) => previous + 1);
    }
  };

  const previousQuestion = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion((previous) => previous - 1);
    }
  };

  const submitCheckpoint = () => {
    setStarted(false);
    setFinished(true);
  };

  const resetCheckpoint = () => {
    setStarted(false);
    setFinished(false);
    setCurrentQuestion(0);
    setAnswers({});
    setTimeLeft(DURATION_SECONDS);
  };

  const progress = ((currentQuestion + 1) / totalQuestions) * 100;

  // ----------------------------------------------------
  // RESULT SCREEN
  // ----------------------------------------------------

  if (finished) {
    return (
      <div className="mx-auto max-w-5xl space-y-6 pb-10">
        <Card className="overflow-hidden rounded-3xl">
          <div className="bg-gradient-to-br from-primary/15 via-primary/5 to-transparent px-6 py-12 text-center sm:px-10">
            <motion.div
              initial={{ scale: 0.7, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-primary/10"
            >
              <Trophy size={48} className="text-primary" />
            </motion.div>

            <p className="mt-6 text-sm font-semibold text-primary">
              WEEKLY CHECKPOINT COMPLETED
            </p>

            <h1 className="mt-2 text-3xl font-bold">
              {score >= 80
                ? "Excellent Progress!"
                : score >= 50
                ? "Good Effort!"
                : "Keep Learning!"}
            </h1>

            <p className="mt-2 text-sm text-muted-foreground">
              Your weekly practice assessment is complete.
            </p>

            <p className="mt-8 text-sm text-muted-foreground">
              Your Score
            </p>

            <p className="mt-1 text-6xl font-bold">
              {correctCount}
              <span className="text-2xl text-muted-foreground">
                /{totalQuestions}
              </span>
            </p>

            <p className="mt-2 font-semibold text-primary">
              {score}% Accuracy
            </p>
          </div>
        </Card>

        <div className="grid gap-4 sm:grid-cols-3">
          <ResultCard
            icon={CheckCircle2}
            label="Correct Answers"
            value={correctCount}
          />
          <ResultCard
            icon={XCircle}
            label="Incorrect / Unanswered"
            value={totalQuestions - correctCount}
          />
          <ResultCard
            icon={Clock3}
            label="Time Used"
            value={formatTime(DURATION_SECONDS - timeLeft)}
          />
        </div>

        <Card className="rounded-2xl">
          <CardContent className="p-6">
            <h2 className="text-xl font-bold">Topic-wise Performance</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Review your performance in each practice subject.
            </p>

            <div className="mt-6 space-y-5">
              {Object.entries(topicResults).map(([topic, result]) => {
                const percentage = Math.round(
                  (result.correct / result.total) * 100
                );

                return (
                  <div key={topic}>
                    <div className="mb-2 flex justify-between gap-3 text-sm">
                      <span className="font-semibold">{topic}</span>
                      <span className="text-muted-foreground">
                        {result.correct}/{result.total} · {percentage}%
                      </span>
                    </div>

                    <div className="h-2.5 overflow-hidden rounded-full bg-muted">
                      <div
                        className="h-full rounded-full bg-primary transition-all"
                        style={{ width: `${percentage}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>

        <Card className="rounded-2xl">
          <CardContent className="p-6">
            <div className="flex items-center gap-2">
              <Target className="text-primary" size={21} />
              <h2 className="text-xl font-bold">Topics to Improve</h2>
            </div>

            {weakTopics.length ? (
              <div className="mt-4 space-y-3">
                {weakTopics.map(([topic, result]) => (
                  <div
                    key={topic}
                    className="flex items-center justify-between rounded-xl border p-4"
                  >
                    <div>
                      <p className="font-semibold">{topic}</p>
                      <p className="text-xs text-muted-foreground">
                        Review this topic and practise more questions.
                      </p>
                    </div>

                    <span className="text-sm font-bold text-amber-600">
                      {result.correct}/{result.total}
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="mt-4 rounded-xl bg-green-500/5 p-4 text-sm text-green-700 dark:text-green-400">
                Great work! You answered every question correctly.
              </p>
            )}

            <div className="mt-5 rounded-xl bg-muted/40 p-4">
              <p className="flex items-center gap-2 font-semibold">
                <BookOpen size={17} />
                Suggested Next Step
              </p>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">
                Revisit the topics where you lost marks, complete their
                roadmap lessons and attempt another practice session.
              </p>
            </div>
          </CardContent>
        </Card>

        <Card className="rounded-2xl">
          <CardContent className="p-6">
            <h2 className="text-lg font-bold">Question Review</h2>

            <div className="mt-5 space-y-4">
              {questions.map((question, index) => {
                const userAnswer = answers[index];
                const isCorrect = userAnswer === question.answer;

                return (
                  <div key={index} className="rounded-xl border p-4">
                    <div className="flex items-start gap-3">
                      {isCorrect ? (
                        <CheckCircle2
                          size={20}
                          className="mt-0.5 shrink-0 text-green-600"
                        />
                      ) : (
                        <XCircle
                          size={20}
                          className="mt-0.5 shrink-0 text-red-500"
                        />
                      )}

                      <div className="min-w-0 flex-1">
                        <p className="text-xs text-muted-foreground">
                          {question.topic} · Question {index + 1}
                        </p>

                        <p className="mt-1 text-sm font-semibold">
                          {question.question}
                        </p>

                        <p className="mt-3 text-xs text-muted-foreground">
                          Your answer:{" "}
                          <span className="font-semibold text-foreground">
                            {userAnswer === undefined
                              ? "Not answered"
                              : question.options[userAnswer]}
                          </span>
                        </p>

                        <p className="mt-1 text-xs text-green-700 dark:text-green-400">
                          Correct answer: {question.options[question.answer]}
                        </p>

                        <p className="mt-3 text-sm leading-6 text-muted-foreground">
                          {question.explanation}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>

        <div className="flex flex-col gap-3 sm:flex-row">
          <Button onClick={startCheckpoint} className="gap-2 rounded-xl">
            <RotateCcw size={16} />
            Retake Checkpoint
          </Button>

          <Button
            variant="outline"
            onClick={resetCheckpoint}
            className="rounded-xl"
          >
            Back to Weekly Checkpoint
          </Button>
        </div>

        <p className="text-center text-xs text-muted-foreground">
          This is a sample practice assessment, not an official placement
          score or an AI evaluation.
        </p>
      </div>
    );
  }

  // ----------------------------------------------------
  // ACTIVE TEST
  // ----------------------------------------------------

  if (started) {
    return (
      <div className="mx-auto max-w-4xl space-y-6 pb-10">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs font-semibold text-primary">
              CAREERSAKHA WEEKLY CHECKPOINT
            </p>
            <h1 className="mt-1 text-2xl font-bold">Weekly Assessment</h1>
            <p className="mt-1 text-sm text-muted-foreground">
              {assessment.career} · Practice Questions
            </p>
          </div>

          <div
            className={`flex items-center gap-2 rounded-xl border px-4 py-3 font-bold ${
              timeLeft <= 300
                ? "border-red-500/40 bg-red-500/5 text-red-600"
                : "bg-card"
            }`}
          >
            <Clock3 size={19} />
            {formatTime(timeLeft)}
          </div>
        </div>

        <Card className="rounded-2xl">
          <CardContent className="p-5">
            <div className="flex items-center justify-between gap-3">
              <span className="text-sm font-semibold">
                Question {currentQuestion + 1} of {totalQuestions}
              </span>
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
          </CardContent>
        </Card>

        <AnimatePresence mode="wait">
          <motion.div
            key={currentQuestion}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
          >
            <Card className="rounded-3xl">
              <CardContent className="p-6 sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="rounded-full bg-primary/10 px-3 py-1.5 text-xs font-semibold text-primary">
                    {activeQuestion.topic}
                  </span>
                  <span className="text-xs text-muted-foreground">
                    Practice Question
                  </span>
                </div>

                <h2 className="mt-6 text-xl font-bold leading-relaxed sm:text-2xl">
                  {activeQuestion.question}
                </h2>

                <div className="mt-7 space-y-3">
                  {activeQuestion.options.map((option, index) => {
                    const isSelected = selectedAnswer === index;

                    return (
                      <button
                        key={index}
                        type="button"
                        onClick={() => chooseAnswer(index)}
                        className={`flex w-full items-center gap-4 rounded-xl border p-4 text-left transition ${
                          isSelected
                            ? "border-primary bg-primary/5 ring-1 ring-primary"
                            : "border-border hover:border-primary/50 hover:bg-muted/50"
                        }`}
                      >
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border text-sm font-bold">
                          {String.fromCharCode(65 + index)}
                        </span>

                        <span className="flex-1 text-sm font-medium">
                          {option}
                        </span>

                        {isSelected && (
                          <CheckCircle2
                            size={19}
                            className="text-primary"
                          />
                        )}
                      </button>
                    );
                  })}
                </div>

                <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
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
                      onClick={submitCheckpoint}
                      className="gap-2 rounded-xl"
                    >
                      Submit Checkpoint
                      <Trophy size={16} />
                    </Button>
                  ) : (
                    <Button
                      onClick={nextQuestion}
                      className="gap-2 rounded-xl"
                    >
                      Next Question
                      <ArrowRight size={16} />
                    </Button>
                  )}
                </div>

                <p className="mt-5 text-center text-xs text-muted-foreground">
                  {attemptedCount} of {totalQuestions} questions answered
                </p>
              </CardContent>
            </Card>
          </motion.div>
        </AnimatePresence>

        <div className="flex flex-wrap justify-center gap-2">
          {questions.map((_, index) => (
            <button
              key={index}
              type="button"
              onClick={() => setCurrentQuestion(index)}
              aria-label={`Go to question ${index + 1}`}
              className={`flex h-9 w-9 items-center justify-center rounded-lg border text-xs font-semibold ${
                currentQuestion === index
                  ? "border-primary bg-primary text-primary-foreground"
                  : answers[index] !== undefined
                  ? "border-green-500/40 bg-green-500/10 text-green-700"
                  : "bg-card text-muted-foreground"
              }`}
            >
              {index + 1}
            </button>
          ))}
        </div>

        <p className="text-center text-xs text-muted-foreground">
          Your answers are saved when you submit the checkpoint.
        </p>
      </div>
    );
  }

  // ----------------------------------------------------
  // CHECKPOINT HOME
  // ----------------------------------------------------

  const latestResult = history[0];

  return (
    <div className="space-y-7 pb-10">
      <div className="relative overflow-hidden rounded-3xl border bg-gradient-to-br from-primary/15 via-background to-background p-6 sm:p-9">
        <div className="absolute -right-10 -top-12 h-48 w-48 rounded-full bg-primary/10 blur-3xl" />

        <div className="relative grid items-center gap-7 lg:grid-cols-[1fr_auto]">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border bg-background/70 px-3 py-1.5 text-xs font-semibold text-primary">
              <CalendarDays size={14} />
              Weekly Progress & Tests
            </span>

            <h1 className="mt-5 text-3xl font-bold tracking-tight sm:text-4xl">
              Your Weekly Checkpoint
            </h1>

            <p className="mt-3 max-w-xl text-sm leading-7 text-muted-foreground">
              Check your learning progress, test your fundamentals and
              identify the topics that need more practice.
            </p>

            <div className="mt-6 flex flex-wrap gap-3 text-xs">
              <span className="flex items-center gap-2 rounded-full border bg-background/70 px-3 py-2">
                <BookOpen size={15} />
                20 Questions
              </span>
              <span className="flex items-center gap-2 rounded-full border bg-background/70 px-3 py-2">
                <Clock3 size={15} />
                30 Minutes
              </span>
              <span className="flex items-center gap-2 rounded-full border bg-background/70 px-3 py-2">
                <Target size={15} />
                Topic Analysis
              </span>
            </div>

            <Button
              onClick={startCheckpoint}
              className="mt-7 gap-2 rounded-xl"
            >
              Start Weekly Test
              <ArrowRight size={17} />
            </Button>
          </div>

          <div className="hidden h-36 w-36 items-center justify-center rounded-full border bg-background/70 shadow-xl lg:flex">
            <Brain size={72} className="text-primary" />
          </div>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <ResultCard
          icon={BookOpen}
          label="Questions"
          value={totalQuestions}
        />
        <ResultCard
          icon={Clock3}
          label="Time Limit"
          value="30 min"
        />
        <ResultCard
          icon={Award}
          label="Previous Attempts"
          value={history.length}
        />
      </div>

      <Card className="rounded-2xl">
        <CardContent className="p-6">
          <div className="flex items-center gap-2">
            <Target size={21} className="text-primary" />
            <h2 className="text-lg font-bold">Your Learning Focus</h2>
          </div>

          <p className="mt-2 text-sm text-muted-foreground">
            Selected career:{" "}
            <span className="font-semibold text-foreground">
              {assessment.career}
            </span>
          </p>

          <p className="mt-3 text-sm leading-6 text-muted-foreground">
            This initial checkpoint uses a fixed set of computer science
            and aptitude practice questions. Career-specific questions
            based on your roadmap will be connected in a later update.
          </p>
        </CardContent>
      </Card>

      {latestResult && (
        <Card className="rounded-2xl">
          <CardContent className="p-6">
            <div className="flex items-center gap-2">
              <Trophy size={21} className="text-primary" />
              <h2 className="text-lg font-bold">Latest Checkpoint</h2>
            </div>

            <div className="mt-5 flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-3xl font-bold">
                  {latestResult.score}%
                </p>
                <p className="mt-1 text-sm text-muted-foreground">
                  {latestResult.correctCount}/{latestResult.totalQuestions} correct
                </p>
              </div>

              <p className="text-xs text-muted-foreground">
                {new Date(latestResult.date).toLocaleString()}
              </p>
            </div>
          </CardContent>
        </Card>
      )}

      <Card className="rounded-2xl">
        <CardContent className="p-6">
          <div className="flex items-center gap-2">
            <History size={21} className="text-primary" />
            <h2 className="text-lg font-bold">Weekly Test History</h2>
          </div>

          {history.length ? (
            <div className="mt-5 space-y-3">
              {history.map((item) => (
                <div
                  key={item.id}
                  className="flex flex-wrap items-center justify-between gap-3 rounded-xl border p-4"
                >
                  <div>
                    <p className="font-semibold">
                      {new Date(item.date).toLocaleDateString()}
                    </p>
                    <p className="mt-1 text-xs text-muted-foreground">
                      {item.correctCount}/{item.totalQuestions} correct ·{" "}
                      {item.career}
                    </p>
                  </div>

                  <span className="rounded-full bg-primary/10 px-3 py-1.5 text-sm font-bold text-primary">
                    {item.score}%
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <div className="mt-5 rounded-xl border border-dashed p-8 text-center">
              <History
                size={30}
                className="mx-auto text-muted-foreground"
              />
              <p className="mt-3 font-semibold">No checkpoint attempts yet</p>
              <p className="mt-1 text-sm text-muted-foreground">
                Complete your first weekly test to start tracking your scores.
              </p>
            </div>
          )}
        </CardContent>
      </Card>

      <div className="rounded-xl border border-amber-500/20 bg-amber-500/5 p-4">
        <p className="flex items-center gap-2 text-sm font-semibold">
          <AlertTriangle size={17} />
          Practice Content Notice
        </p>
        <p className="mt-1 text-xs leading-6 text-muted-foreground">
          These are sample practice questions, not verified company
          questions or official previous-year questions. Results are
          stored in this browser only. They are not an official placement
          assessment or proof of study activity.
        </p>
      </div>
    </div>
  );
}

// ------------------------------------------------------
// REUSABLE RESULT CARD
// ------------------------------------------------------

function ResultCard({ icon: Icon, label, value }) {
  return (
    <Card className="rounded-2xl">
      <CardContent className="flex items-center gap-4 p-5">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10">
          <Icon size={21} className="text-primary" />
        </div>

        <div>
          <p className="text-xs text-muted-foreground">{label}</p>
          <p className="mt-1 text-xl font-bold">{value}</p>
        </div>
      </CardContent>
    </Card>
  );
}
