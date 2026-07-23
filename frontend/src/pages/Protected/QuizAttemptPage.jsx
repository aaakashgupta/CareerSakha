import React, { useState } from "react";
import { useParams } from "react-router";

function QuizAttemptPage() {
  const { quizId } = useParams();

  const questions = [
    {
      id: 1,
      question: "What is React?",
      options: ["Library", "Framework", "Database", "Language"],
    },
    {
      id: 2,
      question: "Who developed React?",
      options: ["Google", "Meta", "Microsoft", "Amazon"],
    },
  ];

  const [currentQuestion, setCurrentQuestion] = useState(0);

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold mb-4">
        Quiz Attempt
      </h1>

      <p className="mb-4">Quiz ID: {quizId}</p>

      <div className="border rounded-lg p-5">
        <h2 className="font-bold text-xl mb-4">
          Question {currentQuestion + 1} of {questions.length}
        </h2>

        <p className="mb-4">
          {questions[currentQuestion].question}
        </p>

        <div className="flex flex-col gap-3">
          {questions[currentQuestion].options.map((option, index) => (
            <button
              key={index}
              className="border p-3 rounded text-left hover:bg-gray-100"
            >
              {option}
            </button>
          ))}
        </div>

        <div className="mt-6 flex gap-3">
          <button
            disabled={currentQuestion === 0}
            onClick={() =>
              setCurrentQuestion(currentQuestion - 1)
            }
            className="border px-4 py-2 rounded"
          >
            Previous
          </button>

          <button
            onClick={() =>
              setCurrentQuestion(currentQuestion + 1)
            }
            disabled={
              currentQuestion === questions.length - 1
            }
            className="bg-blue-600 text-white px-4 py-2 rounded"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
}

export default QuizAttemptPage;