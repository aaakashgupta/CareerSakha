
import React, { useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  Building2,
  MapPin,
  ExternalLink,
  BookOpen,
  GraduationCap,
  Code2,
  Brain,
  BriefcaseBusiness,
  Target,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  Globe,
  ShieldCheck,
  Clock3,
  ChevronRight,
  FileQuestion,
  Layers3,
} from "lucide-react";
import { motion } from "framer-motion";

const commonSyllabus = {
  aptitude: [
    "Quantitative Aptitude",
    "Logical Reasoning",
    "Verbal Ability",
    "Data Interpretation",
    "Basic Problem Solving",
  ],
  dsa: [
    "Arrays and Strings",
    "Linked Lists",
    "Stacks and Queues",
    "Trees and Binary Trees",
    "Graphs",
    "Sorting and Searching",
    "Recursion",
    "Dynamic Programming",
  ],
  fundamentals: [
    "Object Oriented Programming",
    "Database Management Systems",
    "Operating Systems",
    "Computer Networks",
    "SQL Fundamentals",
  ],
  web: [
    "HTML and CSS",
    "JavaScript",
    "React Fundamentals",
    "Node.js Basics",
    "REST APIs",
    "Authentication Concepts",
    "Database Integration",
  ],
  projects: [
    "Portfolio Website",
    "Authentication System",
    "CRUD Application",
    "REST API Project",
    "Git and GitHub",
    "Project Deployment",
  ],
};

const commonQuestions = {
  technical: [
    "Explain Object Oriented Programming concepts.",
    "What is the difference between SQL and NoSQL?",
    "Explain the JavaScript Event Loop.",
    "What is the difference between let, var and const?",
    "What is a REST API?",
  ],
  dsa: [
    "Two Sum",
    "Reverse a Linked List",
    "Valid Parentheses",
    "Merge Intervals",
    "Binary Tree Traversal",
  ],
  hr: [
    "Tell me about yourself.",
    "Why do you want to join this company?",
    "Describe a challenging project.",
    "What are your strengths and weaknesses?",
    "Why should we hire you?",
  ],
};

