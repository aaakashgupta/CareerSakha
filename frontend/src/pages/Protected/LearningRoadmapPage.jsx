
import React, { useEffect, useMemo, useState } from "react";
import {
  CheckCircle2,
  Circle,
  BookOpen,
  Code2,
  Database,
  Brain,
  FileText,
  BriefcaseBusiness,
  Clock3,
  Target,
  TrendingUp,
  RotateCcw,
  Sparkles,
  ChevronDown,
  GraduationCap,
  Trophy,
  Lightbulb,
  Video,
  ExternalLink,
} from "lucide-react";

import {
  getLearningResources,
  allCareerDomains,
} from "../../data/learningResources";

import CareerDomainExplorer from "../../components/learning/CareerDomainExplorer";

const STORAGE_KEY = "careerSakhaRoadmapProgress";
const ASSESSMENT_KEY = "careerSakhaAssessment";

const roadmapTemplates = {
  "Frontend Development": [
    ["Web Fundamentals", "Build your foundation", "2 Weeks", "Beginner", "blue", BookOpen,
      ["HTML", "CSS", "JavaScript", "Responsive Web Design", "Git & GitHub"]],
    ["React Development", "Create modern interfaces", "3 Weeks", "Intermediate", "cyan", Code2,
      ["React Fundamentals", "Components & Props", "React Hooks", "React Router", "Tailwind CSS", "API Integration"]],
    ["Frontend Projects", "Build real-world interfaces", "2 Weeks", "Practical", "purple", BriefcaseBusiness,
      ["Portfolio Website", "Dashboard UI", "API Based Application", "Responsive Website"]],
    ["Backend Basics", "Understand how applications work", "2 Weeks", "Intermediate", "emerald", Database,
      ["HTTP & REST APIs", "Node.js Basics", "Express.js", "Authentication Basics"]],
    ["Placement Preparation", "Prepare for technical assessments", "4 Weeks", "Advanced", "orange", Brain,
      ["DSA Fundamentals", "JavaScript Interview Questions", "Aptitude", "SQL Basics", "Problem Solving"]],
    ["Resume & Portfolio", "Present your work professionally", "1 Week", "Career", "rose", FileText,
      ["Resume Building", "GitHub Profile", "LinkedIn Profile", "Portfolio Deployment"]],
    ["Interview Preparation", "Practice for your target role", "2 Weeks", "Career", "green", Trophy,
      ["Frontend Interview Questions", "React Interview Practice", "Technical Mock Interview", "HR Interview"]],
  ],

  "Backend Development": [
    ["Programming Fundamentals", "Strengthen your coding basics", "2 Weeks", "Beginner", "blue", Code2,
      ["JavaScript or Python", "Variables & Functions", "OOP Concepts", "Error Handling", "Git & GitHub"]],
    ["Backend Development", "Build server-side applications", "3 Weeks", "Intermediate", "cyan", Database,
      ["Node.js", "Express.js", "Routing & Controllers", "Middleware", "REST APIs"]],
    ["Database Management", "Work with application data", "2 Weeks", "Intermediate", "emerald", Database,
      ["SQL Fundamentals", "MongoDB", "Mongoose", "CRUD Operations", "Database Relationships"]],
    ["Authentication & Security", "Build secure applications", "2 Weeks", "Intermediate", "green", Brain,
      ["JWT Authentication", "Password Hashing", "Authorization", "API Security", "Validation"]],
    ["Backend Projects", "Apply your technical skills", "3 Weeks", "Practical", "purple", BriefcaseBusiness,
      ["REST API Project", "Authentication System", "Database Project", "Full-Stack Integration", "Deployment"]],
    ["Placement Preparation", "Prepare for technical assessments", "4 Weeks", "Advanced", "orange", Target,
      ["DSA", "DBMS", "Operating Systems", "Computer Networks", "SQL Queries"]],
    ["Resume & Interview", "Prepare for backend roles", "2 Weeks", "Career", "rose", FileText,
      ["Resume Building", "Backend Interview Questions", "System Design Basics", "HR Interview"]],
  ],

  "Full Stack Development": [
    ["Web Fundamentals", "Build your foundation", "2 Weeks", "Beginner", "blue", BookOpen,
      ["HTML", "CSS", "JavaScript", "Responsive Web Design", "Git & GitHub"]],
    ["Frontend Development", "Create modern interfaces", "3 Weeks", "Intermediate", "cyan", Code2,
      ["React Fundamentals", "Components & Props", "React Hooks", "React Router", "Tailwind CSS", "API Integration"]],
    ["Backend Development", "Understand server-side development", "3 Weeks", "Intermediate", "emerald", Database,
      ["Node.js", "Express.js", "REST APIs", "Authentication & JWT", "Middleware"]],
    ["Database Management", "Store and manage application data", "2 Weeks", "Intermediate", "green", Database,
      ["MongoDB", "Mongoose", "CRUD Operations", "Database Relationships", "Database Security"]],
    ["Practical Projects", "Turn knowledge into experience", "3 Weeks", "Practical", "purple", BriefcaseBusiness,
      ["Personal Portfolio", "Quiz Application", "CareerSakha Project", "E-Commerce Application", "Deploy a Full-Stack Project"]],
    ["Placement Preparation", "Prepare for technical assessments", "4 Weeks", "Advanced", "orange", Brain,
      ["Data Structures & Algorithms", "Aptitude & Logical Reasoning", "SQL Queries", "Operating Systems", "Computer Networks", "DBMS Fundamentals"]],
    ["Resume & Interview", "Prepare to present your skills", "2 Weeks", "Career", "rose", FileText,
      ["Resume Building", "LinkedIn Profile", "Technical Interview Practice", "HR Interview Questions", "Mock Interview"]],
  ],

  "AI / Machine Learning": [
    ["Programming Foundations", "Build your coding foundation", "3 Weeks", "Beginner", "blue", Code2,
      ["Python Basics", "Variables & Functions", "OOP in Python", "NumPy", "Git & GitHub"]],
    ["Mathematics for AI", "Understand the maths behind models", "3 Weeks", "Intermediate", "cyan", Brain,
      ["Linear Algebra Basics", "Statistics", "Probability", "Calculus Fundamentals", "Data Visualization"]],
    ["Data Analysis", "Prepare and understand datasets", "2 Weeks", "Intermediate", "emerald", Database,
      ["Pandas", "NumPy", "Data Cleaning", "Matplotlib", "Exploratory Data Analysis"]],
    ["Machine Learning", "Learn predictive modelling", "4 Weeks", "Advanced", "green", Brain,
      ["Supervised Learning", "Unsupervised Learning", "Regression", "Classification", "Model Evaluation"]],
    ["Deep Learning & AI", "Explore modern AI methods", "4 Weeks", "Advanced", "purple", Sparkles,
      ["Neural Networks", "TensorFlow or PyTorch", "NLP Basics", "Computer Vision Basics", "Generative AI Fundamentals"]],
    ["Practical AI Projects", "Build demonstrable projects", "3 Weeks", "Practical", "orange", BriefcaseBusiness,
      ["Prediction Project", "Text Classification", "Image Classification", "AI Application", "Deploy a Model"]],
    ["Career Preparation", "Prepare for AI/ML opportunities", "2 Weeks", "Career", "rose", FileText,
      ["AI Resume", "GitHub Portfolio", "ML Interview Questions", "DSA Basics", "Mock Interview"]],
  ],

  "Data Science": [
    ["Python Foundations", "Learn the core programming language", "2 Weeks", "Beginner", "blue", Code2,
      ["Python Basics", "Functions", "OOP", "Data Structures", "Git & GitHub"]],
    ["Statistics & Mathematics", "Build analytical foundations", "3 Weeks", "Intermediate", "cyan", Brain,
      ["Descriptive Statistics", "Probability", "Distributions", "Hypothesis Testing", "Correlation"]],
    ["Data Handling", "Work with real datasets", "3 Weeks", "Intermediate", "emerald", Database,
      ["NumPy", "Pandas", "Data Cleaning", "Excel", "SQL"]],
    ["Data Visualization", "Communicate insights clearly", "2 Weeks", "Intermediate", "green", TrendingUp,
      ["Matplotlib", "Seaborn", "Power BI Basics", "Dashboard Design", "Data Storytelling"]],
    ["Machine Learning Basics", "Discover patterns and predictions", "3 Weeks", "Advanced", "purple", Brain,
      ["Regression", "Classification", "Clustering", "Model Evaluation", "Scikit-learn"]],
    ["Data Science Projects", "Build a project portfolio", "3 Weeks", "Practical", "orange", BriefcaseBusiness,
      ["Exploratory Data Analysis", "Sales Analysis", "Prediction Project", "Dashboard Project", "Publish on GitHub"]],
    ["Career Preparation", "Prepare for data roles", "2 Weeks", "Career", "rose", FileText,
      ["Data Science Resume", "SQL Interview Questions", "Statistics Interview Questions", "Mock Interview"]],
  ],

  "Cyber Security": [
    ["Computer Fundamentals", "Understand computer systems", "2 Weeks", "Beginner", "blue", BookOpen,
      ["Computer Hardware Basics", "Operating Systems", "Networking Basics", "Linux Fundamentals", "Command Line"]],
    ["Networking", "Understand how networks communicate", "3 Weeks", "Intermediate", "cyan", Database,
      ["TCP/IP", "DNS & HTTP", "Ports & Protocols", "Routing Basics", "Network Troubleshooting"]],
    ["Linux & Security Basics", "Learn security fundamentals", "3 Weeks", "Intermediate", "emerald", Brain,
      ["Linux Commands", "User Permissions", "Cryptography Basics", "Security Principles", "System Hardening"]],
    ["Web Security", "Understand common web vulnerabilities", "3 Weeks", "Advanced", "green", Target,
      ["OWASP Top 10", "Authentication Security", "Input Validation", "Secure Configuration", "Web Security Labs"]],
    ["Security Tools & Labs", "Practice in legal environments", "3 Weeks", "Practical", "purple", BriefcaseBusiness,
      ["Wireshark Basics", "Nmap in Authorized Labs", "Log Analysis", "Vulnerability Assessment Labs", "Security Reports"]],
    ["Security Projects", "Demonstrate your knowledge", "2 Weeks", "Practical", "orange", Code2,
      ["Network Monitoring Lab", "Security Awareness Project", "Linux Hardening Lab", "Document Findings"]],
    ["Career Preparation", "Prepare for security roles", "2 Weeks", "Career", "rose", FileText,
      ["Cyber Security Resume", "Networking Questions", "Security Interview Practice", "Mock Interview"]],
  ],

  "Cloud Computing": [
    ["IT & Networking Foundations", "Build your infrastructure basics", "2 Weeks", "Beginner", "blue", BookOpen,
      ["Linux Basics", "Networking Fundamentals", "IP Addressing", "DNS", "Git & GitHub"]],
    ["Cloud Fundamentals", "Understand cloud platforms", "2 Weeks", "Beginner", "cyan", Database,
      ["Cloud Computing Concepts", "IaaS, PaaS & SaaS", "Virtual Machines", "Storage", "Cloud Networking"]],
    ["Cloud Platform", "Explore a cloud provider", "3 Weeks", "Intermediate", "emerald", BriefcaseBusiness,
      ["AWS or Azure Fundamentals", "Compute Services", "Cloud Storage", "Identity & Access", "Monitoring"]],
    ["DevOps Foundations", "Understand modern delivery", "3 Weeks", "Intermediate", "green", Code2,
      ["Docker Basics", "CI/CD Concepts", "Git Workflows", "Linux Administration", "Automation Basics"]],
    ["Cloud Security", "Learn secure cloud practices", "2 Weeks", "Advanced", "purple", Brain,
      ["IAM", "Network Security", "Secrets Management", "Backups", "Monitoring & Alerts"]],
    ["Practical Cloud Projects", "Build and deploy", "3 Weeks", "Practical", "orange", Target,
      ["Host a Website", "Deploy an API", "Dockerize an Application", "CI/CD Pipeline", "Cloud Documentation"]],
    ["Career Preparation", "Prepare for cloud roles", "2 Weeks", "Career", "rose", FileText,
      ["Cloud Resume", "Cloud Interview Questions", "Portfolio", "Mock Interview"]],
  ],

  "Government IT Jobs": [
    ["Computer Fundamentals", "Strengthen your technical foundation", "3 Weeks", "Beginner", "blue", BookOpen,
      ["Computer Fundamentals", "Operating Systems", "Computer Hardware", "Software Basics", "Computer Generations"]],
    ["Core Computer Subjects", "Prepare important IT topics", "4 Weeks", "Intermediate", "cyan", Database,
      ["DBMS", "SQL", "Computer Networks", "Data Structures", "Software Engineering"]],
    ["Programming & IT Skills", "Improve practical knowledge", "3 Weeks", "Intermediate", "emerald", Code2,
      ["C or C++ Basics", "Java or Python Basics", "OOP Concepts", "Web Technology", "Cyber Security Basics"]],
    ["Aptitude & Reasoning", "Build exam-solving ability", "4 Weeks", "Practice", "green", Brain,
      ["Quantitative Aptitude", "Logical Reasoning", "Verbal Ability", "Data Interpretation", "Time Management"]],
    ["General Awareness", "Prepare for exam-specific sections", "3 Weeks", "Practice", "purple", GraduationCap,
      ["Current Affairs", "General Knowledge", "Indian Economy Basics", "General Science", "Exam-Specific Awareness"]],
    ["Technical Practice", "Revise and test your knowledge", "3 Weeks", "Advanced", "orange", Target,
      ["Computer MCQs", "DBMS Practice", "Networking Practice", "Operating Systems Practice", "Mock Tests"]],
    ["Application & Interview", "Prepare for recruitment stages", "2 Weeks", "Career", "rose", FileText,
      ["Official Notification Checking", "Eligibility Verification", "Application Documents", "Technical Interview", "Document Verification Preparation"]],
  ],
};

