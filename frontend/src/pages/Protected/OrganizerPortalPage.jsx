
import React, { useEffect, useState, useRef } from "react";
import { motion } from "framer-motion";
import {
  Trophy,
  Plus,
  CalendarDays,
  Building2,
  Globe,
  MapPin,
  IndianRupee,
  Link as LinkIcon,
  FileText,
  CheckCircle2,
  Clock3,
  Trash2,
  ExternalLink,
  Sparkles,
  X,
  ClipboardList,
  Timer,
  CircleHelp,
  Save,
  Eye,
} from "lucide-react";

const STORAGE_KEY = "careerSakhaOrganizerCompetitions";

const initialForm = {
  title: "",
  organizer: "",
  organizerType: "Company",
  competitionType: "Hosted Quiz",
  category: "Technical",
  description: "",
  prize: "",
  registrationFee: "Free",
  mode: "Online",
  location: "",
  registrationDeadline: "",
  eventDate: "",
  eligibility: "",
  registrationLink: "",
  rules: "",
  duration: 30,
  totalMarks: 0,
  questions: [],
};

const categories = [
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

const emptyQuestion = {
  id: "",
  question: "",
  options: ["", "", "", ""],
  correctAnswer: "0",
  marks: 1,
};

export default function OrganizerPortalPage() {
  const [form, setForm] = useState(initialForm);
  const [competitions, setCompetitions] = useState([]);
  const [activeTab, setActiveTab] = useState("create");
  const [message, setMessage] = useState("");
  const [showPreview, setShowPreview] = useState(false);
  const [currentQuestion, setCurrentQuestion] = useState(emptyQuestion);

  // Reference to the competition form
  const createFormRef = useRef(null);

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
      setCompetitions(Array.isArray(saved) ? saved : []);
    } catch {
      setCompetitions([]);
    }
  }, []);

  // Open create form and scroll to it
  const handleCreateClick = () => {
    setActiveTab("create");
    setMessage("");

    setTimeout(() => {
      createFormRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }, 100);
  };

  const updateField = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const saveCompetitions = (updated) => {
    setCompetitions(updated);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  };

  const updateQuestion = (field, value) => {
    setCurrentQuestion((prev) => ({ ...prev, [field]: value }));
  };

  const updateOption = (index, value) => {
    setCurrentQuestion((prev) => {
      const options = [...prev.options];
      options[index] = value;
      return { ...prev, options };
    });
  };

  const addQuestion = () => {
    if (!currentQuestion.question.trim()) {
      setMessage("Please enter your question.");
      return;
    }

    if (currentQuestion.options.some((option) => !option.trim())) {
      setMessage("Please fill all four answer options.");
      return;
    }

    const question = {
      ...currentQuestion,
      id: `question-${Date.now()}`,
      marks: Math.max(1, Number(currentQuestion.marks) || 1),
    };

    setForm((prev) => ({
      ...prev,
      questions: [...prev.questions, question],
    }));

    setCurrentQuestion(emptyQuestion);
    setMessage("Question added successfully.");
  };

  const removeQuestion = (id) => {
    setForm((prev) => ({
      ...prev,
      questions: prev.questions.filter((question) => question.id !== id),
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setMessage("");

    if (
      !form.title.trim() ||
      !form.organizer.trim() ||
      !form.description.trim() ||
      !form.registrationDeadline ||
      !form.eventDate
    ) {
      setMessage("Please fill all required fields.");
      return;
    }

    if (form.registrationDeadline > form.eventDate) {
      setMessage("Registration deadline cannot be after the event date.");
      return;
    }

    if (form.competitionType === "External Competition") {
      if (!form.registrationLink.trim()) {
        setMessage("Please enter the official registration link.");
        return;
      }

      try {
        const url = new URL(form.registrationLink);
        if (!["http:", "https:"].includes(url.protocol)) {
          throw new Error("Invalid URL");
        }
      } catch {
        setMessage("Please enter a valid HTTP or HTTPS registration URL.");
        return;
      }
    }

    if (form.competitionType === "Hosted Quiz") {
      if (form.questions.length === 0) {
        setMessage("Add at least one question before submitting your quiz.");
        return;
      }
    }

    const totalMarks =
      form.competitionType === "Hosted Quiz"
        ? form.questions.reduce(
            (total, question) => total + Number(question.marks || 1),
            0
          )
        : 0;

    const newCompetition = {
      ...form,
      id: `competition-${Date.now()}`,
      createdAt: new Date().toISOString(),
      status: "Pending Review",
      totalMarks,
      duration:
        form.competitionType === "Hosted Quiz"
          ? Number(form.duration)
          : null,
    };

    saveCompetitions([newCompetition, ...competitions]);
    setForm(initialForm);
    setCurrentQuestion(emptyQuestion);
    setMessage("Submission saved successfully and is pending admin review.");
    setActiveTab("my-competitions");
    setShowPreview(false);
  };

  const deleteCompetition = (id) => {
    if (!window.confirm("Are you sure you want to delete this submission?")) {
      return;
    }

    const updated = competitions.filter((item) => item.id !== id);
    saveCompetitions(updated);
  };

  const inputClass =
    "w-full rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 px-4 py-3 text-sm text-gray-900 dark:text-white outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20";

  const labelClass =
    "mb-2 block text-sm font-semibold text-gray-700 dark:text-gray-300";

  const Field = ({ label, name, required = false, children }) => (
    <div>
      <label className={labelClass} htmlFor={name}>
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      {children}
    </div>
  );

  const isHostedQuiz = form.competitionType === "Hosted Quiz";

  return (
    <div className="min-h-screen space-y-6 bg-gray-50 p-4 text-gray-900 dark:bg-gray-950 dark:text-white sm:p-6 lg:p-8">
      {/* Header */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-indigo-700 via-violet-700 to-purple-700 p-6 text-white shadow-lg sm:p-8">
        <div className="relative z-10 max-w-2xl">
          <div className="mb-3 flex items-center gap-2 text-sm font-medium text-indigo-100">
            <Sparkles size={17} />
            CareerSakha Organizer
          </div>

          <h1 className="text-2xl font-bold sm:text-3xl">
            Organizer Dashboard
          </h1>

          <p className="mt-3 text-sm leading-6 text-indigo-100 sm:text-base">
            Create your own online quizzes and competitions. Add questions,
            set quiz duration and invite students to participate.
          </p>

          <button
            type="button"
            onClick={handleCreateClick}
            className="mt-5 inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-indigo-700 transition hover:bg-indigo-50"
          >
            <Plus size={18} />
            Create New Competition
          </button>
        </div>

        <Trophy
          className="absolute -bottom-8 -right-5 text-white/10"
          size={190}
        />
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {[
          {
            label: "Total Submissions",
            value: competitions.length,
            icon: FileText,
            color: "text-indigo-500",
          },
          {
            label: "Pending Review",
            value: competitions.filter(
              (item) => item.status === "Pending Review"
            ).length,
            icon: Clock3,
            color: "text-amber-500",
          },
          {
            label: "Approved",
            value: competitions.filter(
              (item) => item.status === "Approved"
            ).length,
            icon: CheckCircle2,
            color: "text-green-500",
          },
        ].map((stat) => (
          <div
            key={stat.label}
            className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-gray-900"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  {stat.label}
                </p>
                <h3 className="mt-2 text-2xl font-bold">{stat.value}</h3>
              </div>
              <stat.icon className={stat.color} size={27} />
            </div>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-gray-200 pb-3 dark:border-gray-800">
        <button
          type="button"
          onClick={handleCreateClick}
          className={`rounded-xl px-5 py-3 text-sm font-semibold ${
            activeTab === "create"
              ? "bg-indigo-600 text-white"
              : "bg-white text-gray-600 dark:bg-gray-900 dark:text-gray-300"
          }`}
        >
          <Plus size={16} className="mr-2 inline" />
          Create Competition
        </button>

        <button
          type="button"
          onClick={() => {
            setActiveTab("my-competitions");
            setMessage("");
          }}
          className={`rounded-xl px-5 py-3 text-sm font-semibold ${
            activeTab === "my-competitions"
              ? "bg-indigo-600 text-white"
              : "bg-white text-gray-600 dark:bg-gray-900 dark:text-gray-300"
          }`}
        >
          <Trophy size={16} className="mr-2 inline" />
          My Competitions ({competitions.length})
        </button>
      </div>

      {/* Message */}
      {message && (
        <div className="flex items-center justify-between rounded-xl border border-indigo-200 bg-indigo-50 p-4 text-sm text-indigo-700 dark:border-indigo-900 dark:bg-indigo-950/40 dark:text-indigo-300">
          <span>{message}</span>
          <button type="button" onClick={() => setMessage("")}>
            <X size={17} />
          </button>
        </div>
      )}

      {activeTab === "create" ? (
        <motion.form
          ref={createFormRef}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          onSubmit={handleSubmit}
          className="scroll-mt-6 space-y-6 rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-gray-900 sm:p-7"
        >
          {/* Basic details */}
          <div>
            <h2 className="text-xl font-bold">Competition Details</h2>
            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
              First enter the basic information about your competition.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            <Field label="Competition Name" name="title" required>
              <input
                id="title"
                name="title"
                value={form.title}
                onChange={updateField}
                placeholder="e.g. National Coding Challenge 2027"
                className={inputClass}
                required
              />
            </Field>

            <Field label="Organizer Name" name="organizer" required>
              <input
                id="organizer"
                name="organizer"
                value={form.organizer}
                onChange={updateField}
                placeholder="Company or college name"
                className={inputClass}
                required
              />
            </Field>

            <Field label="Organizer Type" name="organizerType">
              <select
                id="organizerType"
                name="organizerType"
                value={form.organizerType}
                onChange={updateField}
                className={inputClass}
              >
                <option>Company</option>
                <option>University / College</option>
                <option>Community</option>
                <option>Government Organization</option>
                <option>Individual</option>
              </select>
            </Field>

            <Field label="Competition Category" name="category">
              <select
                id="category"
                name="category"
                value={form.category}
                onChange={updateField}
                className={inputClass}
              >
                {categories.map((category) => (
                  <option key={category}>{category}</option>
                ))}
              </select>
            </Field>

            <Field label="Competition Type" name="competitionType" required>
              <select
                id="competitionType"
                name="competitionType"
                value={form.competitionType}
                onChange={updateField}
                className={inputClass}
              >
                <option>Hosted Quiz</option>
                <option>External Competition</option>
              </select>
            </Field>
          </div>

          <Field label="Competition Description" name="description" required>
            <textarea
              id="description"
              name="description"
              value={form.description}
              onChange={updateField}
              rows={4}
              placeholder="Explain the competition, its objectives and what participants will do..."
              className={inputClass}
              required
            />
          </Field>

          {/* Rewards and mode */}
          <div className="grid gap-5 md:grid-cols-2">
            <Field label="Prize / Rewards" name="prize">
              <div className="relative">
                <Trophy
                  className="absolute left-3 top-3.5 text-gray-400"
                  size={18}
                />
                <input
                  id="prize"
                  name="prize"
                  value={form.prize}
                  onChange={updateField}
                  placeholder="e.g. ₹50,000 + Internship"
                  className={`${inputClass} pl-10`}
                />
              </div>
            </Field>

            <Field label="Registration Fee" name="registrationFee">
              <select
                id="registrationFee"
                name="registrationFee"
                value={form.registrationFee}
                onChange={updateField}
                className={inputClass}
              >
                <option>Free</option>
                <option>Paid</option>
              </select>
            </Field>

            <Field label="Competition Mode" name="mode">
              <select
                id="mode"
                name="mode"
                value={form.mode}
                onChange={updateField}
                className={inputClass}
              >
                <option>Online</option>
                <option>Offline</option>
                <option>Hybrid</option>
              </select>
            </Field>

            <Field label="Location (if applicable)" name="location">
              <div className="relative">
                <MapPin
                  className="absolute left-3 top-3.5 text-gray-400"
                  size={18}
                />
                <input
                  id="location"
                  name="location"
                  value={form.location}
                  onChange={updateField}
                  placeholder="e.g. New Delhi, India"
                  className={`${inputClass} pl-10`}
                />
              </div>
            </Field>

            <Field
              label="Registration Deadline"
              name="registrationDeadline"
              required
            >
              <input
                type="date"
                id="registrationDeadline"
                name="registrationDeadline"
                value={form.registrationDeadline}
                onChange={updateField}
                min={new Date().toISOString().split("T")[0]}
                className={inputClass}
                required
              />
            </Field>

            <Field label="Competition Date" name="eventDate" required>
              <input
                type="date"
                id="eventDate"
                name="eventDate"
                value={form.eventDate}
                onChange={updateField}
                min={
                  form.registrationDeadline ||
                  new Date().toISOString().split("T")[0]
                }
                className={inputClass}
                required
              />
            </Field>
          </div>

          <Field label="Eligibility" name="eligibility">
            <textarea
              id="eligibility"
              name="eligibility"
              value={form.eligibility}
              onChange={updateField}
              rows={2}
              placeholder="e.g. B.Tech students, all branches..."
              className={inputClass}
            />
          </Field>

          {/* External registration link */}
          {!isHostedQuiz && (
            <Field
              label="Official Registration Link"
              name="registrationLink"
              required
            >
              <div className="relative">
                <LinkIcon
                  className="absolute left-3 top-3.5 text-gray-400"
                  size={18}
                />
                <input
                  id="registrationLink"
                  name="registrationLink"
                  type="url"
                  value={form.registrationLink}
                  onChange={updateField}
                  placeholder="https://example.com/register"
                  className={`${inputClass} pl-10`}
                  required
                />
              </div>
            </Field>
          )}

          {/* Hosted quiz builder */}
          {isHostedQuiz && (
            <div className="space-y-6 rounded-2xl border border-indigo-200 bg-indigo-50/40 p-4 dark:border-indigo-900 dark:bg-indigo-950/20 sm:p-6">
              <div className="flex items-start gap-3">
                <div className="rounded-xl bg-indigo-100 p-3 text-indigo-700 dark:bg-indigo-900 dark:text-indigo-300">
                  <ClipboardList size={23} />
                </div>
                <div>
                  <h2 className="text-xl font-bold">Quiz Builder</h2>
                  <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                    Create your MCQ questions and set the correct answers.
                  </p>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Quiz Duration (minutes)" name="duration">
                  <div className="relative">
                    <Timer
                      size={18}
                      className="absolute left-3 top-3.5 text-gray-400"
                    />
                    <input
                      id="duration"
                      name="duration"
                      type="number"
                      min="1"
                      max="300"
                      value={form.duration}
                      onChange={updateField}
                      className={`${inputClass} pl-10`}
                    />
                  </div>
                </Field>

                <div className="rounded-xl border border-indigo-200 bg-white p-4 dark:border-indigo-900 dark:bg-gray-900">
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    Questions added
                  </p>
                  <p className="mt-1 text-2xl font-bold">
                    {form.questions.length}
                  </p>
                  <p className="mt-1 text-xs text-gray-500">
                    Total marks:{" "}
                    {form.questions.reduce(
                      (total, question) =>
                        total + Number(question.marks || 1),
                      0
                    )}
                  </p>
                </div>
              </div>

              {/* Question form */}
              <div className="space-y-4 rounded-xl border border-gray-200 bg-white p-4 dark:border-gray-800 dark:bg-gray-900">
                <h3 className="font-bold">Add New Question</h3>

                <Field label="Question" name="question" required>
                  <textarea
                    id="question"
                    value={currentQuestion.question}
                    onChange={(e) =>
                      updateQuestion("question", e.target.value)
                    }
                    rows={3}
                    placeholder="Enter your question here..."
                    className={inputClass}
                  />
                </Field>

                <div className="grid gap-4 sm:grid-cols-2">
                  {currentQuestion.options.map((option, index) => (
                    <Field
                      key={index}
                      label={`Option ${String.fromCharCode(65 + index)}`}
                      name={`option-${index}`}
                      required
                    >
                      <input
                        id={`option-${index}`}
                        value={option}
                        onChange={(e) =>
                          updateOption(index, e.target.value)
                        }
                        placeholder={`Enter option ${String.fromCharCode(65 + index)}`}
                        className={inputClass}
                      />
                    </Field>
                  ))}
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <Field label="Correct Answer" name="correctAnswer">
                    <select
                      id="correctAnswer"
                      value={currentQuestion.correctAnswer}
                      onChange={(e) =>
                        updateQuestion("correctAnswer", e.target.value)
                      }
                      className={inputClass}
                    >
                      {currentQuestion.options.map((_, index) => (
                        <option key={index} value={String(index)}>
                          Option {String.fromCharCode(65 + index)}
                        </option>
                      ))}
                    </select>
                  </Field>

                  <Field label="Marks for this question" name="marks">
                    <input
                      id="marks"
                      type="number"
                      min="1"
                      max="100"
                      value={currentQuestion.marks}
                      onChange={(e) =>
                        updateQuestion("marks", e.target.value)
                      }
                      className={inputClass}
                    />
                  </Field>
                </div>

                <button
                  type="button"
                  onClick={addQuestion}
                  className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-indigo-700"
                >
                  <Plus size={17} />
                  Add Question
                </button>
              </div>

              {/* Added questions */}
              <div className="space-y-3">
                <h3 className="font-bold">
                  Added Questions ({form.questions.length})
                </h3>

                {form.questions.length === 0 ? (
                  <div className="rounded-xl border border-dashed border-indigo-300 p-6 text-center text-sm text-gray-500 dark:border-indigo-900">
                    <CircleHelp className="mx-auto mb-2" size={28} />
                    No questions added yet.
                  </div>
                ) : (
                  form.questions.map((question, index) => (
                    <div
                      key={question.id}
                      className="rounded-xl border border-gray-200 bg-white p-4 dark:border-gray-800 dark:bg-gray-900"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <p className="text-xs font-semibold text-indigo-600">
                            QUESTION {index + 1} · {question.marks} MARKS
                          </p>
                          <p className="mt-2 font-semibold">
                            {question.question}
                          </p>
                          <div className="mt-3 grid gap-2 sm:grid-cols-2">
                            {question.options.map((option, optionIndex) => (
                              <p
                                key={optionIndex}
                                className={`rounded-lg p-2 text-sm ${
                                  String(optionIndex) ===
                                  question.correctAnswer
                                    ? "bg-green-50 text-green-700 dark:bg-green-950 dark:text-green-300"
                                    : "bg-gray-50 text-gray-600 dark:bg-gray-800 dark:text-gray-300"
                                }`}
                              >
                                {String.fromCharCode(65 + optionIndex)}. {option}
                                {String(optionIndex) ===
                                  question.correctAnswer && " ✓"}
                              </p>
                            ))}
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() => removeQuestion(question.id)}
                          title="Remove question"
                          className="rounded-lg p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-950"
                        >
                          <Trash2 size={17} />
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}

          <Field label="Rules and Instructions" name="rules">
            <textarea
              id="rules"
              name="rules"
              value={form.rules}
              onChange={updateField}
              rows={3}
              placeholder="Mention rules, rounds, team size and other instructions..."
              className={inputClass}
            />
          </Field>

          {/* Preview */}
          <div className="rounded-xl border border-dashed border-indigo-300 bg-indigo-50/50 p-4 dark:border-indigo-800 dark:bg-indigo-950/20">
            <button
              type="button"
              onClick={() => setShowPreview(!showPreview)}
              className="flex w-full items-center justify-between text-sm font-semibold text-indigo-700 dark:text-indigo-300"
            >
              <span className="flex items-center gap-2">
                <Eye size={17} />
                Preview Competition
              </span>
              <span>{showPreview ? "−" : "+"}</span>
            </button>

            {showPreview && (
              <div className="mt-4 rounded-xl border border-gray-200 bg-white p-4 dark:border-gray-700 dark:bg-gray-900">
                <div className="flex items-center gap-2 text-xs font-semibold text-indigo-600">
                  <Trophy size={15} />
                  {form.category}
                </div>

                <h3 className="mt-3 text-lg font-bold">
                  {form.title || "Your Competition Title"}
                </h3>

                <p className="mt-1 text-sm text-gray-500">
                  {form.organizer || "Organizer Name"}
                </p>

                <p className="mt-3 whitespace-pre-wrap text-sm text-gray-600 dark:text-gray-300">
                  {form.description ||
                    "Competition description will appear here."}
                </p>

                <div className="mt-4 flex flex-wrap gap-3 text-xs text-gray-500">
                  <span>{form.mode}</span>
                  <span>{form.registrationFee}</span>
                  <span>{form.competitionType}</span>
                  {form.prize && <span>{form.prize}</span>}
                  {isHostedQuiz && (
                    <span>
                      {form.questions.length} Questions · {form.duration} min
                    </span>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Submit */}
          <div className="flex flex-col gap-3 border-t border-gray-100 pt-5 dark:border-gray-800 sm:flex-row sm:justify-end">
            <button
              type="button"
              onClick={() => {
                setForm(initialForm);
                setCurrentQuestion(emptyQuestion);
                setMessage("");
                setShowPreview(false);
              }}
              className="rounded-xl border border-gray-300 px-5 py-3 text-sm font-semibold text-gray-600 transition hover:bg-gray-50 dark:border-gray-700 dark:text-gray-300 dark:hover:bg-gray-800"
            >
              Reset Form
            </button>

            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-6 py-3 text-sm font-bold text-white transition hover:bg-indigo-700"
            >
              <Save size={18} />
              Submit for Review
            </button>
          </div>
        </motion.form>
      ) : (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-4"
        >
          {competitions.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-gray-300 bg-white px-5 py-16 text-center dark:border-gray-700 dark:bg-gray-900">
              <Trophy className="mx-auto text-gray-400" size={42} />
              <h3 className="mt-4 text-lg font-bold">
                No competitions submitted yet
              </h3>
              <p className="mt-2 text-sm text-gray-500">
                Create your first quiz or competition to see it here.
              </p>
              <button
                type="button"
                onClick={handleCreateClick}
                className="mt-5 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white"
              >
                Create Competition
              </button>
            </div>
          ) : (
            competitions.map((item) => (
              <div
                key={item.id}
                className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-gray-900"
              >
                <div className="flex flex-col justify-between gap-4 sm:flex-row">
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-lg bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">
                        {item.category}
                      </span>

                      <span className="rounded-lg bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-700 dark:bg-amber-950 dark:text-amber-300">
                        {item.status}
                      </span>

                      <span className="rounded-lg bg-purple-50 px-3 py-1 text-xs font-semibold text-purple-700 dark:bg-purple-950 dark:text-purple-300">
                        {item.competitionType || "External Competition"}
                      </span>
                    </div>

                    <h3 className="mt-3 text-lg font-bold">{item.title}</h3>

                    <p className="mt-1 flex items-center gap-2 text-sm text-gray-500">
                      <Building2 size={15} />
                      {item.organizer}
                    </p>

                    <p className="mt-3 line-clamp-2 text-sm text-gray-600 dark:text-gray-300">
                      {item.description}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-4 text-xs text-gray-500">
                      <span className="flex items-center gap-1">
                        <CalendarDays size={14} />
                        Deadline: {item.registrationDeadline}
                      </span>

                      <span className="flex items-center gap-1">
                        <Globe size={14} />
                        {item.mode}
                      </span>

                      <span className="flex items-center gap-1">
                        <IndianRupee size={14} />
                        {item.registrationFee}
                      </span>

                      {item.competitionType === "Hosted Quiz" && (
                        <>
                          <span>
                            {item.questions?.length || 0} Questions
                          </span>
                          <span>{item.duration} Minutes</span>
                          <span>{item.totalMarks} Marks</span>
                        </>
                      )}
                    </div>
                  </div>

                  <div className="flex shrink-0 items-start gap-2">
                    {item.competitionType !== "Hosted Quiz" &&
                      item.registrationLink && (
                        <a
                          href={item.registrationLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-xl border border-indigo-200 px-3 py-2 text-xs font-semibold text-indigo-600 hover:bg-indigo-50 dark:border-indigo-900 dark:text-indigo-300 dark:hover:bg-indigo-950"
                        >
                          Registration Link
                          <ExternalLink size={14} />
                        </a>
                      )}

                    <button
                      type="button"
                      onClick={() => deleteCompetition(item.id)}
                      title="Delete competition"
                      className="rounded-xl border border-red-200 p-2 text-red-500 hover:bg-red-50 dark:border-red-900 dark:hover:bg-red-950"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </motion.div>
      )}

      <p className="rounded-xl bg-gray-100 p-4 text-xs leading-5 text-gray-500 dark:bg-gray-900 dark:text-gray-400">
        <strong>Prototype notice:</strong> Quiz questions and competition
        submissions are currently stored in this browser using localStorage.
        They are not yet available to other users. Admin review, secure quiz
        delivery, student registration, live scoring and backend verification
        still need to be implemented.
      </p>
    </div>
  );
}
