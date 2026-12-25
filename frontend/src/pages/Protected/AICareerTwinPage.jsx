
import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  Sparkles,
  BrainCircuit,
  Target,
  TrendingUp,
  BriefcaseBusiness,
  GraduationCap,
  Code2,
  MessageCircle,
  Send,
  ArrowUpRight,
  CheckCircle2,
  Circle,
  Clock3,
  Lightbulb,
  Rocket,
  ShieldCheck,
  Zap,
  BookOpen,
  ChevronRight,
  RefreshCw,
  UserRound,
  BarChart3,
  Compass,
  Award,
  LockKeyhole,
  Bot,
  Star,
  MapPin,
  Layers3,
  AlertCircle,
} from "lucide-react";

const PROFILE_KEY = "careerSakhaProfile";
const ASSESSMENT_KEY = "careerSakhaAssessment";
const ROADMAP_KEY = "careerSakhaCareerTwinRoadmap";

const careerPaths = [
  {
    title: "Frontend Developer",
    category: "Development",
    icon: Code2,
    description: "Build responsive websites and modern user interfaces.",
    skills: ["HTML", "CSS", "JavaScript", "React", "Git"],
    color: "from-blue-500 to-cyan-500",
    demand: "Web Development",
  },
  {
    title: "Backend Developer",
    category: "Development",
    icon: Layers3,
    description: "Build APIs, server-side systems and database solutions.",
    skills: ["Node.js", "Express", "MongoDB", "SQL", "API"],
    color: "from-violet-500 to-purple-500",
    demand: "Software Engineering",
  },
  {
    title: "Data Analyst",
    category: "Data",
    icon: BarChart3,
    description: "Convert raw data into useful business insights.",
    skills: ["Excel", "SQL", "Python", "Power BI", "Statistics"],
    color: "from-emerald-500 to-teal-500",
    demand: "Data & Analytics",
  },
  {
    title: "Software Engineer",
    category: "Engineering",
    icon: BrainCircuit,
    description: "Design, develop and maintain software applications.",
    skills: ["Programming", "DSA", "OOP", "DBMS", "Git"],
    color: "from-orange-500 to-amber-500",
    demand: "Software Engineering",
  },
  {
    title: "AI / ML Engineer",
    category: "Artificial Intelligence",
    icon: Sparkles,
    description: "Work with machine learning models and intelligent systems.",
    skills: ["Python", "Statistics", "Machine Learning", "SQL", "Math"],
    color: "from-pink-500 to-rose-500",
    demand: "Artificial Intelligence",
  },
  {
    title: "Cloud / DevOps Engineer",
    category: "Cloud",
    icon: Rocket,
    description: "Work on cloud infrastructure, deployment and automation.",
    skills: ["Linux", "AWS", "Docker", "Git", "Networking"],
    color: "from-indigo-500 to-blue-500",
    demand: "Cloud Engineering",
  },
];

const initialRoadmap = [
  {
    week: "Week 1",
    title: "Programming Foundations",
    description: "Revise programming fundamentals and problem-solving.",
    tasks: ["Choose your primary programming language", "Revise variables, loops and functions", "Solve 10 beginner coding problems"],
  },
  {
    week: "Week 2",
    title: "Core Computer Science",
    description: "Build a foundation in important computer science subjects.",
    tasks: ["Revise OOP concepts", "Study DBMS and SQL basics", "Understand operating system fundamentals"],
  },
  {
    week: "Week 3",
    title: "Data Structures & Algorithms",
    description: "Improve logical thinking and coding ability.",
    tasks: ["Study arrays and strings", "Practice sorting and searching", "Solve 10 DSA questions"],
  },
  {
    week: "Week 4",
    title: "Projects & Resume",
    description: "Build proof of your skills and improve your profile.",
    tasks: ["Create or improve one project", "Update your resume", "Add project details to your portfolio"],
  },
  {
    week: "Week 5",
    title: "Interview Preparation",
    description: "Prepare for technical and HR interviews.",
    tasks: ["Practice technical interview questions", "Prepare your introduction", "Complete one mock interview"],
  },
  {
    week: "Week 6",
    title: "Placement Preparation",
    description: "Prepare your applications and assess your progress.",
    tasks: ["Research target company requirements", "Practice aptitude questions", "Review your skill gaps"],
  },
];