const colorStyles = {
  blue: "bg-blue-50 text-blue-700 border-blue-100",
  cyan: "bg-cyan-50 text-cyan-700 border-cyan-100",
  emerald: "bg-emerald-50 text-emerald-700 border-emerald-100",
  green: "bg-green-50 text-green-700 border-green-100",
  purple: "bg-purple-50 text-purple-700 border-purple-100",
  orange: "bg-orange-50 text-orange-700 border-orange-100",
  rose: "bg-rose-50 text-rose-700 border-rose-100",
};

function readStorage(key, fallback) {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
}

function getAssessment() {
  return readStorage(ASSESSMENT_KEY, null);
}

function getSelectedDomain(assessment) {
  const savedDomain = assessment?.domainDetails;

  if (savedDomain?.topics?.length) {
    return savedDomain;
  }

  const target =
    assessment?.formData?.targetDomain ||
    assessment?.targetDomain ||
    assessment?.formData?.interest ||
    assessment?.interest ||
    "";

  return (
    allCareerDomains.find(
      (domain) => domain.id === target || domain.name === target
    ) || null
  );
}

function getCareerInterest(assessment) {
  const selectedDomain = getSelectedDomain(assessment);

  if (selectedDomain?.name) {
    return selectedDomain.name;
  }

  const interest =
    assessment?.formData?.interest ||
    assessment?.interest ||
    "";

  return roadmapTemplates[interest]
    ? interest
    : "Full Stack Development";
}

