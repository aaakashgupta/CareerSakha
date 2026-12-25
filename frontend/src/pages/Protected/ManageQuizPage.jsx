
import React, { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  BookOpen,
  ClipboardList,
  Clock3,
  Target,
  PlusCircle,
  Eye,
  Trash2,
  X,
  FileText,
  Filter,
  RefreshCw,
  AlertCircle,
  CheckCircle2,
  Pencil,
  CircleHelp,
} from "lucide-react";
import toast from "react-hot-toast";
import { Link, useNavigate } from "react-router-dom";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const DRAFT_KEY = "careerSakhaQuizDrafts";

function ManageQuizPage() {
  const navigate = useNavigate();

  const [quizzes, setQuizzes] = useState([]);
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [difficultyFilter, setDifficultyFilter] = useState("all");
  const [selectedQuiz, setSelectedQuiz] = useState(null);
  const [deleteQuizId, setDeleteQuizId] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState("");

  // LOAD SAVED QUIZZES
  const loadQuizzes = () => {
    setIsLoading(true);
    setLoadError("");

    try {
      const stored = localStorage.getItem(DRAFT_KEY);
      const parsed = stored ? JSON.parse(stored) : [];

      if (!Array.isArray(parsed)) {
        throw new Error("Invalid quiz data format.");
      }

      setQuizzes(parsed);
    } catch (error) {
      console.error("Manage Quiz loading error:", error);
      setLoadError("Quiz data could not be loaded.");
      setQuizzes([]);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadQuizzes();
  }, []);

  // EDIT QUIZ
  const handleEditQuiz = (quiz) => {
    if (!quiz?.id) {
      toast.error("Quiz ID nahi mili.");
      return;
    }

    navigate(
      `/dashboard/admin/add-quiz?edit=${encodeURIComponent(quiz.id)}`
    );
  };

  // CATEGORY OPTIONS
  const categories = useMemo(() => {
    return [
      ...new Set(
        quizzes
          .map((quiz) => {
            if (typeof quiz.category === "object") {
              return quiz.category?.name || "";
            }
            return quiz.category?.trim() || "";
          })
          .filter(Boolean)
      ),
    ].sort((a, b) => a.localeCompare(b));
  }, [quizzes]);

  // FILTER QUIZZES
  const filteredQuizzes = useMemo(() => {
    return quizzes.filter((quiz) => {
      const searchText = search.trim().toLowerCase();

      const category =
        typeof quiz.category === "object"
          ? quiz.category?.name || ""
          : quiz.category || "";

      const matchesSearch =
        !searchText ||
        quiz.title?.toLowerCase().includes(searchText) ||
        category.toLowerCase().includes(searchText) ||
        quiz.description?.toLowerCase().includes(searchText);

      const matchesCategory =
        categoryFilter === "all" || category === categoryFilter;

      const matchesDifficulty =
        difficultyFilter === "all" ||
        quiz.difficulty === difficultyFilter;

      return matchesSearch && matchesCategory && matchesDifficulty;
    });
  }, [quizzes, search, categoryFilter, difficultyFilter]);

  // STATISTICS
  const statistics = useMemo(() => {
    const totalQuestions = quizzes.reduce(
      (total, quiz) =>
        total + (Array.isArray(quiz.questions) ? quiz.questions.length : 0),
      0
    );

    const totalMarks = quizzes.reduce(
      (total, quiz) => total + (Number(quiz.totalMarks) || 0),
      0
    );

    return {
      totalQuizzes: quizzes.length,
      totalQuestions,
      totalMarks,
      draftCount: quizzes.filter(
        (quiz) => (quiz.status || "draft") === "draft"
      ).length,
    };
  }, [quizzes]);

  // DELETE QUIZ
  const deleteQuiz = (quizId) => {
    try {
      const updatedQuizzes = quizzes.filter(
        (quiz) => String(quiz.id) !== String(quizId)
      );

      localStorage.setItem(DRAFT_KEY, JSON.stringify(updatedQuizzes));

      setQuizzes(updatedQuizzes);
      setDeleteQuizId(null);

      if (String(selectedQuiz?.id) === String(quizId)) {
        setSelectedQuiz(null);
      }

      toast.success("Quiz draft deleted successfully.");
    } catch (error) {
      console.error("Quiz delete error:", error);
      toast.error("Unable to delete quiz.");
    }
  };

  // FORMAT DATE
  const formatDate = (date) => {
    if (!date) return "Not available";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) {
      return "Not available";
    }

    return parsedDate.toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  const difficultyStyles = {
    easy: "bg-emerald-500/10 text-emerald-600 border-emerald-500/20",
    medium: "bg-amber-500/10 text-amber-600 border-amber-500/20",
    hard: "bg-rose-500/10 text-rose-600 border-rose-500/20",
  };

  return (
    <div className="mx-auto w-full max-w-7xl space-y-7 pb-12">
      {/* HEADER */}
      <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="mb-3 flex flex-wrap items-center gap-2">
            <span className="rounded-full border border-primary/20 bg-primary/5 px-3 py-1 text-xs font-semibold text-primary">
              ADMIN CONTROLS
            </span>
            <span className="text-xs text-muted-foreground">
              Quiz Administration
            </span>
          </div>

          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
            Manage Quizzes
          </h1>

          <p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground">
            View, edit and organize quiz drafts created for CareerSakha
            students. Manage your assessment content from one place.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <Button
            variant="outline"
            onClick={loadQuizzes}
            className="gap-2 rounded-xl"
          >
            <RefreshCw size={15} />
            Refresh
          </Button>

          <Button asChild className="gap-2 rounded-xl">
            <Link to="/dashboard/admin/add-quiz">
              <PlusCircle size={17} />
              Create Quiz
            </Link>
          </Button>
        </div>
      </div>

      {/* DATA NOTICE */}
      <div className="flex items-start gap-3 rounded-2xl border border-amber-500/20 bg-amber-500/5 p-4">
        <AlertCircle
          size={19}
          className="mt-0.5 shrink-0 text-amber-600"
        />
        <div>
          <p className="text-sm font-semibold">
            Browser-stored quiz drafts
          </p>
          <p className="mt-1 text-xs leading-5 text-muted-foreground">
            This page currently displays drafts saved in this browser.
            Quiz publishing and database synchronization will be connected
            when the backend integration is implemented.
          </p>
        </div>
      </div>

      {/* STATISTICS */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Card className="rounded-2xl">
          <CardContent className="flex items-center gap-4 p-5">
            <div className="rounded-xl bg-primary/10 p-3 text-primary">
              <BookOpen size={21} />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">
                Total Quiz Drafts
              </p>
              <p className="text-2xl font-bold">
                {statistics.totalQuizzes}
              </p>
            </div>
          </CardContent>
        </Card>

        <Card className="rounded-2xl">
          <CardContent className="flex items-center gap-4 p-5">
            <div className="rounded-xl bg-violet-500/10 p-3 text-violet-600">
              <CircleHelp size={21} />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">
                Total Questions
              </p>
              <p className="text-2xl font-bold">
                {statistics.totalQuestions}
              </p>
            </div>
          </CardContent>
        </Card>

        <Card className="rounded-2xl">
          <CardContent className="flex items-center gap-4 p-5">
            <div className="rounded-xl bg-emerald-500/10 p-3 text-emerald-600">
              <Target size={21} />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">
                Total Marks
              </p>
              <p className="text-2xl font-bold">
                {statistics.totalMarks}
              </p>
            </div>
          </CardContent>
        </Card>

        <Card className="rounded-2xl">
          <CardContent className="flex items-center gap-4 p-5">
            <div className="rounded-xl bg-amber-500/10 p-3 text-amber-600">
              <FileText size={21} />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">
                Saved Drafts
              </p>
              <p className="text-2xl font-bold">
                {statistics.draftCount}
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* SEARCH AND FILTERS */}
      <Card className="rounded-2xl">
        <CardContent className="space-y-4 p-5">
          <div className="flex items-center gap-2">
            <Filter size={17} className="text-primary" />
            <h2 className="font-semibold">Search and Filters</h2>
          </div>

          <div className="grid gap-3 lg:grid-cols-[1.5fr_1fr_1fr]">
            <div className="relative">
              <Search
                size={17}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
              />
              <input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search by quiz title, category or description..."
                className="w-full rounded-xl border border-input bg-background py-3 pl-10 pr-4 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/10"
              />
            </div>

            <select
              value={categoryFilter}
              onChange={(event) => setCategoryFilter(event.target.value)}
              className="rounded-xl border border-input bg-background px-4 py-3 text-sm outline-none focus:border-primary"
            >
              <option value="all">All Categories</option>
              {categories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>

            <select
              value={difficultyFilter}
              onChange={(event) => setDifficultyFilter(event.target.value)}
              className="rounded-xl border border-input bg-background px-4 py-3 text-sm outline-none focus:border-primary"
            >
              <option value="all">All Difficulties</option>
              <option value="easy">Easy</option>
              <option value="medium">Medium</option>
              <option value="hard">Hard</option>
            </select>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground">
            <span>
              Showing {filteredQuizzes.length} of {quizzes.length} drafts
            </span>

            {(search ||
              categoryFilter !== "all" ||
              difficultyFilter !== "all") && (
              <button
                type="button"
                onClick={() => {
                  setSearch("");
                  setCategoryFilter("all");
                  setDifficultyFilter("all");
                }}
                className="font-semibold text-primary hover:underline"
              >
                Clear all filters
              </button>
            )}
          </div>
        </CardContent>
      </Card>

      {/* QUIZ LIST */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold">Your Quiz Library</h2>
            <p className="mt-1 text-xs text-muted-foreground">
              Saved quiz drafts available in this browser.
            </p>
          </div>

          <span className="rounded-full border bg-muted/40 px-3 py-1 text-xs font-semibold">
            {filteredQuizzes.length} Results
          </span>
        </div>

        {isLoading ? (
          <div className="grid gap-4">
            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className="h-36 animate-pulse rounded-2xl border bg-muted/40"
              />
            ))}
          </div>
        ) : loadError ? (
          <Card className="rounded-2xl">
            <CardContent className="flex flex-col items-center gap-3 p-10 text-center">
              <AlertCircle size={30} className="text-destructive" />
              <h3 className="font-semibold">{loadError}</h3>
              <Button onClick={loadQuizzes} variant="outline">
                Try Again
              </Button>
            </CardContent>
          </Card>
        ) : filteredQuizzes.length === 0 ? (
          <Card className="rounded-2xl">
            <CardContent className="flex flex-col items-center px-5 py-14 text-center">
              <div className="rounded-2xl bg-primary/10 p-4 text-primary">
                <ClipboardList size={30} />
              </div>

              <h3 className="mt-5 text-lg font-bold">
                {quizzes.length === 0
                  ? "No Quiz Drafts Yet"
                  : "No Matching Quizzes"}
              </h3>

              <p className="mt-2 max-w-md text-sm leading-6 text-muted-foreground">
                {quizzes.length === 0
                  ? "Start building your assessment library by creating your first quiz and saving it as a draft."
                  : "Try changing your search or filters to find the quiz you are looking for."}
              </p>

              {quizzes.length === 0 ? (
                <Button asChild className="mt-5 gap-2 rounded-xl">
                  <Link to="/dashboard/admin/add-quiz">
                    <PlusCircle size={17} />
                    Create Your First Quiz
                  </Link>
                </Button>
              ) : (
                <Button
                  variant="outline"
                  className="mt-5"
                  onClick={() => {
                    setSearch("");
                    setCategoryFilter("all");
                    setDifficultyFilter("all");
                  }}
                >
                  Clear Filters
                </Button>
              )}
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-4">
            <AnimatePresence>
              {filteredQuizzes.map((quiz, index) => {
                const category =
                  typeof quiz.category === "object"
                    ? quiz.category?.name || "Uncategorized"
                    : quiz.category || "Uncategorized";

                return (
                  <motion.div
                    key={quiz.id || index}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Card className="overflow-hidden rounded-2xl transition hover:border-primary/30 hover:shadow-md">
                      <CardContent className="p-5">
                        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
                          <div className="min-w-0 flex-1">
                            <div className="mb-3 flex flex-wrap items-center gap-2">
                              <span className="rounded-full border border-amber-500/20 bg-amber-500/10 px-3 py-1 text-xs font-semibold text-amber-600">
                                {quiz.status || "Draft"}
                              </span>

                              <span
                                className={`rounded-full border px-3 py-1 text-xs font-semibold capitalize ${
                                  difficultyStyles[quiz.difficulty] ||
                                  "border-border bg-muted text-muted-foreground"
                                }`}
                              >
                                {quiz.difficulty || "Not specified"}
                              </span>

                              <span className="rounded-full border bg-muted/40 px-3 py-1 text-xs text-muted-foreground">
                                {category}
                              </span>
                            </div>

                            <h3 className="truncate text-lg font-bold">
                              {quiz.title || "Untitled Quiz"}
                            </h3>

                            <p className="mt-2 line-clamp-2 text-sm leading-6 text-muted-foreground">
                              {quiz.description || "No description provided."}
                            </p>

                            <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-xs text-muted-foreground">
                              <span className="flex items-center gap-1.5">
                                <CircleHelp size={14} />
                                {quiz.questions?.length || 0} Questions
                              </span>

                              <span className="flex items-center gap-1.5">
                                <Clock3 size={14} />
                                {quiz.duration || 0} Minutes
                              </span>

                              <span className="flex items-center gap-1.5">
                                <Target size={14} />
                                {quiz.totalMarks || 0} Marks
                              </span>

                              <span className="flex items-center gap-1.5">
                                <Clock3 size={14} />
                                Updated {formatDate(quiz.updatedAt)}
                              </span>
                            </div>
                          </div>

                          <div className="flex flex-wrap gap-2 lg:shrink-0">
                            <Button
                              variant="outline"
                              onClick={() => handleEditQuiz(quiz)}
                              className="gap-2 rounded-xl"
                            >
                              <Pencil size={15} />
                              Edit
                            </Button>

                            <Button
                              variant="outline"
                              onClick={() => setSelectedQuiz(quiz)}
                              className="gap-2 rounded-xl"
                            >
                              <Eye size={15} />
                              View
                            </Button>

                            <Button
                              variant="outline"
                              onClick={() => setDeleteQuizId(quiz.id)}
                              className="gap-2 rounded-xl text-destructive hover:bg-destructive/10 hover:text-destructive"
                            >
                              <Trash2 size={15} />
                              Delete
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        )}
      </div>

      {/* QUIZ DETAILS MODAL */}
      <AnimatePresence>
        {selectedQuiz && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-3 sm:p-5"
            onClick={() => setSelectedQuiz(null)}
          >
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.97 }}
              onClick={(event) => event.stopPropagation()}
              className="flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-3xl border bg-background shadow-2xl"
            >
              <div className="flex items-start justify-between gap-4 border-b p-5 sm:p-6">
                <div className="min-w-0">
                  <span className="text-xs font-semibold uppercase tracking-wider text-primary">
                    Quiz Details
                  </span>
                  <h2 className="mt-2 text-xl font-bold">
                    {selectedQuiz.title || "Untitled Quiz"}
                  </h2>
                  <p className="mt-2 text-sm text-muted-foreground">
                    {selectedQuiz.description}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedQuiz(null)}
                  className="rounded-xl p-2 text-muted-foreground transition hover:bg-muted hover:text-foreground"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="grid grid-cols-2 gap-3 border-b bg-muted/20 p-5 sm:grid-cols-4">
                <div>
                  <p className="text-xs text-muted-foreground">Category</p>
                  <p className="mt-1 text-sm font-semibold">
                    {typeof selectedQuiz.category === "object"
                      ? selectedQuiz.category?.name || "—"
                      : selectedQuiz.category || "—"}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-muted-foreground">Difficulty</p>
                  <p className="mt-1 text-sm font-semibold capitalize">
                    {selectedQuiz.difficulty || "—"}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-muted-foreground">Duration</p>
                  <p className="mt-1 text-sm font-semibold">
                    {selectedQuiz.duration || 0} minutes
                  </p>
                </div>

                <div>
                  <p className="text-xs text-muted-foreground">Total Marks</p>
                  <p className="mt-1 text-sm font-semibold">
                    {selectedQuiz.totalMarks || 0}
                  </p>
                </div>
              </div>

              <div className="min-h-0 flex-1 space-y-4 overflow-y-auto p-5 sm:p-6">
                <div className="flex items-center justify-between">
                  <h3 className="font-bold">Questions</h3>
                  <span className="text-xs text-muted-foreground">
                    {selectedQuiz.questions?.length || 0} questions
                  </span>
                </div>

                {(selectedQuiz.questions || []).map((question, index) => (
                  <div
                    key={question.id || index}
                    className="rounded-2xl border p-4"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-primary">
                        QUESTION {index + 1}
                      </span>
                      <span className="text-xs text-muted-foreground">
                        {question.marks || 0} Marks
                      </span>
                    </div>

                    <p className="mt-3 text-sm font-semibold leading-6">
                      {question.question}
                    </p>

                    <div className="mt-3 grid gap-2 sm:grid-cols-2">
                      {(question.options || []).map((option, optionIndex) => {
                        const isCorrect =
                          Number(question.correctAnswer) === optionIndex;

                        return (
                          <div
                            key={optionIndex}
                            className={`flex items-center gap-2 rounded-xl border p-3 text-sm ${
                              isCorrect
                                ? "border-emerald-500/30 bg-emerald-500/5 text-emerald-700 dark:text-emerald-400"
                                : "bg-muted/20"
                            }`}
                          >
                            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-muted text-xs font-bold">
                              {String.fromCharCode(65 + optionIndex)}
                            </span>
                            <span className="flex-1">{option}</span>
                            {isCorrect && (
                              <CheckCircle2 size={15} className="shrink-0" />
                            )}
                          </div>
                        );
                      })}
                    </div>

                    {question.explanation && (
                      <div className="mt-3 rounded-xl bg-primary/5 p-3">
                        <p className="text-xs font-semibold text-primary">
                          Explanation
                        </p>
                        <p className="mt-1 text-xs leading-5 text-muted-foreground">
                          {question.explanation}
                        </p>
                      </div>
                    )}
                  </div>
                ))}

                {(!selectedQuiz.questions ||
                  selectedQuiz.questions.length === 0) && (
                  <p className="rounded-xl bg-muted/30 p-5 text-center text-sm text-muted-foreground">
                    No questions found in this draft.
                  </p>
                )}
              </div>

              <div className="flex flex-wrap justify-end gap-2 border-t p-4 sm:p-5">
                <Button
                  variant="outline"
                  onClick={() => setSelectedQuiz(null)}
                  className="rounded-xl"
                >
                  Close
                </Button>

                <Button
                  onClick={() => {
                    const quizToEdit = selectedQuiz;
                    setSelectedQuiz(null);
                    handleEditQuiz(quizToEdit);
                  }}
                  className="gap-2 rounded-xl"
                >
                  <Pencil size={15} />
                  Edit This Quiz
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* DELETE CONFIRMATION */}
      <AnimatePresence>
        {deleteQuizId && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] flex items-center justify-center bg-black/50 p-4"
            onClick={() => setDeleteQuizId(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              onClick={(event) => event.stopPropagation()}
              className="w-full max-w-md rounded-2xl border bg-background p-6 shadow-2xl"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-destructive/10 text-destructive">
                <Trash2 size={20} />
              </div>

              <h3 className="mt-4 text-lg font-bold">
                Delete Quiz Draft?
              </h3>

              <p className="mt-2 text-sm leading-6 text-muted-foreground">
                This will permanently remove this saved draft from this
                browser. This action cannot be undone.
              </p>

              <div className="mt-6 flex justify-end gap-2">
                <Button
                  variant="outline"
                  onClick={() => setDeleteQuizId(null)}
                >
                  Cancel
                </Button>

                <Button
                  variant="destructive"
                  onClick={() => deleteQuiz(deleteQuizId)}
                >
                  Delete Draft
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default ManageQuizPage;
