
import React, { useEffect, useMemo, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  CheckCircle2,
  CircleAlert,
  Clock3,
  Eye,
  FileQuestion,
  Plus,
  Save,
  Trash2,
  RotateCcw,
  X,
  Pencil,
  ListChecks,
  Target,
  Sparkles,
} from "lucide-react";

const DRAFT_KEY = "careerSakhaQuizDrafts";

const createQuestion = () => ({
  id: `question-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
  question: "",
  options: ["", "", "", ""],
  correctAnswer: 0,
  explanation: "",
  marks: 1,
});

const initialQuiz = {
  title: "",
  description: "",
  category: "",
  difficulty: "medium",
  duration: "30",
};

const getStoredDrafts = () => {
  try {
    const data = JSON.parse(localStorage.getItem(DRAFT_KEY) || "[]");
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
};

const normalizeQuestion = (question = {}) => ({
  id:
    question.id ||
    `question-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
  question: question.question || "",
  options: Array.isArray(question.options)
    ? [
        question.options[0] || "",
        question.options[1] || "",
        question.options[2] || "",
        question.options[3] || "",
      ]
    : ["", "", "", ""],
  correctAnswer: Number(question.correctAnswer ?? 0),
  explanation: question.explanation || "",
  marks: Number(question.marks) || 1,
});