function buildRoadmap(career, assessment) {
  const selectedDomain = getSelectedDomain(assessment);

  if (selectedDomain?.topics?.length) {
    const topics = selectedDomain.topics;

    // Topics को तीन phases में बाँटें।
    // इससे किसी phase में खाली topics नहीं रहेंगे।
    const topicGroups = [[], [], []];

    topics.forEach((topic, index) => {
      topicGroups[index % 3].push(topic);
    });

    // यदि किसी domain में बहुत कम topics हैं,
    // तो खाली phase को हटा दें।
    const learningPhases = [
      {
        title: "Foundation & Fundamentals",
        subtitle: "Build your basic understanding",
        duration: "3 Weeks",
        level: "Beginner",
        color: "blue",
        icon: BookOpen,
      },
      {
        title: "Core Skills Development",
        subtitle: "Learn the essential skills for your career",
        duration: "3 Weeks",
        level: "Intermediate",
        color: "cyan",
        icon: Code2,
      },
      {
        title: "Advanced Learning",
        subtitle: "Develop deeper technical knowledge",
        duration: "3 Weeks",
        level: "Advanced",
        color: "emerald",
        icon: Brain,
      },
    ];

    const phases = learningPhases
      .map((phase, index) => ({
        ...phase,
        topics: topicGroups[index],
      }))
      .filter((phase) => phase.topics.length > 0);

    phases.push(
      {
        title: "Practical Projects",
        subtitle: "Apply your knowledge through projects",
        duration: "2 Weeks",
        level: "Practical",
        color: "purple",
        icon: BriefcaseBusiness,
        topics: [
          `${selectedDomain.name} Practical Project`,
          "Build a Portfolio Project",
          "Upload Project to GitHub",
        ],
      },
      {
        title: "Placement & Interview Preparation",
        subtitle: "Prepare for career opportunities",
        duration: "2 Weeks",
        level: "Career",
        color: "orange",
        icon: Trophy,
        topics: [
          "Resume Preparation",
          "Interview Practice",
          "Aptitude & Problem Solving",
        ],
      }
    );

    return phases.map((phase, index) => ({
      id: `domain-${selectedDomain.id || "selected"}-phase-${index + 1}`,
      ...phase,
    }));
  }

  const template =
    roadmapTemplates[career] ||
    roadmapTemplates["Full Stack Development"];

  return template.map((phase, index) => ({
    id: `phase-${index + 1}`,
    title: phase[0],
    subtitle: phase[1],
    duration: phase[2],
    level: phase[3],
    color: phase[4],
    icon: phase[5],
    topics: phase[6],
  }));
}

