import { useState } from "react";
import { useNavigate } from "react-router-dom";

const MockInterviewPage = () => {
  const navigate = useNavigate();

  const [company, setCompany] = useState("Google");
  const [type, setType] = useState("Technical");
  const [difficulty, setDifficulty] = useState("Easy");
  const [questions, setQuestions] = useState(5);

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-2">🎤 AI Mock Interview</h1>

      <p className="text-gray-600 mb-8">
        Practice interviews and improve your confidence before the real one.
      </p>

      <div className="bg-white shadow-lg rounded-xl p-6 max-w-3xl">

        {/* Company */}
        <div className="mb-5">
          <label className="block font-semibold mb-2">
            Select Company
          </label>

          <select
            className="w-full border rounded-lg p-3"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
          >
            <option>Google</option>
            <option>Microsoft</option>
            <option>Amazon</option>
            <option>TCS</option>
            <option>Infosys</option>
            <option>Accenture</option>
          </select>
        </div>

        {/* Interview Type */}
        <div className="mb-5">
          <label className="block font-semibold mb-2">
            Interview Type
          </label>

          <select
            className="w-full border rounded-lg p-3"
            value={type}
            onChange={(e) => setType(e.target.value)}
          >
            <option>Technical</option>
            <option>HR</option>
            <option>Behavioral</option>
          </select>
        </div>

        {/* Difficulty */}
        <div className="mb-5">
          <label className="block font-semibold mb-2">
            Difficulty
          </label>

          <select
            className="w-full border rounded-lg p-3"
            value={difficulty}
            onChange={(e) => setDifficulty(e.target.value)}
          >
            <option>Easy</option>
            <option>Medium</option>
            <option>Hard</option>
          </select>
        </div>

        {/* Questions */}
        <div className="mb-5">
          <label className="block font-semibold mb-2">
            Number of Questions
          </label>

          <select
            className="w-full border rounded-lg p-3"
            value={questions}
            onChange={(e) => setQuestions(Number(e.target.value))}
          >
            <option value={5}>5 Questions</option>
            <option value={10}>10 Questions</option>
            <option value={15}>15 Questions</option>
          </select>
        </div>

        {/* Summary */}
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-5 mb-6">

          <h3 className="text-xl font-bold mb-4">
            📋 Interview Summary
          </h3>

          <div className="space-y-2">
            <p>🏢 <strong>Company:</strong> {company}</p>
            <p>💼 <strong>Interview:</strong> {type}</p>
            <p>📈 <strong>Difficulty:</strong> {difficulty}</p>
            <p>❓ <strong>Questions:</strong> {questions}</p>
            <p>⏱ <strong>Estimated Time:</strong> {questions * 2} Minutes</p>
          </div>

        </div>

        {/* Tips */}

        <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-5 mb-6">

          <h3 className="font-bold text-lg mb-3">
            💡 Interview Tips
          </h3>

          <ul className="list-disc ml-5 space-y-2 text-gray-700">
            <li>Speak clearly and confidently.</li>
            <li>Answer in a structured way.</li>
            <li>Take a few seconds before answering.</li>
            <li>Maintain confidence throughout the interview.</li>
          </ul>

        </div>

        {/* Button */}

        <button
          onClick={() => navigate("/dashboard/mock-interview/session")}
          className="w-full bg-blue-600 hover:bg-blue-700 transition text-white py-3 rounded-lg text-lg font-semibold"
        >
          🚀 Start Interview
        </button>

      </div>
    </div>
  );
};

export default MockInterviewPage;