const normalize = (value) => String(value || "").trim().toLowerCase();

function readStorage(key) {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : null;
  } catch {
    return null;
  }
}

function getStudentData() {
  const profile = readStorage(PROFILE_KEY) || {};
  const assessment = readStorage(ASSESSMENT_KEY) || {};

  const skills = [
    ...(Array.isArray(profile.skills) ? profile.skills : []),
    ...(Array.isArray(assessment.skills) ? assessment.skills : []),
  ]
    .map((item) => typeof item === "string" ? item : item?.name || item?.skill || "")
    .filter(Boolean);

  return {
    name:
      profile.fullName ||
      profile.name ||
      assessment.name ||
      "Student",
    education:
      profile.degree ||
      assessment.degree ||
      "Education details not added",
    branch:
      profile.branch ||
      assessment.branch ||
      "IT / Computer Science",
    graduationYear:
      profile.graduationYear ||
      assessment.graduationYear ||
      "Not added",
    skills: [...new Set(skills)],
    interest:
      profile.interest ||
      assessment.interest ||
      assessment.dreamCompany ||
      "",
    targetRole:
      profile.targetRole ||
      profile.preferredRole ||
      assessment.targetRole ||
      assessment.dreamCompany ||
      "",
    studyHours:
      assessment.studyHours ||
      profile.studyHours ||
      "Not added",
    location:
      profile.city ||
      profile.location ||
      "Location not added",
  };
}

function getInitialRoadmap() {
  const saved = readStorage(ROADMAP_KEY);
  return saved && typeof saved === "object" ? saved : {};
}

function ProgressRing({ value = 0, label = "Progress" }) {
  const safeValue = Math.max(0, Math.min(100, value));
  const circumference = 2 * Math.PI * 42;
  const offset = circumference - (safeValue / 100) * circumference;

  return (
    <div className="relative flex h-36 w-36 items-center justify-center">
      <svg className="h-36 w-36 -rotate-90" viewBox="0 0 100 100">
        <circle
          cx="50"
          cy="50"
          r="42"
          fill="none"
          stroke="currentColor"
          strokeWidth="8"
          className="text-slate-200 dark:text-slate-700"
        />
        <circle
          cx="50"
          cy="50"
          r="42"
          fill="none"
          stroke="url(#careerGradient)"
          strokeWidth="8"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          className="transition-all duration-700"
        />
        <defs>
          <linearGradient id="careerGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#8b5cf6" />
            <stop offset="100%" stopColor="#06b6d4" />
          </linearGradient>
        </defs>
      </svg>
      <div className="absolute text-center">
        <div className="text-3xl font-black text-slate-900 dark:text-white">
          {safeValue}%
        </div>
        <div className="text-xs text-slate-500">{label}</div>
      </div>
    </div>
  );
}

function SectionHeading({ eyebrow, title, description, icon: Icon }) {
  return (
    <div className="mb-5 flex items-start gap-3">
      {Icon && (
        <div className="rounded-xl bg-violet-100 p-2.5 text-violet-700 dark:bg-violet-500/15 dark:text-violet-300">
          <Icon size={21} />
        </div>
      )}
      <div>
        {eyebrow && (
          <p className="mb-1 text-xs font-bold uppercase tracking-[0.16em] text-violet-600 dark:text-violet-400">
            {eyebrow}
          </p>
        )}
        <h2 className="text-xl font-bold text-slate-900 dark:text-white sm:text-2xl">
          {title}
        </h2>
        {description && (
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            {description}
          </p>
        )}
      </div>
    </div>
  );
}