function getSubjectResources(career, topic) {
  const savedResources = getLearningResources(career, topic);

  if (savedResources?.hindi?.url && savedResources?.english?.url) {
    return savedResources;
  }

  const hindiQuery = encodeURIComponent(`${topic} full course Hindi`);
  const englishQuery = encodeURIComponent(`${topic} full course English`);

  return {
    hindi: {
      title: `${topic} Hindi Tutorials`,
      channel: "YouTube Hindi Learning",
      url: `https://www.youtube.com/results?search_query=${hindiQuery}`,
    },
    english: {
      title: `${topic} English Tutorials`,
      channel: "YouTube English Learning",
      url: `https://www.youtube.com/results?search_query=${englishQuery}`,
    },
  };
}

function ResourceLink({ language, resource }) {
  const isHindi = language === "hindi";

  return (
    <a
      href={resource.url}
      target="_blank"
      rel="noopener noreferrer"
      onClick={(event) => event.stopPropagation()}
      className={`inline-flex items-center gap-2 rounded-lg border px-3 py-2 text-xs font-semibold transition ${
        isHindi
          ? "border-orange-200 bg-orange-50 text-orange-700 hover:bg-orange-100"
          : "border-blue-200 bg-blue-50 text-blue-700 hover:bg-blue-100"
      }`}
      title={`${resource.title} on YouTube`}
    >
      <Video size={15} />
      {isHindi ? "Watch in Hindi" : "Watch in English"}
      <ExternalLink size={12} />
    </a>
  );
}

