import { useState } from "react";

const InterviewSessionPage = () => {
  const questions = [
    "Tell me about yourself.",
    "What are your strengths?",
    "Why do you want to join our company?",
    "Explain React Hooks.",
    "Where do you see yourself in 5 years?"
  ];

  const [currentQuestion, setCurrentQuestion] = useState(0);

  const nextQuestion = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    }
  };

  const previousQuestion = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  return (
    <div className="p-6">
      <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-lg p-8">

        <h1 className="text-3xl font-bold mb-6">
          🎤 AI Mock Interview
        </h1>

        <div className="mb-6">
          <p className="text-gray-500">
            Question {currentQuestion + 1} / {questions.length}
          </p>

          <div className="w-full bg-gray-200 h-3 rounded-full mt-2">
            <div
              className="bg-blue-600 h-3 rounded-full"
              style={{
                width: `${((currentQuestion + 1) / questions.length) * 100}%`,
              }}
            ></div>
          </div>
        </div>

        <div className="bg-gray-100 rounded-xl p-6 mb-6">
          <h2 className="text-xl font-semibold mb-3">
            {questions[currentQuestion]}
          </h2>
        </div>

        <textarea
          rows="6"
          placeholder="Type your answer here..."
          className="w-full border rounded-lg p-4 mb-6"
        />

        <div className="flex justify-between">

          <button
            onClick={previousQuestion}
            disabled={currentQuestion === 0}
            className="bg-gray-500 text-white px-6 py-2 rounded-lg disabled:opacity-50"
          >
            Previous
          </button>

          <button
            onClick={nextQuestion}
            disabled={currentQuestion === questions.length - 1}
            className="bg-blue-600 text-white px-6 py-2 rounded-lg disabled:opacity-50"
          >
            Next
          </button>

        </div>

      </div>
    </div>
  );
};

export default InterviewSessionPage;