const companyData = {
  google: {
    name: "Google",
    logo: "https://logo.clearbit.com/google.com",
    category: "Technology",
    description:
      "Google develops products and services across search, cloud computing, AI, Android and online platforms.",
    location: "Mountain View, California, USA",
    website: "https://careers.google.com/",
    skills: ["DSA", "Problem Solving", "Algorithms", "System Design"],
    focus:
      "Build strong problem-solving skills, understand data structures and algorithms, and practise explaining your technical decisions.",
    syllabus: commonSyllabus,
    questions: commonQuestions,
  },
  microsoft: {
    name: "Microsoft",
    logo: "https://logo.clearbit.com/microsoft.com",
    category: "Technology",
    description:
      "Microsoft develops software, cloud platforms, productivity tools, developer technologies and AI products.",
    location: "Redmond, Washington, USA",
    website: "https://careers.microsoft.com/",
    skills: ["DSA", "OOP", "Problem Solving", "Cloud"],
    focus:
      "Strengthen DSA, object-oriented programming, core computer science and your ability to discuss projects.",
    syllabus: commonSyllabus,
    questions: commonQuestions,
  },
  amazon: {
    name: "Amazon",
    logo: "https://logo.clearbit.com/amazon.com",
    category: "Technology",
    description:
      "Amazon operates across e-commerce, cloud computing, digital services and technology.",
    location: "Seattle, Washington, USA",
    website: "https://www.amazon.jobs/",
    skills: ["DSA", "Problem Solving", "OOP", "System Design"],
    focus:
      "Practise coding problems, learn to explain your approach and prepare examples of ownership and problem-solving.",
    syllabus: commonSyllabus,
    questions: commonQuestions,
  },
  apple: {
    name: "Apple",
    logo: "https://logo.clearbit.com/apple.com",
    category: "Technology",
    description:
      "Apple creates consumer devices, software, operating systems and digital services.",
    location: "Cupertino, California, USA",
    website: "https://jobs.apple.com/",
    skills: ["Programming", "DSA", "Core CS", "Software Engineering"],
    focus:
      "Develop strong programming fundamentals, understand software engineering concepts and be ready to explain your projects.",
    syllabus: commonSyllabus,
    questions: commonQuestions,
  },
  meta: {
    name: "Meta",
    logo: "https://logo.clearbit.com/meta.com",
    category: "Technology",
    description:
      "Meta builds social technology products and platforms, including Facebook, Instagram, WhatsApp and related services.",
    location: "Menlo Park, California, USA",
    website: "https://www.metacareers.com/",
    skills: ["DSA", "Algorithms", "System Design", "Software Development"],
    focus:
      "Focus on algorithms, coding practice, technical communication and understanding scalable software systems.",
    syllabus: commonSyllabus,
    questions: commonQuestions,
  },
  adobe: {
    name: "Adobe",
    logo: "https://logo.clearbit.com/adobe.com",
    category: "Technology",
    description:
      "Adobe develops creative, digital document and digital experience software products.",
    location: "San Jose, California, USA",
    website: "https://careers.adobe.com/",
    skills: ["DSA", "OOP", "Programming", "Software Development"],
    focus:
      "Practise coding and problem-solving, strengthen core computer science and prepare to discuss your technical work.",
    syllabus: commonSyllabus,
    questions: commonQuestions,
  },
  oracle: {
    name: "Oracle",
    logo: "https://logo.clearbit.com/oracle.com",
    category: "Technology",
    description:
      "Oracle develops database systems, enterprise software and cloud infrastructure products.",
    location: "Austin, Texas, USA",
    website: "https://www.oracle.com/corporate/careers/",
    skills: ["SQL", "DBMS", "Java", "Cloud", "Programming"],
    focus:
      "Give extra attention to SQL, DBMS, programming fundamentals, data structures and cloud concepts.",
    syllabus: commonSyllabus,
    questions: commonQuestions,
  },
  deloitte: {
    name: "Deloitte",
    logo: "https://logo.clearbit.com/deloitte.com",
    category: "Consulting",
    description:
      "Deloitte provides consulting, audit, tax, risk advisory and professional services.",
    location: "Global organisation",
    website: "https://www.deloitte.com/global/en/careers.html",
    skills: ["Aptitude", "Communication", "Programming", "Analytical Skills"],
    focus:
      "Practise aptitude, communication, analytical reasoning and technical fundamentals relevant to your chosen role.",
    syllabus: commonSyllabus,
    questions: commonQuestions,
  },
  tcs: {
    name: "TCS",
    logo: "https://logo.clearbit.com/tcs.com",
    category: "IT Services",
    description:
      "Tata Consultancy Services provides IT services, consulting and business solutions to organisations worldwide.",
    location: "Mumbai, India",
    website: "https://www.tcs.com/careers",
    skills: ["Programming", "Aptitude", "SQL", "Communication"],
    focus:
      "Build programming fundamentals, practise aptitude and communication, and prepare to explain your academic projects.",
    syllabus: commonSyllabus,
    questions: commonQuestions,
  },
  infosys: {
    name: "Infosys",
    logo: "https://logo.clearbit.com/infosys.com",
    category: "IT Services",
    description:
      "Infosys is a global IT services and consulting organisation focused on digital transformation and technology.",
    location: "Bengaluru, India",
    website: "https://www.infosys.com/careers/",
    skills: ["Programming", "SQL", "Problem Solving", "Communication"],
    focus:
      "Strengthen programming, problem-solving, database concepts and communication skills for your target role.",
    syllabus: commonSyllabus,
    questions: commonQuestions,
  },
};

const tabs = [
  { id: "about", label: "Overview", icon: Building2 },
  { id: "eligibility", label: "Preparation", icon: GraduationCap },
  { id: "hiring", label: "Hiring Guide", icon: Layers3 },
  { id: "syllabus", label: "Syllabus", icon: BookOpen },
  { id: "questions", label: "Practice Questions", icon: FileQuestion },
  { id: "resources", label: "Resources", icon: Globe },
];