function LearningRoadmapPage() {
  const [assessment, setAssessment] = useState(getAssessment);
  const [completed, setCompleted] = useState(() =>
    readStorage(STORAGE_KEY, {})
  );
  const [expanded, setExpanded] = useState("");
  const [filter, setFilter] = useState("all");
  const [showReset, setShowReset] = useState(false);

  useEffect(() => {
    const refreshAssessment = () => {
      setAssessment(getAssessment());
      setExpanded("");
    };

    window.addEventListener("storage", refreshAssessment);
    window.addEventListener(
      "careerSakhaAssessmentUpdated",
      refreshAssessment
    );

    return () => {
      window.removeEventListener("storage", refreshAssessment);
      window.removeEventListener(
        "careerSakhaAssessmentUpdated",
        refreshAssessment
      );
    };
  }, []);

  const careerInterest = getCareerInterest(assessment);

  const roadmap = useMemo(
    () => buildRoadmap(careerInterest, assessment),
    [careerInterest, assessment]
  );

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(completed));
  }, [completed]);

  // नए roadmap में पहला phase default रूप से open रखें।
  useEffect(() => {
    if (roadmap.length > 0) {
      setExpanded((current) =>
        roadmap.some((phase) => phase.id === current)
          ? current
          : roadmap[0].id
      );
    }
  }, [roadmap]);

  const totalTopics = roadmap.reduce(
    (sum, phase) => sum + phase.topics.length,
    0
  );

  const completedTopics = roadmap.reduce(
    (sum, phase) =>
      sum +
      (completed[phase.id] || []).filter(
        (topic) => phase.topics.includes(topic)
      ).length,
    0
  );

  const percentage = totalTopics
    ? Math.round((completedTopics / totalTopics) * 100)
    : 0;

  const studentName =
    assessment?.formData?.name ||
    assessment?.name ||
    "";

  const studyHours =
    assessment?.formData?.studyHours ||
    assessment?.studyHours ||
    "";

  const toggleTopic = (phaseId, topic) => {
    setCompleted((previous) => {
      const current = previous[phaseId] || [];
      const exists = current.includes(topic);

      return {
        ...previous,
        [phaseId]: exists
          ? current.filter((item) => item !== topic)
          : [...current, topic],
      };
    });
  };

  const resetProgress = () => {
    setCompleted({});
    localStorage.removeItem(STORAGE_KEY);
    setShowReset(false);
  };

  const getPhaseProgress = (phase) => {
    const done = (completed[phase.id] || []).filter(
      (topic) => phase.topics.includes(topic)
    ).length;

    const phasePercentage = phase.topics.length
      ? Math.round((done / phase.topics.length) * 100)
      : 0;

    return { done, phasePercentage };
  };

  const visibleRoadmap = roadmap.filter((phase) => {
    const { done } = getPhaseProgress(phase);

    if (filter === "completed") {
      return phase.topics.length > 0 && done === phase.topics.length;
    }

    if (filter === "pending") {
      return done < phase.topics.length;
    }

    return true;
  });

  const nextPhase = roadmap.find((phase) => {
    const { done } = getPhaseProgress(phase);
    return done < phase.topics.length;
  });

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-6 text-slate-900 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl space-y-7">

        <CareerDomainExplorer />

        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-indigo-600">
              <Sparkles size={16} />
              CAREERSAKHA LEARNING CENTER
            </div>

            <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
              Your Learning Roadmap
            </h1>

            <p className="mt-2 text-sm text-slate-500 sm:text-base">
              Learn step by step. Track your progress. Build your future.
            </p>

            {studentName && (
              <p className="mt-2 text-sm font-medium text-indigo-600">
                Welcome, {studentName}
              </p>
            )}
          </div>

          <button
            onClick={() => setShowReset(true)}
            className="inline-flex items-center justify-center gap-2 self-start rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-600 shadow-sm transition hover:border-red-200 hover:text-red-600 sm:self-center"
          >
            <RotateCcw size={16} />
            Reset Progress
          </button>
        </div>

        <div className="rounded-2xl border border-indigo-100 bg-white p-5 shadow-sm">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-3">
              <div className="rounded-xl bg-indigo-50 p-3 text-indigo-600">
                <Target size={22} />
              </div>

              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-indigo-600">
                  Your selected career path
                </p>

                <h2 className="mt-1 text-lg font-bold text-slate-900">
                  {careerInterest}
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                  {assessment
                    ? "This roadmap uses your selected Career Assessment domain."
                    : "Complete Career Assessment to personalize this roadmap."}
                </p>
              </div>
            </div>

            {studyHours && (
              <div className="rounded-xl bg-slate-50 px-4 py-3">
                <p className="text-xs text-slate-500">
                  Daily study preference
                </p>

                <p className="mt-1 font-bold text-slate-800">
                  {studyHours} {Number(studyHours) === 1 ? "hour" : "hours"}
                </p>
              </div>
            )}
          </div>
        </div>

        <div className="grid gap-5 lg:grid-cols-3">
          <div className="rounded-3xl bg-gradient-to-br from-indigo-700 via-indigo-600 to-violet-600 p-6 text-white shadow-lg lg:col-span-2">
            <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
              <div>
                <div className="flex items-center gap-2 text-sm text-indigo-100">
                  <Target size={17} />
                  YOUR OVERALL PROGRESS
                </div>

                <div className="mt-3 text-5xl font-extrabold">
                  {percentage}%
                </div>

                <p className="mt-2 text-sm text-indigo-100">
                  {completedTopics} of {totalTopics} topics completed
                </p>
              </div>

              <div className="flex h-28 w-28 items-center justify-center rounded-full border-[8px] border-white/20 sm:h-32 sm:w-32">
                <div className="text-center">
                  <TrendingUp className="mx-auto mb-1" size={22} />
                  <span className="text-2xl font-bold">
                    {percentage}%
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-7 h-3 overflow-hidden rounded-full bg-white/20">
              <div
                className="h-full rounded-full bg-white transition-all duration-500"
                style={{ width: `${percentage}%` }}
              />
            </div>

            <p className="mt-3 text-xs text-indigo-100">
              Your progress is saved automatically on this device.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4 lg:grid-cols-1">
            <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                <CheckCircle2 size={21} />
              </div>

              <p className="text-2xl font-bold">{completedTopics}</p>
              <p className="mt-1 text-sm text-slate-500">
                Topics Completed
              </p>
            </div>

            <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-amber-50 text-amber-600">
                <GraduationCap size={21} />
              </div>

              <p className="text-2xl font-bold">{roadmap.length}</p>
              <p className="mt-1 text-sm text-slate-500">
                Learning Phases
              </p>
            </div>
          </div>
        </div>

        {nextPhase ? (
          <div className="flex flex-col justify-between gap-4 rounded-2xl border border-indigo-100 bg-indigo-50 p-5 sm:flex-row sm:items-center">
            <div className="flex items-start gap-3">
              <div className="rounded-xl bg-white p-3 text-indigo-600 shadow-sm">
                <BookOpen size={22} />
              </div>

              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-indigo-600">
                  Continue Learning
                </p>

                <h2 className="mt-1 text-lg font-bold text-slate-900">
                  {nextPhase.title}
                </h2>

                <p className="mt-1 text-sm text-slate-600">
                  {nextPhase.subtitle}
                </p>
              </div>
            </div>

            <button
              onClick={() => {
                setExpanded(nextPhase.id);

                document
                  .getElementById(`phase-${nextPhase.id}`)
                  ?.scrollIntoView({
                    behavior: "smooth",
                    block: "center",
                  });
              }}
              className="rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700"
            >
              Continue Phase
            </button>
          </div>
        ) : (
          <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-5">
            <div className="flex items-center gap-3">
              <Trophy className="text-emerald-600" size={28} />

              <div>
                <h2 className="font-bold text-emerald-800">
                  Roadmap Completed!
                </h2>

                <p className="text-sm text-emerald-700">
                  Great work! You have completed all the topics in this roadmap.
                </p>
              </div>
            </div>
          </div>
        )}

        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-2xl font-bold">Learning Journey</h2>

            <p className="mt-1 text-sm text-slate-500">
              Complete each topic to track your journey.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {[
              { id: "all", label: "All Phases" },
              { id: "pending", label: "In Progress" },
              { id: "completed", label: "Completed" },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => setFilter(item.id)}
                className={`rounded-xl px-4 py-2 text-sm font-semibold transition ${
                  filter === item.id
                    ? "bg-indigo-600 text-white shadow-sm"
                    : "border border-slate-200 bg-white text-slate-600 hover:bg-slate-100"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          {visibleRoadmap.length === 0 && (
            <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center text-slate-500">
              No phases found in this filter.
            </div>
          )}

          {visibleRoadmap.map((phase, index) => {
            const Icon = phase.icon;
            const { done, phasePercentage } = getPhaseProgress(phase);

            const isExpanded = expanded === phase.id;
            const isComplete = phasePercentage === 100;

            return (
              <div
                id={`phase-${phase.id}`}
                key={phase.id}
                className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:shadow-md"
              >
                <button
                  onClick={() =>
                    setExpanded(isExpanded ? "" : phase.id)
                  }
                  className="flex w-full flex-col gap-4 p-5 text-left sm:flex-row sm:items-center sm:justify-between sm:p-6"
                >
                  <div className="flex items-center gap-4">
                    <div
                      className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border ${
                        colorStyles[phase.color] || colorStyles.blue
                      }`}
                    >
                      <Icon size={23} />
                    </div>

                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-xs font-bold uppercase tracking-wide text-slate-400">
                          PHASE {index + 1}
                        </span>

                        {isComplete && (
                          <span className="rounded-full bg-emerald-50 px-2 py-1 text-xs font-semibold text-emerald-700">
                            Completed
                          </span>
                        )}
                      </div>

                      <h3 className="mt-1 text-lg font-bold text-slate-900">
                        {phase.title}
                      </h3>

                      <p className="mt-1 text-sm text-slate-500">
                        {phase.subtitle}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-5 sm:justify-end">
                    <div className="text-left sm:text-right">
                      <p className="text-sm font-bold text-slate-800">
                        {done}/{phase.topics.length} Topics
                      </p>

                      <p className="mt-1 text-xs text-slate-500">
                        {phase.duration} · {phase.level}
                      </p>
                    </div>

                    <ChevronDown
                      size={20}
                      className={`shrink-0 text-slate-400 transition-transform ${
                        isExpanded ? "rotate-180" : ""
                      }`}
                    />
                  </div>
                </button>

                <div className="px-5 pb-4 sm:px-6">
                  <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${
                        isComplete ? "bg-emerald-500" : "bg-indigo-500"
                      }`}
                      style={{ width: `${phasePercentage}%` }}
                    />
                  </div>

                  <p className="mt-2 text-right text-xs font-semibold text-slate-500">
                    {phasePercentage}% complete
                  </p>
                </div>

                {isExpanded && (
                  <div className="border-t border-slate-100 bg-slate-50/70 p-5 sm:p-6">
                    <div className="mb-4 flex items-center gap-2 text-sm font-semibold text-slate-700">
                      <BookOpen size={17} />
                      Topics to learn
                    </div>

                    <div className="grid gap-3 sm:grid-cols-2">
                      {phase.topics.map((topic) => {
                        const isDone =
                          completed[phase.id]?.includes(topic) || false;

                        const resources = getSubjectResources(
                          careerInterest,
                          topic
                        );

                        return (
                          <div
                            key={topic}
                            className={`rounded-xl border p-4 transition ${
                              isDone
                                ? "border-emerald-200 bg-emerald-50"
                                : "border-slate-200 bg-white hover:border-indigo-200"
                            }`}
                          >
                            <button
                              type="button"
                              onClick={() =>
                                toggleTopic(phase.id, topic)
                              }
                              className="flex w-full items-center gap-3 text-left"
                            >
                              {isDone ? (
                                <CheckCircle2
                                  className="shrink-0 text-emerald-600"
                                  size={20}
                                />
                              ) : (
                                <Circle
                                  className="shrink-0 text-slate-400"
                                  size={20}
                                />
                              )}

                              <span
                                className={`text-sm font-semibold ${
                                  isDone
                                    ? "text-emerald-800 line-through"
                                    : "text-slate-700"
                                }`}
                              >
                                {topic}
                              </span>
                            </button>

                            <div className="mt-3 border-t border-slate-100 pt-3">
                              <p className="mb-2 text-xs font-medium text-slate-500">
                                Learn this topic:
                              </p>

                              <div className="flex flex-wrap gap-2">
                                <ResourceLink
                                  language="hindi"
                                  resource={resources.hindi}
                                />

                                <ResourceLink
                                  language="english"
                                  resource={resources.english}
                                />
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    <div className="mt-5 flex items-center gap-2 text-xs text-slate-500">
                      <Clock3 size={14} />
                      Suggested duration: {phase.duration}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <div className="flex items-start gap-3">
            <Lightbulb
              className="mt-1 shrink-0 text-indigo-600"
              size={20}
            />

            <div>
              <h3 className="font-bold text-slate-900">
                Your personalized learning path
              </h3>

              <p className="mt-1 text-sm leading-6 text-slate-500">
                This roadmap uses your selected Career Assessment domain
                and its available topics. Topic completion is saved on this
                device. YouTube buttons open subject-specific learning
                searches in Hindi and English. Review the instructor and
                content before following a course. Live AI recommendations
                and adaptive scheduling will be connected through the
                backend later.
              </p>
            </div>
          </div>
        </div>

        {showReset && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4">
            <div className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-2xl">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-red-50 text-red-600">
                <RotateCcw size={23} />
              </div>

              <h3 className="text-lg font-bold">
                Reset your progress?
              </h3>

              <p className="mt-2 text-sm leading-6 text-slate-500">
                All completed topics will be marked incomplete.
                This action cannot be undone.
              </p>

              <div className="mt-6 flex gap-3">
                <button
                  onClick={() => setShowReset(false)}
                  className="flex-1 rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                >
                  Cancel
                </button>

                <button
                  onClick={resetProgress}
                  className="flex-1 rounded-xl bg-red-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-red-700"
                >
                  Reset
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default LearningRoadmapPage;
