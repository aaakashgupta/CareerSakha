
import React, { useEffect, useMemo, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Mic, MicOff, Volume2, VolumeX, Lightbulb, Square,
  Sparkles, Brain, ChevronDown, RotateCcw, CheckCircle,
  MessageSquare, Clock, Code2, Users, Send, FileText,
  ArrowRight, Trophy, Target, BookOpen, AlertCircle,
  Play, Pause, Home, Timer, BarChart3, X, Check,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

// ======================================================
// INTERVIEW DATA
// ======================================================

const roles = [
  "MERN Developer",
  "Frontend Developer",
  "Backend Developer",
  "Full Stack Developer",
  "JavaScript Developer",
  "Software Developer",
  "React Developer",
];

const levels = [
  { name: "Easy", description: "Beginner-friendly questions" },
  { name: "Medium", description: "Technical + practical questions" },
  { name: "Hard", description: "Advanced problem solving" },
];

const interviewModes = [
  {
    id: "Technical",
    title: "Technical Interview",
    description: "Test your programming and development knowledge.",
    icon: Code2,
  },
  {
    id: "HR",
    title: "HR Interview",
    description: "Practice communication and behavioral questions.",
    icon: Users,
  },
];

const questionBank = {
  Technical: {
    Easy: [
      {
        question: "What is JavaScript?",
        explanation: "Explain JavaScript, its purpose and where it is used.",
        topic: "JavaScript",
        tip: "Mention that JavaScript is a programming language used to make web pages interactive. You can also mention frontend and backend usage.",
      },
      {
        question: "What is React?",
        explanation: "Explain React and why developers use it.",
        topic: "React",
        tip: "Talk about components, reusable UI and how React helps build interactive user interfaces.",
      },
      {
        question: "What is MongoDB?",
        explanation: "Explain MongoDB and how it stores information.",
        topic: "MongoDB",
        tip: "Mention that MongoDB is a NoSQL document database and stores data in flexible document structures.",
      },
      {
        question: "What is the difference between let, const and var?",
        explanation: "Explain how these three JavaScript declarations differ.",
        topic: "JavaScript",
        tip: "Discuss scope, reassignment and redeclaration.",
      },
      {
        question: "What is HTML and why is it used?",
        explanation: "Explain the role of HTML in web development.",
        topic: "HTML",
        tip: "Mention structure, elements, tags and semantic HTML.",
      },
    ],
    Medium: [
      {
        question: "What is the difference between state and props in React?",
        explanation: "Explain how component state differs from data passed through props.",
        topic: "React",
        tip: "Explain that props are passed from a parent while state is managed within a component.",
      },
      {
        question: "How does Node.js handle asynchronous operations?",
        explanation: "Explain non-blocking execution and the event loop.",
        topic: "Node.js",
        tip: "Talk about the event loop, callbacks, promises and async/await.",
      },
      {
        question: "How would you design a REST API?",
        explanation: "Explain how you would create endpoints for application resources.",
        topic: "Backend",
        tip: "Mention HTTP methods, routes, status codes, validation and error handling.",
      },
      {
        question: "How do you handle authentication in a MERN application?",
        explanation: "Explain secure login and protecting private routes.",
        topic: "Authentication",
        tip: "Discuss password hashing, JWT, token validation and authorization.",
      },
      {
        question: "What is the difference between SQL and MongoDB?",
        explanation: "Compare relational and document-based databases.",
        topic: "Database",
        tip: "Talk about schemas, relationships, documents and typical use cases.",
      },
    ],
    Hard: [
      {
        question: "How would you design a scalable MERN application for one million users?",
        explanation: "Explain frontend, backend, database, caching and deployment decisions.",
        topic: "System Design",
        tip: "Structure your answer around architecture, load balancing, caching, database indexing and monitoring.",
      },
      {
        question: "How would you optimize a slow React application?",
        explanation: "Explain techniques to improve rendering and loading performance.",
        topic: "React",
        tip: "Mention profiling, memoization, lazy loading, code splitting and avoiding unnecessary renders.",
      },
      {
        question: "Explain authentication and authorization in a production application.",
        explanation: "Explain secure identity verification and access control.",
        topic: "Security",
        tip: "Discuss hashing, access control, token expiry, refresh tokens and secure cookie practices.",
      },
      {
        question: "How would you design the backend architecture for a large job platform?",
        explanation: "Explain how users, jobs, applications and notifications could work together.",
        topic: "Backend Architecture",
        tip: "Explain modules, API design, database relationships, queues and monitoring.",
      },
      {
        question: "How would you improve MongoDB performance for a large application?",
        explanation: "Explain database optimization strategies.",
        topic: "MongoDB",
        tip: "Discuss indexes, query analysis, pagination, schema design and caching.",
      },
    ],
  },

  HR: {
    Easy: [
      {
        question: "Tell me about yourself.",
        explanation: "Give a short introduction about your education, skills and career goals.",
        topic: "Introduction",
        tip: "Use a simple structure: education, skills, project and career goal.",
      },
      {
        question: "Why do you want to work in this company?",
        explanation: "Explain why the company and role interest you.",
        topic: "Motivation",
        tip: "Connect your skills and interests with the role. Avoid giving a generic answer.",
      },
      {
        question: "What are your strengths?",
        explanation: "Describe your strongest professional qualities.",
        topic: "Self Awareness",
        tip: "Choose two or three strengths and support them with real examples.",
      },
      {
        question: "What are your career goals?",
        explanation: "Explain what you want to achieve professionally.",
        topic: "Career Goals",
        tip: "Talk about realistic short-term and long-term goals.",
      },
      {
        question: "Why should we hire you?",
        explanation: "Explain what you can contribute to the company.",
        topic: "Personal Value",
        tip: "Connect your skills, willingness to learn and relevant project experience to the role.",
      },
    ],
    Medium: [
      {
        question: "Tell me about a challenge you faced in a project.",
        explanation: "Describe a real problem and how you solved it.",
        topic: "Problem Solving",
        tip: "Use STAR: Situation, Task, Action and Result.",
      },
      {
        question: "How do you handle pressure and deadlines?",
        explanation: "Explain how you prioritize work under pressure.",
        topic: "Work Management",
        tip: "Give a real example of planning, prioritization and communication.",
      },
      {
        question: "Tell me about a time you worked in a team.",
        explanation: "Describe your role and contribution in a team.",
        topic: "Teamwork",
        tip: "Focus on your own contribution and how you worked with others.",
      },
      {
        question: "What is your biggest weakness?",
        explanation: "Describe an area you are actively trying to improve.",
        topic: "Self Improvement",
        tip: "Choose a genuine but manageable weakness and explain what you are doing to improve it.",
      },
      {
        question: "How do you respond to feedback?",
        explanation: "Explain how you receive and apply constructive feedback.",
        topic: "Adaptability",
        tip: "Show that you listen, reflect and make practical improvements.",
      },
    ],
    Hard: [
      {
        question: "Tell me about a failure and what you learned from it.",
        explanation: "Discuss a genuine setback and how it changed your approach.",
        topic: "Resilience",
        tip: "Take responsibility and focus on what you learned rather than blaming others.",
      },
      {
        question: "How would you handle disagreement with your manager?",
        explanation: "Explain how you would communicate professionally.",
        topic: "Conflict Management",
        tip: "Show respect, evidence-based communication and willingness to understand another perspective.",
      },
      {
        question: "Where do you see yourself in five years?",
        explanation: "Describe a realistic professional direction.",
        topic: "Career Planning",
        tip: "Connect your growth plans with skills and responsibilities relevant to the role.",
      },
      {
        question: "Why should we select you over other candidates?",
        explanation: "Explain your relevant strengths without criticizing other candidates.",
        topic: "Personal Value",
        tip: "Focus on evidence, relevant skills and your ability to learn.",
      },
      {
        question: "How would you handle multiple urgent tasks?",
        explanation: "Explain how you would decide what to do first.",
        topic: "Decision Making",
        tip: "Mention impact, deadlines, dependencies and communicating priorities.",
      },
    ],
  },
};

// ======================================================
// HELPERS
// ======================================================

const formatTime = (seconds) => {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
};

const getQuestionSet = (mode, level, role) => {
  const base = questionBank[mode][level];

  if (mode !== "Technical" || role === "MERN Developer") {
    return base;
  }

  return base.map((item) => ({
    ...item,
    question: item.question,
  }));
};

// ======================================================
// MAIN COMPONENT
// ======================================================

function MockInterviewPage() {
  // Setup
  const [role, setRole] = useState("MERN Developer");
  const [level, setLevel] = useState("Medium");
  const [mode, setMode] = useState("Technical");
  const [answerMode, setAnswerMode] = useState("Voice");

  // Interview
  const [started, setStarted] = useState(false);
  const [showResult, setShowResult] = useState(false);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [textAnswer, setTextAnswer] = useState("");
  const [showHelp, setShowHelp] = useState(false);
  const [muted, setMuted] = useState(false);

  // Speech
  const [listening, setListening] = useState(false);
  const [speaking, setSpeaking] = useState(false);
  const [transcript, setTranscript] = useState("");
  const [isSupported, setIsSupported] = useState(true);
  const [speechError, setSpeechError] = useState("");

  // Timer
  const [elapsed, setElapsed] = useState(0);

  const recognitionRef = useRef(null);
  const timerRef = useRef(null);
  const synthesisRef = useRef(null);
  const startedAtRef = useRef(null);

  const currentQuestions = useMemo(
    () => getQuestionSet(mode, level, role),
    [mode, level, role]
  );

  const currentQuestion = currentQuestions[questionIndex];
  const totalQuestions = currentQuestions.length;
  const progress = ((questionIndex + 1) / totalQuestions) * 100;

  const currentSavedAnswer = answers[questionIndex] || "";

  // ====================================================
  // SPEECH RECOGNITION INITIALIZATION
  // ====================================================

  useEffect(() => {
    if (typeof window === "undefined") return;

    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      setIsSupported(false);
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.lang = "en-US";

    recognition.onresult = (event) => {
      let finalText = "";
      let interimText = "";

      for (let i = 0; i < event.results.length; i++) {
        const result = event.results[i];
        if (result.isFinal) {
          finalText += result[0].transcript + " ";
        } else {
          interimText += result[0].transcript;
        }
      }

      const combined = `${finalText}${interimText}`.trim();
      setTranscript(combined);

      setAnswers((previous) => ({
        ...previous,
        [questionIndex]: combined,
      }));
    };

    recognition.onerror = (event) => {
      setListening(false);
      if (event.error === "not-allowed") {
        setSpeechError("Microphone permission denied. Please allow microphone access.");
      } else if (event.error === "no-speech") {
        setSpeechError("No speech detected. Please try speaking again.");
      } else {
        setSpeechError(`Microphone error: ${event.error}`);
      }
    };

    recognition.onend = () => {
      setListening(false);
    };

    recognitionRef.current = recognition;

    return () => {
      try {
        recognition.stop();
      } catch {
        // Recognition may already be stopped.
      }

      if ("speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, [questionIndex]);

  // ====================================================
  // INTERVIEW TIMER
  // ====================================================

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

  // ====================================================
  // TEXT TO SPEECH
  // ====================================================

  const speakQuestion = (question) => {
    if (typeof window === "undefined") return;
    if (!("speechSynthesis" in window)) {
      setSpeaking(false);
      return;
    }

    window.speechSynthesis.cancel();

    if (muted) {
      setSpeaking(false);
      return;
    }

    const utterance = new SpeechSynthesisUtterance(question);
    utterance.lang = "en-US";
    utterance.rate = 0.92;
    utterance.pitch = 1;

    utterance.onstart = () => setSpeaking(true);
    utterance.onend = () => setSpeaking(false);
    utterance.onerror = () => setSpeaking(false);

    synthesisRef.current = utterance;
    window.speechSynthesis.speak(utterance);
  };

  useEffect(() => {
    if (started && currentQuestion) {
      speakQuestion(currentQuestion.question);
    }
    // Question changes trigger the next spoken question.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [questionIndex, started]);

  useEffect(() => {
    if (muted && typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      setSpeaking(false);
    }
  }, [muted]);

  // ====================================================
  // ANSWER SAVE
  // ====================================================

  const saveCurrentAnswer = (value) => {
    setAnswers((previous) => ({
      ...previous,
      [questionIndex]: value,
    }));
  };

  // ====================================================
  // STOP SPEECH
  // ====================================================

  const stopRecognition = () => {
    try {
      recognitionRef.current?.stop();
    } catch {
      // Ignore if recognition has already stopped.
    }
    setListening(false);
  };

  // ====================================================
  // START INTERVIEW
  // ====================================================

  const startInterview = () => {
    setAnswers({});
    setQuestionIndex(0);
    setTranscript("");
    setTextAnswer("");
    setElapsed(0);
    setShowHelp(false);
    setShowResult(false);
    setSpeechError("");
    startedAtRef.current = Date.now();
    setStarted(true);
  };

  // ====================================================
  // MICROPHONE
  // ====================================================

  const toggleListening = () => {
    if (!isSupported) {
      setSpeechError("Voice recognition is not supported. Please use Chrome or Edge.");
      return;
    }

    if (listening) {
      stopRecognition();
      return;
    }

    setSpeechError("");

    try {
      recognitionRef.current?.start();
      setListening(true);
    } catch {
      setSpeechError("Microphone could not start. Please try again.");
      setListening(false);
    }
  };

  // ====================================================
  // QUESTION NAVIGATION
  // ====================================================

  const nextQuestion = () => {
    stopRecognition();

    const finalAnswer =
      answerMode === "Text" ? textAnswer : transcript;

    if (finalAnswer.trim()) {
      saveCurrentAnswer(finalAnswer.trim());
    }

    if (questionIndex < totalQuestions - 1) {
      const nextIndex = questionIndex + 1;
      setQuestionIndex(nextIndex);
      setTranscript(answers[nextIndex] || "");
      setTextAnswer(answers[nextIndex] || "");
      setShowHelp(false);
      setSpeechError("");
    } else {
      finishInterview();
    }
  };

  const previousQuestion = () => {
    if (questionIndex === 0) return;

    stopRecognition();

    const currentValue =
      answerMode === "Text" ? textAnswer : transcript;

    if (currentValue.trim()) {
      saveCurrentAnswer(currentValue.trim());
    }

    const previousIndex = questionIndex - 1;
    setQuestionIndex(previousIndex);

    const previousAnswer = answers[previousIndex] || "";
    setTranscript(previousAnswer);
    setTextAnswer(previousAnswer);
    setShowHelp(false);
  };

  // ====================================================
  // FINISH
  // ====================================================

  const finishInterview = () => {
    stopRecognition();

    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }

    const finalAnswer =
      answerMode === "Text" ? textAnswer : transcript;

    const finalAnswers = { ...answers };

    if (finalAnswer.trim()) {
      finalAnswers[questionIndex] = finalAnswer.trim();
    }

    setAnswers(finalAnswers);
    setStarted(false);
    setSpeaking(false);
    setShowResult(true);
  };

  // ====================================================
  // RESET
  // ====================================================

  const resetInterview = () => {
    stopRecognition();

    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }

    clearInterval(timerRef.current);
    startedAtRef.current = null;

    setStarted(false);
    setShowResult(false);
    setQuestionIndex(0);
    setAnswers({});
    setTranscript("");
    setTextAnswer("");
    setElapsed(0);
    setShowHelp(false);
    setSpeaking(false);
    setSpeechError("");
  };

  const startAgain = () => {
    startInterview();
  };

  // ====================================================
  // RESULTS DATA
  // ====================================================

  const answeredCount = Object.values(answers).filter(
    (answer) => answer && answer.trim().length > 0
  ).length;

  const unansweredCount = totalQuestions - answeredCount;

  const averageAnswerLength = answeredCount
    ? Math.round(
        Object.values(answers)
          .filter((answer) => answer && answer.trim())
          .reduce((sum, answer) => sum + answer.trim().split(/\s+/).length, 0) /
          answeredCount
      )
    : 0;

  const completionRate = Math.round(
    (answeredCount / totalQuestions) * 100
  );

  // ====================================================
  // RESULT SCREEN
  // ====================================================

  if (showResult) {
    return (
      <div className="min-h-full space-y-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mx-auto max-w-5xl"
        >
          <Card className="overflow-hidden rounded-3xl shadow-lg">
            <div className="bg-primary p-8 text-primary-foreground sm:p-10">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/15">
                  <Trophy size={26} />
                </div>
                <div>
                  <p className="text-sm opacity-80">Interview Completed</p>
                  <h1 className="text-3xl font-extrabold">Great effort!</h1>
                </div>
              </div>

              <p className="mt-4 max-w-2xl text-sm leading-6 opacity-85">
                Your practice session is complete. Review your answers and use
                the improvement tips to prepare for your next interview.
              </p>
            </div>

            <CardContent className="space-y-7 p-6 sm:p-9">
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <ResultCard
                  title="Questions answered"
                  value={`${answeredCount}/${totalQuestions}`}
                  icon={<CheckCircle size={19} />}
                />
                <ResultCard
                  title="Completion"
                  value={`${completionRate}%`}
                  icon={<Target size={19} />}
                />
                <ResultCard
                  title="Time taken"
                  value={formatTime(elapsed)}
                  icon={<Clock size={19} />}
                />
                <ResultCard
                  title="Average answer"
                  value={`${averageAnswerLength} words`}
                  icon={<MessageSquare size={19} />}
                />
              </div>

              <div className="rounded-2xl border bg-muted/30 p-5 sm:p-6">
                <div className="flex items-center gap-3">
                  <BarChart3 className="text-primary" size={21} />
                  <div>
                    <h3 className="font-bold">Session Overview</h3>
                    <p className="text-sm text-muted-foreground">
                      Basic practice statistics from your answers.
                    </p>
                  </div>
                </div>

                <div className="mt-5 h-3 overflow-hidden rounded-full bg-muted">
                  <div
                    className="h-full rounded-full bg-primary transition-all"
                    style={{ width: `${completionRate}%` }}
                  />
                </div>

                <div className="mt-3 flex flex-wrap justify-between gap-2 text-sm">
                  <span className="text-green-600">
                    {answeredCount} answered
                  </span>
                  <span className="text-muted-foreground">
                    {unansweredCount} unanswered
                  </span>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border p-5">
                  <h3 className="flex items-center gap-2 font-bold">
                    <CheckCircle className="text-green-500" size={19} />
                    What went well
                  </h3>
                  <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
                    <li>• You completed a structured interview practice session.</li>
                    <li>• Your answers were saved for review.</li>
                    <li>• You can identify topics that need more practice.</li>
                  </ul>
                </div>

                <div className="rounded-2xl border p-5">
                  <h3 className="flex items-center gap-2 font-bold">
                    <Target className="text-primary" size={19} />
                    Next improvements
                  </h3>
                  <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
                    <li>• Give specific examples in your answers.</li>
                    <li>• Structure answers with a clear beginning and conclusion.</li>
                    <li>• Practice explaining technical concepts simply.</li>
                  </ul>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <h2 className="text-xl font-bold">Your Answer Review</h2>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Review what you answered for each interview question.
                  </p>
                </div>

                {currentQuestions.map((item, index) => (
                  <div key={`${item.question}-${index}`} className="rounded-2xl border p-5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs font-semibold uppercase tracking-wide text-primary">
                        Question {index + 1} · {item.topic}
                      </span>
                      {answers[index]?.trim() ? (
                        <span className="rounded-full bg-green-500/10 px-3 py-1 text-xs font-medium text-green-600">
                          Answered
                        </span>
                      ) : (
                        <span className="rounded-full bg-muted px-3 py-1 text-xs text-muted-foreground">
                          Not answered
                        </span>
                      )}
                    </div>

                    <h3 className="mt-3 font-semibold">{item.question}</h3>

                    <div className="mt-3 rounded-xl bg-muted/40 p-4">
                      <p className="text-xs font-semibold text-muted-foreground">
                        YOUR ANSWER
                      </p>
                      <p className="mt-2 whitespace-pre-wrap text-sm leading-6">
                        {answers[index] || "No answer was recorded for this question."}
                      </p>
                    </div>

                    <div className="mt-3 rounded-xl border border-primary/15 bg-primary/5 p-4">
                      <p className="text-xs font-semibold text-primary">
                        PRACTICE TIP
                      </p>
                      <p className="mt-2 text-sm leading-6 text-muted-foreground">
                        {item.tip}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="rounded-xl border border-amber-500/20 bg-amber-500/5 p-4">
                <div className="flex gap-3">
                  <AlertCircle className="mt-0.5 shrink-0 text-amber-600" size={19} />
                  <div>
                    <p className="text-sm font-semibold">About this report</p>
                    <p className="mt-1 text-sm leading-6 text-muted-foreground">
                      These are basic session statistics, not an AI-generated
                      assessment of your technical knowledge, grammar, fluency
                      or confidence. AI evaluation will require a connected
                      evaluation service.
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-3">
                <Button onClick={startAgain} className="gap-2">
                  <RotateCcw size={17} />
                  Practice Again
                </Button>
                <Button variant="outline" onClick={resetInterview} className="gap-2">
                  <Home size={17} />
                  Back to Setup
                </Button>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    );
  }

  // ====================================================
  // MAIN PAGE
  // ====================================================

  return (
    <div className="min-h-full space-y-6">
      {/* HEADER */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10">
            <Brain size={22} className="text-primary" />
          </div>
          <div>
            <h1 className="text-2xl font-bold tracking-tight">AI Mock Interview</h1>
            <p className="text-sm text-muted-foreground">
              Practice, improve and prepare for your dream job.
            </p>
          </div>
        </div>

        {started && (
          <div className="flex flex-wrap items-center gap-3">
            <span className="flex items-center gap-2 rounded-full border bg-card px-4 py-2 text-sm">
              <span className="h-2 w-2 animate-pulse rounded-full bg-green-500" />
              Interview in progress
            </span>
            <span className="flex items-center gap-2 rounded-full border bg-card px-4 py-2 text-sm font-medium">
              <Timer size={15} className="text-primary" />
              {formatTime(elapsed)}
            </span>
          </div>
        )}
      </div>

      {/* SETUP */}
      {!started && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mx-auto max-w-5xl"
        >
          <Card className="overflow-hidden rounded-3xl border shadow-lg">
            <div className="grid lg:grid-cols-2">
              <div className="p-6 sm:p-9">
                <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-3 py-1.5 text-xs font-medium text-primary">
                  <Sparkles size={13} />
                  CareerSakha Interview Studio
                </span>

                <h2 className="mt-5 text-3xl font-extrabold tracking-tight">
                  Prepare like you're in a real interview.
                </h2>

                <p className="mt-3 text-sm leading-6 text-muted-foreground">
                  Choose your interview type, role and difficulty. Practice
                  answering questions using your voice or by typing.
                </p>

                {/* INTERVIEW TYPE */}
                <div className="mt-7">
                  <label className="text-sm font-semibold">Interview Type</label>
                  <div className="mt-3 grid gap-3 sm:grid-cols-2">
                    {interviewModes.map((item) => {
                      const Icon = item.icon;
                      const active = mode === item.id;

                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => setMode(item.id)}
                          className={`rounded-2xl border p-4 text-left transition-all ${
                            active
                              ? "border-primary bg-primary/5 ring-1 ring-primary"
                              : "hover:border-primary/40 hover:bg-muted/50"
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <Icon
                              size={22}
                              className={active ? "text-primary" : "text-muted-foreground"}
                            />
                            {active && <CheckCircle size={17} className="text-primary" />}
                          </div>
                          <p className="mt-3 text-sm font-bold">{item.title}</p>
                          <p className="mt-1 text-xs leading-5 text-muted-foreground">
                            {item.description}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* ROLE */}
                {mode === "Technical" && (
                  <div className="mt-6 space-y-2">
                    <label className="text-sm font-semibold">Interview Role</label>
                    <div className="relative">
                      <select
                        value={role}
                        onChange={(event) => setRole(event.target.value)}
                        className="h-11 w-full appearance-none rounded-xl border bg-background px-4 pr-10 text-sm outline-none focus:border-primary"
                      >
                        {roles.map((item) => (
                          <option key={item} value={item}>{item}</option>
                        ))}
                      </select>
                      <ChevronDown
                        size={17}
                        className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                      />
                    </div>
                  </div>
                )}

                {/* LEVEL */}
                <div className="mt-6">
                  <label className="text-sm font-semibold">Difficulty Level</label>
                  <div className="mt-3 grid grid-cols-3 gap-2">
                    {levels.map((item) => {
                      const active = level === item.name;
                      return (
                        <button
                          key={item.name}
                          type="button"
                          onClick={() => setLevel(item.name)}
                          className={`rounded-xl border p-3 text-left transition-all ${
                            active
                              ? "border-primary bg-primary/10 ring-1 ring-primary"
                              : "hover:border-primary/30 hover:bg-muted"
                          }`}
                        >
                          <p className={`text-sm font-semibold ${active ? "text-primary" : ""}`}>
                            {item.name}
                          </p>
                          <p className="mt-1 text-[11px] leading-4 text-muted-foreground">
                            {item.description}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* ANSWER MODE */}
                <div className="mt-6">
                  <label className="text-sm font-semibold">How do you want to answer?</label>
                  <div className="mt-3 grid grid-cols-2 gap-2">
                    {["Voice", "Text"].map((item) => (
                      <button
                        key={item}
                        type="button"
                        onClick={() => setAnswerMode(item)}
                        className={`flex items-center justify-center gap-2 rounded-xl border p-3 text-sm font-medium transition-all ${
                          answerMode === item
                            ? "border-primary bg-primary/10 text-primary"
                            : "hover:bg-muted"
                        }`}
                      >
                        {item === "Voice" ? <Mic size={17} /> : <FileText size={17} />}
                        {item}
                      </button>
                    ))}
                  </div>
                </div>

                <Button
                  size="lg"
                  onClick={startInterview}
                  className="mt-7 h-12 w-full gap-2 rounded-xl text-base font-semibold"
                >
                  <Play size={18} />
                  Start Interview
                  <ArrowRight size={17} />
                </Button>

                {answerMode === "Voice" && !isSupported && (
                  <p className="mt-3 text-center text-xs text-destructive">
                    Voice recognition is unavailable in this browser. Choose Text mode
                    or use Chrome/Edge.
                  </p>
                )}
              </div>

              {/* AVATAR */}
              <div className="relative flex min-h-[430px] items-center justify-center overflow-hidden bg-muted/40 p-8">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,hsl(var(--primary)/0.12),transparent_60%)]" />
                <div className="relative z-10 text-center">
                  <motion.div
                    animate={{ y: [0, -8, 0] }}
                    transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                    className="relative mx-auto flex h-52 w-52 items-center justify-center rounded-full border-8 border-background bg-primary/10 shadow-2xl"
                  >
                    <div className="flex h-40 w-40 items-center justify-center rounded-full bg-primary/15">
                      <span className="text-7xl">🤖</span>
                    </div>
                    <div className="absolute -inset-4 -z-10 rounded-full bg-primary/10 blur-2xl" />
                  </motion.div>

                  <h3 className="mt-7 text-lg font-bold">CareerSakha AI</h3>
                  <p className="mt-1 text-sm text-muted-foreground">Your Practice Interviewer</p>

                  <div className="mt-5 flex flex-wrap justify-center gap-2">
                    <span className="rounded-full border bg-background/80 px-3 py-1 text-xs">
                      <Code2 className="mr-1 inline" size={13} />
                      Technical
                    </span>
                    <span className="rounded-full border bg-background/80 px-3 py-1 text-xs">
                      <Users className="mr-1 inline" size={13} />
                      HR
                    </span>
                    <span className="rounded-full border bg-background/80 px-3 py-1 text-xs">
                      <Mic className="mr-1 inline" size={13} />
                      Voice Practice
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </motion.div>
      )}

      {/* INTERVIEW SCREEN */}
      {started && currentQuestion && (
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          className="space-y-5"
        >
          {/* TOP INFO */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-2">
              <span className="rounded-full border bg-card px-3 py-1.5 text-xs font-medium">
                {mode === "Technical" ? role : "HR Interview"}
              </span>
              <span className="rounded-full border border-primary/20 bg-primary/5 px-3 py-1.5 text-xs font-medium text-primary">
                {level}
              </span>
              <span className="rounded-full border bg-card px-3 py-1.5 text-xs">
                {answerMode} mode
              </span>
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Clock size={15} />
              {formatTime(elapsed)}
              <span className="mx-1">·</span>
              Question {questionIndex + 1}/{totalQuestions}
            </div>
          </div>

          {/* PROGRESS */}
          <div className="h-2 overflow-hidden rounded-full bg-muted">
            <motion.div
              animate={{ width: `${progress}%` }}
              className="h-full rounded-full bg-primary"
            />
          </div>

          <Card className="overflow-hidden rounded-3xl border shadow-lg">
            <div className="grid lg:grid-cols-[0.75fr_1.25fr]">
              {/* AVATAR */}
              <div className="relative flex min-h-[390px] items-center justify-center overflow-hidden bg-muted/40 p-8">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,hsl(var(--primary)/0.12),transparent_60%)]" />
                <div className="relative z-10 text-center">
                  <motion.div
                    animate={
                      speaking
                        ? { scale: [1, 1.04, 1] }
                        : listening
                        ? { scale: [1, 1.07, 1] }
                        : { y: [0, -5, 0] }
                    }
                    transition={{ duration: 1, repeat: Infinity, ease: "easeInOut" }}
                    className={`relative mx-auto flex h-48 w-48 items-center justify-center rounded-full border-8 border-background shadow-2xl ${
                      listening ? "bg-green-500/15" : "bg-primary/10"
                    }`}
                  >
                    <div className="flex h-36 w-36 items-center justify-center rounded-full bg-primary/15">
                      <span className="text-7xl">🤖</span>
                    </div>
                    {(speaking || listening) && (
                      <div className="absolute -inset-3 animate-pulse rounded-full border-2 border-primary/40" />
                    )}
                  </motion.div>

                  <p className="mt-6 font-bold">CareerSakha AI</p>
                  <div className="mt-2 flex items-center justify-center gap-2 text-sm text-muted-foreground">
                    {speaking ? (
                      <>
                        <Volume2 size={15} className="text-primary" />
                        Asking your question...
                      </>
                    ) : listening ? (
                      <>
                        <Mic size={15} className="text-green-500" />
                        Listening to you...
                      </>
                    ) : (
                      <>
                        <span className="h-2 w-2 rounded-full bg-green-500" />
                        Ready for your answer
                      </>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => setMuted((previous) => !previous)}
                    className="mt-5 inline-flex items-center gap-2 rounded-full border bg-background px-4 py-2 text-xs font-medium hover:bg-muted"
                  >
                    {muted ? <VolumeX size={15} /> : <Volume2 size={15} />}
                    {muted ? "Voice muted" : "Mute interviewer"}
                  </button>
                </div>
              </div>

              {/* QUESTION AND ANSWER */}
              <div className="p-6 sm:p-9">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-xs font-semibold uppercase tracking-wider text-primary">
                    {mode} Interview · Question {questionIndex + 1}
                  </span>
                  <span className="rounded-full bg-muted px-3 py-1 text-xs">
                    {currentQuestion.topic}
                  </span>
                </div>

                <h2 className="mt-5 text-2xl font-bold leading-relaxed">
                  {currentQuestion.question}
                </h2>

                <p className="mt-3 text-sm leading-6 text-muted-foreground">
                  Take a moment to think. Give a clear answer with examples where possible.
                </p>

                {/* HELP */}
                <div className="mt-6">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setShowHelp((previous) => !previous)}
                    className="gap-2 rounded-xl"
                  >
                    <Lightbulb size={17} />
                    {showHelp ? "Hide Hint" : "Need a hint?"}
                  </Button>

                  <AnimatePresence>
                    {showHelp && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="mt-3 overflow-hidden rounded-xl border border-primary/20 bg-primary/5 p-4"
                      >
                        <p className="text-xs font-semibold text-primary">
                          INTERVIEW TIP
                        </p>
                        <p className="mt-2 text-sm leading-6 text-muted-foreground">
                          {currentQuestion.tip}
                        </p>
                        <p className="mt-3 text-xs text-muted-foreground">
                          {currentQuestion.explanation}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* ANSWER */}
                <div className="mt-7 rounded-2xl border bg-muted/30 p-5">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-sm font-semibold">Your Answer</p>
                      <p className="mt-1 text-xs text-muted-foreground">
                        {answerMode === "Voice"
                          ? "Use your microphone to answer."
                          : "Type your answer in the box below."}
                      </p>
                    </div>

                    {listening && (
                      <span className="flex items-center gap-2 rounded-full bg-red-500/10 px-3 py-1 text-xs font-medium text-red-500">
                        <span className="h-2 w-2 animate-pulse rounded-full bg-red-500" />
                        Recording
                      </span>
                    )}
                  </div>

                  {answerMode === "Voice" ? (
                    <>
                      <div className="mt-5 min-h-[135px] whitespace-pre-wrap rounded-xl border bg-background p-4 text-sm leading-6">
                        {transcript || currentSavedAnswer ? (
                          transcript || currentSavedAnswer
                        ) : (
                          <span className="text-muted-foreground">
                            Your spoken answer will appear here...
                          </span>
                        )}
                      </div>

                      <div className="mt-6 flex flex-col items-center">
                        <motion.button
                          type="button"
                          onClick={toggleListening}
                          whileTap={{ scale: 0.94 }}
                          animate={listening ? { scale: [1, 1.06, 1] } : {}}
                          transition={{ duration: 1, repeat: listening ? Infinity : 0 }}
                          className={`flex h-20 w-20 items-center justify-center rounded-full shadow-lg transition-all ${
                            listening
                              ? "bg-destructive text-destructive-foreground"
                              : "bg-primary text-primary-foreground"
                          }`}
                        >
                          {listening ? <MicOff size={30} /> : <Mic size={30} />}
                        </motion.button>
                        <p className="mt-3 text-xs text-muted-foreground">
                          {listening ? "Tap to stop recording" : "Tap microphone to answer"}
                        </p>
                      </div>
                    </>
                  ) : (
                    <div className="mt-5 space-y-3">
                      <textarea
                        value={textAnswer}
                        onChange={(event) => {
                          setTextAnswer(event.target.value);
                          saveCurrentAnswer(event.target.value);
                        }}
                        rows={6}
                        placeholder="Write your answer here..."
                        className="w-full resize-y rounded-xl border bg-background p-4 text-sm leading-6 outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/10"
                      />
                      <div className="flex justify-end text-xs text-muted-foreground">
                        {textAnswer.trim()
                          ? textAnswer.trim().split(/\s+/).length
                          : 0}{" "}
                        words
                      </div>
                    </div>
                  )}

                  {speechError && (
                    <p className="mt-4 flex items-start gap-2 text-xs text-destructive">
                      <AlertCircle size={15} className="mt-0.5 shrink-0" />
                      {speechError}
                    </p>
                  )}
                </div>

                {/* NAVIGATION */}
                <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={previousQuestion}
                    disabled={questionIndex === 0}
                    className="rounded-xl"
                  >
                    Previous
                  </Button>

                  <Button
                    type="button"
                    onClick={nextQuestion}
                    className="flex-1 gap-2 rounded-xl"
                  >
                    {questionIndex === totalQuestions - 1
                      ? "Finish Interview"
                      : "Save & Next Question"}
                    <ArrowRight size={16} />
                  </Button>

                  <Button
                    type="button"
                    variant="outline"
                    onClick={finishInterview}
                    className="gap-2 rounded-xl"
                  >
                    <Square size={15} />
                    End
                  </Button>
                </div>

                <p className="mt-4 text-center text-xs text-muted-foreground">
                  Your answers are kept during this session and shown in your final review.
                </p>
              </div>
            </div>
          </Card>
        </motion.div>
      )}
    </div>
  );
}

// ======================================================
// RESULT CARD
// ======================================================

function ResultCard({ title, value, icon }) {
  return (
    <div className="rounded-2xl border bg-card p-5">
      <div className="flex items-center justify-between gap-2">
        <p className="text-sm text-muted-foreground">{title}</p>
        <span className="text-primary">{icon}</span>
      </div>
      <p className="mt-3 text-2xl font-extrabold text-primary">{value}</p>
    </div>
  );
}

export default MockInterviewPage;