const SectionHeading = ({ icon: Icon, title, description }) => (
  <div className="mb-6">
    <div className="flex items-center gap-3">
      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-500">
        <Icon size={20} />
      </div>
      <div>
        <h2 className="text-xl font-bold sm:text-2xl">{title}</h2>
        {description && (
          <p className="mt-1 text-sm text-muted-foreground">{description}</p>
        )}
      </div>
    </div>
  </div>
);

const TopicCard = ({ title, icon: Icon, items }) => (
  <div className="rounded-2xl border border-border bg-card p-5 transition hover:border-indigo-500/30 hover:shadow-md">
    <div className="mb-4 flex items-center gap-3">
      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-500">
        <Icon size={19} />
      </div>
      <h3 className="font-bold">{title}</h3>
    </div>

    <ul className="space-y-3">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-2 text-sm">
          <CheckCircle2
            size={16}
            className="mt-0.5 shrink-0 text-emerald-500"
          />
          <span className="text-muted-foreground">{item}</span>
        </li>
      ))}
    </ul>
  </div>
);

function CompanyDetailsPage() {
  const { companyName } = useParams();
  const [activeTab, setActiveTab] = useState("about");
  const [questionCategory, setQuestionCategory] = useState("technical");

  const company = companyData[companyName?.toLowerCase()];

  if (!company) {
    return (
      <div className="flex min-h-[70vh] flex-col items-center justify-center px-5 text-center">
        <Building2 size={48} className="text-muted-foreground" />
        <h1 className="mt-5 text-2xl font-bold">Company Not Found</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          This company is not currently available in CareerSakha.
        </p>
        <Link
          to="/dashboard/companies"
          className="mt-6 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white hover:bg-indigo-700"
        >
          Back to Company Hub
        </Link>
      </div>
    );
  }

  const syllabus = company.syllabus;

  return (
    <div className="min-h-screen bg-background">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">

        {/* Breadcrumb */}
        <div className="mb-5 flex items-center gap-2 text-sm text-muted-foreground">
          <Link to="/dashboard/companies" className="hover:text-indigo-500">
            Company Hub
          </Link>
          <ChevronRight size={15} />
          <span className="font-medium text-foreground">{company.name}</span>
        </div>

        {/* Company Hero */}
        <motion.section
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative overflow-hidden rounded-[28px] border border-indigo-500/20 bg-gradient-to-br from-slate-950 via-indigo-950 to-slate-900 p-6 text-white shadow-xl sm:p-9"
        >
          <div className="pointer-events-none absolute -right-16 -top-20 h-72 w-72 rounded-full bg-indigo-500/20 blur-3xl" />

          <div className="relative z-10 flex flex-col justify-between gap-7 lg:flex-row lg:items-center">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
              <div className="flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-white/15 bg-white p-3">
                <img
                  src={company.logo}
                  alt={`${company.name} logo`}
                  className="h-full w-full object-contain"
                  onError={(event) => {
                    event.currentTarget.style.display = "none";
                    event.currentTarget.parentElement.innerHTML =
                      `<span class="text-3xl font-bold text-indigo-700">${company.name.charAt(0)}</span>`;
                  }}
                />
              </div>

              <div>
                <div className="mb-3 flex flex-wrap items-center gap-2">
                  <span className="rounded-full border border-indigo-300/20 bg-indigo-400/10 px-3 py-1 text-xs font-medium text-indigo-200">
                    {company.category}
                  </span>
                  <span className="rounded-full border border-emerald-300/20 bg-emerald-400/10 px-3 py-1 text-xs font-medium text-emerald-200">
                    Company Profile
                  </span>
                </div>

                <h1 className="text-3xl font-bold sm:text-4xl">
                  {company.name}
                </h1>

                <p className="mt-3 flex items-center gap-2 text-sm text-slate-300">
                  <MapPin size={16} />
                  {company.location}
                </p>

                <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-300">
                  {company.description}
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
              <a
                href={company.website}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-indigo-950 transition hover:bg-indigo-50"
              >
                Official Careers Website
                <ExternalLink size={16} />
              </a>

              <Link
                to="/dashboard/mock-interview"
                className="flex items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/10 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/15"
              >
                <Sparkles size={16} />
                Start Mock Interview
              </Link>
            </div>
          </div>
        </motion.section>

        {/* Information Cards */}
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              label: "Company",
              value: company.name,
              icon: Building2,
            },
            {
              label: "Industry",
              value: company.category,
              icon: BriefcaseBusiness,
            },
            {
              label: "Preparation",
              value: "Role dependent",
              icon: Target,
            },
            {
              label: "Career Website",
              value: "Official source",
              icon: Globe,
            },
          ].map((item) => (
            <div
              key={item.label}
              className="rounded-2xl border border-border bg-card p-5"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-500">
                  <item.icon size={20} />
                </div>
                <div className="min-w-0">
                  <p className="text-xs text-muted-foreground">{item.label}</p>
                  <p className="mt-1 truncate text-sm font-bold">
                    {item.value}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div className="sticky top-16 z-20 mt-8 rounded-2xl border border-border bg-background/95 p-2 shadow-sm backdrop-blur-xl">
          <div className="flex gap-2 overflow-x-auto pb-1">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const selected = activeTab === tab.id;

              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex shrink-0 items-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold transition ${
                    selected
                      ? "bg-indigo-600 text-white shadow-md"
                      : "text-muted-foreground hover:bg-muted hover:text-foreground"
                  }`}
                >
                  <Icon size={17} />
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Main Content */}
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-6 rounded-2xl border border-border bg-card p-5 shadow-sm sm:p-8"
        >
          {activeTab === "about" && (
            <>
              <SectionHeading
                icon={Building2}
                title={`About ${company.name}`}
                description="Understand the company and its technology domains."
              />

              <p className="text-sm leading-8 text-muted-foreground">
                {company.description}
              </p>

              <div className="mt-7 rounded-2xl border border-indigo-500/15 bg-indigo-500/5 p-5">
                <div className="flex items-center gap-2 font-bold">
                  <Target size={19} className="text-indigo-500" />
                  Preparation Direction
                </div>
                <p className="mt-3 text-sm leading-7 text-muted-foreground">
                  {company.focus}
                </p>
              </div>

              <div className="mt-7">
                <h3 className="mb-4 font-bold">Suggested Focus Areas</h3>
                <div className="flex flex-wrap gap-2">
                  {company.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-xl border border-indigo-500/15 bg-indigo-500/5 px-3 py-2 text-sm font-medium text-indigo-600"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </>
          )}

          {activeTab === "eligibility" && (
            <>
              <SectionHeading
                icon={GraduationCap}
                title="Preparation & Eligibility Guidance"
                description="Use this checklist to assess your readiness before applying."
              />

              <div className="mb-6 rounded-xl border border-amber-500/20 bg-amber-500/5 p-4 text-sm leading-6 text-muted-foreground">
                <ShieldCheck
                  size={18}
                  className="mr-2 inline text-amber-600"
                />
                There is no universal CGPA, branch or experience requirement
                for this company. Actual eligibility depends on the specific
                job or internship posting. Always check its official listing.
              </div>

              <div className="grid gap-5 md:grid-cols-2">
                <div className="rounded-2xl border border-border p-5">
                  <h3 className="mb-4 flex items-center gap-2 font-bold">
                    <GraduationCap size={19} className="text-indigo-500" />
                    Academic Preparation
                  </h3>
                  <ul className="space-y-3 text-sm text-muted-foreground">
                    {[
                      "Keep your academic records ready.",
                      "Check the degree and branch requirements in the job description.",
                      "Review any CGPA or percentage cutoff in the specific vacancy.",
                      "Keep your resume and academic details updated.",
                    ].map((item) => (
                      <li key={item} className="flex gap-2">
                        <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-emerald-500" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-2xl border border-border p-5">
                  <h3 className="mb-4 flex items-center gap-2 font-bold">
                    <Code2 size={19} className="text-indigo-500" />
                    Skills to Prepare
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {company.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-lg bg-muted px-3 py-2 text-xs font-medium"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-5 rounded-2xl border border-border p-5">
                <h3 className="mb-3 font-bold">Before Applying</h3>
                <ul className="space-y-3 text-sm text-muted-foreground">
                  <li>• Read the complete job description.</li>
                  <li>• Confirm your degree, branch and graduation-year eligibility.</li>
                  <li>• Check the location and work arrangement.</li>
                  <li>• Review the application deadline and required documents.</li>
                  <li>• Apply through the official company website.</li>
                </ul>
              </div>
            </>
          )}

          {activeTab === "hiring" && (
            <>
              <SectionHeading
                icon={Layers3}
                title="Hiring Process Preparation"
                description="Common recruitment stages to prepare for. These are not confirmed company-specific rounds."
              />

              <div className="space-y-4">
                {[
                  {
                    title: "Online Assessment",
                    description: "Practise aptitude, logical reasoning and coding problems.",
                    icon: Brain,
                  },
                  {
                    title: "Technical Interview",
                    description: "Revise DSA, programming, DBMS, OS and other role-related fundamentals.",
                    icon: Code2,
                  },
                  {
                    title: "Project Discussion",
                    description: "Prepare to explain your projects, decisions, architecture and contributions.",
                    icon: BriefcaseBusiness,
                  },
                  {
                    title: "Managerial / HR Discussion",
                    description: "Practise communication, teamwork, behavioural and career-related questions.",
                    icon: Target,
                  },
                ].map((round, index) => {
                  const Icon = round.icon;

                  return (
                    <div
                      key={round.title}
                      className="flex gap-4 rounded-2xl border border-border p-5"
                    >
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-500">
                        <Icon size={21} />
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-indigo-500">
                          PREPARATION STAGE {index + 1}
                        </p>
                        <h3 className="mt-1 font-bold">{round.title}</h3>
                        <p className="mt-2 text-sm leading-6 text-muted-foreground">
                          {round.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </>
          )}

          {activeTab === "syllabus" && (
            <>
              <SectionHeading
                icon={BookOpen}
                title="Suggested Preparation Syllabus"
                description="A learning checklist for software and technology roles."
              />

              <div className="grid gap-5 md:grid-cols-2">
                <TopicCard title="Aptitude & Reasoning" icon={Brain} items={syllabus.aptitude} />
                <TopicCard title="Data Structures & Algorithms" icon={Code2} items={syllabus.dsa} />
                <TopicCard title="Core Computer Science" icon={Layers3} items={syllabus.fundamentals} />
                <TopicCard title="Web & Development" icon={Globe} items={syllabus.web} />
                <div className="md:col-span-2">
                  <TopicCard title="Projects & Practical Skills" icon={BriefcaseBusiness} items={syllabus.projects} />
                </div>
              </div>

              <p className="mt-5 text-xs leading-6 text-muted-foreground">
                This is a general preparation syllabus, not an official
                examination syllabus published by {company.name}.
                Topics vary by role, level and recruitment cycle.
              </p>
            </>
          )}

          {activeTab === "questions" && (
            <>
              <SectionHeading
                icon={FileQuestion}
                title="Company Preparation Questions"
                description="Practise these sample questions to strengthen your fundamentals."
              />

              <div className="mb-5 rounded-xl border border-amber-500/20 bg-amber-500/5 p-4 text-sm leading-6 text-muted-foreground">
                <ShieldCheck size={18} className="mr-2 inline text-amber-600" />
                These are practice questions, not verified previous-year
                questions or confirmed questions asked by {company.name}.
              </div>

              <div className="mb-6 flex flex-wrap gap-2">
                {[
                  { id: "technical", label: "Technical" },
                  { id: "dsa", label: "DSA" },
                  { id: "hr", label: "HR" },
                ].map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setQuestionCategory(item.id)}
                    className={`rounded-xl px-4 py-2.5 text-sm font-semibold transition ${
                      questionCategory === item.id
                        ? "bg-indigo-600 text-white"
                        : "border border-border bg-background text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>

              <div className="space-y-3">
                {company.questions[questionCategory].map((question, index) => (
                  <div
                    key={question}
                    className="flex items-start gap-4 rounded-xl border border-border p-4"
                  >
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-indigo-500/10 text-sm font-bold text-indigo-600">
                      {index + 1}
                    </span>
                    <p className="pt-1 text-sm font-medium leading-6">
                      {question}
                    </p>
                  </div>
                ))}
              </div>

              <Link
                to="/dashboard/quiz"
                className="mt-6 inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white hover:bg-indigo-700"
              >
                Explore Quiz Practice
                <ArrowRight size={17} />
              </Link>
            </>
          )}

          {activeTab === "resources" && (
            <>
              <SectionHeading
                icon={Globe}
                title="Learning & Career Resources"
                description="Use official company sources and structured learning paths."
              />

              <div className="grid gap-4 sm:grid-cols-2">
                <a
                  href={company.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group rounded-2xl border border-border p-5 transition hover:border-indigo-500/40 hover:shadow-md"
                >
                  <div className="flex items-center justify-between">
                    <Building2 size={23} className="text-indigo-500" />
                    <ExternalLink size={17} className="text-muted-foreground transition group-hover:text-indigo-500" />
                  </div>
                  <h3 className="mt-4 font-bold">Official Career Website</h3>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">
                    Check current job openings, internships and role-specific eligibility.
                  </p>
                </a>

                <Link
                  to="/dashboard/roadmap"
                  className="group rounded-2xl border border-border p-5 transition hover:border-indigo-500/40 hover:shadow-md"
                >
                  <BookOpen size={23} className="text-indigo-500" />
                  <h3 className="mt-4 font-bold">Learning Roadmap</h3>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">
                    Follow a structured learning path for programming and placement preparation.
                  </p>
                  <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-indigo-600">
                    Open Roadmap <ArrowRight size={15} />
                  </span>
                </Link>

                <Link
                  to="/dashboard/resume-builder"
                  className="group rounded-2xl border border-border p-5 transition hover:border-indigo-500/40 hover:shadow-md"
                >
                  <BriefcaseBusiness size={23} className="text-indigo-500" />
                  <h3 className="mt-4 font-bold">Resume Builder</h3>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">
                    Create and improve your resume before applying.
                  </p>
                  <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-indigo-600">
                    Build Resume <ArrowRight size={15} />
                  </span>
                </Link>

                <Link
                  to="/dashboard/career-assessment"
                  className="group rounded-2xl border border-border p-5 transition hover:border-indigo-500/40 hover:shadow-md"
                >
                  <Target size={23} className="text-indigo-500" />
                  <h3 className="mt-4 font-bold">Career Assessment</h3>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">
                    Review your interests and identify skills to develop.
                  </p>
                  <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-indigo-600">
                    Start Assessment <ArrowRight size={15} />
                  </span>
                </Link>
              </div>
            </>
          )}
        </motion.div>

        {/* Bottom CTA */}
        <section className="mt-8 rounded-2xl border border-indigo-500/20 bg-indigo-500/5 p-6 sm:p-8">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-500">
              <Sparkles size={24} />
            </div>
            <div className="flex-1">
              <h2 className="text-lg font-bold">
                Ready to improve your interview skills?
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Practise technical and HR questions with the mock interview module.
              </p>
            </div>
            <Link
              to="/dashboard/mock-interview"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white hover:bg-indigo-700"
            >
              Start Practice <ArrowRight size={17} />
            </Link>
          </div>
        </section>

        <p className="mt-6 text-center text-xs leading-6 text-muted-foreground">
          CareerSakha is an independent preparation platform. The preparation
          topics and sample questions are educational guidance, not official
          company hiring criteria. Always confirm current requirements through
          the relevant official job posting.
        </p>
      </div>
    </div>
  );
}

export default CompanyDetailsPage;