export default function AICareerTwinPage() {
  const student = useMemo(() => getStudentData(), []);
  const [activeTab, setActiveTab] = useState("overview");
  const [roadmap, setRoadmap] = useState(getInitialRoadmap);
  const [chatInput, setChatInput] = useState("");
  const [messages, setMessages] = useState([]);
  const [selectedCareer, setSelectedCareer] = useState(null);

  const knownSkills = student.skills.map(normalize);

  const matchedCareers = useMemo(() => {
    return careerPaths.map((career) => {
      const matched = career.skills.filter((skill) =>
        knownSkills.some((known) => known.includes(normalize(skill)) || normalize(skill).includes(known))
      );

      const matchScore = Math.round((matched.length / career.skills.length) * 100);

      return {
        ...career,
        matched,
        missing: career.skills.filter((skill) => !matched.includes(skill)),
        matchScore,
      };
    }).sort((a, b) => b.matchScore - a.matchScore);
  }, [knownSkills]);

  const bestCareer = matchedCareers[0];
  const completedTasks = Object.values(roadmap).filter(Boolean).length;
  const totalTasks = initialRoadmap.reduce((total, item) => total + item.tasks.length, 0);
  const readiness = totalTasks
    ? Math.round((completedTasks / totalTasks) * 100)
    : 0;

  const hasProfile = Boolean(
    student.skills.length ||
    student.education !== "Education details not added" ||
    student.targetRole ||
    student.interest
  );

  const toggleTask = (weekIndex, taskIndex) => {
    const key = `${weekIndex}-${taskIndex}`;
    const updated = { ...roadmap, [key]: !roadmap[key] };
    setRoadmap(updated);

    try {
      localStorage.setItem(ROADMAP_KEY, JSON.stringify(updated));
    } catch {
      // Storage may be unavailable.
    }
  };

  const sendMessage = (event) => {
    event.preventDefault();

    const question = chatInput.trim();
    if (!question) return;

    setMessages((previous) => [
      ...previous,
      {
        id: Date.now(),
        text: question,
        sender: "user",
      },
    ]);

    setChatInput("");
  };

  const tabs = [
    { id: "overview", label: "Overview", icon: Compass },
    { id: "skills", label: "Skill Gap", icon: Target },
    { id: "careers", label: "Career Paths", icon: BriefcaseBusiness },
    { id: "roadmap", label: "My Roadmap", icon: BookOpen },
    { id: "assistant", label: "AI Assistant", icon: MessageCircle },
  ];

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-6 text-slate-900 dark:bg-[#080d1b] dark:text-white sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl space-y-7">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col justify-between gap-5 md:flex-row md:items-center"
        >
          <div>
            <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-violet-600 dark:text-violet-400">
              <Sparkles size={16} />
              CAREERSAKHA INTELLIGENCE
            </div>
            <h1 className="text-3xl font-black tracking-tight sm:text-4xl">
              Your AI Career Twin
            </h1>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500 dark:text-slate-400">
              Understand your strengths, discover career opportunities and
              build a preparation plan around your goals.
            </p>
          </div>

          <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-3 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600 to-cyan-500 text-white">
              <BrainCircuit size={23} />
            </div>
            <div>
              <p className="text-sm font-bold">Career Twin</p>
              <p className="text-xs text-amber-600 dark:text-amber-400">
                <span className="mr-1 inline-block h-2 w-2 rounded-full bg-amber-500" />
                AI connection pending
              </p>
            </div>
          </div>
        </motion.div>

        {/* Hero */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#17143d] via-[#30236c] to-[#07536b] p-6 text-white shadow-xl sm:p-9"
        >
          <div className="pointer-events-none absolute -right-16 -top-24 h-72 w-72 rounded-full bg-violet-400/20 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 left-1/3 h-64 w-64 rounded-full bg-cyan-400/20 blur-3xl" />

          <div className="relative grid gap-8 lg:grid-cols-[1.4fr_0.8fr] lg:items-center">
            <div>
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-semibold">
                <Zap size={14} className="text-amber-300" />
                YOUR CAREER. YOUR INTELLIGENCE. YOUR FUTURE.
              </div>

              <h2 className="max-w-2xl text-3xl font-black leading-tight sm:text-4xl">
                Build a career that matches your potential.
              </h2>

              <p className="mt-4 max-w-xl text-sm leading-7 text-violet-100">
                Your Career Twin brings your skills, goals and preparation
                journey together in one place. Start by completing your
                profile and discovering your career direction.
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <button
                  onClick={() => setActiveTab("careers")}
                  className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-violet-800 transition hover:bg-violet-50"
                >
                  Explore Career Paths
                  <ArrowUpRight size={17} />
                </button>
                <button
                  onClick={() => setActiveTab("roadmap")}
                  className="inline-flex items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-5 py-3 text-sm font-bold text-white transition hover:bg-white/20"
                >
                  View My Roadmap
                </button>
              </div>
            </div>

            <div className="flex justify-center">
              <div className="relative flex h-52 w-52 items-center justify-center">
                <div className="absolute inset-0 rounded-full border border-white/15" />
                <div className="absolute inset-4 rounded-full border border-dashed border-cyan-200/30" />
                <div className="absolute inset-9 rounded-full bg-white/10 backdrop-blur-sm" />
                <div className="relative flex h-24 w-24 items-center justify-center rounded-3xl bg-gradient-to-br from-violet-400 to-cyan-400 shadow-2xl shadow-cyan-950/40">
                  <BrainCircuit size={48} />
                </div>
                <div className="absolute right-2 top-8 rounded-xl border border-white/20 bg-white/10 p-2 backdrop-blur-md">
                  <Code2 size={19} />
                </div>
                <div className="absolute bottom-7 left-1 rounded-xl border border-white/20 bg-white/10 p-2 backdrop-blur-md">
                  <Target size={19} />
                </div>
                <div className="absolute bottom-5 right-3 rounded-xl border border-white/20 bg-white/10 p-2 backdrop-blur-md">
                  <Rocket size={19} />
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Profile summary */}
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {[
            {
              label: "Student",
              value: student.name,
              sub: student.education,
              icon: UserRound,
              color: "text-violet-600 bg-violet-100 dark:bg-violet-500/15",
            },
            {
              label: "Skills Added",
              value: student.skills.length,
              sub: "Skills in your profile",
              icon: Code2,
              color: "text-blue-600 bg-blue-100 dark:bg-blue-500/15",
            },
            {
              label: "Career Interests",
              value: student.targetRole || student.interest || "Not selected",
              sub: "Your career direction",
              icon: Target,
              color: "text-emerald-600 bg-emerald-100 dark:bg-emerald-500/15",
            },
            {
              label: "Study Hours",
              value: student.studyHours,
              sub: "Daily preparation time",
              icon: Clock3,
              color: "text-orange-600 bg-orange-100 dark:bg-orange-500/15",
            },
          ].map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.06 }}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900"
              >
                <div className="flex items-center justify-between">
                  <p className="text-sm text-slate-500 dark:text-slate-400">{item.label}</p>
                  <div className={`rounded-xl p-2 ${item.color}`}>
                    <Icon size={19} />
                  </div>
                </div>
                <p className="mt-4 truncate text-xl font-bold">{item.value}</p>
                <p className="mt-1 truncate text-xs text-slate-500">{item.sub}</p>
              </motion.div>
            );
          })}
        </div>

        {/* Navigation */}
        <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white p-2 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex min-w-max gap-1">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const active = activeTab === tab.id;

              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold transition ${
                    active
                      ? "bg-violet-600 text-white shadow-md shadow-violet-600/20"
                      : "text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800"
                  }`}
                >
                  <Icon size={17} />
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Overview */}
        {activeTab === "overview" && (
          <motion.div
            key="overview"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="grid gap-6 lg:grid-cols-3"
          >
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 lg:col-span-2">
              <SectionHeading
                eyebrow="Career Intelligence"
                title="Your Career Overview"
                description="A snapshot of your current preparation and career direction."
                icon={BrainCircuit}
              />

              {!hasProfile && (
                <div className="mb-5 flex gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800 dark:border-amber-500/20 dark:bg-amber-500/10 dark:text-amber-200">
                  <AlertCircle size={19} className="shrink-0" />
                  Your profile details are incomplete. Add your education,
                  skills and career interests to improve these insights.
                </div>
              )}

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl bg-slate-50 p-5 dark:bg-slate-800/70">
                  <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-slate-500 dark:text-slate-400">
                    <GraduationCap size={18} />
                    Education
                  </div>
                  <p className="font-bold">{student.education}</p>
                  <p className="mt-1 text-sm text-slate-500">{student.branch}</p>
                  <p className="mt-3 text-xs text-slate-500">
                    Graduation: {student.graduationYear}
                  </p>
                </div>

                <div className="rounded-2xl bg-slate-50 p-5 dark:bg-slate-800/70">
                  <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-slate-500 dark:text-slate-400">
                    <MapPin size={18} />
                    Location
                  </div>
                  <p className="font-bold">{student.location}</p>
                  <p className="mt-1 text-sm text-slate-500">
                    Preferred opportunities
                  </p>
                </div>

                <div className="rounded-2xl bg-slate-50 p-5 dark:bg-slate-800/70">
                  <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-slate-500 dark:text-slate-400">
                    <Code2 size={18} />
                    Your Skills
                  </div>
                  {student.skills.length ? (
                    <div className="flex flex-wrap gap-2">
                      {student.skills.slice(0, 6).map((skill) => (
                        <span
                          key={skill}
                          className="rounded-lg bg-violet-100 px-2.5 py-1 text-xs font-semibold text-violet-700 dark:bg-violet-500/15 dark:text-violet-300"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  ) : (
                    <p className="text-sm text-slate-500">No skills added yet.</p>
                  )}
                </div>

                <div className="rounded-2xl bg-slate-50 p-5 dark:bg-slate-800/70">
                  <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-slate-500 dark:text-slate-400">
                    <Target size={18} />
                    Target Career
                  </div>
                  <p className="font-bold">
                    {student.targetRole || "Explore career paths"}
                  </p>
                  <p className="mt-1 text-sm text-slate-500">
                    {student.interest || "Add your career interests"}
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
              <SectionHeading
                eyebrow="Your Progress"
                title="Preparation Tracker"
                description="Based on the roadmap tasks you complete."
                icon={TrendingUp}
              />

              <div className="flex flex-col items-center py-3">
                <ProgressRing value={readiness} label="Tasks done" />
                <p className="mt-4 text-center text-sm text-slate-500">
                  {completedTasks} of {totalTasks} roadmap tasks completed.
                </p>
              </div>

              <button
                onClick={() => setActiveTab("roadmap")}
                className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-violet-600 px-4 py-3 text-sm font-bold text-white transition hover:bg-violet-700"
              >
                Continue Preparation
                <ChevronRight size={17} />
              </button>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 lg:col-span-3">
              <SectionHeading
                eyebrow="Suggested Direction"
                title="Career Paths To Explore"
                description="These are rule-based skill matches from your saved profile, not AI-generated recommendations."
                icon={Compass}
              />

              <div className="grid gap-4 md:grid-cols-3">
                {matchedCareers.slice(0, 3).map((career) => {
                  const Icon = career.icon;
                  return (
                    <div
                      key={career.title}
                      className="rounded-2xl border border-slate-200 p-5 dark:border-slate-700"
                    >
                      <div className={`mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br ${career.color} text-white`}>
                        <Icon size={22} />
                      </div>
                      <h3 className="font-bold">{career.title}</h3>
                      <p className="mt-2 min-h-10 text-xs leading-5 text-slate-500">
                        {career.description}
                      </p>
                      <div className="mt-4 flex items-center justify-between text-xs">
                        <span className="text-slate-500">Skill match</span>
                        <span className="font-bold text-violet-600 dark:text-violet-400">
                          {career.matchScore}%
                        </span>
                      </div>
                      <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-700">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-violet-500 to-cyan-500"
                          style={{ width: `${career.matchScore}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
              <p className="mt-4 text-xs text-slate-400">
                Skill match compares profile skills with a starter list of
                skills for each career. It is not a hiring probability.
              </p>
            </div>
          </motion.div>
        )}

        {/* Skill Gap */}
        {activeTab === "skills" && (
          <motion.div
            key="skills"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            <SectionHeading
              eyebrow="Skills Intelligence"
              title="Understand Your Skill Gaps"
              description="Compare your profile skills with common skills used in different IT career paths."
              icon={Target}
            />

            {!student.skills.length && (
              <div className="rounded-2xl border border-amber-200 bg-amber-50 p-5 text-sm text-amber-800 dark:border-amber-500/20 dark:bg-amber-500/10 dark:text-amber-200">
                Add skills in your student profile to get a more useful skill
                comparison.
              </div>
            )}

            <div className="grid gap-5 lg:grid-cols-2">
              {matchedCareers.map((career) => {
                const Icon = career.icon;
                return (
                  <div
                    key={career.title}
                    className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <div className={`rounded-xl bg-gradient-to-br ${career.color} p-3 text-white`}>
                          <Icon size={21} />
                        </div>
                        <div>
                          <h3 className="font-bold">{career.title}</h3>
                          <p className="text-xs text-slate-500">{career.category}</p>
                        </div>
                      </div>
                      <span className="text-lg font-black text-violet-600 dark:text-violet-400">
                        {career.matchScore}%
                      </span>
                    </div>

                    <div className="mt-4 h-2 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-violet-500 to-cyan-500 transition-all"
                        style={{ width: `${career.matchScore}%` }}
                      />
                    </div>

                    <div className="mt-5 grid gap-4 sm:grid-cols-2">
                      <div>
                        <p className="mb-2 flex items-center gap-2 text-xs font-bold text-emerald-600">
                          <CheckCircle2 size={15} />
                          Skills found
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {career.matched.length ? career.matched.map((skill) => (
                            <span key={skill} className="rounded-lg bg-emerald-50 px-2 py-1 text-xs text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300">
                              {skill}
                            </span>
                          )) : <span className="text-xs text-slate-400">No matching skills yet</span>}
                        </div>
                      </div>
                      <div>
                        <p className="mb-2 flex items-center gap-2 text-xs font-bold text-orange-600">
                          <Lightbulb size={15} />
                          Skills to develop
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {career.missing.map((skill) => (
                            <span key={skill} className="rounded-lg bg-orange-50 px-2 py-1 text-xs text-orange-700 dark:bg-orange-500/10 dark:text-orange-300">
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        )}

        {/* Career Paths */}
        {activeTab === "careers" && (
          <motion.div
            key="careers"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            <SectionHeading
              eyebrow="Explore Opportunities"
              title="Discover Your Career Direction"
              description="Explore different career paths and understand the skills they commonly require."
              icon={BriefcaseBusiness}
            />

            <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {matchedCareers.map((career, index) => {
                const Icon = career.icon;
                const isSelected = selectedCareer === career.title;

                return (
                  <motion.div
                    key={career.title}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.04 }}
                    className={`rounded-2xl border bg-white p-6 shadow-sm transition dark:bg-slate-900 ${
                      isSelected
                        ? "border-violet-500 ring-2 ring-violet-500/10"
                        : "border-slate-200 dark:border-slate-800"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className={`rounded-xl bg-gradient-to-br ${career.color} p-3 text-white`}>
                        <Icon size={24} />
                      </div>
                      {career.matchScore > 0 && (
                        <span className="rounded-full bg-violet-50 px-3 py-1 text-xs font-bold text-violet-700 dark:bg-violet-500/10 dark:text-violet-300">
                          {career.matchScore}% skill match
                        </span>
                      )}
                    </div>

                    <h3 className="mt-5 text-lg font-bold">{career.title}</h3>
                    <p className="mt-2 min-h-12 text-sm leading-6 text-slate-500 dark:text-slate-400">
                      {career.description}
                    </p>

                    <div className="mt-5">
                      <p className="mb-2 text-xs font-bold uppercase tracking-wider text-slate-400">
                        Commonly required skills
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {career.skills.map((skill) => (
                          <span key={skill} className="rounded-lg bg-slate-100 px-2.5 py-1.5 text-xs font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>

                    <button
                      onClick={() => setSelectedCareer(isSelected ? null : career.title)}
                      className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl border border-violet-200 px-4 py-3 text-sm font-bold text-violet-700 transition hover:bg-violet-50 dark:border-violet-500/30 dark:text-violet-300 dark:hover:bg-violet-500/10"
                    >
                      {isSelected ? "Selected for exploration" : "Explore This Career"}
                      <ArrowUpRight size={16} />
                    </button>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        )}

        {/* Roadmap */}
        {activeTab === "roadmap" && (
          <motion.div
            key="roadmap"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            <div className="rounded-2xl border border-violet-200 bg-gradient-to-r from-violet-50 to-cyan-50 p-5 dark:border-violet-500/20 dark:from-violet-500/10 dark:to-cyan-500/10">
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                  <p className="text-sm font-bold text-violet-700 dark:text-violet-300">
                    YOUR STARTER PREPARATION PLAN
                  </p>
                  <h2 className="mt-1 text-xl font-black">6-Week Career Roadmap</h2>
                  <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                    Complete tasks at your own pace and track your progress.
                  </p>
                </div>
                <div className="text-left sm:text-right">
                  <p className="text-3xl font-black text-violet-700 dark:text-violet-300">
                    {readiness}%
                  </p>
                  <p className="text-xs text-slate-500">
                    {completedTasks}/{totalTasks} tasks completed
                  </p>
                </div>
              </div>
              <div className="mt-4 h-2 overflow-hidden rounded-full bg-white dark:bg-slate-800">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-violet-600 to-cyan-500 transition-all"
                  style={{ width: `${readiness}%` }}
                />
              </div>
            </div>

            <div className="space-y-4">
              {initialRoadmap.map((week, weekIndex) => {
                const done = week.tasks.filter((_, taskIndex) => roadmap[`${weekIndex}-${taskIndex}`]).length;
                const complete = done === week.tasks.length;

                return (
                  <div
                    key={week.week}
                    className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-6"
                  >
                    <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                      <div>
                        <div className="mb-2 flex items-center gap-2">
                          <span className="rounded-lg bg-violet-100 px-2.5 py-1 text-xs font-bold text-violet-700 dark:bg-violet-500/15 dark:text-violet-300">
                            {week.week}
                          </span>
                          {complete && (
                            <span className="text-xs font-semibold text-emerald-600">
                              Completed
                            </span>
                          )}
                        </div>
                        <h3 className="text-lg font-bold">{week.title}</h3>
                        <p className="mt-1 text-sm text-slate-500">{week.description}</p>
                      </div>
                      <div className="text-sm font-semibold text-slate-500">
                        {done}/{week.tasks.length} done
                      </div>
                    </div>

                    <div className="mt-5 space-y-3">
                      {week.tasks.map((task, taskIndex) => {
                        const key = `${weekIndex}-${taskIndex}`;
                        const checked = Boolean(roadmap[key]);

                        return (
                          <button
                            key={key}
                            onClick={() => toggleTask(weekIndex, taskIndex)}
                            className="flex w-full items-center gap-3 rounded-xl border border-slate-100 p-3 text-left transition hover:border-violet-200 hover:bg-violet-50/50 dark:border-slate-800 dark:hover:border-violet-500/30 dark:hover:bg-violet-500/5"
                          >
                            {checked ? (
                              <CheckCircle2 size={20} className="shrink-0 text-emerald-500" />
                            ) : (
                              <Circle size={20} className="shrink-0 text-slate-400" />
                            )}
                            <span className={`text-sm ${checked ? "text-slate-400 line-through" : "text-slate-700 dark:text-slate-200"}`}>
                              {task}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        )}

        {/* Assistant */}
        {activeTab === "assistant" && (
          <motion.div
            key="assistant"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mx-auto max-w-4xl"
          >
            <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
              <div className="flex items-center gap-3 bg-gradient-to-r from-[#21174e] to-[#07536b] p-6 text-white">
                <div className="rounded-xl bg-white/15 p-3">
                  <Bot size={26} />
                </div>
                <div>
                  <h2 className="text-lg font-bold">CareerSakha AI Assistant</h2>
                  <p className="text-xs text-violet-100">
                    Your career guidance companion
                  </p>
                </div>
                <span className="ml-auto rounded-full border border-amber-200/30 bg-amber-300/10 px-3 py-1 text-xs text-amber-200">
                  API pending
                </span>
              </div>

              <div className="min-h-[330px] space-y-4 bg-slate-50 p-5 dark:bg-slate-950/40 sm:p-7">
                <div className="flex gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-violet-100 text-violet-700 dark:bg-violet-500/15 dark:text-violet-300">
                    <Sparkles size={18} />
                  </div>
                  <div className="max-w-[85%] rounded-2xl rounded-tl-sm bg-white p-4 text-sm leading-6 shadow-sm dark:bg-slate-800">
                    Hi! I'm your CareerSakha assistant interface. Once the AI
                    service is connected, you will be able to ask questions
                    about IT careers, skills, resumes and interviews here.
                    <p className="mt-2 text-xs font-semibold text-amber-600 dark:text-amber-400">
                      Live AI responses are not enabled yet.
                    </p>
                  </div>
                </div>

                {messages.map((message) => (
                  <div key={message.id} className="flex justify-end">
                    <div className="max-w-[85%] rounded-2xl rounded-tr-sm bg-violet-600 p-4 text-sm leading-6 text-white">
                      {message.text}
                    </div>
                  </div>
                ))}

                {messages.length > 0 && (
                  <div className="flex gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-violet-100 text-violet-700 dark:bg-violet-500/15 dark:text-violet-300">
                      <Bot size={18} />
                    </div>
                    <div className="max-w-[85%] rounded-2xl rounded-tl-sm bg-white p-4 text-sm leading-6 shadow-sm dark:bg-slate-800">
                      Your question has been added to this preview. Connect
                      the AI backend to receive a real, personalized answer.
                    </div>
                  </div>
                )}
              </div>

              <form onSubmit={sendMessage} className="border-t border-slate-200 p-4 dark:border-slate-800 sm:p-5">
                <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 p-2 dark:border-slate-700 dark:bg-slate-800">
                  <input
                    value={chatInput}
                    onChange={(event) => setChatInput(event.target.value)}
                    placeholder="Ask about your career, skills or preparation..."
                    className="min-w-0 flex-1 bg-transparent px-2 py-2 text-sm outline-none placeholder:text-slate-400"
                  />
                  <button
                    type="submit"
                    disabled={!chatInput.trim()}
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-600 text-white transition hover:bg-violet-700 disabled:cursor-not-allowed disabled:opacity-40"
                    aria-label="Send message"
                  >
                    <Send size={17} />
                  </button>
                </div>
                <p className="mt-2 text-center text-xs text-slate-400">
                  AI responses will be enabled after backend and AI integration.
                </p>
              </form>
            </div>
          </motion.div>
        )}

        {/* Footer note */}
        <div className="flex flex-col gap-2 rounded-2xl border border-slate-200 bg-white p-4 text-xs leading-5 text-slate-500 dark:border-slate-800 dark:bg-slate-900 sm:flex-row sm:items-center">
          <ShieldCheck size={18} className="shrink-0 text-emerald-500" />
          <p>
            Transparency: This page currently uses saved profile information,
            basic skill matching and a starter roadmap. AI-generated guidance,
            live company matching and verified placement predictions are not
            connected yet. No job or placement guarantee is implied.
          </p>
        </div>

      </div>
    </div>
  );
}
