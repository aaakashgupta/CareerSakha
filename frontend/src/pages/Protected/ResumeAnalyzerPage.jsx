import React from "react";
import { Upload, FileText, Star, CheckCircle } from "lucide-react";

function ResumeAnalyzerPage() {
  return (
    <div className="p-6 max-w-6xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold">Resume Analyzer</h1>
        <p className="text-gray-500 mt-2">
          Upload your resume and get an AI-powered ATS analysis.
        </p>
      </div>

      {/* Upload Card */}
      <div className="border-2 border-dashed rounded-2xl p-10 text-center hover:border-indigo-500 transition">
        <Upload size={60} className="mx-auto text-indigo-600 mb-4" />

        <h2 className="text-2xl font-semibold">
          Upload Your Resume
        </h2>

        <p className="text-gray-500 mt-2">
          Drag & Drop your PDF or click below.
        </p>

        <button className="mt-6 bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-xl">
          Choose PDF
        </button>
      </div>

      {/* Results */}
      <div className="grid md:grid-cols-3 gap-6 mt-10">

        {/* ATS Score */}
        <div className="border rounded-2xl p-6 shadow">
          <Star className="text-yellow-500 mb-3" size={35} />
          <h3 className="font-bold text-xl">ATS Score</h3>
          <p className="text-5xl font-bold mt-4 text-indigo-600">
            85%
          </p>
        </div>

        {/* Skills */}
        <div className="border rounded-2xl p-6 shadow">
          <FileText className="text-blue-500 mb-3" size={35} />
          <h3 className="font-bold text-xl mb-4">
            Skills Found
          </h3>

          <ul className="space-y-2">
            <li>✔ React</li>
            <li>✔ Node.js</li>
            <li>✔ Express.js</li>
            <li>✔ MongoDB</li>
          </ul>
        </div>

        {/* Suggestions */}
        <div className="border rounded-2xl p-6 shadow">
          <CheckCircle className="text-green-500 mb-3" size={35} />
          <h3 className="font-bold text-xl mb-4">
            AI Suggestions
          </h3>

          <ul className="space-y-2 text-sm">
            <li>• Add more quantified achievements.</li>
            <li>• Improve project descriptions.</li>
            <li>• Add technical certifications.</li>
            <li>• Include LinkedIn & GitHub profile.</li>
          </ul>
        </div>

      </div>
    </div>
  );
}

export default ResumeAnalyzerPage;