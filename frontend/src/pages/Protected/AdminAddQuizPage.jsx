import React, { useState } from "react";
import { PlusCircle, Save, Trash2 } from "lucide-react";
import toast from "react-hot-toast";

function AdminAddQuizPage() {
  const [quiz, setQuiz] = useState({
    title: "",
    description: "",
    category: "",
    difficulty: "medium",
    duration: "",
  });

  const [questions, setQuestions] = useState([
    {
      question: "",
      options: ["", "", "", ""],
      correctAnswer: "",
    },
  ]);

  const handleQuizChange = (e) => {
    setQuiz({
      ...quiz,
      [e.target.name]: e.target.value,
    });
  };

  const handleQuestionChange = (index, value) => {
    const updated = [...questions];
    updated[index].question = value;
    setQuestions(updated);
  };

  const handleOptionChange = (questionIndex, optionIndex, value) => {
    const updated = [...questions];

    updated[questionIndex].options[optionIndex] = value;

    setQuestions(updated);
  };

  const handleCorrectAnswerChange = (index, value) => {
    const updated = [...questions];

    updated[index].correctAnswer = value;

    setQuestions(updated);
  };

  const addQuestion = () => {
    setQuestions([
      ...questions,
      {
        question: "",
        options: ["", "", "", ""],
        correctAnswer: "",
      },
    ]);
  };

  const removeQuestion = (index) => {
    if (questions.length === 1) {
      toast.error("At least one question is required.");
      return;
    }

    setQuestions(
      questions.filter((_, questionIndex) => questionIndex !== index)
    );
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!quiz.title.trim()) {
      toast.error("Quiz title is required.");
      return;
    }

    if (!quiz.category.trim()) {
      toast.error("Category is required.");
      return;
    }

    for (let i = 0; i < questions.length; i++) {
      const currentQuestion = questions[i];

      if (!currentQuestion.question.trim()) {
        toast.error(`Question ${i + 1} is required.`);
        return;
      }

      if (currentQuestion.options.some((option) => !option.trim())) {
        toast.error(`All options of Question ${i + 1} are required.`);
        return;
      }

      if (!currentQuestion.correctAnswer) {
        toast.error(`Select correct answer for Question ${i + 1}.`);
        return;
      }
    }

    console.log("Quiz Data:", {
      ...quiz,
      questions,
    });

    toast.success("Quiz form is ready!");

    // Backend API yahan next step mein connect karenge.
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8">

      {/* Header */}
      <div>
        <div className="flex items-center gap-3">
          <div className="rounded-lg bg-primary/10 p-3">
            <PlusCircle className="h-7 w-7 text-primary" />
          </div>

          <div>
            <p className="text-sm text-muted-foreground">
              Admin Controls
            </p>

            <h1 className="text-3xl font-bold">
              Add New Quiz
            </h1>
          </div>
        </div>

        <p className="mt-3 text-muted-foreground">
          Create a quiz and add questions for CareerSakha users.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">

        {/* Quiz Information */}
        <div className="rounded-xl border bg-card p-6 shadow-sm space-y-6">
          <div>
            <h2 className="text-xl font-semibold">
              Quiz Information
            </h2>

            <p className="text-sm text-muted-foreground mt-1">
              Basic information about the quiz.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-2">

            {/* Title */}
            <div className="md:col-span-2">
              <label className="text-sm font-medium">
                Quiz Title
              </label>

              <input
                name="title"
                value={quiz.title}
                onChange={handleQuizChange}
                placeholder="e.g. JavaScript Fundamentals"
                className="mt-2 w-full rounded-lg border bg-background px-4 py-3 outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            {/* Description */}
            <div className="md:col-span-2">
              <label className="text-sm font-medium">
                Description
              </label>

              <textarea
                name="description"
                value={quiz.description}
                onChange={handleQuizChange}
                placeholder="Describe what this quiz covers..."
                rows={4}
                className="mt-2 w-full rounded-lg border bg-background px-4 py-3 outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            {/* Category */}
            <div>
              <label className="text-sm font-medium">
                Category
              </label>

              <input
                name="category"
                value={quiz.category}
                onChange={handleQuizChange}
                placeholder="e.g. JavaScript"
                className="mt-2 w-full rounded-lg border bg-background px-4 py-3 outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            {/* Difficulty */}
            <div>
              <label className="text-sm font-medium">
                Difficulty
              </label>

              <select
                name="difficulty"
                value={quiz.difficulty}
                onChange={handleQuizChange}
                className="mt-2 w-full rounded-lg border bg-background px-4 py-3 outline-none focus:ring-2 focus:ring-primary"
              >
                <option value="easy">Easy</option>
                <option value="medium">Medium</option>
                <option value="hard">Hard</option>
              </select>
            </div>

            {/* Duration */}
            <div>
              <label className="text-sm font-medium">
                Duration (minutes)
              </label>

              <input
                name="duration"
                type="number"
                min="1"
                value={quiz.duration}
                onChange={handleQuizChange}
                placeholder="30"
                className="mt-2 w-full rounded-lg border bg-background px-4 py-3 outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

          </div>
        </div>

        {/* Questions */}
        <div className="space-y-6">

          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-semibold">
                Questions
              </h2>

              <p className="text-sm text-muted-foreground mt-1">
                Add multiple-choice questions.
              </p>
            </div>

            <button
              type="button"
              onClick={addQuestion}
              className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:opacity-90"
            >
              <PlusCircle size={18} />
              Add Question
            </button>
          </div>

          {questions.map((question, questionIndex) => (
            <div
              key={questionIndex}
              className="rounded-xl border bg-card p-6 shadow-sm space-y-6"
            >

              {/* Question Header */}
              <div className="flex items-center justify-between">
                <h3 className="font-semibold">
                  Question {questionIndex + 1}
                </h3>

                <button
                  type="button"
                  onClick={() => removeQuestion(questionIndex)}
                  className="rounded-lg p-2 text-destructive hover:bg-destructive/10"
                  title="Remove question"
                >
                  <Trash2 size={18} />
                </button>
              </div>

              {/* Question */}
              <div>
                <label className="text-sm font-medium">
                  Question
                </label>

                <textarea
                  value={question.question}
                  onChange={(e) =>
                    handleQuestionChange(
                      questionIndex,
                      e.target.value
                    )
                  }
                  placeholder="Enter your question..."
                  rows={3}
                  className="mt-2 w-full rounded-lg border bg-background px-4 py-3 outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              {/* Options */}
              <div className="grid gap-4 md:grid-cols-2">

                {question.options.map((option, optionIndex) => (
                  <div key={optionIndex}>
                    <label className="text-sm font-medium">
                      Option {String.fromCharCode(65 + optionIndex)}
                    </label>

                    <input
                      value={option}
                      onChange={(e) =>
                        handleOptionChange(
                          questionIndex,
                          optionIndex,
                          e.target.value
                        )
                      }
                      placeholder={`Option ${String.fromCharCode(
                        65 + optionIndex
                      )}`}
                      className="mt-2 w-full rounded-lg border bg-background px-4 py-3 outline-none focus:ring-2 focus:ring-primary"
                    />
                  </div>
                ))}

              </div>

              {/* Correct Answer */}
              <div>
                <label className="text-sm font-medium">
                  Correct Answer
                </label>

                <select
                  value={question.correctAnswer}
                  onChange={(e) =>
                    handleCorrectAnswerChange(
                      questionIndex,
                      e.target.value
                    )
                  }
                  className="mt-2 w-full rounded-lg border bg-background px-4 py-3 outline-none focus:ring-2 focus:ring-primary"
                >
                  <option value="">
                    Select correct option
                  </option>

                  <option value="0">
                    Option A
                  </option>

                  <option value="1">
                    Option B
                  </option>

                  <option value="2">
                    Option C
                  </option>

                  <option value="3">
                    Option D
                  </option>
                </select>
              </div>

            </div>
          ))}

        </div>

        {/* Submit */}
        <div className="flex justify-end">
          <button
            type="submit"
            className="inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 font-medium text-primary-foreground hover:opacity-90"
          >
            <Save size={18} />
            Save Quiz
          </button>
        </div>

      </form>
    </div>
  );
}

export default AdminAddQuizPage;