import React from "react";
import {
  CheckCircle,
  BookOpen,
  Code,
  Database,
  Brain,
  FileText,
  Briefcase,
} from "lucide-react";

const roadmap = [
  {
    title: "Phase 1 - Web Fundamentals",
    icon: <BookOpen className="text-blue-600" />,
    topics: ["HTML", "CSS", "JavaScript", "Git & GitHub"],
  },
  {
    title: "Phase 2 - React Development",
    icon: <Code className="text-cyan-600" />,
    topics: ["React", "React Router", "Tailwind CSS", "API Integration"],
  },
  {
    title: "Phase 3 - Backend Development",
    icon: <Database className="text-green-600" />,
    topics: ["Node.js", "Express.js", "REST API", "Authentication"],
  },
  {
    title: "Phase 4 - Database",
    icon: <Database className="text-emerald-600" />,
    topics: ["MongoDB", "Mongoose", "CRUD Operations"],
  },
  {
    title: "Phase 5 - MERN Projects",
    icon: <Briefcase className="text-purple-600" />,
    topics: [
      "Portfolio",
      "Quiz App",
      "CareerSakha",
      "E-Commerce Project",
    ],
  },
  {
    title: "Phase 6 - Placement Preparation",
    icon: <Brain className="text-orange-600" />,
    topics: [
      "DSA",
      "Aptitude",
      "SQL",
      "Computer Networks",
      "Operating System",
    ],
  },
  {
    title: "Phase 7 - Resume & Interview",
    icon: <FileText className="text-red-600" />,
    topics: [
      "Resume Building",
      "LinkedIn",
      "Mock Interview",
      "HR Questions",
    ],
  },
];

function LearningRoadmapPage() {
  return (
    <div className="p-6">
      <h1 className="text-4xl font-bold mb-2">
        AI Learning Roadmap
      </h1>

      <p className="text-gray-500 mb-8">
        Follow this roadmap to become placement-ready.
      </p>

      <div className="grid gap-6 md:grid-cols-2">
        {roadmap.map((phase, index) => (
          <div
            key={index}
            className="border rounded-2xl p-6 shadow-sm hover:shadow-lg transition"
          >
            <div className="flex items-center gap-3 mb-4">
              {phase.icon}
              <h2 className="text-xl font-bold">
                {phase.title}
              </h2>
            </div>

            <ul className="space-y-2">
              {phase.topics.map((topic, i) => (
                <li
                  key={i}
                  className="flex items-center gap-2"
                >
                  <CheckCircle
                    size={18}
                    className="text-green-500"
                  />
                  {topic}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}

export default LearningRoadmapPage;