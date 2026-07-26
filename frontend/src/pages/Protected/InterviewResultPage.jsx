import { useNavigate } from "react-router-dom";

const InterviewResultPage = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-xl p-8">

        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-green-600">
            🎉 Interview Completed
          </h1>

          <p className="text-gray-500 mt-2">
            Great Job! Here is your interview performance.
          </p>
        </div>

        {/* Overall Score */}

        <div className="bg-blue-50 rounded-xl p-6 text-center mb-8">
          <h2 className="text-xl font-semibold mb-3">
            Overall Score
          </h2>

          <h1 className="text-6xl font-bold text-blue-600">
            85%
          </h1>
        </div>

        {/* Score Cards */}

        <div className="grid md:grid-cols-3 gap-5 mb-8">

          <div className="bg-green-100 rounded-xl p-5 text-center">
            <h3 className="font-bold text-lg">
              💻 Technical
            </h3>

            <p className="text-3xl font-bold mt-3">
              90%
            </p>
          </div>

          <div className="bg-yellow-100 rounded-xl p-5 text-center">
            <h3 className="font-bold text-lg">
              🗣 Communication
            </h3>

            <p className="text-3xl font-bold mt-3">
              80%
            </p>
          </div>

          <div className="bg-purple-100 rounded-xl p-5 text-center">
            <h3 className="font-bold text-lg">
              😎 Confidence
            </h3>

            <p className="text-3xl font-bold mt-3">
              85%
            </p>
          </div>

        </div>

        {/* AI Feedback */}

        <div className="bg-gray-100 rounded-xl p-6 mb-8">

          <h2 className="text-xl font-bold mb-4">
            🤖 AI Feedback
          </h2>

          <ul className="list-disc ml-6 space-y-2">
            <li>Excellent technical knowledge.</li>
            <li>Improve communication with shorter answers.</li>
            <li>Maintain eye contact and confidence.</li>
            <li>Practice HR questions regularly.</li>
          </ul>

        </div>

        {/* Buttons */}

        <div className="flex gap-4">

          <button
            onClick={() => navigate("/dashboard/mock-interview")}
            className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold"
          >
            🔄 Retake Interview
          </button>

          <button
            onClick={() => navigate("/dashboard")}
            className="flex-1 bg-gray-700 hover:bg-gray-800 text-white py-3 rounded-lg font-semibold"
          >
            🏠 Dashboard
          </button>

        </div>

      </div>
    </div>
  );
};

export default InterviewResultPage;