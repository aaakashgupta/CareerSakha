
import React, { useEffect, useMemo, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  Brain,
  CheckCircle2,
  Clock3,
  Code2,
  Database,
  GraduationCap,
  RotateCcw,
  Sparkles,
  Target,
  Trophy,
  X,
  XCircle,
  Zap,
  ShieldCheck,
  AlertTriangle,
  Flag,
  Maximize,
  History,
  FileText,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

// ------------------------------------------------------
// PRACTICE QUESTION BANK
// Sample practice questions, not verified PYQs.
// ------------------------------------------------------

const quizData = {
  JavaScript: {
    icon: Code2,
    description: "Test your JavaScript fundamentals and concepts.",
    questions: {
      Easy: [
        {
          question: "Which keyword declares a block-scoped variable that can be reassigned?",
          options: ["var", "let", "const", "static"],
          answer: 1,
          explanation: "let declares a block-scoped variable that can be reassigned.",
        },
        {
          question: "Which method converts a JSON string into a JavaScript object?",
          options: ["JSON.stringify()", "JSON.parse()", "JSON.convert()", "JSON.object()"],
          answer: 1,
          explanation: "JSON.parse() converts a valid JSON string into a JavaScript value or object.",
        },
        {
          question: "Which operator checks both value and type equality?",
          options: ["==", "=", "===", "!="],
          answer: 2,
          explanation: "The strict equality operator === checks both value and type.",
        },
      ],
      Medium: [
        {
          question: "What does Array.map() return?",
          options: ["The original array only", "A new transformed array", "A single number", "An object always"],
          answer: 1,
          explanation: "map() creates a new array containing the results of the callback on each element.",
        },
        {
          question: "What is a JavaScript Promise?",
          options: ["A loop structure", "A function declaration", "An object representing an asynchronous result", "A CSS property"],
          answer: 2,
          explanation: "A Promise represents the eventual completion or failure of an asynchronous operation.",
        },
        {
          question: "Which method adds an element to the end of an array?",
          options: ["push()", "pop()", "shift()", "unshift()"],
          answer: 0,
          explanation: "push() adds one or more elements to the end of an array.",
        },
      ],
      Hard: [
        {
          question: "What is a closure in JavaScript?",
          options: ["A function bundled with its lexical environment", "A method that deletes an object", "A loop that never ends", "A type of CSS selector"],
          answer: 0,
          explanation: "A closure allows a function to retain access to variables from its lexical scope.",
        },
        {
          question: "Which queue is used for Promise callbacks in the JavaScript event loop?",
          options: ["Call stack", "Microtask queue", "Rendering queue only", "HTTP queue"],
          answer: 1,
          explanation: "Promise reaction callbacks are scheduled as microtasks.",
        },
        {
          question: "What does Object.freeze() do to an object?",
          options: ["Deletes all its properties", "Prevents extensions and makes existing properties non-configurable and non-writable", "Converts it into an array", "Creates a deep copy automatically"],
          answer: 1,
          explanation: "Object.freeze() prevents extensions and makes existing own properties non-configurable and non-writable. It is shallow.",
        },
      ],
    },
  },

  React: {
    icon: Code2,
    description: "Practice components, hooks and React concepts.",
    questions: {
      Easy: [
        {
          question: "What is React primarily used for?",
          options: ["Building user interfaces", "Managing databases", "Operating systems", "Writing SQL queries"],
          answer: 0,
          explanation: "React is a JavaScript library primarily used for building user interfaces.",
        },
        {
          question: "Which hook is commonly used to manage local component state?",
          options: ["useEffect", "useState", "useMemo", "useRef"],
          answer: 1,
          explanation: "useState lets a function component hold and update state.",
        },
        {
          question: "What is JSX?",
          options: ["A database language", "A syntax extension for JavaScript", "A CSS framework", "A testing tool"],
          answer: 1,
          explanation: "JSX is a syntax extension that lets you write markup-like expressions in JavaScript.",
        },
      ],
      Medium: [
        {
          question: "When does useEffect run after a render if its dependency array is empty?",
          options: ["After every render", "After the initial mount", "Before every click", "It never runs"],
          answer: 1,
          explanation: "An effect with an empty dependency array runs after the initial mount. Development Strict Mode may run an extra setup and cleanup cycle.",
        },
        {
          question: "Why are keys used when rendering lists in React?",
          options: ["To style list items", "To help React identify items between renders", "To create database records", "To make components private"],
          answer: 1,
          explanation: "Keys help React match list items between renders.",
        },
        {
          question: "What is the purpose of props?",
          options: ["To pass data to components", "To delete component state", "To connect directly to MongoDB", "To replace CSS"],
          answer: 0,
          explanation: "Props are inputs passed from a parent component to a child component.",
        },
      ],
      Hard: [
        {
          question: "What problem can React.memo help reduce?",
          options: ["Unnecessary component re-renders when props are unchanged", "All network requests", "Database indexing", "JavaScript syntax errors"],
          answer: 0,
          explanation: "React.memo can skip rendering a component when its props are unchanged according to its comparison.",
        },
        {
          question: "What is the main purpose of useMemo?",
          options: ["To memoize a calculated value", "To navigate between pages", "To create a server", "To update the browser URL"],
          answer: 0,
          explanation: "useMemo caches a calculation result between renders while its dependencies remain unchanged.",
        },
        {
          question: "What is a controlled input in React?",
          options: ["An input whose value is controlled by React state", "An input with no value", "An input controlled only by CSS", "An input that cannot be edited"],
          answer: 0,
          explanation: "A controlled input receives its value from React state and updates through an event handler.",
        },
      ],
    },
  },

  DSA: {
    icon: Brain,
    description: "Improve problem-solving and data structure skills.",
    questions: {
      Easy: [
        {
          question: "Which data structure follows LIFO?",
          options: ["Queue", "Stack", "Linked List", "Graph"],
          answer: 1,
          explanation: "A stack follows Last In, First Out (LIFO).",
        },
        {
          question: "Which data structure follows FIFO?",
          options: ["Stack", "Tree", "Queue", "Heap"],
          answer: 2,
          explanation: "A queue follows First In, First Out (FIFO).",
        },
        {
          question: "What is the index of the first element in a typical JavaScript array?",
          options: ["0", "1", "-1", "2"],
          answer: 0,
          explanation: "JavaScript arrays use zero-based indexing.",
        },
      ],
      Medium: [
        {
          question: "What is the time complexity of binary search on a sorted array?",
          options: ["O(n)", "O(log n)", "O(n²)", "O(1) always"],
          answer: 1,
          explanation: "Binary search halves the search interval in each step, giving O(log n) time.",
        },
        {
          question: "Which traversal of a binary search tree visits keys in sorted order?",
          options: ["Preorder", "Postorder", "Inorder", "Level order"],
          answer: 2,
          explanation: "Inorder traversal visits left subtree, root and right subtree.",
        },
        {
          question: "Which data structure is commonly used for BFS?",
          options: ["Stack", "Queue", "Heap", "Hash table only"],
          answer: 1,
          explanation: "Breadth-first search commonly uses a queue to process nodes level by level.",
        },
      ],
      Hard: [
        {
          question: "What is the average-case lookup time of a well-distributed hash table?",
          options: ["O(n²)", "O(log n)", "O(1)", "O(n log n)"],
          answer: 2,
          explanation: "A well-distributed hash table provides average-case O(1) lookup.",
        },
        {
          question: "Which algorithmic technique is used by merge sort?",
          options: ["Greedy only", "Divide and conquer", "Backtracking only", "Randomized search"],
          answer: 1,
          explanation: "Merge sort divides the input into smaller parts, sorts them recursively and merges the results.",
        },
        {
          question: "What is the time complexity of inserting an element into a binary heap?",
          options: ["O(1)", "O(log n)", "O(n)", "O(n²)"],
          answer: 1,
          explanation: "Insertion may require moving the element up the heap height, which is O(log n).",
        },
      ],
    },
  },

  DBMS: {
    icon: Database,
    description: "Test database, SQL and normalization concepts.",
    questions: {
      Easy: [
        {
          question: "What does DBMS stand for?",
          options: ["Database Management System", "Data Binary Machine Software", "Digital Base Management Service", "Database Mapping Structure"],
          answer: 0,
          explanation: "DBMS stands for Database Management System.",
        },
        {
          question: "Which SQL command retrieves records from a table?",
          options: ["INSERT", "SELECT", "UPDATE", "DELETE"],
          answer: 1,
          explanation: "SELECT retrieves data from one or more database tables.",
        },
        {
          question: "What is a primary key?",
          options: ["A key that uniquely identifies a row", "A key used only for sorting", "A duplicate column", "A database password"],
          answer: 0,
          explanation: "A primary key uniquely identifies each row in a table.",
        },
      ],
      Medium: [
        {
          question: "What does a foreign key establish?",
          options: ["A relationship between tables", "A backup of a table", "A faster internet connection", "A duplicate database"],
          answer: 0,
          explanation: "A foreign key references a key in another or the same table to maintain referential integrity.",
        },
        {
          question: "Which SQL clause filters grouped results?",
          options: ["WHERE", "ORDER BY", "HAVING", "LIMIT"],
          answer: 2,
          explanation: "HAVING filters groups after GROUP BY has been applied.",
        },
        {
          question: "What is normalization mainly intended to reduce?",
          options: ["Data redundancy and update anomalies", "Number of SQL keywords", "Internet latency", "Number of users"],
          answer: 0,
          explanation: "Normalization organizes relational data to reduce redundancy and modification anomalies.",
        },
      ],
      Hard: [
        {
          question: "Which ACID property ensures a transaction is all-or-nothing?",
          options: ["Consistency", "Isolation", "Atomicity", "Durability"],
          answer: 2,
          explanation: "Atomicity ensures that all operations in a transaction succeed together or are rolled back.",
        },
        {
          question: "What does an index generally improve in a database?",
          options: ["Read/query lookup performance", "Every write operation", "Disk capacity", "Data correctness automatically"],
          answer: 0,
          explanation: "Indexes can speed up lookups, but require storage and can add overhead to writes.",
        },
        {
          question: "What is a dirty read?",
          options: ["Reading uncommitted data written by another transaction", "Reading a deleted table", "Reading data in alphabetical order", "Reading a database backup"],
          answer: 0,
          explanation: "A dirty read occurs when a transaction reads changes that another transaction has not committed.",
        },
      ],
    },
  },

  OOP: {
    icon: GraduationCap,
    description: "Practice object-oriented programming concepts.",
    questions: {
      Easy: [
        {
          question: "Which OOP concept bundles data and methods together?",
          options: ["Inheritance", "Encapsulation", "Polymorphism", "Compilation"],
          answer: 1,
          explanation: "Encapsulation bundles data and the methods that operate on it within a unit such as a class.",
        },
        {
          question: "What is a class?",
          options: ["A blueprint for creating objects", "A database query", "A loop statement", "A network protocol"],
          answer: 0,
          explanation: "A class defines the structure and behavior that its objects can have.",
        },
        {
          question: "Which concept allows a class to acquire features from another class?",
          options: ["Abstraction", "Inheritance", "Encapsulation", "Overloading"],
          answer: 1,
          explanation: "Inheritance allows a class to derive properties and behavior from another class.",
        },
      ],
      Medium: [
        {
          question: "What is polymorphism?",
          options: ["One interface with multiple possible implementations", "Deleting all objects", "Storing only numbers", "Converting code into SQL"],
          answer: 0,
          explanation: "Polymorphism allows the same interface or operation to behave differently for different types.",
        },
        {
          question: "What does abstraction focus on?",
          options: ["Showing essential behavior while hiding implementation details", "Duplicating every method", "Removing all classes", "Making every variable public"],
          answer: 0,
          explanation: "Abstraction exposes essential features while hiding unnecessary implementation details.",
        },
        {
          question: "Which method is commonly called when an object is initialized in Java?",
          options: ["finalize()", "main()", "Constructor", "import()"],
          answer: 2,
          explanation: "A constructor initializes a newly created Java object.",
        },
      ],
      Hard: [
        {
          question: "What is method overriding?",
          options: ["A subclass providing its own implementation of an inherited method", "Creating multiple databases", "Deleting a parent class", "Changing a variable's name"],
          answer: 0,
          explanation: "Method overriding occurs when a subclass provides a compatible implementation of an inherited method.",
        },
        {
          question: "What is the purpose of an interface in Java?",
          options: ["To define a contract that implementing classes follow", "To store database rows", "To run operating system commands", "To replace all constructors"],
          answer: 0,
          explanation: "An interface defines a contract for implementing types.",
        },
        {
          question: "Which principle recommends depending on abstractions rather than concrete implementations?",
          options: ["Single Responsibility Principle", "Dependency Inversion Principle", "Open-Closed Principle", "Interface Segregation Principle"],
          answer: 1,
          explanation: "The Dependency Inversion Principle recommends that high-level and low-level modules depend on abstractions.",
        },
      ],
    },
  },

  Aptitude: {
    icon: Target,
    description: "Practice basic quantitative aptitude and reasoning.",
    questions: {
      Easy: [
        {
          question: "What is 25% of 200?",
          options: ["25", "40", "50", "75"],
          answer: 2,
          explanation: "25% of 200 is 200 × 25/100 = 50.",
        },
        {
          question: "What is the average of 10, 20 and 30?",
          options: ["15", "20", "25", "30"],
          answer: 1,
          explanation: "The average is (10 + 20 + 30) / 3 = 20.",
        },
        {
          question: "If a pen costs ₹10, what is the cost of 5 pens?",
          options: ["₹40", "₹45", "₹50", "₹60"],
          answer: 2,
          explanation: "5 × ₹10 = ₹50.",
        },
      ],
      Medium: [
        {
          question: "A number increases from 80 to 100. What is the percentage increase?",
          options: ["20%", "25%", "30%", "40%"],
          answer: 1,
          explanation: "Increase = 20. Percentage increase = (20/80) × 100 = 25%.",
        },
        {
          question: "A car travels 120 km in 2 hours. What is its average speed?",
          options: ["40 km/h", "50 km/h", "60 km/h", "80 km/h"],
          answer: 2,
          explanation: "Average speed = distance / time = 120 / 2 = 60 km/h.",
        },
        {
          question: "What is the simple interest on ₹1,000 at 10% per year for 2 years?",
          options: ["₹100", "₹150", "₹200", "₹250"],
          answer: 2,
          explanation: "Simple interest = P × R × T / 100 = ₹200.",
        },
      ],
      Hard: [
        {
          question: "A can complete a task in 10 days and B in 15 days. How long will they take working together at constant rates?",
          options: ["5 days", "6 days", "8 days", "12 days"],
          answer: 1,
          explanation: "Combined rate = 1/10 + 1/15 = 1/6 of the work per day, so they need 6 days.",
        },
        {
          question: "The ratio of two numbers is 3:5 and their sum is 64. What is the larger number?",
          options: ["24", "32", "40", "48"],
          answer: 2,
          explanation: "Total parts = 8. One part = 8. Larger number = 5 × 8 = 40.",
        },
        {
          question: "A product marked at ₹1,000 is sold at a 10% discount. What is its selling price?",
          options: ["₹800", "₹850", "₹900", "₹950"],
          answer: 2,
          explanation: "Discount = ₹100. Selling price = ₹1,000 − ₹100 = ₹900.",
        },
      ],
    },
  },
};

const EXAM_DURATION = 30 * 60;
const MAX_VIOLATIONS = 3;
const HISTORY_KEY = "careerSakhaExamHistory";

function readExamHistory() {
  try {
    return JSON.parse(localStorage.getItem(HISTORY_KEY) || "[]");
  } catch {
    return [];
  }
}

function formatTime(seconds) {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

function QuizPage() {
  const categories = Object.keys(quizData);

  const [category, setCategory] = useState("JavaScript");
  const [difficulty, setDifficulty] = useState("Easy");
  const [mode, setMode] = useState("practice");
  const [screen, setScreen] = useState("center");

  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [markedQuestions, setMarkedQuestions] = useState([]);
  const [showExplanation, setShowExplanation] = useState(false);

  const [timeLeft, setTimeLeft] = useState(EXAM_DURATION);
  const [violations, setViolations] = useState(0);
  const [warning, setWarning] = useState("");
  const [history, setHistory] = useState(readExamHistory);
  const [submissionReason, setSubmissionReason] = useState("");

  const finishedRef = useRef(false);
  const startedRef = useRef(false);
  const violationsRef = useRef(0);
  const submittingRef = useRef(false);

  const questions = useMemo(
    () => quizData[category].questions[difficulty],
    [category, difficulty]
  );

  const totalQuestions = questions.length;
  const activeQuestion = questions[currentQuestion];
  const selected = selectedAnswers[currentQuestion];
  const CategoryIcon = quizData[category].icon;

  const correctCount = questions.reduce((total, question, index) => {
    return total + (selectedAnswers[index] === question.answer ? 1 : 0);
  }, 0);

  const attemptedCount = Object.keys(selectedAnswers).length;
  const accuracy = attemptedCount
    ? Math.round((correctCount / attemptedCount) * 100)
    : 0;
  const score = Math.round((correctCount / totalQuestions) * 100);

  const progress = ((currentQuestion + 1) / totalQuestions) * 100;

  const startPractice = () => {
    setMode("practice");
    setCurrentQuestion(0);
    setSelectedAnswers({});
    setMarkedQuestions([]);
    setShowExplanation(false);
    setScreen("active");
  };

  const startExam = async () => {
    setMode("exam");
    setCurrentQuestion(0);
    setSelectedAnswers({});
    setMarkedQuestions([]);
    setShowExplanation(false);
    setTimeLeft(EXAM_DURATION);
    setViolations(0);
    setWarning("");
    setSubmissionReason("");

    finishedRef.current = false;
    startedRef.current = true;
    violationsRef.current = 0;
    submittingRef.current = false;

    setScreen("active");

    try {
      if (document.documentElement.requestFullscreen) {
        await document.documentElement.requestFullscreen();
      }
    } catch {
      setWarning("Fullscreen permission was not granted. Your exam can still continue.");
    }
  };

  const saveExamHistory = (answers, reason) => {
    const correct = questions.reduce(
      (sum, question, index) =>
        sum + (answers[index] === question.answer ? 1 : 0),
      0
    );

    const attempted = Object.keys(answers).length;
    const result = {
      id: `${Date.now()}`,
      category,
      difficulty,
      score: Math.round((correct / totalQuestions) * 100),
      correct,
      total: totalQuestions,
      attempted,
      date: new Date().toISOString(),
      reason,
      violations: violationsRef.current,
    };

    const updated = [result, ...readExamHistory()].slice(0, 20);

    try {
      localStorage.setItem(HISTORY_KEY, JSON.stringify(updated));
    } catch {
      // Browser storage may be unavailable.
    }

    setHistory(updated);
  };

  const submitExam = (reason = "Submitted by student") => {
    if (finishedRef.current || submittingRef.current) return;

    submittingRef.current = true;
    finishedRef.current = true;
    startedRef.current = false;

    setSubmissionReason(reason);
    saveExamHistory(selectedAnswers, reason);
    setScreen("result");

    if (document.fullscreenElement && document.exitFullscreen) {
      document.exitFullscreen().catch(() => {});
    }
  };

  const finishPractice = () => {
    setScreen("result");
  };

  const resetToCenter = () => {
    startedRef.current = false;
    finishedRef.current = false;
    submittingRef.current = false;
    setScreen("center");
    setCurrentQuestion(0);
    setSelectedAnswers({});
    setMarkedQuestions([]);
    setShowExplanation(false);
    setWarning("");
    setViolations(0);
  };

  const chooseAnswer = (index) => {
    if (selected !== undefined) return;

    setSelectedAnswers((previous) => ({
      ...previous,
      [currentQuestion]: index,
    }));

    if (mode === "practice") {
      setShowExplanation(true);
    }
  };

  const nextQuestion = () => {
    if (currentQuestion === totalQuestions - 1) {
      if (mode === "exam") {
        setWarning("You have reached the last question. Submit your exam when ready.");
      } else {
        finishPractice();
      }
      return;
    }

    setCurrentQuestion((previous) => previous + 1);
    setShowExplanation(false);
  };

  const previousQuestion = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion((previous) => previous - 1);
      setShowExplanation(false);
    }
  };

  const jumpToQuestion = (index) => {
    setCurrentQuestion(index);
    setShowExplanation(mode === "practice" && selectedAnswers[index] !== undefined);
  };

  const toggleMark = () => {
    setMarkedQuestions((previous) =>
      previous.includes(currentQuestion)
        ? previous.filter((item) => item !== currentQuestion)
        : [...previous, currentQuestion]
    );
  };

  // ----------------------------------------------------
  // EXAM TIMER
  // ----------------------------------------------------

  useEffect(() => {
    if (screen !== "active" || mode !== "exam") return;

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
  }, [screen, mode]);

  useEffect(() => {
    if (screen === "active" && mode === "exam" && timeLeft === 0) {
      submitExam("Time limit reached");
    }
  }, [timeLeft, screen, mode]);

  // ----------------------------------------------------
  // EXAM MONITORING
  // ----------------------------------------------------

  useEffect(() => {
    if (screen !== "active" || mode !== "exam") return;

    const registerViolation = (message) => {
      if (!startedRef.current || finishedRef.current) return;

      violationsRef.current += 1;
      const count = violationsRef.current;

      setViolations(count);

      if (count === 1) {
        setWarning(`Warning 1: ${message}. Please stay on the exam screen.`);
      } else if (count === 2) {
        setWarning(`Final warning: ${message}. One more violation will submit your exam.`);
      } else {
        setWarning("Maximum violations reached. Your exam is being submitted.");
        submitExam("Automatically submitted after 3 monitoring warnings");
      }
    };

    const handleVisibility = () => {
      if (document.hidden) {
        registerViolation("You switched tabs or minimized the browser");
      }
    };

    const handleFullscreen = () => {
      if (!document.fullscreenElement && startedRef.current) {
        registerViolation("You exited fullscreen mode");
      }
    };

    document.addEventListener("visibilitychange", handleVisibility);
    document.addEventListener("fullscreenchange", handleFullscreen);

    return () => {
      document.removeEventListener("visibilitychange", handleVisibility);
      document.removeEventListener("fullscreenchange", handleFullscreen);
    };
  }, [screen, mode]);

  // ----------------------------------------------------
  // CENTER SCREEN
  // ----------------------------------------------------

  if (screen === "center") {
    const totalBankQuestions = categories.reduce(
      (total, name) =>
        total +
        Object.values(quizData[name].questions).reduce(
          (sum, list) => sum + list.length,
          0
        ),
      0
    );

    return (
      <div className="space-y-7 pb-10">
        <div className="relative overflow-hidden rounded-3xl border bg-gradient-to-br from-primary/15 via-background to-background p-6 sm:p-9">
          <div className="absolute -right-10 -top-12 h-48 w-48 rounded-full bg-primary/10 blur-3xl" />

          <div className="relative grid items-center gap-7 lg:grid-cols-[1fr_auto]">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border bg-background/70 px-3 py-1.5 text-xs font-semibold text-primary">
                <Sparkles size={14} />
                CareerSakha Quiz Center
              </span>

              <h1 className="mt-5 text-3xl font-bold tracking-tight sm:text-4xl">
                Learn. Practice. Improve.
              </h1>

              <p className="mt-3 max-w-xl text-sm leading-7 text-muted-foreground">
                Strengthen your technical knowledge, prepare for placement
                assessments and improve your problem-solving skills.
              </p>

              <div className="mt-6 flex flex-wrap gap-3 text-xs">
                <span className="flex items-center gap-2 rounded-full border bg-background/70 px-3 py-2">
                  <BookOpen size={15} /> Topic-wise practice
                </span>
                <span className="flex items-center gap-2 rounded-full border bg-background/70 px-3 py-2">
                  <Target size={15} /> Three difficulty levels
                </span>
                <span className="flex items-center gap-2 rounded-full border bg-background/70 px-3 py-2">
                  <ShieldCheck size={15} /> Exam mode
                </span>
              </div>
            </div>

            <div className="hidden h-36 w-36 items-center justify-center rounded-full border bg-background/70 shadow-xl lg:flex">
              <Brain size={72} className="text-primary" />
            </div>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          <OverviewCard icon={BookOpen} label="Categories" value={categories.length} description="Learning topics" />
          <OverviewCard icon={Zap} label="Questions" value={totalBankQuestions} description="Practice question bank" />
          <OverviewCard icon={GraduationCap} label="Difficulty" value="3 Levels" description="Easy, Medium and Hard" />
        </div>

        <div>
          <h2 className="text-xl font-bold">Choose Your Subject</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Select a topic to begin your practice or exam.
          </p>

          <div className="mt-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {categories.map((name) => {
              const Icon = quizData[name].icon;
              const active = category === name;

              return (
                <button
                  key={name}
                  type="button"
                  onClick={() => setCategory(name)}
                  className={`rounded-2xl border p-5 text-left transition hover:-translate-y-0.5 hover:shadow-md ${
                    active
                      ? "border-primary bg-primary/5 ring-1 ring-primary"
                      : "bg-card hover:border-primary/40"
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10">
                      <Icon size={22} className="text-primary" />
                    </div>
                    {active && <CheckCircle2 size={19} className="text-primary" />}
                  </div>

                  <h3 className="mt-4 font-bold">{name}</h3>
                  <p className="mt-1 text-xs leading-5 text-muted-foreground">
                    {quizData[name].description}
                  </p>
                  <p className="mt-4 text-xs font-semibold text-primary">
                    9 Practice Questions · 3 Levels
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        <Card className="rounded-2xl border shadow-sm">
          <CardContent className="p-6">
            <h2 className="text-lg font-bold">Select Difficulty</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Choose your preferred difficulty level.
            </p>

            <div className="mt-5 grid gap-3 sm:grid-cols-3">
              {[
                { name: "Easy", description: "Build your fundamentals", color: "text-green-600" },
                { name: "Medium", description: "Strengthen your concepts", color: "text-amber-600" },
                { name: "Hard", description: "Challenge your knowledge", color: "text-red-600" },
              ].map((item) => (
                <button
                  key={item.name}
                  type="button"
                  onClick={() => setDifficulty(item.name)}
                  className={`rounded-xl border p-4 text-left transition ${
                    difficulty === item.name
                      ? "border-primary bg-primary/5 ring-1 ring-primary"
                      : "hover:border-primary/40"
                  }`}
                >
                  <p className={`font-bold ${item.color}`}>{item.name}</p>
                  <p className="mt-1 text-xs text-muted-foreground">{item.description}</p>
                </button>
              ))}
            </div>

            <div className="mt-6 flex flex-col items-start justify-between gap-4 rounded-xl bg-muted/40 p-4 sm:flex-row sm:items-center">
              <div>
                <p className="font-semibold">{category} · {difficulty}</p>
                <p className="mt-1 text-xs text-muted-foreground">
                  {questions.length} questions · Multiple choice
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                <Button onClick={startPractice} className="gap-2 rounded-xl">
                  <BookOpen size={16} /> Start Practice
                </Button>
                <Button variant="outline" onClick={() => setScreen("instructions")} className="gap-2 rounded-xl">
                  <ShieldCheck size={16} /> Exam Mode
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="rounded-2xl border shadow-sm">
          <CardContent className="flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h3 className="font-bold">Exam History</h3>
              <p className="mt-1 text-xs text-muted-foreground">
                Your recent exam attempts on this browser.
              </p>
            </div>
            <Button variant="outline" onClick={() => setScreen("history")} className="gap-2 rounded-xl">
              <History size={16} /> View History ({history.length})
            </Button>
          </CardContent>
        </Card>

        <div className="rounded-xl border border-amber-500/20 bg-amber-500/5 p-4">
          <p className="text-sm font-semibold">Practice Content Notice</p>
          <p className="mt-1 text-xs leading-6 text-muted-foreground">
            These are sample practice questions, not official company questions,
            verified previous-year questions or live assessment content.
          </p>
        </div>
      </div>
    );
  }

  // ----------------------------------------------------
  // EXAM INSTRUCTIONS
  // ----------------------------------------------------

  if (screen === "instructions") {
    return (
      <div className="mx-auto max-w-3xl space-y-6 pb-10">
        <Button variant="ghost" onClick={resetToCenter} className="gap-2">
          <ArrowLeft size={16} /> Back to Quiz Center
        </Button>

        <Card className="overflow-hidden rounded-3xl border">
          <div className="bg-gradient-to-br from-primary/15 to-background p-7 sm:p-9">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10">
              <ShieldCheck size={30} className="text-primary" />
            </div>
            <h1 className="mt-5 text-2xl font-bold">Exam Instructions</h1>
            <p className="mt-2 text-sm text-muted-foreground">
              Read the instructions before starting your exam.
            </p>
          </div>

          <CardContent className="space-y-5 p-6">
            <div className="grid gap-3 sm:grid-cols-3">
              <OverviewCard icon={Clock3} label="Duration" value="30 min" description="Time limit" />
              <OverviewCard icon={BookOpen} label="Questions" value={questions.length} description="Selected subject" />
              <OverviewCard icon={Target} label="Level" value={difficulty} description={category} />
            </div>

            <div className="space-y-3">
              <Instruction text="The exam timer starts as soon as you begin." />
              <Instruction text="You can move between questions using the question palette." />
              <Instruction text="You can mark questions for review before submitting." />
              <Instruction text="Switching tabs or exiting fullscreen may count as a warning." />
              <Instruction text="Three monitoring warnings will automatically submit your exam." />
              <Instruction text="Webcam access is not requested or used." />
            </div>

            <div className="rounded-xl border border-amber-500/30 bg-amber-500/5 p-4">
              <div className="flex gap-3">
                <AlertTriangle size={19} className="mt-0.5 shrink-0 text-amber-600" />
                <p className="text-xs leading-6 text-muted-foreground">
                  Browser monitoring is limited. It cannot prove cheating or detect
                  every external activity. Accidental browser or system events may
                  sometimes trigger warnings.
                </p>
              </div>
            </div>

            <Button onClick={startExam} className="w-full gap-2 rounded-xl py-6">
              <ShieldCheck size={17} /> I Understand - Start Exam
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  // ----------------------------------------------------
  // EXAM HISTORY
  // ----------------------------------------------------

  if (screen === "history") {
    return (
      <div className="mx-auto max-w-4xl space-y-6 pb-10">
        <div className="flex items-center justify-between gap-3">
          <div>
            <h1 className="text-2xl font-bold">Exam History</h1>
            <p className="mt-1 text-sm text-muted-foreground">
              Your recent exam attempts.
            </p>
          </div>
          <Button variant="outline" onClick={resetToCenter}>Back</Button>
        </div>

        {history.length === 0 ? (
          <Card className="rounded-2xl">
            <CardContent className="py-12 text-center">
              <History size={36} className="mx-auto text-muted-foreground" />
              <p className="mt-4 font-semibold">No exam attempts yet</p>
              <p className="mt-1 text-sm text-muted-foreground">
                Your completed exams will appear here.
              </p>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-3">
            {history.map((item) => (
              <Card key={item.id} className="rounded-2xl">
                <CardContent className="flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="font-bold">{item.category} · {item.difficulty}</p>
                    <p className="mt-1 text-xs text-muted-foreground">
                      {new Date(item.date).toLocaleString()}
                    </p>
                    <p className="mt-1 text-xs text-muted-foreground">
                      {item.reason}
                    </p>
                  </div>
                  <div className="flex items-center gap-5">
                    <div>
                      <p className="text-xs text-muted-foreground">Correct</p>
                      <p className="font-bold">{item.correct}/{item.total}</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Score</p>
                      <p className="text-xl font-bold text-primary">{item.score}%</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    );
  }

  // ----------------------------------------------------
  // RESULT SCREEN
  // ----------------------------------------------------

  if (screen === "result") {
    const isExam = mode === "exam";

    return (
      <div className="mx-auto max-w-4xl space-y-6 pb-10">
        <Card className="overflow-hidden rounded-3xl border shadow-sm">
          <div className="bg-gradient-to-br from-primary/15 via-primary/5 to-transparent px-6 py-12 text-center sm:px-10">
            <motion.div
              initial={{ scale: 0.7, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: "spring", duration: 0.6 }}
              className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-primary/10"
            >
              <Trophy size={48} className="text-primary" />
            </motion.div>

            <p className="mt-6 text-sm font-semibold text-primary">
              {isExam ? "EXAM COMPLETED" : "PRACTICE SESSION COMPLETED"}
            </p>

            <h1 className="mt-2 text-3xl font-bold">
              {score >= 80 ? "Excellent Work!" : score >= 50 ? "Good Progress!" : "Keep Practising!"}
            </h1>

            <p className="mt-2 text-sm text-muted-foreground">
              You completed your {category} {isExam ? "exam" : "practice quiz"}.
            </p>

            <div className="mt-8">
              <p className="text-sm text-muted-foreground">Your Score</p>
              <p className="mt-1 text-6xl font-bold tracking-tight">
                {correctCount}
                <span className="text-2xl text-muted-foreground">/{totalQuestions}</span>
              </p>
              <p className="mt-2 text-sm font-semibold text-primary">{score}% Accuracy</p>
            </div>
          </div>
        </Card>

        <div className="grid gap-4 sm:grid-cols-3">
          <ResultStat icon={CheckCircle2} label="Correct" value={correctCount} />
          <ResultStat icon={XCircle} label="Incorrect" value={attemptedCount - correctCount} />
          <ResultStat icon={Target} label="Accuracy" value={`${score}%`} />
        </div>

        {isExam && (
          <Card className="rounded-2xl">
            <CardContent className="p-5">
              <h2 className="font-bold">Exam Activity Report</h2>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <div>
                  <p className="text-xs text-muted-foreground">Monitoring warnings</p>
                  <p className="mt-1 text-xl font-bold">{violations}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Submission reason</p>
                  <p className="mt-1 text-sm font-semibold">{submissionReason}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        <Card className="rounded-2xl border shadow-sm">
          <CardContent className="p-6">
            <h2 className="text-lg font-bold">Question Review</h2>

            <div className="mt-5 space-y-4">
              {questions.map((question, index) => {
                const userAnswer = selectedAnswers[index];
                const isCorrect = userAnswer === question.answer;

                return (
                  <div key={index} className="rounded-xl border p-4">
                    <div className="flex items-start gap-3">
                      {isCorrect ? (
                        <CheckCircle2 size={20} className="mt-0.5 shrink-0 text-green-600" />
                      ) : (
                        <XCircle size={20} className="mt-0.5 shrink-0 text-red-500" />
                      )}

                      <div className="min-w-0 flex-1">
                        <p className="text-xs text-muted-foreground">Question {index + 1}</p>
                        <p className="mt-1 text-sm font-semibold">{question.question}</p>
                        <p className="mt-3 text-xs text-muted-foreground">
                          Your answer:{" "}
                          <span className="font-semibold text-foreground">
                            {userAnswer === undefined ? "Not answered" : question.options[userAnswer]}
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

            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Button onClick={resetToCenter} className="gap-2 rounded-xl">
                <RotateCcw size={16} /> Back to Quiz Center
              </Button>
              <Button
                variant="outline"
                onClick={() => {
                  setCategory("JavaScript");
                  setDifficulty("Easy");
                  resetToCenter();
                }}
                className="rounded-xl"
              >
                Reset Selection
              </Button>
            </div>
          </CardContent>
        </Card>

        <p className="text-center text-xs text-muted-foreground">
          This is a local practice result, not an official company assessment or placement score.
        </p>
      </div>
    );
  }

  // ----------------------------------------------------
  // ACTIVE PRACTICE / EXAM
  // ----------------------------------------------------

  return (
    <div className="mx-auto max-w-5xl space-y-5 pb-10">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10">
            <CategoryIcon size={22} className="text-primary" />
          </div>
          <div>
            <h1 className="text-xl font-bold">{category} {mode === "exam" ? "Exam" : "Practice"}</h1>
            <p className="text-xs text-muted-foreground">{difficulty} Level · {mode === "exam" ? "Exam Mode" : "Practice Questions"}</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {mode === "exam" && (
            <span className={`flex items-center gap-2 rounded-xl border px-3 py-2 text-sm font-bold tabular-nums ${timeLeft <= 300 ? "border-red-500/40 text-red-600" : "text-primary"}`}>
              <Clock3 size={16} /> {formatTime(timeLeft)}
            </span>
          )}
          <Button variant="outline" size="sm" onClick={() => {
            if (mode === "exam") {
              if (window.confirm("Are you sure you want to submit and exit the exam?")) {
                submitExam("Submitted by student");
              }
            } else {
              resetToCenter();
            }
          }} className="gap-2 rounded-xl">
            <X size={15} /> Exit
          </Button>
        </div>
      </div>

      {warning && (
        <div className="flex items-start gap-3 rounded-xl border border-amber-500/40 bg-amber-500/10 p-4">
          <AlertTriangle size={19} className="mt-0.5 shrink-0 text-amber-600" />
          <div className="min-w-0 flex-1">
            <p className="text-sm font-semibold text-amber-700 dark:text-amber-400">{warning}</p>
            {mode === "exam" && (
              <p className="mt-1 text-xs text-muted-foreground">
                Warnings: {violations}/{MAX_VIOLATIONS}
              </p>
            )}
          </div>
          <button onClick={() => setWarning("")} aria-label="Dismiss warning">
            <X size={16} />
          </button>
        </div>
      )}

      {mode === "exam" && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border bg-muted/30 p-3 text-xs">
          <span className="flex items-center gap-2"><ShieldCheck size={15} className="text-green-600" /> Exam monitoring active</span>
          <span className="flex items-center gap-2"><Maximize size={15} /> Fullscreen requested</span>
          <span className="flex items-center gap-2"><AlertTriangle size={15} /> Warnings: {violations}/3</span>
        </div>
      )}

      <Card className="rounded-2xl border shadow-sm">
        <CardContent className="p-5">
          <div className="flex items-center justify-between gap-3">
            <span className="text-sm font-semibold">Question {currentQuestion + 1} of {totalQuestions}</span>
            <span className="text-sm font-bold text-primary">{Math.round(progress)}%</span>
          </div>
          <div className="mt-4 h-2.5 overflow-hidden rounded-full bg-muted">
            <motion.div animate={{ width: `${progress}%` }} className="h-full rounded-full bg-primary" />
          </div>
        </CardContent>
      </Card>

      {mode === "exam" && (
        <Card className="rounded-2xl border shadow-sm">
          <CardContent className="p-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-sm font-bold">Question Palette</h2>
              <div className="flex flex-wrap gap-3 text-xs text-muted-foreground">
                <PaletteLegend color="bg-primary" label="Answered" />
                <PaletteLegend color="bg-amber-500" label="Review" />
                <PaletteLegend color="bg-muted" label="Not answered" />
              </div>
            </div>
            <div className="mt-4 grid grid-cols-5 gap-2 sm:grid-cols-9">
              {questions.map((_, index) => {
                const answered = selectedAnswers[index] !== undefined;
                const marked = markedQuestions.includes(index);
                const active = currentQuestion === index;

                return (
                  <button
                    key={index}
                    onClick={() => jumpToQuestion(index)}
                    className={`relative h-10 rounded-lg border text-sm font-semibold transition ${
                      marked ? "border-amber-500 bg-amber-500/15 text-amber-700"
                        : answered ? "border-primary bg-primary text-primary-foreground"
                        : "border-border bg-muted/40"
                    } ${active ? "ring-2 ring-primary ring-offset-2" : ""}`}
                  >
                    {index + 1}
                    {marked && <Flag size={11} className="absolute -right-1 -top-1 fill-amber-500 text-amber-600" />}
                  </button>
                );
              })}
            </div>
          </CardContent>
        </Card>
      )}

      <AnimatePresence mode="wait">
        <motion.div
          key={`${category}-${difficulty}-${currentQuestion}-${mode}`}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
        >
          <Card className="rounded-3xl border shadow-sm">
            <CardContent className="p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="rounded-full bg-primary/10 px-3 py-1.5 text-xs font-semibold text-primary">
                  Question {currentQuestion + 1}
                </span>
                {mode === "exam" && (
                  <button onClick={toggleMark} className={`flex items-center gap-2 rounded-lg border px-3 py-2 text-xs font-semibold ${markedQuestions.includes(currentQuestion) ? "border-amber-500 bg-amber-500/10 text-amber-700" : "text-muted-foreground"}`}>
                    <Flag size={14} /> {markedQuestions.includes(currentQuestion) ? "Marked for Review" : "Mark for Review"}
                  </button>
                )}
              </div>

              <h2 className="mt-6 text-xl font-bold leading-relaxed sm:text-2xl">
                {activeQuestion.question}
              </h2>

              <div className="mt-7 space-y-3">
                {activeQuestion.options.map((option, index) => {
                  const isSelected = selected === index;
                  const isCorrect = activeQuestion.answer === index;

                  let optionClass = "border-border hover:border-primary/50 hover:bg-muted/50";

                  if (mode === "practice" && selected !== undefined && isCorrect) {
                    optionClass = "border-green-500 bg-green-500/10 text-green-700 dark:text-green-400";
                  } else if (mode === "practice" && isSelected && !isCorrect) {
                    optionClass = "border-red-500 bg-red-500/10 text-red-700 dark:text-red-400";
                  } else if (mode === "exam" && isSelected) {
                    optionClass = "border-primary bg-primary/10";
                  }

                  return (
                    <button
                      key={index}
                      type="button"
                      disabled={mode === "practice" && selected !== undefined}
                      onClick={() => chooseAnswer(index)}
                      className={`flex w-full items-center gap-4 rounded-xl border p-4 text-left transition ${optionClass}`}
                    >
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border text-sm font-bold">
                        {String.fromCharCode(65 + index)}
                      </span>
                      <span className="flex-1 text-sm font-medium">{option}</span>
                      {mode === "practice" && selected !== undefined && isCorrect && <CheckCircle2 size={19} className="shrink-0 text-green-600" />}
                      {mode === "practice" && isSelected && !isCorrect && <XCircle size={19} className="shrink-0 text-red-500" />}
                      {mode === "exam" && isSelected && <CheckCircle2 size={19} className="shrink-0 text-primary" />}
                    </button>
                  );
                })}
              </div>

              {mode === "practice" && (
                <AnimatePresence>
                  {showExplanation && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className="overflow-hidden"
                    >
                      <div className={`mt-6 rounded-xl border p-4 ${selected === activeQuestion.answer ? "border-green-500/30 bg-green-500/5" : "border-red-500/30 bg-red-500/5"}`}>
                        <p className="flex items-center gap-2 text-sm font-bold">
                          {selected === activeQuestion.answer ? (
                            <><CheckCircle2 size={17} className="text-green-600" /> Correct Answer!</>
                          ) : (
                            <><XCircle size={17} className="text-red-500" /> Not Quite!</>
                          )}
                        </p>
                        <p className="mt-2 text-sm leading-6 text-muted-foreground">{activeQuestion.explanation}</p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              )}

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <Button variant="outline" onClick={previousQuestion} disabled={currentQuestion === 0} className="gap-2 rounded-xl">
                  <ArrowLeft size={16} /> Previous
                </Button>

                {mode === "exam" && currentQuestion === totalQuestions - 1 ? (
                  <Button onClick={() => {
                    if (window.confirm("Submit your exam now?")) submitExam("Submitted by student");
                  }} className="gap-2 rounded-xl">
                    Submit Exam <CheckCircle2 size={16} />
                  </Button>
                ) : (
                  <Button
                    onClick={nextQuestion}
                    disabled={mode === "practice" && selected === undefined}
                    className="gap-2 rounded-xl"
                  >
                    {currentQuestion === totalQuestions - 1 ? "View Results" : "Next Question"}
                    <ArrowRight size={16} />
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </AnimatePresence>

      <p className="text-center text-xs text-muted-foreground">
        {mode === "exam"
          ? "Exam Mode · Browser-based monitoring · Webcam disabled"
          : "Practice Mode · Instant feedback · Answers held in this session"}
      </p>
    </div>
  );
}

// ------------------------------------------------------
// SMALL COMPONENTS
// ------------------------------------------------------

function OverviewCard({ icon: Icon, label, value, description }) {
  return (
    <Card className="rounded-2xl border shadow-sm">
      <CardContent className="flex items-center gap-4 p-5">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10">
          <Icon size={21} className="text-primary" />
        </div>
        <div>
          <p className="text-xs text-muted-foreground">{label}</p>
          <p className="mt-1 text-xl font-bold">{value}</p>
          <p className="mt-1 text-xs text-muted-foreground">{description}</p>
        </div>
      </CardContent>
    </Card>
  );
}

function ResultStat({ icon: Icon, label, value }) {
  return (
    <Card className="rounded-2xl border shadow-sm">
      <CardContent className="p-5">
        <Icon size={20} className="text-primary" />
        <p className="mt-3 text-xs text-muted-foreground">{label}</p>
        <p className="mt-1 text-2xl font-bold">{value}</p>
      </CardContent>
    </Card>
  );
}

function Instruction({ text }) {
  return (
    <div className="flex items-start gap-3">
      <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-green-600" />
      <p className="text-sm leading-6 text-muted-foreground">{text}</p>
    </div>
  );
}

function PaletteLegend({ color, label }) {
  return (
    <span className="flex items-center gap-1.5">
      <span className={`h-2.5 w-2.5 rounded-sm ${color}`} />
      {label}
    </span>
  );
}

export default QuizPage;
