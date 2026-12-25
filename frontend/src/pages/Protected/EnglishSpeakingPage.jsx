
import React, { useCallback, useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import LiveAvatar from "@/components/liveAvatar/LiveAvatar";
import {
  Mic, MicOff, Volume2, VolumeX, MessageCircle, Sparkles,
  RotateCcw, Square, CheckCircle2, BookOpen, Languages,
  Brain, Lightbulb, ArrowLeft, ArrowRight, Clock3,
  Keyboard, AlertCircle, Headphones, Target, Trophy,
  X, Play, Pause, Save, ChevronRight
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const LIVE_AVATAR_ID = "dd73ea75-1218-4ef3-92ce-606d5f7fbc0a";

const topics = [
  {
    id: "daily",
    title: "Daily Conversation",
    description: "Practice natural everyday English.",
    icon: MessageCircle,
    level: "Beginner friendly",
  },
  {
    id: "professional",
    title: "Professional English",
    description: "Improve workplace communication.",
    icon: Brain,
    level: "Intermediate",
  },
  {
    id: "introduction",
    title: "Self Introduction",
    description: "Introduce yourself with confidence.",
    icon: Languages,
    level: "Beginner friendly",
  },
  {
    id: "technical",
    title: "Technical Discussion",
    description: "Discuss technical skills and projects.",
    icon: BookOpen,
    level: "Placement preparation",
  },
];

const conversations = {
  daily: [
    "How was your day today?",
    "What do you usually do in your free time?",
    "What is your favorite place to visit?",
    "What kind of movies do you enjoy watching?",
    "What are your goals for this year?",
  ],
  professional: [
    "Tell me about yourself and your professional goals.",
    "How do you manage your work when you have multiple deadlines?",
    "How do you communicate with a teammate when you disagree with their idea?",
    "What are your biggest strengths as a professional?",
    "Where do you see yourself professionally in the next three years?",
  ],
  introduction: [
    "Please introduce yourself.",
    "Tell me about your education.",
    "What are your strongest technical skills?",
    "Tell me about one project you are proud of.",
    "Why should a company hire you?",
  ],
  technical: [
    "Explain the MERN stack in simple words.",
    "What is the difference between state and props in React?",
    "How does Node.js handle asynchronous operations?",
    "Tell me about a technical problem you solved in one of your projects.",
    "How would you improve the performance of a web application?",
  ],
};

const topicHints = {
  daily: "Answer naturally as if you are talking to a friend. Try to speak for at least 30 seconds.",
  professional: "Use professional English. Structure your answer with a clear beginning, explanation and conclusion.",
  introduction: "Talk about your education, skills, projects, achievements and career goal.",
  technical: "Explain the concept clearly and give a practical example whenever possible.",
};

const STORAGE_KEY = "careerSakhaEnglishPractice";

const formatTime = (seconds) => {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
};

const countWords = (text) => {
  return text.trim() ? text.trim().split(/\s+/).length : 0;
};

function StatCard({ icon: Icon, label, value, description }) {
  return (
    <Card className="rounded-2xl">
      <CardContent className="p-5">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
            <Icon size={19} />
          </div>
          <div>
            <p className="text-xs text-muted-foreground">{label}</p>
            <p className="mt-1 text-2xl font-bold">{value}</p>
          </div>
        </div>
        {description && (
          <p className="mt-3 text-xs text-muted-foreground">{description}</p>
        )}
      </CardContent>
    </Card>
  );
}

export default function EnglishSpeakingPage() {
  const [selectedTopic, setSelectedTopic] = useState("daily");
  const [started, setStarted] = useState(false);
  const [showResult, setShowResult] = useState(false);
  const [questionIndex, setQuestionIndex] = useState(0);

  const [answers, setAnswers] = useState({});
  const [answerMode, setAnswerMode] = useState("voice");
  const [transcript, setTranscript] = useState("");
  const [listening, setListening] = useState(false);

  const [isSupported, setIsSupported] = useState(true);
  const [micError, setMicError] = useState("");
  const [muted, setMuted] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [coachSpeaking, setCoachSpeaking] = useState(false);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [confirmExit, setConfirmExit] = useState(false);

  const recognitionRef = useRef(null);
  const answersRef = useRef({});
  const finalTranscriptRef = useRef("");
  const timerRef = useRef(null);
  const sessionStartedRef = useRef(false);

  const currentQuestions = conversations[selectedTopic];
  const currentQuestion = currentQuestions[questionIndex];
  const totalQuestions = currentQuestions.length;
  const currentAnswer = answers[questionIndex] || "";
  const answeredCount = Object.values(answers).filter(
    (answer) => answer.trim().length > 0
  ).length;

  const progress = ((questionIndex + 1) / totalQuestions) * 100;

  const stopListening = useCallback(() => {
    try {
      recognitionRef.current?.stop();
    } catch {
      // Recognition may already be stopped.
    }
    setListening(false);
  }, []);

  const stopCoachSpeech = useCallback(() => {
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    setCoachSpeaking(false);
  }, []);

  const speakQuestion = useCallback((question) => {
    if (muted || !("speechSynthesis" in window)) return;

    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(question);
    utterance.lang = "en-US";
    utterance.rate = 0.9;
    utterance.pitch = 1;

    utterance.onstart = () => setCoachSpeaking(true);
    utterance.onend = () => setCoachSpeaking(false);
    utterance.onerror = () => setCoachSpeaking(false);

    window.speechSynthesis.speak(utterance);
  }, [muted]);

  useEffect(() => {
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

    recognition.onstart = () => {
      setListening(true);
      setMicError("");
    };

    recognition.onresult = (event) => {
      let interim = "";
      let finalText = finalTranscriptRef.current;

      for (let i = event.resultIndex; i < event.results.length; i++) {
        const result = event.results[i];
        const text = result[0]?.transcript || "";

        if (result.isFinal) {
          finalText += `${text} `;
        } else {
          interim += text;
        }
      }

      finalTranscriptRef.current = finalText;
      setTranscript(`${finalText}${interim}`.trim());
    };

    recognition.onerror = (event) => {
      setListening(false);

      const messages = {
        "not-allowed": "Microphone permission denied. Please allow microphone access in your browser.",
        "no-speech": "No speech detected. Please try speaking again.",
        "audio-capture": "No microphone was detected. Check your microphone connection.",
        network: "Speech recognition network error. Please check your internet connection.",
        aborted: "Microphone session stopped.",
      };

      setMicError(messages[event.error] || "Microphone error. Please try again.");
    };

    recognition.onend = () => {
      setListening(false);
    };

    recognitionRef.current = recognition;

    return () => {
      try {
        recognition.stop();
      } catch {
        // Ignore cleanup errors.
      }
      window.speechSynthesis?.cancel();
    };
  }, []);

  useEffect(() => {
    if (!started) return;

    timerRef.current = window.setInterval(() => {
      setElapsedSeconds((previous) => previous + 1);
    }, 1000);

    return () => window.clearInterval(timerRef.current);
  }, [started]);

  useEffect(() => {
    if (started && currentQuestion && !muted) {
      const timeout = window.setTimeout(() => {
        speakQuestion(currentQuestion);
      }, 350);

      return () => window.clearTimeout(timeout);
    }
  }, [started, questionIndex, selectedTopic, muted, currentQuestion, speakQuestion]);

  useEffect(() => {
    answersRef.current = answers;
  }, [answers]);

  const saveCurrentAnswer = useCallback((value = transcript) => {
    setAnswers((previous) => {
      const updated = {
        ...previous,
        [questionIndex]: value,
      };
      answersRef.current = updated;
      return updated;
    });
  }, [questionIndex, transcript]);

  const startSession = () => {
    stopListening();
    stopCoachSpeech();

    setAnswers({});
    answersRef.current = {};
    setTranscript("");
    finalTranscriptRef.current = "";
    setQuestionIndex(0);
    setElapsedSeconds(0);
    setShowHint(false);
    setMicError("");
    setShowResult(false);
    setConfirmExit(false);
    sessionStartedRef.current = true;
    setStarted(true);
  };

  const toggleListening = () => {
    if (!isSupported) {
      setMicError("Speech recognition is not supported. Please use Google Chrome or Microsoft Edge.");
      return;
    }

    if (listening) {
      stopListening();
      saveCurrentAnswer(transcript);
      return;
    }

    if (answerMode !== "voice") {
      setAnswerMode("voice");
    }

    setMicError("");
    finalTranscriptRef.current = currentAnswer;
    setTranscript(currentAnswer);

    try {
      recognitionRef.current?.start();
    } catch {
      setMicError("Microphone could not start. Please try again.");
    }
  };

  const handleTextChange = (value) => {
    setTranscript(value);
    saveCurrentAnswer(value);
  };

  const goToQuestion = (nextIndex) => {
    if (nextIndex < 0 || nextIndex >= totalQuestions) return;

    stopListening();
    stopCoachSpeech();
    saveCurrentAnswer(transcript);

    const nextAnswer = answersRef.current[nextIndex] || "";
    setTranscript(nextAnswer);
    finalTranscriptRef.current = nextAnswer;
    setQuestionIndex(nextIndex);
    setShowHint(false);
    setMicError("");
  };

  const finishSession = () => {
    stopListening();
    stopCoachSpeech();
    saveCurrentAnswer(transcript);
    window.clearInterval(timerRef.current);

    setStarted(false);
    setShowResult(true);
    setConfirmExit(false);
    sessionStartedRef.current = false;

    const finalAnswers = {
      ...answersRef.current,
      [questionIndex]: transcript,
    };

    const history = JSON.parse(
      localStorage.getItem(STORAGE_KEY) || "[]"
    );

    history.unshift({
      id: Date.now(),
      topic: selectedTopic,
      date: new Date().toISOString(),
      duration: elapsedSeconds,
      answered: Object.values(finalAnswers).filter(
        (answer) => answer.trim()
      ).length,
      total: totalQuestions,
      answers: finalAnswers,
    });

    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(history.slice(0, 20))
    );
  };

  const resetSession = () => {
    stopListening();
    stopCoachSpeech();
    window.clearInterval(timerRef.current);

    setStarted(false);
    setShowResult(false);
    setQuestionIndex(0);
    setAnswers({});
    answersRef.current = {};
    setTranscript("");
    finalTranscriptRef.current = "";
    setElapsedSeconds(0);
    setShowHint(false);
    setMicError("");
    setConfirmExit(false);
  };

  const changeTopic = (topicId) => {
    resetSession();
    setSelectedTopic(topicId);
  };

  const practiceAgain = () => {
    startSession();
  };

  const finalAnswers = {
    ...answers,
    [questionIndex]: transcript,
  };

  const finalAnsweredCount = Object.values(finalAnswers).filter(
    (answer) => answer.trim().length > 0
  ).length;

  const finalWordCount = Object.values(finalAnswers).reduce(
    (total, answer) => total + countWords(answer),
    0
  );

  if (showResult) {
    return (
      <div className="min-h-full">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mx-auto max-w-5xl space-y-6"
        >
          <Card className="overflow-hidden rounded-3xl">
            <div className="bg-primary p-8 text-primary-foreground sm:p-10">
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/15">
                  <Trophy size={25} />
                </div>
                <div>
                  <p className="text-sm opacity-80">CareerSakha English Practice</p>
                  <h1 className="text-3xl font-extrabold">Practice Complete!</h1>
                </div>
              </div>

              <p className="mt-4 max-w-2xl text-sm leading-6 opacity-85">
                Great effort! Your practice summary is ready. Review your
                responses and continue improving your communication skills.
              </p>
            </div>

            <CardContent className="space-y-7 p-6 sm:p-9">
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <StatCard
                  icon={CheckCircle2}
                  label="Questions answered"
                  value={`${finalAnsweredCount}/${totalQuestions}`}
                  description="Based on your saved responses"
                />
                <StatCard
                  icon={MessageCircle}
                  label="Words spoken or written"
                  value={finalWordCount}
                  description="Estimated from your responses"
                />
                <StatCard
                  icon={Clock3}
                  label="Practice duration"
                  value={formatTime(elapsedSeconds)}
                  description="Time spent in this session"
                />
                <StatCard
                  icon={Target}
                  label="Completion"
                  value={`${Math.round((finalAnsweredCount / totalQuestions) * 100)}%`}
                  description="Questions with an answer"
                />
              </div>

              <div className="rounded-2xl border bg-muted/30 p-6">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <Sparkles size={21} />
                  </div>
                  <div>
                    <h2 className="font-bold">Your practice summary</h2>
                    <p className="text-sm text-muted-foreground">
                      {topics.find((topic) => topic.id === selectedTopic)?.title}
                    </p>
                  </div>
                </div>

                <p className="mt-4 text-sm leading-6 text-muted-foreground">
                  You completed {finalAnsweredCount} out of {totalQuestions} questions.
                  You can review your answers below and repeat the session to
                  improve your responses.
                </p>

                <p className="mt-3 text-xs text-muted-foreground">
                  Note: These are practice statistics, not an AI assessment
                  of pronunciation, grammar or fluency.
                </p>
              </div>

              <div>
                <h2 className="mb-4 text-lg font-bold">Review your answers</h2>
                <div className="space-y-3">
                  {currentQuestions.map((question, index) => (
                    <div key={index} className="rounded-2xl border p-4">
                      <div className="flex items-start gap-3">
                        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-xs font-bold text-primary">
                          {index + 1}
                        </span>
                        <div className="min-w-0 flex-1">
                          <p className="text-sm font-semibold">{question}</p>
                          <p className="mt-2 whitespace-pre-wrap text-sm leading-6 text-muted-foreground">
                            {finalAnswers[index]?.trim() || "No answer recorded."}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap gap-3">
                <Button onClick={practiceAgain} className="gap-2 rounded-xl">
                  <RotateCcw size={17} />
                  Practice Again
                </Button>
                <Button variant="outline" onClick={resetSession} className="rounded-xl">
                  Choose Another Topic
                </Button>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-full space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
            <Languages size={22} />
          </div>
          <div>
            <h1 className="text-2xl font-bold">English Speaking</h1>
            <p className="text-sm text-muted-foreground">
              Build confidence through English conversation practice.
            </p>
          </div>
        </div>

        {started && (
          <div className="flex flex-wrap items-center gap-3">
            <span className="flex items-center gap-2 rounded-full border px-3 py-2 text-xs font-medium">
              <span className="h-2 w-2 animate-pulse rounded-full bg-green-500" />
              Practice in progress
            </span>
            <span className="flex items-center gap-2 rounded-full border px-3 py-2 text-xs">
              <Clock3 size={14} />
              {formatTime(elapsedSeconds)}
            </span>
          </div>
        )}
      </div>

      {!started && (
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          className="mx-auto max-w-6xl space-y-7"
        >
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-3 py-1.5 text-xs font-medium text-primary">
              <Sparkles size={14} />
              CareerSakha Speaking Studio
            </span>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">
              Speak English with confidence.
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-muted-foreground">
              Practice everyday conversations, professional communication,
              self-introduction and technical interview questions.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {topics.map((topic) => {
              const Icon = topic.icon;
              const active = selectedTopic === topic.id;

              return (
                <button
                  key={topic.id}
                  type="button"
                  onClick={() => setSelectedTopic(topic.id)}
                  className={`rounded-2xl border p-5 text-left transition-all ${
                    active
                      ? "border-primary bg-primary/5 shadow-md ring-1 ring-primary"
                      : "bg-card hover:border-primary/40 hover:shadow-sm"
                  }`}
                >
                  <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${
                    active ? "bg-primary text-primary-foreground" : "bg-primary/10 text-primary"
                  }`}>
                    <Icon size={21} />
                  </div>
                  <h3 className="mt-4 font-bold">{topic.title}</h3>
                  <p className="mt-2 text-xs leading-5 text-muted-foreground">
                    {topic.description}
                  </p>
                  <span className="mt-4 inline-block rounded-full bg-muted px-2.5 py-1 text-[10px] font-medium text-muted-foreground">
                    {topic.level}
                  </span>
                </button>
              );
            })}
          </div>

          <Card className="overflow-hidden rounded-3xl shadow-sm">
            <div className="grid lg:grid-cols-[1fr_0.8fr]">
              <div className="p-7 sm:p-10">
                <p className="text-sm font-semibold text-primary">Your selected practice</p>
                <h3 className="mt-2 text-2xl font-extrabold">
                  {topics.find((topic) => topic.id === selectedTopic)?.title}
                </h3>
                <p className="mt-3 text-sm leading-6 text-muted-foreground">
                  {topicHints[selectedTopic]}
                </p>

                <div className="mt-6 space-y-3">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <CheckCircle2 size={16} className="text-green-500" />
                    5 guided conversation questions
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <CheckCircle2 size={16} className="text-green-500" />
                    Voice and text answer modes
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <CheckCircle2 size={16} className="text-green-500" />
                    Answer review and session summary
                  </div>
                </div>

                <Button onClick={startSession} size="lg" className="mt-7 h-12 gap-2 rounded-xl px-7">
                  <Play size={17} />
                  Start Speaking Practice
                </Button>

                {!isSupported && (
                  <p className="mt-3 flex items-center gap-2 text-xs text-amber-600">
                    <AlertCircle size={15} />
                    Voice recognition is unavailable in this browser. You can still use text mode.
                  </p>
                )}
              </div>

              <div className="relative flex min-h-[300px] items-center justify-center overflow-hidden bg-muted/40 p-6">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,hsl(var(--primary)/0.12),transparent_65%)]" />
                <div className="relative z-10 w-full">
                  <LiveAvatar avatarId={LIVE_AVATAR_ID} title="CareerSakha English Coach" />
                </div>
              </div>
            </div>
          </Card>
        </motion.div>
      )}

      {started && (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="mx-auto max-w-6xl space-y-5"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <span className="rounded-full border border-primary/20 bg-primary/5 px-3 py-1.5 text-xs font-medium text-primary">
                {topics.find((topic) => topic.id === selectedTopic)?.title}
              </span>
              <p className="mt-2 text-xs text-muted-foreground">
                {answeredCount} of {totalQuestions} answers saved
              </p>
            </div>
            <span className="text-sm font-medium text-muted-foreground">
              Question {questionIndex + 1} of {totalQuestions}
            </span>
          </div>

          <div className="h-2 overflow-hidden rounded-full bg-muted">
            <motion.div
              animate={{ width: `${progress}%` }}
              className="h-full rounded-full bg-primary"
            />
          </div>

          <Card className="overflow-hidden rounded-3xl shadow-sm">
            <div className="grid lg:grid-cols-[0.75fr_1.25fr]">
              <div className="relative flex min-h-[400px] items-center justify-center overflow-hidden bg-muted/40 p-6">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,hsl(var(--primary)/0.12),transparent_65%)]" />
                <div className="relative z-10 w-full">
                  <LiveAvatar avatarId={LIVE_AVATAR_ID} title="CareerSakha English Coach" />
                </div>
                <div className="absolute bottom-5 left-1/2 z-20 flex -translate-x-1/2 items-center gap-2 rounded-full border bg-background/90 px-4 py-2 text-xs shadow-sm">
                  {listening ? (
                    <>
                      <span className="h-2 w-2 animate-pulse rounded-full bg-red-500" />
                      Listening to you
                    </>
                  ) : coachSpeaking ? (
                    <>
                      <Volume2 size={14} className="text-primary" />
                      Coach is speaking
                    </>
                  ) : (
                    <>
                      <Headphones size={14} className="text-primary" />
                      Ready to practice
                    </>
                  )}
                </div>
              </div>

              <div className="p-6 sm:p-9">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase tracking-wider text-primary">
                    Your English Coach
                  </span>
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      title="Replay question"
                      onClick={() => speakQuestion(currentQuestion)}
                      className="rounded-lg p-2 text-muted-foreground hover:bg-muted"
                    >
                      <Volume2 size={18} />
                    </button>
                    <button
                      type="button"
                      title={muted ? "Enable voice" : "Mute voice"}
                      onClick={() => {
                        setMuted((previous) => !previous);
                        stopCoachSpeech();
                      }}
                      className="rounded-lg p-2 text-muted-foreground hover:bg-muted"
                    >
                      {muted ? <VolumeX size={18} /> : <Volume2 size={18} />}
                    </button>
                  </div>
                </div>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={`${selectedTopic}-${questionIndex}`}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    className="mt-5 rounded-2xl border bg-primary/5 p-5"
                  >
                    <p className="text-xs font-semibold text-primary">
                      QUESTION {questionIndex + 1}
                    </p>
                    <h2 className="mt-3 text-xl font-bold leading-relaxed">
                      {currentQuestion}
                    </h2>
                  </motion.div>
                </AnimatePresence>

                <div className="mt-4">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setShowHint((previous) => !previous)}
                    className="gap-2 rounded-xl"
                  >
                    <Lightbulb size={16} />
                    {showHint ? "Hide speaking tip" : "Need a hint?"}
                  </Button>

                  {showHint && (
                    <div className="mt-3 rounded-xl border border-primary/20 bg-primary/5 p-4">
                      <p className="text-xs font-semibold text-primary">Speaking tip</p>
                      <p className="mt-2 text-sm leading-6 text-muted-foreground">
                        {topicHints[selectedTopic]}
                      </p>
                    </div>
                  )}
                </div>

                <div className="mt-6 rounded-2xl border bg-muted/30 p-5">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <p className="text-sm font-semibold">Your response</p>
                      <p className="mt-1 text-xs text-muted-foreground">
                        Choose how you want to answer.
                      </p>
                    </div>
                    {listening && (
                      <span className="flex items-center gap-2 rounded-full bg-red-500/10 px-3 py-1 text-xs font-medium text-red-500">
                        <span className="h-2 w-2 animate-pulse rounded-full bg-red-500" />
                        Listening
                      </span>
                    )}
                  </div>

                  <div className="mt-4 flex gap-2">
                    <Button
                      size="sm"
                      variant={answerMode === "voice" ? "default" : "outline"}
                      onClick={() => {
                        stopListening();
                        saveCurrentAnswer(transcript);
                        setAnswerMode("voice");
                      }}
                      className="gap-2 rounded-lg"
                    >
                      <Mic size={15} />
                      Voice
                    </Button>
                    <Button
                      size="sm"
                      variant={answerMode === "text" ? "default" : "outline"}
                      onClick={() => {
                        stopListening();
                        saveCurrentAnswer(transcript);
                        setAnswerMode("text");
                      }}
                      className="gap-2 rounded-lg"
                    >
                      <Keyboard size={15} />
                      Type answer
                    </Button>
                  </div>

                  {answerMode === "voice" ? (
                    <>
                      <div className="mt-4 min-h-[125px] whitespace-pre-wrap rounded-xl border bg-background p-4 text-sm leading-6">
                        {transcript || (
                          <span className="text-muted-foreground">
                            Your spoken English will appear here...
                          </span>
                        )}
                      </div>

                      <div className="mt-5 flex flex-col items-center">
                        <motion.button
                          type="button"
                          onClick={toggleListening}
                          whileTap={{ scale: 0.94 }}
                          animate={listening ? { scale: [1, 1.06, 1] } : {}}
                          transition={{ duration: 1, repeat: listening ? Infinity : 0 }}
                          className={`flex h-16 w-16 items-center justify-center rounded-full shadow-lg ${
                            listening
                              ? "bg-destructive text-destructive-foreground"
                              : "bg-primary text-primary-foreground"
                          }`}
                        >
                          {listening ? <MicOff size={26} /> : <Mic size={26} />}
                        </motion.button>
                        <p className="mt-3 text-xs text-muted-foreground">
                          {listening ? "Tap to stop recording" : "Tap microphone to speak"}
                        </p>
                      </div>
                    </>
                  ) : (
                    <textarea
                      value={transcript}
                      onChange={(event) => handleTextChange(event.target.value)}
                      placeholder="Type your English answer here..."
                      rows={5}
                      className="mt-4 w-full resize-y rounded-xl border bg-background p-4 text-sm leading-6 outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/15"
                    />
                  )}

                  {micError && (
                    <div className="mt-4 flex items-start gap-2 rounded-xl border border-destructive/20 bg-destructive/5 p-3 text-xs leading-5 text-destructive">
                      <AlertCircle size={16} className="mt-0.5 shrink-0" />
                      {micError}
                    </div>
                  )}

                  <div className="mt-3 flex items-center justify-between text-xs text-muted-foreground">
                    <span>{countWords(transcript)} words</span>
                    <span>{transcript.length} characters</span>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
                  <Button
                    variant="outline"
                    onClick={() => goToQuestion(questionIndex - 1)}
                    disabled={questionIndex === 0}
                    className="gap-2 rounded-xl"
                  >
                    <ArrowLeft size={16} />
                    Previous
                  </Button>

                  <div className="flex flex-wrap gap-2">
                    <Button
                      variant="outline"
                      onClick={() => setConfirmExit(true)}
                      className="gap-2 rounded-xl"
                    >
                      <Square size={15} />
                      End session
                    </Button>

                    <Button
                      onClick={() => {
                        if (questionIndex === totalQuestions - 1) {
                          finishSession();
                        } else {
                          goToQuestion(questionIndex + 1);
                        }
                      }}
                      className="gap-2 rounded-xl"
                    >
                      {questionIndex === totalQuestions - 1 ? "Finish practice" : "Next question"}
                      <ArrowRight size={16} />
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </Card>

          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border bg-card p-4">
            <div>
              <p className="text-sm font-semibold">Question navigator</p>
              <p className="text-xs text-muted-foreground">Select a question to review or edit your answer.</p>
            </div>
            <div className="flex flex-wrap gap-2">
              {currentQuestions.map((_, index) => (
                <button
                  key={index}
                  type="button"
                  onClick={() => goToQuestion(index)}
                  className={`flex h-9 w-9 items-center justify-center rounded-lg border text-xs font-semibold transition ${
                    questionIndex === index
                      ? "border-primary bg-primary text-primary-foreground"
                      : answers[index]?.trim()
                      ? "border-green-500/40 bg-green-500/10 text-green-600"
                      : "hover:border-primary/40"
                  }`}
                  title={`Question ${index + 1}`}
                >
                  {index + 1}
                </button>
              ))}
            </div>
          </div>
        </motion.div>
      )}

      <AnimatePresence>
        {confirmExit && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full max-w-md rounded-2xl border bg-background p-6 shadow-2xl"
            >
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-bold">End this practice?</h3>
                <button
                  type="button"
                  onClick={() => setConfirmExit(false)}
                  className="rounded-lg p-2 hover:bg-muted"
                >
                  <X size={18} />
                </button>
              </div>
              <p className="mt-3 text-sm leading-6 text-muted-foreground">
                Your current answer will be saved and you will see your practice summary.
              </p>
              <div className="mt-6 flex justify-end gap-2">
                <Button variant="outline" onClick={() => setConfirmExit(false)}>
                  Continue practice
                </Button>
                <Button onClick={finishSession}>
                  End practice
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