export default function AdminAddQuizPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const editId = searchParams.get("edit");

  const [quiz, setQuiz] = useState(initialQuiz);
  const [questions, setQuestions] = useState([createQuestion()]);
  const [activeQuestion, setActiveQuestion] = useState(0);

  const [showPreview, setShowPreview] = useState(false);
  const [showResetConfirm, setShowResetConfirm] = useState(false);
  const [errors, setErrors] = useState({});
  const [notice, setNotice] = useState("");
  const [loading, setLoading] = useState(Boolean(editId));
  const [existingQuiz, setExistingQuiz] = useState(null);

  const isEditing = Boolean(editId);

  useEffect(() => {
    if (!editId) {
      setLoading(false);
      return;
    }

    const drafts = getStoredDrafts();
    const found = drafts.find((item) => String(item.id) === String(editId));

    if (!found) {
      setNotice("Requested Quiz Draft nahi mila. Aap naya Quiz bana sakte hain.");
      setLoading(false);
      return;
    }

    setExistingQuiz(found);

    setQuiz({
      title: found.title || "",
      description: found.description || "",
      category:
        typeof found.category === "object"
          ? found.category?._id || found.category?.name || ""
          : found.category || "",
      difficulty: found.difficulty || "medium",
      duration: String(found.duration || 30),
    });

    setQuestions(
      Array.isArray(found.questions) && found.questions.length
        ? found.questions.map(normalizeQuestion)
        : [createQuestion()]
    );

    setActiveQuestion(0);
    setLoading(false);
  }, [editId]);

  const totalMarks = useMemo(
    () => questions.reduce((total, question) => total + Number(question.marks || 0), 0),
    [questions]
  );

  const completedQuestions = useMemo(
    () =>
      questions.filter(
        (question) =>
          question.question.trim() &&
          question.options.every((option) => option.trim()) &&
          question.options.filter((option) => option.trim()).length === 4
      ).length,
    [questions]
  );

  const completion = questions.length
    ? Math.round((completedQuestions / questions.length) * 100)
    : 0;

  const updateQuizField = (field, value) => {
    setQuiz((previous) => ({ ...previous, [field]: value }));
    setErrors((previous) => ({ ...previous, [field]: "" }));
  };

  const updateQuestion = (field, value) => {
    setQuestions((previous) =>
      previous.map((question, index) =>
        index === activeQuestion
          ? { ...question, [field]: value }
          : question
      )
    );

    setErrors((previous) => ({
      ...previous,
      [`question-${activeQuestion}-${field}`]: "",
    }));
  };

  const updateOption = (optionIndex, value) => {
    setQuestions((previous) =>
      previous.map((question, index) =>
        index === activeQuestion
          ? {
              ...question,
              options: question.options.map((option, i) =>
                i === optionIndex ? value : option
              ),
            }
          : question
      )
    );
  };

  const addQuestion = () => {
    const newQuestion = createQuestion();
    setQuestions((previous) => [...previous, newQuestion]);
    setActiveQuestion(questions.length);
    setErrors({});
  };

  const removeQuestion = (index) => {
    if (questions.length === 1) {
      setNotice("Quiz mein kam se kam ek question hona zaroori hai.");
      return;
    }

    const updated = questions.filter((_, i) => i !== index);
    setQuestions(updated);
    setActiveQuestion(Math.max(0, Math.min(index, updated.length - 1)));
  };

  const buildQuizData = () => ({
    ...(existingQuiz || {}),
    id: existingQuiz?.id || `quiz-${Date.now()}`,
    title: quiz.title.trim(),
    description: quiz.description.trim(),
    category: quiz.category,
    difficulty: quiz.difficulty,
    duration: Number(quiz.duration),
    totalMarks,
    questions: questions.map((question) => ({
      id: question.id,
      question: question.question.trim(),
      options: question.options.map((option) => option.trim()),
      correctAnswer: Number(question.correctAnswer),
      explanation: question.explanation.trim(),
      marks: Number(question.marks),
    })),
    status: existingQuiz?.status || "draft",
    createdAt: existingQuiz?.createdAt || new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  });

  const validateQuiz = () => {
    const newErrors = {};

    if (!quiz.title.trim()) newErrors.title = "Quiz title required hai.";
    if (!quiz.description.trim())
      newErrors.description = "Description required hai.";
    if (!quiz.category) newErrors.category = "Category select karein.";

    if (!quiz.duration || Number(quiz.duration) <= 0) {
      newErrors.duration = "Valid duration enter karein.";
    }

    questions.forEach((question, index) => {
      if (!question.question.trim()) {
        newErrors[`question-${index}-question`] = "Question likhna zaroori hai.";
      }

      if (question.options.some((option) => !option.trim())) {
        newErrors[`question-${index}-options`] =
          "Sabhi 4 options fill karein.";
      }

      const filledOptions = question.options
        .map((option) => option.trim().toLowerCase())
        .filter(Boolean);

      if (new Set(filledOptions).size !== filledOptions.length) {
        newErrors[`question-${index}-options`] =
          "Duplicate options allowed nahi hain.";
      }

      if (
        question.correctAnswer < 0 ||
        question.correctAnswer > 3 ||
        !question.options[question.correctAnswer]?.trim()
      ) {
        newErrors[`question-${index}-correctAnswer`] =
          "Correct answer select karein.";
      }

      if (Number(question.marks) <= 0) {
        newErrors[`question-${index}-marks`] =
          "Marks 0 se zyada hone chahiye.";
      }
    });

    setErrors(newErrors);

    if (Object.keys(newErrors).length) {
      setNotice("Please errors check karke dobara try karein.");
      return false;
    }

    return true;
  };

  const saveDraft = () => {
    if (!validateQuiz()) return;

    try {
      const drafts = getStoredDrafts();
      const quizData = buildQuizData();

      let updatedDrafts;

      if (isEditing) {
        const exists = drafts.some(
          (item) => String(item.id) === String(editId)
        );

        if (!exists) {
          setNotice("Original Quiz Draft nahi mila. Save nahi hua.");
          return;
        }

        updatedDrafts = drafts.map((item) =>
          String(item.id) === String(editId) ? quizData : item
        );
      } else {
        updatedDrafts = [quizData, ...drafts].slice(0, 20);
      }

      localStorage.setItem(DRAFT_KEY, JSON.stringify(updatedDrafts));

      setExistingQuiz(quizData);
      setNotice(isEditing ? "Quiz successfully updated!" : "Quiz Draft saved successfully!");

      if (!isEditing) {
        navigate("/dashboard/admin/quizzes");
      }
    } catch (error) {
      console.error("Quiz save error:", error);
      setNotice("Quiz save nahi hua. Browser storage check karein.");
    }
  };

  const handleSubmit = () => {
    if (!validateQuiz()) return;

    setNotice(
      "Quiz validation successful. Publishing abhi available nahi hai; backend integration pending hai."
    );
  };

  const resetQuiz = () => {
    setQuiz(initialQuiz);
    setQuestions([createQuestion()]);
    setActiveQuestion(0);
    setErrors({});
    setShowResetConfirm(false);
    setNotice("Quiz form reset ho gaya.");
  };

  const currentQuestion = questions[activeQuestion] || questions[0];

  if (loading) {
    return (
      <div className="min-h-screen grid place-items-center text-slate-500">
        Loading Quiz...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-6 md:px-8">
      <div className="mx-auto max-w-7xl space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <button
              onClick={() => navigate("/dashboard/admin/quizzes")}
              className="mb-3 inline-flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-indigo-600"
            >
              <ArrowLeft size={16} />
              Back to Quiz Management
            </button>

            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-indigo-100 p-3 text-indigo-600">
                <FileQuestion size={25} />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-slate-900 md:text-3xl">
                  {isEditing ? "Edit Quiz" : "Create New Quiz"}
                </h1>
                <p className="mt-1 text-sm text-slate-500">
                  Create and manage your CareerSakha practice assessments.
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setShowPreview(true)}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-100"
            >
              <Eye size={17} />
              Preview
            </button>

            <button
              onClick={saveDraft}
              className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-indigo-700"
            >
              <Save size={17} />
              {isEditing ? "Update Quiz" : "Save Draft"}
            </button>
          </div>
        </div>

        {notice && (
          <div className="flex items-start justify-between gap-3 rounded-xl border border-indigo-100 bg-indigo-50 px-4 py-3 text-sm text-indigo-800">
            <span>{notice}</span>
            <button onClick={() => setNotice("")} aria-label="Close message">
              <X size={17} />
            </button>
          </div>
        )}

        {isEditing && existingQuiz && (
          <div className="flex items-center gap-2 rounded-xl border border-amber-200 bg-amber-50 p-3 text-sm text-amber-800">
            <Pencil size={17} />
            Editing existing Quiz. Changes will update the same saved Quiz.
          </div>
        )}

        {isEditing && !existingQuiz && (
          <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800">
            Edit ID se Quiz nahi mila. Aap naya Quiz create kar sakte hain.
          </div>
        )}

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <div className="space-y-6 lg:col-span-2">
            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm md:p-6">
              <div className="mb-5 flex items-center gap-3">
                <BookOpen className="text-indigo-600" size={21} />
                <div>
                  <h2 className="font-bold text-slate-900">Quiz Information</h2>
                  <p className="text-xs text-slate-500">
                    Basic details of your assessment
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="mb-1.5 block text-sm font-semibold text-slate-700">
                    Quiz Title *
                  </label>
                  <input
                    value={quiz.title}
                    onChange={(e) => updateQuizField("title", e.target.value)}
                    placeholder="Example: JavaScript Fundamentals"
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                  />
                  {errors.title && (
                    <p className="mt-1 text-xs text-red-500">{errors.title}</p>
                  )}
                </div>

                <div>
                  <label className="mb-1.5 block text-sm font-semibold text-slate-700">
                    Description *
                  </label>
                  <textarea
                    rows={3}
                    value={quiz.description}
                    onChange={(e) =>
                      updateQuizField("description", e.target.value)
                    }
                    placeholder="Describe what students will learn or test..."
                    className="w-full resize-y rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                  />
                  {errors.description && (
                    <p className="mt-1 text-xs text-red-500">
                      {errors.description}
                    </p>
                  )}
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-sm font-semibold text-slate-700">
                      Category *
                    </label>
                    <select
                      value={quiz.category}
                      onChange={(e) =>
                        updateQuizField("category", e.target.value)
                      }
                      className="w-full rounded-xl border border-slate-200 bg-white px-3 py-3 text-sm outline-none focus:border-indigo-500"
                    >
                      <option value="">Select category</option>
                      <option value="Programming">Programming</option>
                      <option value="Data Structures">Data Structures</option>
                      <option value="Aptitude">Aptitude</option>
                      <option value="Reasoning">Reasoning</option>
                      <option value="Database">Database / SQL</option>
                      <option value="Web Development">Web Development</option>
                      <option value="Computer Science">Computer Science</option>
                      <option value="English">English Communication</option>
                      <option value="Company Preparation">Company Preparation</option>
                    </select>
                    {errors.category && (
                      <p className="mt-1 text-xs text-red-500">
                        {errors.category}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="mb-1.5 block text-sm font-semibold text-slate-700">
                      Difficulty
                    </label>
                    <select
                      value={quiz.difficulty}
                      onChange={(e) =>
                        updateQuizField("difficulty", e.target.value)
                      }
                      className="w-full rounded-xl border border-slate-200 bg-white px-3 py-3 text-sm outline-none focus:border-indigo-500"
                    >
                      <option value="easy">Easy</option>
                      <option value="medium">Medium</option>
                      <option value="hard">Hard</option>
                    </select>
                  </div>

                  <div>
                    <label className="mb-1.5 block text-sm font-semibold text-slate-700">
                      Duration (minutes) *
                    </label>
                    <input
                      type="number"
                      min="1"
                      value={quiz.duration}
                      onChange={(e) =>
                        updateQuizField("duration", e.target.value)
                      }
                      className="w-full rounded-xl border border-slate-200 px-3 py-3 text-sm outline-none focus:border-indigo-500"
                    />
                    {errors.duration && (
                      <p className="mt-1 text-xs text-red-500">
                        {errors.duration}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </section>

            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm md:p-6">
              <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <ListChecks className="text-indigo-600" size={21} />
                  <div>
                    <h2 className="font-bold text-slate-900">
                      Questions Builder
                    </h2>
                    <p className="text-xs text-slate-500">
                      Add MCQs and select the correct answer
                    </p>
                  </div>
                </div>

                <button
                  onClick={addQuestion}
                  className="inline-flex items-center gap-2 rounded-xl bg-indigo-50 px-4 py-2.5 text-sm font-semibold text-indigo-700 hover:bg-indigo-100"
                >
                  <Plus size={17} />
                  Add Question
                </button>
              </div>

              <div className="mb-5 flex flex-wrap gap-2">
                {questions.map((question, index) => (
                  <button
                    key={question.id}
                    onClick={() => setActiveQuestion(index)}
                    className={`flex h-10 w-10 items-center justify-center rounded-xl text-sm font-bold ${
                      activeQuestion === index
                        ? "bg-indigo-600 text-white"
                        : question.question.trim()
                          ? "bg-emerald-50 text-emerald-700"
                          : "bg-slate-100 text-slate-600"
                    }`}
                  >
                    {index + 1}
                  </button>
                ))}
              </div>

              {currentQuestion && (
                <div className="space-y-5">
                  <div className="flex items-center justify-between">
                    <h3 className="font-semibold text-slate-800">
                      Question {activeQuestion + 1}
                    </h3>

                    <button
                      onClick={() => removeQuestion(activeQuestion)}
                      className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold text-red-600 hover:bg-red-50"
                    >
                      <Trash2 size={15} />
                      Remove
                    </button>
                  </div>

                  <div>
                    <label className="mb-1.5 block text-sm font-semibold text-slate-700">
                      Question *
                    </label>
                    <textarea
                      rows={3}
                      value={currentQuestion.question}
                      onChange={(e) =>
                        updateQuestion("question", e.target.value)
                      }
                      placeholder="Enter your question..."
                      className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-indigo-500"
                    />
                    {errors[`question-${activeQuestion}-question`] && (
                      <p className="mt-1 text-xs text-red-500">
                        {errors[`question-${activeQuestion}-question`]}
                      </p>
                    )}
                  </div>

                  <div>
                    <div className="mb-3 flex items-center justify-between">
                      <label className="text-sm font-semibold text-slate-700">
                        Answer Options *
                      </label>
                      <span className="text-xs text-slate-400">
                        Select correct option
                      </span>
                    </div>

                    <div className="space-y-3">
                      {currentQuestion.options.map((option, index) => (
                        <div
                          key={index}
                          className={`flex items-center gap-3 rounded-xl border p-3 ${
                            currentQuestion.correctAnswer === index
                              ? "border-emerald-300 bg-emerald-50"
                              : "border-slate-200"
                          }`}
                        >
                          <button
                            onClick={() =>
                              updateQuestion("correctAnswer", index)
                            }
                            className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border text-xs font-bold ${
                              currentQuestion.correctAnswer === index
                                ? "border-emerald-600 bg-emerald-600 text-white"
                                : "border-slate-300 text-slate-500"
                            }`}
                            title="Mark as correct answer"
                          >
                            {currentQuestion.correctAnswer === index ? (
                              <Check size={15} />
                            ) : (
                              String.fromCharCode(65 + index)
                            )}
                          </button>

                          <input
                            value={option}
                            onChange={(e) =>
                              updateOption(index, e.target.value)
                            }
                            placeholder={`Option ${String.fromCharCode(65 + index)}`}
                            className="min-w-0 flex-1 bg-transparent text-sm outline-none"
                          />

                          {currentQuestion.correctAnswer === index && (
                            <span className="text-xs font-semibold text-emerald-700">
                              Correct
                            </span>
                          )}
                        </div>
                      ))}
                    </div>

                    {errors[`question-${activeQuestion}-options`] && (
                      <p className="mt-2 text-xs text-red-500">
                        {errors[`question-${activeQuestion}-options`]}
                      </p>
                    )}
                  </div>

                  {errors[`question-${activeQuestion}-correctAnswer`] && (
                    <p className="text-xs text-red-500">
                      {errors[`question-${activeQuestion}-correctAnswer`]}
                    </p>
                  )}

                  <div>
                    <label className="mb-1.5 block text-sm font-semibold text-slate-700">
                      Explanation (optional)
                    </label>
                    <textarea
                      rows={2}
                      value={currentQuestion.explanation}
                      onChange={(e) =>
                        updateQuestion("explanation", e.target.value)
                      }
                      placeholder="Explain why this answer is correct..."
                      className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-indigo-500"
                    />
                  </div>

                  <div className="max-w-xs">
                    <label className="mb-1.5 block text-sm font-semibold text-slate-700">
                      Marks
                    </label>
                    <input
                      type="number"
                      min="1"
                      value={currentQuestion.marks}
                      onChange={(e) =>
                        updateQuestion("marks", Number(e.target.value))
                      }
                      className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-indigo-500"
                    />
                    {errors[`question-${activeQuestion}-marks`] && (
                      <p className="mt-1 text-xs text-red-500">
                        {errors[`question-${activeQuestion}-marks`]}
                      </p>
                    )}
                  </div>

                  <div className="flex items-center justify-between border-t border-slate-100 pt-4">
                    <button
                      disabled={activeQuestion === 0}
                      onClick={() =>
                        setActiveQuestion((previous) => previous - 1)
                      }
                      className="inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold text-slate-600 disabled:opacity-30"
                    >
                      <ArrowLeft size={16} />
                      Previous
                    </button>

                    <span className="text-xs text-slate-400">
                      {activeQuestion + 1} of {questions.length}
                    </span>

                    <button
                      disabled={activeQuestion === questions.length - 1}
                      onClick={() =>
                        setActiveQuestion((previous) => previous + 1)
                      }
                      className="inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold text-indigo-600 disabled:opacity-30"
                    >
                      Next
                      <ArrowRight size={16} />
                    </button>
                  </div>
                </div>
              )}
            </section>
          </div>

          <aside className="space-y-5">
            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="mb-4 flex items-center gap-2">
                <Target className="text-indigo-600" size={20} />
                <h2 className="font-bold text-slate-900">Quiz Overview</h2>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-xl bg-indigo-50 p-4">
                  <FileQuestion className="mb-2 text-indigo-600" size={20} />
                  <p className="text-2xl font-bold text-slate-900">
                    {questions.length}
                  </p>
                  <p className="text-xs text-slate-500">Questions</p>
                </div>

                <div className="rounded-xl bg-emerald-50 p-4">
                  <CheckCircle2 className="mb-2 text-emerald-600" size={20} />
                  <p className="text-2xl font-bold text-slate-900">
                    {totalMarks}
                  </p>
                  <p className="text-xs text-slate-500">Total Marks</p>
                </div>

                <div className="rounded-xl bg-amber-50 p-4">
                  <Clock3 className="mb-2 text-amber-600" size={20} />
                  <p className="text-2xl font-bold text-slate-900">
                    {quiz.duration || 0}
                  </p>
                  <p className="text-xs text-slate-500">Minutes</p>
                </div>

                <div className="rounded-xl bg-purple-50 p-4">
                  <Sparkles className="mb-2 text-purple-600" size={20} />
                  <p className="text-2xl font-bold text-slate-900">
                    {completedQuestions}/{questions.length}
                  </p>
                  <p className="text-xs text-slate-500">Completed</p>
                </div>
              </div>

              <div className="mt-5">
                <div className="mb-2 flex justify-between text-xs">
                  <span className="font-semibold text-slate-600">
                    Question Completion
                  </span>
                  <span className="font-bold text-indigo-600">
                    {completion}%
                  </span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                  <div
                    className="h-full rounded-full bg-indigo-600 transition-all"
                    style={{ width: `${completion}%` }}
                  />
                </div>
              </div>
            </section>

            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <h2 className="mb-3 font-bold text-slate-900">Actions</h2>

              <div className="space-y-2">
                <button
                  onClick={saveDraft}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-3 text-sm font-semibold text-white hover:bg-indigo-700"
                >
                  <Save size={17} />
                  {isEditing ? "Update Quiz" : "Save as Draft"}
                </button>

                <button
                  onClick={() => setShowPreview(true)}
                  className="flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                >
                  <Eye size={17} />
                  Preview Quiz
                </button>

                <button
                  onClick={handleSubmit}
                  className="flex w-full items-center justify-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-700 hover:bg-emerald-100"
                >
                  <CheckCircle2 size={17} />
                  Validate Quiz
                </button>

                <button
                  onClick={() => setShowResetConfirm(true)}
                  className="flex w-full items-center justify-center gap-2 rounded-xl border border-red-100 px-4 py-3 text-sm font-semibold text-red-600 hover:bg-red-50"
                >
                  <RotateCcw size={16} />
                  Reset Form
                </button>
              </div>
            </section>

            <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-xs leading-5 text-amber-800">
              <div className="mb-1 flex items-center gap-2 font-bold">
                <CircleAlert size={16} />
                Important
              </div>
              Quiz abhi browser ke localStorage mein save hota hai. Publish,
              student visibility aur database storage ke liye backend
              integration zaroori hai.
            </div>
          </aside>
        </div>
      </div>

      {showPreview && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-3 md:p-6">
          <div className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl bg-white p-5 shadow-2xl md:p-7">
            <div className="mb-5 flex items-start justify-between gap-4">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-indigo-600">
                  Quiz Preview
                </span>
                <h2 className="mt-1 text-xl font-bold text-slate-900">
                  {quiz.title || "Untitled Quiz"}
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  {quiz.description || "No description added."}
                </p>
              </div>

              <button
                onClick={() => setShowPreview(false)}
                className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
              >
                <X size={20} />
              </button>
            </div>

            <div className="mb-5 flex flex-wrap gap-3 text-xs text-slate-500">
              <span className="rounded-lg bg-slate-100 px-3 py-2">
                {quiz.category || "No category"}
              </span>
              <span className="rounded-lg bg-slate-100 px-3 py-2">
                {quiz.difficulty}
              </span>
              <span className="rounded-lg bg-slate-100 px-3 py-2">
                {quiz.duration} minutes
              </span>
              <span className="rounded-lg bg-slate-100 px-3 py-2">
                {totalMarks} marks
              </span>
            </div>

            <div className="space-y-5">
              {questions.map((question, index) => (
                <div
                  key={question.id}
                  className="rounded-xl border border-slate-200 p-4"
                >
                  <div className="mb-3 flex justify-between gap-3">
                    <h3 className="font-semibold text-slate-900">
                      {index + 1}. {question.question || "Question not entered"}
                    </h3>
                    <span className="shrink-0 text-xs text-slate-500">
                      {question.marks} marks
                    </span>
                  </div>

                  <div className="space-y-2">
                    {question.options.map((option, optionIndex) => (
                      <div
                        key={optionIndex}
                        className={`rounded-lg border px-3 py-2 text-sm ${
                          optionIndex === Number(question.correctAnswer)
                            ? "border-emerald-300 bg-emerald-50 text-emerald-800"
                            : "border-slate-100 text-slate-600"
                        }`}
                      >
                        {String.fromCharCode(65 + optionIndex)}.{" "}
                        {option || "Empty option"}
                        {optionIndex === Number(question.correctAnswer) &&
                          " (Correct answer)"}
                      </div>
                    ))}
                  </div>

                  {question.explanation && (
                    <p className="mt-3 rounded-lg bg-indigo-50 p-3 text-xs text-indigo-800">
                      <strong>Explanation:</strong> {question.explanation}
                    </p>
                  )}
                </div>
              ))}
            </div>

            <button
              onClick={() => setShowPreview(false)}
              className="mt-5 w-full rounded-xl bg-indigo-600 px-4 py-3 text-sm font-semibold text-white hover:bg-indigo-700"
            >
              Close Preview
            </button>
          </div>
        </div>
      )}

      {showResetConfirm && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-950/60 p-4">
          <div className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-2xl">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-red-50 text-red-600">
              <Trash2 size={22} />
            </div>

            <h2 className="text-lg font-bold text-slate-900">
              Reset Quiz Form?
            </h2>
            <p className="mt-2 text-sm text-slate-500">
              Form ke saare current changes clear ho jayenge. Saved Draft
              delete nahi hoga.
            </p>

            <div className="mt-6 flex gap-3">
              <button
                onClick={() => setShowResetConfirm(false)}
                className="flex-1 rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700"
              >
                Cancel
              </button>
              <button
                onClick={resetQuiz}
                className="flex-1 rounded-xl bg-red-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-red-700"
              >
                Reset
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
